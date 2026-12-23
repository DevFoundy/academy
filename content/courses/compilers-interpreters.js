export default {
  id: "compilers-interpreters",
  version: 1,
  status: "published",
  title: "Compiler and Interpreter Fundamentals",
  subtitle: "Build a small language from lexer to virtual machine",
  summary: "Learn how source code becomes a running program: lexing, parsing, scope and type checking, interpreters, bytecode virtual machines, optimisation and garbage collection, by building one small language end to end in Python.",
  description: `Every time you run a Python script or open a web page, a language implementation reads text and turns it into work the processor can do. This course opens that machinery up. You will learn how a lexer cuts text into tokens, how a parser recovers structure from a grammar, how scopes and types give a program meaning, and how an interpreter, a bytecode compiler and a virtual machine actually execute it.

The course is built around one running example: **Kite**, a small language with variables, arithmetic, comparisons, \`if\`, \`while\`, functions and \`print\`. The lexer, parser, checkers, interpreter, compiler and virtual machine are real Python you can run, and they all share one tree format, so each stage accepts what the one before it produces. Some exercises use JavaScript to practise the same ideas. Along the way you meet the theory that makes it reliable (regular languages, finite automata, context-free grammars, data-flow analysis) and the engineering choices made by CPython, V8 and the JVM.

In the capstone you build Kite end to end: a lexer, a recursive-descent parser, static checks, a tree-walking interpreter, and a bytecode compiler with a stack virtual machine that must agree with the interpreter on every test program.`,
  school: "cs",
  track: "Core Computer Science",
  level: "intermediate",
  audience: "Learners preparing for university computer science who can write Python functions with loops, lists and dictionaries and want to know how programming languages work inside.",
  updated: "2026-12",
  tags: [
    "compilers",
    "interpreters",
    "parsing",
    "lexing",
    "bytecode",
    "virtual machines",
    "garbage collection",
    "python",
  ],
  skills: [
    "Write a hand-built lexer and a recursive-descent parser for a small language",
    "Design grammars that encode precedence and associativity without ambiguity",
    "Implement scope resolution, static checks and a tree-walking interpreter with closures",
    "Compile abstract syntax trees to stack bytecode and run it on a virtual machine",
    "Apply constant folding, dead-code elimination and liveness analysis to simple IR",
    "Explain how real engines such as CPython, V8 and HotSpot manage memory and use JIT compilation",
  ],
  objectives: [
    "Describe the stages of a compiler pipeline and compare interpreters, bytecode VMs, AOT and JIT compilers",
    "Use regular expressions and finite automata to specify and recognise tokens",
    "Write context-free grammars and parse them with recursive descent and Pratt parsing",
    "Build abstract syntax trees, resolve scopes and check types statically",
    "Implement a tree-walking interpreter and an equivalent bytecode compiler and virtual machine",
    "Lower programs to three-address code and control-flow graphs, and optimise them with data-flow analysis",
    "Compare reference counting, mark-and-sweep, copying and generational garbage collection",
  ],
  prerequisites: {
    courses: ["programming-fundamentals", "python-for-beginners"],
    knowledge: [
      "Write Python functions using loops, conditionals, lists, dictionaries and recursion",
      "Read simple JavaScript functions",
      "School algebra, such as evaluating expressions with precedence",
    ],
  },
  resources: [
    {
      title: "Crafting Interpreters",
      url: "https://craftinginterpreters.com/",
      note: "Free book that builds a tree-walking interpreter and a bytecode VM for the Lox language",
    },
    {
      title: "dis: Disassembler for Python bytecode",
      url: "https://docs.python.org/3/library/dis.html",
      note: "Official reference for CPython's bytecode instructions",
    },
    {
      title: "ast: Abstract Syntax Trees",
      url: "https://docs.python.org/3/library/ast.html",
      note: "Python's own parser output, available from the standard library",
    },
    {
      title: "Full Grammar specification (Python docs)",
      url: "https://docs.python.org/3/reference/grammar.html",
      note: "The PEG grammar CPython's parser is generated from",
    },
    {
      title: "Compiler (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Compiler",
      note: "Overview of compiler structure and history",
    },
    {
      title: "Garbage collection (computer science) (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)",
      note: "Survey of tracing and reference-counting collectors",
    },
  ],
  glossary: [
    {
      term: "Lexer",
      definition: "The stage that groups source characters into tokens such as numbers, identifiers and operators.",
    },
    {
      term: "Token",
      definition: "A categorised piece of source text, such as an identifier or an operator, with its position.",
    },
    {
      term: "Regular language",
      definition: "A set of strings that a regular expression, or equivalently a finite automaton, can describe.",
    },
    {
      term: "Finite automaton",
      definition: "A machine with a fixed set of states that reads input one symbol at a time and accepts or rejects it.",
    },
    {
      term: "Context-free grammar",
      definition: "A set of rules that rewrite a nonterminal into a sequence of terminals and nonterminals, used to describe nested syntax.",
    },
    {
      term: "Parser",
      definition: "The stage that checks tokens against a grammar and builds a tree that represents the program's structure.",
    },
    {
      term: "Abstract syntax tree (AST)",
      definition: "A tree that keeps the meaningful structure of a program and drops punctuation and grammar helper rules.",
    },
    {
      term: "Symbol table",
      definition: "A data structure that maps names to information about them, such as their scope and type.",
    },
    {
      term: "Closure",
      definition: "A function value together with the environment it was defined in, so it can use variables from that scope later.",
    },
    {
      term: "Bytecode",
      definition: "A compact list of simple instructions for a virtual machine rather than for a real processor.",
    },
    {
      term: "Virtual machine (VM)",
      definition: "A program that executes bytecode instructions in a loop, keeping its own stack or registers.",
    },
    {
      term: "Three-address code",
      definition: "An intermediate representation where each instruction has at most one operator and three operands, such as t1 = a + b.",
    },
    {
      term: "Control-flow graph (CFG)",
      definition: "A graph whose nodes are basic blocks of straight-line code and whose edges are possible jumps between them.",
    },
    {
      term: "Static single assignment (SSA)",
      definition: "An IR form in which every variable is assigned exactly once, with phi functions where control flow merges.",
    },
    {
      term: "Constant folding",
      definition: "Computing expressions whose operands are known at compile time and replacing them with the result.",
    },
    {
      term: "Liveness",
      definition: "A variable is live at a point if its current value may be read later before being overwritten.",
    },
    {
      term: "Garbage collection",
      definition: "Automatic reclaiming of memory that the program can no longer reach.",
    },
    {
      term: "Just-in-time (JIT) compilation",
      definition: "Compiling code to machine code while the program runs, usually only the parts that run often.",
    },
  ],
  modules: [
    {
      id: "source-to-tokens",
      title: "From source to execution",
      summary: "See the whole compiler pipeline, then build its first stage: tokens described by regular expressions, recognised by finite automata and produced by a hand-written lexer.",
      lessons: [
        {
          id: "source-to-execution",
          title: "From source code to a running program",
          objectives: [
            "Compare ahead-of-time compilers, tree-walking interpreters, bytecode VMs and JIT compilers",
            "Name the stages of a compiler pipeline and what each one produces",
            "Inspect CPython's tree and bytecode with the ast and dis modules",
          ],
          keyTerms: [
            {
              term: "Ahead-of-time (AOT) compiler",
              definition: "A compiler that translates the whole program to machine code before it runs.",
            },
            {
              term: "Bytecode",
              definition: "Compact instructions for a virtual machine, produced by a compiler and executed by a VM loop.",
            },
            {
              term: "Dispatch overhead",
              definition: "The work a VM does per instruction to fetch it, decode it and jump to its handler.",
            },
            {
              term: "Intermediate representation (IR)",
              definition: "A form of the program between the tree and the final code, designed for analysis and optimisation.",
            },
          ],
          exercise: {
            type: "order",
            title: "Put the pipeline in order",
            prompt: "Arrange the stages a bytecode compiler applies to `let total = price * 3 + 2;`, from source text to output.",
            items: [
              "Lexer groups the characters into tokens such as LET, IDENT and NUMBER",
              "Parser checks the tokens against the grammar and builds a tree",
              "Semantic analysis confirms price was declared and the types fit",
              "IR lowering splits the tree into steps such as t1 = price * 3",
              "Code generation emits bytecode instructions for the VM",
            ],
            explain: "Each stage consumes the previous stage's output: characters become tokens, tokens become a tree, the tree is checked for meaning, lowered to simple IR steps, and finally turned into instructions.",
          },
          check: [
            {
              type: "single",
              prompt: "A team's tool compiles each script into compact instructions for an imaginary machine, then runs them with a loop written in C. Which design is this?",
              options: [
                "A bytecode virtual machine",
                "An ahead-of-time native compiler",
                "A tree-walking interpreter",
                "A tracing JIT compiler",
              ],
              answer: 0,
              feedback: [
                "Correct: compiling to instructions for an imaginary machine and running them in a loop is exactly a bytecode VM, as in CPython.",
                "An AOT compiler emits real machine code for the processor, not instructions for an imaginary machine.",
                "A tree-walking interpreter executes the tree directly and never produces a list of instructions.",
                "A JIT compiles hot code to real machine code while running; the scenario never produces machine code.",
              ],
              explain: "Bytecode is the instruction set of a virtual machine; the VM is the loop that executes it.",
            },
            {
              type: "single",
              prompt: "Which statement about CPython is accurate?",
              options: [
                "It runs source text line by line without translating it",
                "It compiles source to bytecode, then a VM loop runs it",
                "It compiles every function to machine code before running",
                "It only compiles code that has run more than once",
              ],
              answer: 1,
              feedback: [
                "CPython always parses and compiles the whole module to bytecode first; you can see the result with dis.",
                "Correct: CPython compiles to bytecode (cached in .pyc files for imported modules) and its VM loop executes it.",
                "That describes an ahead-of-time native compiler; CPython does not produce machine code by default.",
                "That describes a JIT's hot-code threshold. CPython compiles the whole module up front, hot or not.",
              ],
              explain: "CPython is a compiler plus a bytecode VM. 'Interpreted' describes how the bytecode is executed, not the absence of compilation.",
            },
          ],
          takeaways: [
            "AOT compilers, tree-walking interpreters, bytecode VMs and JIT compilers are points on one spectrum, and real systems mix them.",
            "The front end is the same everywhere: lexer, parser, semantic analysis, then IR and code generation.",
            "CPython compiles to bytecode first; the ast and dis modules let you watch its pipeline.",
          ],
          body: `A computer's processor only understands machine code: numbered instructions such as "add these two registers" or "jump to address 4096". Every program you write in Python, JavaScript or C has to be turned into something that drives those instructions. The software that does this is a **language implementation**, and there are four broad designs.

## Four ways to run a program

- An **ahead-of-time (AOT) compiler** translates the whole program to machine code before it runs. GCC and Clang turn a \`.c\` file into an executable. The translation happens once; the user runs the result many times.
- A **tree-walking interpreter** reads the program, builds a tree that represents it, and then walks that tree, carrying out each operation as it meets it. Nothing is translated to machine code.
- A **bytecode virtual machine (VM)** sits in between. A compiler translates the program into **bytecode**, a compact list of simple instructions for an imaginary machine. A loop written in C (the VM) then executes those instructions one at a time. CPython and the Java Virtual Machine work this way.
- A **just-in-time (JIT) compiler** starts like an interpreter or VM, watches which code runs often, and compiles that hot code to machine code while the program is running. V8, the JavaScript engine in Chrome and Node.js, and the HotSpot JVM both do this.

These are not rival species. They are points on a line from "translate everything first" to "translate nothing". Real systems mix them.

## The pipeline

Whatever the design, the front of the system looks much the same. The source text passes through a series of stages, each turning one representation into a more useful one.

\`\`\`text
 source text  "let total = price * 3 + 2;"
      |
      v
 +-----------+   tokens: LET IDENT(total) = IDENT(price) * NUMBER(3) ...
 |  lexer    |
 +-----------+
      |
      v
 +-----------+   tree:   let total
 |  parser   |                 (+ (* price 3) 2)
 +-----------+
      |
      v
 +-----------+   checks: is price declared? are the types right?
 | semantic  |
 | analysis  |
 +-----------+
      |
      v
 +-----------+   simpler instructions, e.g. t1 = price * 3
 |    IR     |                              t2 = t1 + 2
 +-----------+
      |
      v
 +-----------+   bytecode for a VM, or machine code for a CPU
 |  codegen  |
 +-----------+
\`\`\`

1. The **lexer** (or scanner) groups characters into **tokens**: words, numbers and symbols.
2. The **parser** checks the tokens follow the grammar and builds a tree.
3. **Semantic analysis** checks meaning the grammar cannot express, such as "this variable was never declared".
4. An **intermediate representation (IR)** breaks the work into small, uniform steps that are easy to analyse and optimise.
5. **Code generation** produces the final instructions.

An interpreter stops after step 3 and executes the tree directly. A bytecode VM generates bytecode in step 5. An AOT compiler generates machine code.

## The running example: Kite

Throughout this course you will build a complete implementation of a small language called **Kite**. It has integers, booleans, variables, arithmetic, comparisons, \`if\`, \`while\`, functions and \`print\`. By the final project your Kite will have a lexer, a parser, static checks, a tree-walking interpreter and a bytecode compiler with a VM.

\`\`\`text
fn square(n) {
  return n * n;
}
let total = 0;
let i = 1;
while (i <= 3) {
  total = total + square(i);
  i = i + 1;
}
print total;      # prints 14
\`\`\`

## CPython: a compiler inside an "interpreter"

You can watch Python's own pipeline with the standard library. The \`ast\` module exposes the parser's tree:

\`\`\`python
import ast

def show(node, depth=0):
    label = type(node).__name__
    if isinstance(node, ast.Name):
        label += " " + node.id
    elif isinstance(node, ast.Constant):
        label += " " + repr(node.value)
    elif isinstance(node, ast.BinOp):
        label += " " + type(node.op).__name__
    print("  " * depth + label)
    for child in ast.iter_child_nodes(node):
        if not isinstance(child, (ast.expr_context, ast.operator)):
            show(child, depth + 1)

show(ast.parse("total = price * 3 + 2"))
\`\`\`

\`\`\`output
Module
  Assign
    Name total
    BinOp Add
      BinOp Mult
        Name price
        Constant 3
      Constant 2
\`\`\`

Notice that the tree already encodes precedence: the multiplication sits *below* the addition, so it happens first. The \`dis\` module then shows the bytecode the compiler produced:

\`\`\`python
import dis
dis.dis(compile("total = price * 3 + 2", "<demo>", "exec"))
\`\`\`

The exact listing changes between Python versions, so it is not reproduced here. Run it and look for this shape: a \`LOAD_NAME\` for \`price\`, a \`LOAD_CONST\` for \`3\` (Python 3.14 shows \`LOAD_SMALL_INT\` instead), a \`BINARY_OP\` for \`*\` (Python 3.11 and later use one \`BINARY_OP\` instruction for all arithmetic), another constant and \`BINARY_OP\` for \`+\`, and a \`STORE_NAME\` for \`total\`. That is a **stack machine** program, which you will build yourself in Module 4.

The compiler also optimises. Python works out \`60 * 60\` once, at compile time, and stores the answer as a constant:

\`\`\`python
code = compile("seconds = 60 * 60", "<demo>", "exec")
print(3600 in code.co_consts)
\`\`\`

\`\`\`output
True
\`\`\`

:::warning Misconception: "Python is interpreted, so it is never compiled"
CPython always compiles your source to bytecode first. It caches the bytecode of imported modules in \`.pyc\` files inside \`__pycache__\` folders. What it does *not* do (by default) is compile to machine code. "Interpreted" and "compiled" describe stages of an implementation, not properties of a language.
:::

## Worked example

Follow \`let total = price * 3 + 2;\` through a bytecode VM, with \`price\` holding 5.

1. **Lexing** produces 9 tokens: \`let\`, \`total\`, \`=\`, \`price\`, \`*\`, \`3\`, \`+\`, \`2\`, \`;\`.
2. **Parsing** builds \`let total = (+ (* price 3) 2)\`.
3. **Checking** confirms \`price\` was declared earlier.
4. **Compiling** produces six instructions: \`LOAD price\`, \`CONST 3\`, \`BINARY *\`, \`CONST 2\`, \`BINARY +\`, \`DEFINE total\`.
5. **Running** them on a stack:

\`\`\`text
 instruction     stack after
 LOAD price      [5]
 CONST 3         [5, 3]
 BINARY *        [15]
 CONST 2         [15, 2]
 BINARY +        [17]
 DEFINE total    []          total = 17
\`\`\`

Each instruction does one tiny job, which is why a VM loop can execute it quickly.

## Costs and trade-offs

- **AOT compilation** pays a large cost once, before the program runs, and produces fast machine code. The executable only runs on one processor family and operating system.
- **Tree-walking** starts instantly, but every node visit costs a function call and a type check, so it is usually the slowest design.
- **Bytecode VMs** are portable (the same bytecode runs anywhere the VM runs) and faster than tree-walking, but each instruction still pays **dispatch overhead**: the VM must fetch the instruction, decode it and jump to the code that handles it.
- **JIT compilers** reach speeds close to AOT code for hot loops, at the cost of memory, complexity and a **warm-up** period while they gather information.`,
        },
        {
          id: "regular-languages",
          title: "Regular languages: the theory behind tokens",
          objectives: [
            "Describe a token kind as a language built from concatenation, alternation and repetition",
            "Write regular expressions for numbers, identifiers and operators",
            "Explain why nested structure such as balanced brackets is not regular",
          ],
          keyTerms: [
            { term: "Language", definition: "A set of strings over an alphabet, possibly infinite." },
            {
              term: "Regular expression",
              definition: "A finite pattern built from characters with concatenation, alternation and Kleene star.",
            },
            {
              term: "Kleene star",
              definition: "The operator A*, meaning zero or more strings from A joined together.",
            },
            {
              term: "Catastrophic backtracking",
              definition: "Exponential running time in a backtracking regex engine caused by patterns that can match the same text in many ways.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Classify a lexeme with regular expressions",
            prompt: `Write \`token_kind(text)\` using \`re.fullmatch\`. It returns:

- \`"KEYWORD"\` if \`text\` is one of \`let\`, \`fn\`, \`if\`, \`else\`, \`while\`, \`return\`, \`print\`
- \`"IDENT"\` for other identifiers: a letter or underscore followed by letters, digits or underscores
- \`"NUMBER"\` for digits with an optional fraction: \`42\` and \`3.14\` qualify, \`3.\` and \`.5\` do not
- \`"OP"\` for one of \`==\`, \`!=\`, \`<=\`, \`>=\`, \`+\`, \`-\`, \`*\`, \`/\`, \`=\`, \`<\`, \`>\`
- \`None\` for anything else, including the empty string`,
            starter: `import re

def token_kind(text):
    # Use re.fullmatch with one pattern per kind
    return None
`,
            solution: `import re

KEYWORDS = {"let", "fn", "if", "else", "while", "return", "print"}

def token_kind(text):
    if re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", text):
        return "KEYWORD" if text in KEYWORDS else "IDENT"
    if re.fullmatch(r"[0-9]+(\\.[0-9]+)?", text):
        return "NUMBER"
    if re.fullmatch(r"==|!=|<=|>=|[-+*/=<>]", text):
        return "OP"
    return None
`,
            tests: [
              {
                name: "integers and decimals are numbers",
                check: "token_kind(\"42\") == \"NUMBER\" and token_kind(\"3.14\") == \"NUMBER\"",
              },
              {
                name: "a trailing or leading dot is not a number",
                check: "token_kind(\"3.\") is None and token_kind(\".5\") is None",
              },
              {
                name: "keywords are recognised",
                check: "token_kind(\"while\") == \"KEYWORD\" and token_kind(\"let\") == \"KEYWORD\"",
              },
              {
                name: "keyword prefixes are identifiers",
                check: "token_kind(\"letter\") == \"IDENT\" and token_kind(\"_x9\") == \"IDENT\"",
              },
              { name: "an identifier cannot start with a digit", check: "token_kind(\"9lives\") is None" },
              {
                name: "every keyword counts, and ! alone is not an operator",
                check: "token_kind(\"!\") is None and all(token_kind(w) == \"KEYWORD\" for w in [\"fn\", \"if\", \"else\", \"return\", \"print\"])",
              },
              {
                name: "operators, including two-character ones",
                check: "token_kind(\">=\") == \"OP\" and token_kind(\"*\") == \"OP\" and token_kind(\"=>\") is None and token_kind(\"\") is None",
              },
            ],
            hints: [
              "re.fullmatch(pattern, text) succeeds only if the whole string matches, so you need no ^ or $ anchors.",
              "For numbers use [0-9]+ followed by an optional group (\\.[0-9]+)? — the dot must be escaped.",
              "Match the identifier pattern first, then check whether the word is in a keyword set.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which of these sets of strings can no regular expression describe exactly?",
              options: [
                "Words made of letters and digits that start with a letter",
                "Strings of brackets where every ( has a matching )",
                "Decimal numbers with an optional fractional part",
                "Any text that begins with # and runs to a newline",
              ],
              answer: 1,
              feedback: [
                "This is the identifier language, [A-Za-z][A-Za-z0-9]*, which is regular.",
                "Correct: matching brackets needs an unbounded count of open brackets, which no finite automaton can store.",
                "[0-9]+(\\.[0-9]+)? describes it, so it is regular.",
                "#[^\\n]* describes a comment, so it is regular.",
              ],
              explain: "Regular languages are recognised with a fixed, finite memory. Balanced nesting needs a counter that can grow without limit, so it needs a grammar and a parser.",
            },
            {
              type: "scenario",
              scenario: "A tokenizer joins its operator alternatives as `[=<>]|==|<=|>=` and uses Python's re module, which takes the first alternative that matches.",
              prompt: "What tokens does it produce for `a<=b` (ignoring identifiers)?",
              options: ["One token: <=", "Two tokens: < then =", "One error token", "Two tokens: <= then b"],
              answer: 1,
              feedback: [
                "That is what a longest-match lexer would give, but re tries the single-character class first and it succeeds.",
                "Correct: [=<>] matches < first, so the alternative <= is never tried at that position; = is matched next.",
                "Both characters are covered by the character class, so nothing is left unmatched.",
                "b is an identifier, and the operator text is split before the lexer ever reaches it.",
              ],
              explain: "Backtracking engines pick the first successful alternative, not the longest. List longer operators first, or use a longest-match lexer.",
            },
          ],
          takeaways: [
            "Every regular language can be built from characters using concatenation, alternation and the Kleene star.",
            "Token kinds such as numbers, identifiers and operators are regular; nested structure is not.",
            "Python's re picks the first matching alternative and can backtrack exponentially; automata-based engines guarantee linear time.",
          ],
          body: `A lexer has one job: cut a stream of characters into tokens. To build one you need a precise way to say what a number looks like, what an identifier looks like, and so on. That precise language is the theory of **regular languages**, and its everyday notation is the **regular expression**.

## Languages as sets of strings

In this theory, an **alphabet** is a set of characters, and a **language** is a set of strings over that alphabet. The set may be infinite. Kite's integer literals form a language:

\`\`\`text
NUMBER = { "0", "1", ..., "9", "10", "11", ..., "42", ..., "007", ... }
\`\`\`

You cannot list an infinite set, so you need a finite description of it. A regular expression is exactly that.

## Three operations build every regular language

Start from single characters. Then combine languages with three operations:

- **Concatenation**, written \`ab\`: a string from the first language followed by one from the second. \`le\` followed by \`t\` gives \`let\`.
- **Alternation**, written \`a|b\`: a string from either language. \`if|else\` matches \`if\` and \`else\`.
- **Kleene star**, written \`a*\`: zero or more strings from the language, joined together. \`(ab)*\` matches the empty string, \`ab\`, \`abab\` and so on.

Everything else in regex syntax is shorthand. \`a+\` means \`aa*\` (one or more). \`a?\` means "a or the empty string". \`[0-9]\` means \`0|1|2|...|9\`. A language is **regular** exactly when some regular expression describes it.

Kite's tokens are all regular:

\`\`\`text
 token     regular expression             examples
 NUMBER    [0-9]+                         0  42  2026
 IDENT     [A-Za-z_][A-Za-z0-9_]*         x  total  _tmp2
 OP        ==|!=|<=|>=|[-+*/%=<>(){},;]   <=  *  {
 SKIP      [ \\t\\n]+|#[^\\n]*               spaces, comments
\`\`\`

## A regex-driven tokenizer

Python's \`re\` module can turn this table into a working tokenizer. Each token kind becomes a **named group**, the groups are joined with \`|\`, and \`re.finditer\` walks along the text.

\`\`\`python
import re

TOKEN_SPEC = [
    ("NUMBER", r"[0-9]+"),
    ("IDENT",  r"[A-Za-z_][A-Za-z0-9_]*"),
    ("OP",     r"==|!=|<=|>=|[-+*/%=<>(){},;]"),
    ("SKIP",   r"[ \\t\\n]+|#[^\\n]*"),
    ("ERROR",  r"."),
]
MASTER = re.compile("|".join(f"(?P<{name}>{pat})" for name, pat in TOKEN_SPEC))
KEYWORDS = {"let", "fn", "if", "else", "while", "return", "print", "true", "false"}

def tokenize(text):
    tokens = []
    for m in MASTER.finditer(text):
        kind, value = m.lastgroup, m.group()
        if kind == "SKIP":
            continue
        if kind == "IDENT" and value in KEYWORDS:
            kind = value.upper()
        tokens.append((kind, value))
    return tokens

for tok in tokenize("while (count >= 10) total = total+1;"):
    print(tok)
\`\`\`

\`\`\`output
('WHILE', 'while')
('OP', '(')
('IDENT', 'count')
('OP', '>=')
('NUMBER', '10')
('OP', ')')
('IDENT', 'total')
('OP', '=')
('IDENT', 'total')
('OP', '+')
('NUMBER', '1')
('OP', ';')
\`\`\`

Two design choices matter here. Keywords are matched as identifiers and then looked up in a set, which keeps the pattern small. And the \`ERROR\` group catches any single character nothing else matched, so bad input produces a visible token instead of being silently skipped.

## Worked example

Trace the tokenizer over the first characters of \`while (count >= 10)\`.

1. Position 0. \`NUMBER\` fails on \`w\`. \`IDENT\` matches \`while\` (5 characters). It is in \`KEYWORDS\`, so the token becomes \`('WHILE', 'while')\`.
2. Position 5 is a space. \`SKIP\` matches 1 character and nothing is emitted.
3. Position 6. \`OP\` matches \`(\`.
4. Position 7. \`IDENT\` matches \`count\`.
5. Position 13. \`OP\` is tried with its alternatives in order: \`==\` fails, \`!=\` fails, \`<=\` fails, \`>=\` succeeds. The token is \`>=\`, two characters.
6. Position 16. \`NUMBER\` matches \`10\`.

Step 5 hides a trap. Python's \`re\` tries alternatives **left to right and takes the first that succeeds**, not the longest. If the pattern were \`[-+*/%=<>(){},;]|>=\`, the single \`>\` would win and \`>=\` would come out as two tokens, \`>\` and \`=\`. Listing longer operators first fixes it. Hand-written lexers solve the same problem with the "longest match" rule you will meet in Lesson 4.

## What regular expressions cannot do

Regular languages have a hard limit: they cannot count without bound. No regular expression matches exactly the strings of balanced parentheses, such as \`(())\` and \`()(())\`, but not \`(()\`. To check balance you must remember how many brackets are open, and that number can grow without limit. A regular expression (and the finite automaton behind it, Lesson 3) only has a fixed, finite amount of memory.

:::warning Misconception: "A clever enough regex can parse a whole program"
Nested structure, such as brackets inside brackets or \`if\` inside \`while\` inside a function, is not regular. That is why compilers use two stages: regular expressions for tokens, and a grammar with a parser (Module 2) for structure. Some regex libraries add extensions such as backreferences that go beyond regular languages, but they are still the wrong tool for nesting.
:::

## Costs and trade-offs

Regular languages give a strong guarantee: a matcher built as a finite automaton reads each character once, so matching takes **O(n)** time for n characters. Not every regex engine is built that way.

- **Backtracking engines**, including Python's \`re\` and the engine in JavaScript, try one alternative, and on failure go back and try another. They support handy extras such as backreferences, but a pattern like \`(a+)+b\` against a long run of \`a\` characters with no \`b\` can take time exponential in the input length. This is called **catastrophic backtracking**, and it has caused real outages when user input reached a vulnerable pattern.
- **Automata-based engines**, such as Google's RE2 and Rust's \`regex\` crate, guarantee linear time but drop the features that need backtracking.

Lexer generators such as \`lex\` and \`flex\` take one regular expression per token kind and produce a lexer built on a finite automaton, so they get the linear-time guarantee. The trade-off is flexibility: some tokens, such as nested comments, need extra hand-written code.`,
        },
        {
          id: "finite-automata",
          title: "Finite automata: DFAs, NFAs and simulation",
          objectives: [
            "Trace a DFA over an input and decide whether it accepts",
            "Explain how Thompson's construction and the subset construction connect regexes, NFAs and DFAs",
            "Implement table-driven DFA simulation and state its cost",
          ],
          keyTerms: [
            {
              term: "DFA",
              definition: "Deterministic finite automaton: exactly one next state for every state and input symbol.",
            },
            {
              term: "NFA",
              definition: "Nondeterministic finite automaton: may have several next states and epsilon moves; accepts if any path accepts.",
            },
            {
              term: "Thompson's construction",
              definition: "A method that builds an NFA from a regex by gluing small fragments with epsilon transitions.",
            },
            {
              term: "Subset construction",
              definition: "A method that converts an NFA to a DFA whose states are sets of NFA states.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Simulate a DFA",
            prompt: `Write \`runDfa(dfa, text)\` that returns \`true\` if the DFA accepts \`text\`, otherwise \`false\`.

- \`dfa.start\` is the start state, \`dfa.accept\` is an array of accepting states.
- \`dfa.delta[state][cls]\` is the next state, where \`cls = classOf(ch)\` is \`"digit"\`, \`"dot"\` or \`"other"\`.
- A missing transition means reject immediately.

\`NUMBER_DFA\` (already defined) recognises numbers with an optional fraction, such as \`42\` and \`3.14\`.`,
            starter: `function classOf(ch) {
  if (ch >= "0" && ch <= "9") return "digit";
  return ch === "." ? "dot" : "other";
}

const NUMBER_DFA = {
  start: "S0",
  accept: ["S1", "S3"],
  delta: { S0: { digit: "S1" }, S1: { digit: "S1", dot: "S2" }, S2: { digit: "S3" }, S3: { digit: "S3" } },
};

function runDfa(dfa, text) {
  // Start in dfa.start and follow one transition per character
  return false;
}
`,
            solution: `function classOf(ch) {
  if (ch >= "0" && ch <= "9") return "digit";
  return ch === "." ? "dot" : "other";
}

const NUMBER_DFA = {
  start: "S0",
  accept: ["S1", "S3"],
  delta: { S0: { digit: "S1" }, S1: { digit: "S1", dot: "S2" }, S2: { digit: "S3" }, S3: { digit: "S3" } },
};

function runDfa(dfa, text) {
  let state = dfa.start;
  for (const ch of text) {
    const moves = dfa.delta[state] || {};
    const next = moves[classOf(ch)];
    if (next === undefined) return false;
    state = next;
  }
  return dfa.accept.includes(state);
}
`,
            tests: [
              { name: "accepts an integer", check: "runDfa(NUMBER_DFA, \"42\") === true" },
              { name: "accepts a decimal", check: "runDfa(NUMBER_DFA, \"3.14\") === true" },
              { name: "rejects a trailing dot", check: "runDfa(NUMBER_DFA, \"3.\") === false" },
              {
                name: "rejects a leading dot and a second dot",
                check: "runDfa(NUMBER_DFA, \".5\") === false && runDfa(NUMBER_DFA, \"1.2.3\") === false",
              },
              { name: "rejects the empty string", check: "runDfa(NUMBER_DFA, \"\") === false" },
              {
                name: "works for another DFA",
                check: "runDfa({ start: \"A\", accept: [\"A\"], delta: { A: { dot: \"B\" }, B: { dot: \"A\" } } }, \"....\") === true && runDfa({ start: \"A\", accept: [\"A\"], delta: { A: { dot: \"B\" }, B: { dot: \"A\" } } }, \"...\") === false",
              },
            ],
            hints: [
              "Keep a variable state, starting at dfa.start.",
              "For each character, look up dfa.delta[state][classOf(ch)]. If it is undefined, return false straight away.",
              "After the loop, accept only if the final state is in dfa.accept. The empty string never leaves the start state.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A DFA has 20 states and reads a 5,000-character input. How many transitions does it follow at most?",
              options: ["5,000", "100,000", "20", "2 to the power 20"],
              answer: 0,
              feedback: [
                "Correct: a DFA follows exactly one transition per character, whatever its number of states.",
                "That multiplies states by characters, which is closer to the cost of simulating an NFA, not a DFA.",
                "The number of states limits the table size, not the number of steps taken.",
                "That is the worst-case number of DFA states from a subset construction, not a step count.",
              ],
              explain: "DFA simulation is O(n): one table lookup per input character.",
            },
            {
              type: "single",
              prompt: "Why do regex tools often build an NFA first instead of a DFA directly?",
              options: [
                "NFAs can recognise some languages that no DFA is able to recognise",
                "An NFA is quick to build and stays linear in the regex size",
                "An NFA always runs faster than the equivalent DFA",
                "DFAs cannot represent the Kleene star operator",
              ],
              answer: 1,
              feedback: [
                "Both recognise exactly the regular languages; the subset construction converts any NFA to a DFA.",
                "Correct: Thompson's construction adds at most two states per regex symbol, while a DFA can need exponentially many states.",
                "NFA simulation tracks a set of states per character, so it is usually slower per character than a DFA.",
                "A DFA handles repetition with a loop back to an earlier state, as the number DFA does for digits.",
              ],
              explain: "The trade-off is size versus speed: NFAs are compact and quick to build, DFAs are fast to run but can blow up in size.",
            },
          ],
          takeaways: [
            "A DFA is a transition table; simulating it costs one lookup per character, O(n) time.",
            "Thompson's construction turns a regex into an NFA of linear size; the subset construction turns an NFA into a DFA.",
            "The subset construction can create up to 2^m states, so real engines build DFA states lazily or ahead of time for small patterns.",
          ],
          body: `A regular expression describes a set of strings. To *recognise* those strings in a program you need a machine that reads characters one at a time. That machine is a **finite automaton**, and it is what lexer generators and fast regex engines actually run.

## Deterministic finite automata

A **deterministic finite automaton (DFA)** has:

- a finite set of **states**, one of which is the **start state**;
- some states marked **accepting**;
- a **transition function**: for each state and each input character, exactly one next state (or none, meaning "reject").

The machine starts in the start state, follows one transition per character, and accepts if it ends in an accepting state. Here is a DFA for numbers with an optional fraction, the regex \`[0-9]+(\\.[0-9]+)?\`:

\`\`\`text
          digit           "."           digit
  --> (S0) -----> ((S1)) -----> (S2) -----> ((S3))
                   |  ^                      |  ^
                   +--+ digit                +--+ digit

 (S) = state   ((S)) = accepting state   no arrow = reject
 S0 start, S1 integer part, S2 just read ".", S3 fraction part
\`\`\`

The whole machine fits in a table, so the simulation is a loop with one lookup per character:

\`\`\`python
DELTA = {
    ("S0", "digit"): "S1",
    ("S1", "digit"): "S1",
    ("S1", "dot"): "S2",
    ("S2", "digit"): "S3",
    ("S3", "digit"): "S3",
}
ACCEPTING = {"S1", "S3"}

def char_class(ch):
    if ch in "0123456789":
        return "digit"
    return "dot" if ch == "." else "other"

def accepts(text, trace=False):
    state = "S0"
    for ch in text:
        nxt = DELTA.get((state, char_class(ch)))
        if trace:
            print(f"  {state} --{ch}--> {nxt}")
        if nxt is None:
            return False
        state = nxt
    return state in ACCEPTING

print("3.14:", accepts("3.14", trace=True))
for s in ["42", "3.", ".5", "1.2.3"]:
    print(s, accepts(s))
\`\`\`

\`\`\`output
  S0 --3--> S1
  S1 --.--> S2
  S2 --1--> S3
  S3 --4--> S3
3.14: True
42 True
3. False
.5 False
1.2.3 False
\`\`\`

## Worked example

Trace \`3.14\` by hand using the table.

1. Start in S0. Read \`3\`, a digit: S0 goes to S1.
2. Read \`.\`: S1 goes to S2.
3. Read \`1\`: S2 goes to S3.
4. Read \`4\`: S3 stays in S3.
5. Input ends in S3, which is accepting, so \`3.14\` is a number.

Now \`3.\`: after \`3\` the machine is in S1, after \`.\` in S2. The input ends in S2, which is not accepting, so \`3.\` is rejected. And \`1.2.3\` fails at the second dot, because S3 has no transition on \`dot\`. Each character costs one table lookup, so a 1,000-character input costs 1,000 lookups however complicated the pattern was.

A lexer uses a DFA slightly differently from a yes-or-no matcher. It does not stop at the first accepting state. It keeps reading while transitions exist, remembers the **last** position where the machine was in an accepting state, and when it gets stuck it emits the token up to that position. On \`3.x\`, the DFA accepts after \`3\`, moves to S2 on the dot, then gets stuck on \`x\`. The lexer emits the number \`3\` and restarts at the dot. This is the longest-match rule you will implement by hand in Lesson 4.

## Nondeterministic automata and Thompson's construction

Writing DFAs by hand is fiddly. A **nondeterministic finite automaton (NFA)** relaxes two rules: a state may have several transitions on the same character, and it may have **ε-transitions** (epsilon moves) that change state without reading anything. An NFA accepts if *any* path through it ends in an accepting state.

NFAs are easy to build mechanically from a regex. **Thompson's construction** turns each piece of a regex into a small NFA fragment with one entry and one exit, and glues fragments together with ε-moves:

\`\`\`text
 a        :  (in) --a--> (out)
 AB       :  (in) [ A ] --ε--> [ B ] (out)
 A|B      :  (in) --ε--> [ A ] --ε--> (out)
                 --ε--> [ B ] --ε-->
 A*       :  (in) --ε--> [ A ] --ε--> (out),  plus  ε back-edge
              from A's exit to A's entry, and ε from (in) to (out)
\`\`\`

Each regex symbol or operator adds at most two states, so the NFA has O(m) states for a regex of length m.

To simulate an NFA you track the **set** of states it could be in. The **subset construction** goes one step further: it precomputes every reachable set and makes each set one DFA state. This program builds the DFA for \`(a|b)*ab\` (strings of a and b ending in \`ab\`) from a three-state NFA:

\`\`\`python
# NFA for (a|b)*ab: state 0 loops on a and b, guesses the final "ab"
NFA = {(0, "a"): {0, 1}, (0, "b"): {0}, (1, "b"): {2}}
NFA_ACCEPT = {2}

start = frozenset({0})
dfa, todo = {}, [start]
while todo:
    current = todo.pop()
    if current in dfa:
        continue
    dfa[current] = {}
    for ch in "ab":
        nxt = frozenset(s for q in current for s in NFA.get((q, ch), set()))
        dfa[current][ch] = nxt
        todo.append(nxt)

for state, moves in sorted(dfa.items(), key=lambda kv: sorted(kv[0])):
    mark = "accept" if state & NFA_ACCEPT else ""
    print(sorted(state), {ch: sorted(t) for ch, t in moves.items()}, mark)
\`\`\`

\`\`\`output
[0] {'a': [0, 1], 'b': [0]} 
[0, 1] {'a': [0, 1], 'b': [0, 2]} 
[0, 2] {'a': [0, 1], 'b': [0]} accept
\`\`\`

Three DFA states came out. Here the result is small, but the worst case is not.

## Costs and trade-offs

- **DFA simulation**: O(n) time for n characters and O(1) extra memory. The table costs states x alphabet entries; 50 states over 128 ASCII characters is 6,400 entries.
- **NFA simulation**: no table blow-up, but each character may update up to m states, so O(n x m) time.
- **Subset construction** can produce up to 2^m DFA states from an m-state NFA. The language "the 10th character from the end is \`a\`" needs only about 11 NFA states, yet any DFA for it needs 2^10 = 1,024 states, because it must remember the last 10 characters.

Real tools pick a point on this trade-off. Lexer generators such as \`flex\` build the DFA ahead of time, since token patterns are small and fixed. RE2 builds DFA states lazily, only for the sets it actually meets, and caches them.

:::warning Misconception: "NFAs can recognise more languages than DFAs"
The subset construction converts any NFA into an equivalent DFA, so both recognise exactly the regular languages. Nondeterminism buys a smaller, easier-to-build machine, not extra power.
:::`,
        },
        {
          id: "hand-written-lexer",
          title: "Writing a lexer by hand",
          objectives: [
            "Write a single-pass lexer that records each token's kind, text, line and column",
            "Apply the maximal munch rule to operators, keywords and identifiers",
            "Report invalid characters with positions without stopping the lexer",
          ],
          keyTerms: [
            { term: "Lexeme", definition: "The exact source characters that make up one token." },
            {
              term: "Maximal munch",
              definition: "The rule that a lexer always takes the longest token that can start at the current position.",
            },
            {
              term: "Sentinel token",
              definition: "A special token such as EOF that marks the end of input so the parser never reads past the list.",
            },
            {
              term: "Keyword",
              definition: "A reserved word such as while that looks like an identifier but has its own token kind.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Lex Kite with maximal munch",
            prompt: `Write \`lex(src)\` that returns a list of \`(kind, text)\` tuples for Kite source. No \`EOF\` token is needed.

- Digits \`0\` to \`9\` form \`("NUMBER", text)\`.
- Words (a letter or \`_\`, then letters, digits or \`_\`; letters are \`a\` to \`z\` and \`A\` to \`Z\`) form \`("IDENT", word)\`, unless the word is a keyword in \`KEYWORDS\`, which gives \`(word.upper(), word)\`.
- \`==\`, \`!=\`, \`<=\`, \`>=\` are single tokens; their kind is the operator text. Any other character in \`ONE_CHAR\` is a one-character token the same way.
- Skip spaces, tabs, newlines and comments from \`#\` to the end of the line.
- Any other character becomes \`("ERROR", ch)\`, and lexing continues.`,
            starter: `KEYWORDS = {"let", "fn", "if", "else", "while", "return", "print", "true", "false"}
TWO_CHAR = {"==", "!=", "<=", ">="}
ONE_CHAR = set("+-*/%(){},;=<>")

def lex(src):
    tokens = []
    # Walk through src with an index i
    return tokens
`,
            solution: `KEYWORDS = {"let", "fn", "if", "else", "while", "return", "print", "true", "false"}
TWO_CHAR = {"==", "!=", "<=", ">="}
ONE_CHAR = set("+-*/%(){},;=<>")
DIGITS = set("0123456789")
LETTERS = set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_")

def lex(src):
    tokens, i = [], 0
    while i < len(src):
        ch = src[i]
        if ch in " \\t\\r\\n":
            i += 1
        elif ch == "#":
            while i < len(src) and src[i] != "\\n":
                i += 1
        elif ch in DIGITS:
            j = i
            while j < len(src) and src[j] in DIGITS:
                j += 1
            tokens.append(("NUMBER", src[i:j]))
            i = j
        elif ch in LETTERS:
            j = i
            while j < len(src) and (src[j] in LETTERS or src[j] in DIGITS):
                j += 1
            word = src[i:j]
            tokens.append((word.upper(), word) if word in KEYWORDS else ("IDENT", word))
            i = j
        elif src[i:i + 2] in TWO_CHAR:
            tokens.append((src[i:i + 2], src[i:i + 2]))
            i += 2
        elif ch in ONE_CHAR:
            tokens.append((ch, ch))
            i += 1
        else:
            tokens.append(("ERROR", ch))
            i += 1
    return tokens
`,
            tests: [
              {
                name: "two-character operators win (maximal munch)",
                check: "lex(\"x<=10\") == [(\"IDENT\", \"x\"), (\"<=\", \"<=\"), (\"NUMBER\", \"10\")]",
              },
              {
                name: "keywords and keyword prefixes",
                check: "lex(\"let letter\") == [(\"LET\", \"let\"), (\"IDENT\", \"letter\")]",
              },
              {
                name: "== and = are different tokens",
                check: "lex(\"a = b == c;\") == [(\"IDENT\", \"a\"), (\"=\", \"=\"), (\"IDENT\", \"b\"), (\"==\", \"==\"), (\"IDENT\", \"c\"), (\";\", \";\")]",
              },
              {
                name: "comments and newlines are skipped",
                check: "lex(\"x # note\\ny\") == [(\"IDENT\", \"x\"), (\"IDENT\", \"y\")]",
              },
              {
                name: "bad characters become ERROR tokens",
                check: "lex(\"a @ 7\") == [(\"IDENT\", \"a\"), (\"ERROR\", \"@\"), (\"NUMBER\", \"7\")]",
              },
              {
                name: "other letters and digits are ERROR tokens",
                check: "lex(\"x² é\") == [(\"IDENT\", \"x\"), (\"ERROR\", \"²\"), (\"ERROR\", \"é\")]",
              },
              {
                name: "digits and underscores in names, tabs, and !=",
                check: "lex(\"_x2\\t!= y_1\") == [(\"IDENT\", \"_x2\"), (\"!=\", \"!=\"), (\"IDENT\", \"y_1\")]",
              },
              {
                name: "operators without spaces around them",
                check: "lex(\"a>=1\") == [(\"IDENT\", \"a\"), (\">=\", \">=\"), (\"NUMBER\", \"1\")]",
              },
              { name: "empty input gives no tokens", check: "lex(\"\") == []" },
            ],
            hints: [
              "Use while i < len(src) and decide what to do from src[i]. Every branch must move i forward, or the loop never ends.",
              "For numbers and words, use an inner index j that runs to the end of the token, then slice src[i:j].",
              "Check src[i:i + 2] in TWO_CHAR before checking single characters, so <= is not split into < and =.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A lexer applies maximal munch. How does it split the Kite text `x===y`?",
              options: ["x, ==, =, y", "x, =, ==, y", "x, ===, y", "x, =, =, =, y"],
              answer: 0,
              feedback: [
                "Correct: at the first = the longest token is ==; then only one = remains before y.",
                "Maximal munch takes the longest token at the current position, so the first two = characters form == first.",
                "Kite has no === operator, so the longest valid token at that position is ==.",
                "Single = tokens would only appear if the lexer never looked one character ahead.",
              ],
              explain: "Maximal munch is greedy from left to right: it never reconsiders an earlier choice to make a later token longer.",
            },
            {
              type: "scenario",
              scenario: "A learner's Kite lexer accepts `let x = 1 print x;` without any complaint, and they think the lexer is broken.",
              prompt: "What is the best explanation?",
              options: [
                "The lexer should have rejected the missing semicolon",
                "The lexer is fine; the missing ; is a grammar error for the parser",
                "The keyword print was read as an identifier by mistake",
                "Whitespace between 1 and print should be an error token",
              ],
              answer: 1,
              feedback: [
                "The lexer only knows token shapes, not which token must follow which, so it cannot know a ; is required.",
                "Correct: every character forms a valid token. Only the parser knows a let statement must end with ;.",
                "print is in the keyword set and becomes a PRINT token; that part is working.",
                "Whitespace separates tokens and is skipped; it is never an error in Kite.",
              ],
              explain: "Lexers find character-level problems; order and structure errors belong to the parser.",
            },
          ],
          takeaways: [
            "A hand-written lexer is one loop that decides from the current character which token starts there.",
            "Maximal munch takes the longest possible token, which is why <= and letter lex as single tokens.",
            "Positions on every token make precise error messages cheap; the lexer finds only character-level errors.",
          ],
          body: `Regex tables and lexer generators work, but many production compilers write the lexer by hand. Clang's lexer is hand-written C++, and Go's compiler has a hand-written scanner. A hand-written lexer is a short loop, it is easy to give precise error messages, and it handles awkward cases without fighting a tool. In this lesson you write Kite's.

## What a token carries

A token is more than its text. The parser and the error messages need to know what kind of token it is and where it came from:

\`\`\`text
 Token(kind="IDENT", text="total", line=3, col=5)
        |             |            |       |
        |             |            +-------+-- position, for errors
        |             +-- the exact characters (the "lexeme")
        +-- category the parser cares about
\`\`\`

Kite's kinds are \`NUMBER\`, \`IDENT\`, one kind per keyword (\`LET\`, \`WHILE\`, ...), one kind per operator (\`+\`, \`<=\`, ...), \`ERROR\` for characters that fit nothing, and \`EOF\`, a sentinel that marks the end so the parser never runs off the list.

## The main loop

The lexer keeps an index into the source and looks at the current character to decide what kind of token starts there:

\`\`\`python
import string
from collections import namedtuple

Token = namedtuple("Token", "kind text line col")
KEYWORDS = {"let", "fn", "if", "else", "while", "return", "print", "true", "false"}
TWO_CHAR = {"==", "!=", "<=", ">="}
ONE_CHAR = set("+-*/%(){},;=<>")
DIGITS = set("0123456789")
LETTERS = set(string.ascii_letters + "_")

def lex(src):
    tokens, i, line, line_start = [], 0, 1, 0
    while i < len(src):
        ch, col = src[i], i - line_start + 1
        if ch == "\\n":
            line, line_start, i = line + 1, i + 1, i + 1
        elif ch in " \\t\\r":
            i += 1
        elif ch == "#":                       # comment: skip to end of line
            while i < len(src) and src[i] != "\\n":
                i += 1
        elif ch in DIGITS:
            j = i
            while j < len(src) and src[j] in DIGITS:
                j += 1
            tokens.append(Token("NUMBER", src[i:j], line, col))
            i = j
        elif ch in LETTERS:
            j = i
            while j < len(src) and (src[j] in LETTERS or src[j] in DIGITS):
                j += 1
            word = src[i:j]
            kind = word.upper() if word in KEYWORDS else "IDENT"
            tokens.append(Token(kind, word, line, col))
            i = j
        elif src[i:i + 2] in TWO_CHAR:        # maximal munch: try 2 chars first
            tokens.append(Token(src[i:i + 2], src[i:i + 2], line, col))
            i += 2
        elif ch in ONE_CHAR:
            tokens.append(Token(ch, ch, line, col))
            i += 1
        else:
            tokens.append(Token("ERROR", ch, line, col))
            i += 1
    tokens.append(Token("EOF", "", line, i - line_start + 1))
    return tokens

for t in lex("if (x<=10) { y = x; }  # done\\nprint y;"):
    print(t.line, t.col, t.kind, repr(t.text))
\`\`\`

\`\`\`output
1 1 IF 'if'
1 4 ( '('
1 5 IDENT 'x'
1 6 <= '<='
1 8 NUMBER '10'
1 10 ) ')'
1 12 { '{'
1 14 IDENT 'y'
1 16 = '='
1 18 IDENT 'x'
1 19 ; ';'
1 21 } '}'
2 1 PRINT 'print'
2 7 IDENT 'y'
2 8 ; ';'
2 9 EOF ''
\`\`\`

The digit and letter sets are written out because Python's \`str.isdigit()\` also accepts characters such as \`²\`, which \`int()\` cannot convert.

## Maximal munch

When two tokens could start at the same place, the lexer takes the **longest** one. This rule is called **maximal munch**. It explains three behaviours in the output above and in every mainstream language:

- \`<=\` is one token, not \`<\` followed by \`=\`, because the two-character check runs first.
- \`letter\` is an identifier, not the keyword \`let\` followed by \`ter\`, because the identifier loop keeps going while letters continue, and only *then* checks the keyword set.
- \`x==1\` lexes as \`x\`, \`==\`, \`1\`, even without spaces.

Maximal munch is simple and predictable, but it is greedy and never reconsiders. A well-known consequence: before C++11, the closing \`>>\` in \`vector<vector<int>>\` was lexed as the right-shift operator, so programmers had to write \`> >\` with a space. The C++11 standard added a special rule to the parser to split it.

## Worked example

Lex \`if (x<=10)\` step by step. Positions count from column 1.

1. Column 1, \`i\`: a letter. The identifier loop consumes \`if\` and stops at the space. \`if\` is a keyword: token \`IF\` at 1:1.
2. Column 3, a space: skipped.
3. Column 4, \`(\`: the two-character check sees \`(x\`, which is not an operator; the single-character check succeeds. Token \`(\` at 1:4.
4. Column 5, \`x\`: identifier \`x\` at 1:5. The loop stops at \`<\`, which is not a letter or digit.
5. Column 6: the two-character check sees \`<=\` and succeeds. Token \`<=\` at 1:6. The index jumps by 2.
6. Column 8, \`1\`: the number loop consumes \`10\`. Token \`NUMBER\` at 1:8.
7. Column 10, \`)\`: token \`)\` at 1:10.

Ten characters of input became six tokens, and every token knows its exact position.

## Errors and positions

A lexer sees only characters, so the only errors it can find are characters that start no token, such as \`@\` in Kite, or an unterminated string in languages that have strings. Emitting an \`ERROR\` token instead of crashing lets the parser report it with its line and column and continue, so one stray character does not hide every later mistake. Tracking \`line_start\` costs one subtraction per token, which is far cheaper than recounting from the start of the file when an error happens.

:::warning Misconception: "The lexer should catch a missing semicolon"
The lexer does not know the grammar. \`let x = 1 print x;\` lexes perfectly into valid tokens. Only the parser, which knows a \`let\` statement must end with \`;\`, can spot that the semicolon is missing.
:::

## Costs and trade-offs

The lexer is a single pass: every character is examined a small constant number of times, so lexing is **O(n)** in the length of the source. This matters because the lexer touches every byte of every file, often making it one of the busiest parts of a compiler front end.

There are two ways to deliver tokens:

- **Eager**, as above: build the whole list first. Simple, and the parser can look ahead any distance, but it holds every token in memory at once.
- **On demand**: the parser calls \`next_token()\` when it needs one. Memory use stays small even for huge files, but lookahead must be buffered by hand.

The hand-written lexer costs more code than a regex table, but you control every detail: error messages, positions, and special cases such as nested comments, which no single regular expression can describe.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Your editor highlights code as you type, and a user pastes a 2 MB file. You must choose between a DFA-based token matcher and a backtracking regex engine with backreferences.",
            prompt: "Which choice is safest, and why?",
            options: [
              "The backtracking engine, because backreferences make it faster",
              "The DFA, because its time per character is fixed by design",
              "The backtracking engine, because it never revisits characters",
              "Either; both always run in time proportional to the input",
            ],
            answer: 1,
            feedback: [
              "Backreferences add power, not speed, and backtracking can take exponential time on some patterns.",
              "Correct: a DFA does one lookup per character, so a 2 MB file costs about 2 million steps whatever the patterns are.",
              "Backtracking means exactly revisiting characters after a failed alternative.",
              "Only automata-based matching guarantees linear time; backtracking engines can be exponential.",
            ],
            explain: "Automata give an O(n) guarantee. Backtracking engines trade that guarantee for extra features.",
          },
          {
            type: "multi",
            prompt: "Which statements about finite automata are true? Select all that apply.",
            options: [
              "Every NFA has an equivalent DFA",
              "A DFA can recognise balanced parentheses of any depth",
              "Thompson's construction builds a DFA directly",
              "The subset construction can need exponentially many states",
              "An NFA can recognise some non-regular languages",
            ],
            answers: [0, 3],
            feedback: [
              "True: the subset construction produces one.",
              "False: that needs unbounded memory, and a DFA has a fixed number of states.",
              "False: it builds an NFA with ε-moves; the subset construction then turns that into a DFA.",
              "True: up to 2^m DFA states for an m-state NFA.",
              "False: NFAs recognise exactly the regular languages, the same as DFAs.",
            ],
            explain: "NFAs and DFAs have the same power; they differ in size and simulation cost.",
          },
          {
            type: "fill",
            prompt: "The language 'the 6th character from the end is a', over the alphabet {a, b}, needs a DFA with at least ____ states.",
            accept: ["64", "2^6", "2**6"],
            explain: "A DFA must remember the last 6 characters, giving 2^6 = 64 distinct states, while an NFA needs only 7.",
          },
          {
            type: "code",
            language: "python",
            prompt: "The helper `char_class` returns the class of one character. Complete the DFA simulation loop so it looks up the next state.",
            code: `def accepts(text):
    state = "S0"
    for ch in text:
        state = DELTA.get((state, ____))
        if state is None:
            return False
    return state in ACCEPTING`,
            accept: ["char_class(ch)"],
            explain: "The transition table is keyed by (state, class of the character), so the lookup needs char_class(ch).",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This lexer splits the identifier `x2` into two tokens, `x` and `2`. Click the faulty line.",
            code: `def lex_word(src, i):
    j = i
    while j < len(src) and src[j].isalpha():
        j += 1
    word = src[i:j]
    kind = word.upper() if word in KEYWORDS else "IDENT"
    return (kind, word), j`,
            answerLine: 3,
            fix: "    while j < len(src) and (src[j].isalnum() or src[j] == \"_\"):",
            explain: "After the first character, identifiers may also contain digits and underscores, so the inner loop must accept them.",
          },
          {
            type: "order",
            prompt: "Order these steps to turn the regex for a token into the matcher a lexer generator ships.",
            items: [
              "Write a regular expression for each token kind",
              "Build an NFA from each regex with Thompson's construction",
              "Combine the NFAs and apply the subset construction",
              "Store the resulting DFA as a transition table",
              "Run the table over the input, one lookup per character",
            ],
            explain: "Lexer generators such as flex go regex, NFA, DFA, table, then simulate the table at run time.",
          },
        ],
      },
    },
    {
      id: "syntax-and-parsing",
      title: "Syntax: grammars and parsers",
      summary: "Describe nested syntax with context-free grammars, remove ambiguity with precedence and associativity, and parse with recursive descent, shift-reduce and Pratt parsers.",
      lessons: [
        {
          id: "context-free-grammars",
          title: "Context-free grammars, BNF and parse trees",
          objectives: [
            "Identify the terminals, nonterminals, productions and start symbol of a grammar",
            "Read and write grammar rules in BNF and EBNF",
            "Carry out a leftmost derivation and draw the matching parse tree",
          ],
          keyTerms: [
            { term: "Terminal", definition: "A grammar symbol that is a token kind and is never rewritten." },
            {
              term: "Nonterminal",
              definition: "A grammar symbol that names a structure and is rewritten by productions.",
            },
            {
              term: "Production",
              definition: "A rule saying a nonterminal can be replaced by a sequence of symbols.",
            },
            {
              term: "Derivation",
              definition: "A sequence of rule applications that turns the start symbol into a string of terminals.",
            },
            {
              term: "Parse tree",
              definition: "A tree recording which rule produced each part of the input, with tokens at the leaves.",
            },
          ],
          exercise: {
            type: "match",
            title: "Read grammar notation",
            prompt: "Match each piece of grammar notation with its meaning.",
            pairs: [
              ["::=", "Is defined as; separates a rule's left side from its right side"],
              ["a | b", "Either a or b: two alternatives"],
              ["{ x }", "Zero or more repetitions of x (EBNF)"],
              ["[ x ]", "x is optional: zero or one occurrence (EBNF)"],
              ["\"while\"", "A terminal: the literal token text"],
              ["expr", "A nonterminal: a named structure with its own rules"],
            ],
            explain: "BNF provides ::= and |; EBNF adds braces for repetition and square brackets for optional parts. Quoted text is a terminal, and bare names are nonterminals.",
          },
          check: [
            {
              type: "single",
              prompt: "Why can a context-free grammar describe `((1 + 2) * 3)` when a regular expression cannot describe all such bracketed expressions?",
              options: [
                "Grammars run faster than regular expressions",
                "Grammar rules can refer to themselves, so nesting is unlimited",
                "Grammars work on characters while regexes work on tokens",
                "Grammars ignore brackets and only look at operators",
              ],
              answer: 1,
              feedback: [
                "Speed is not the difference; general CFG parsing is actually slower in the worst case than regex matching.",
                "Correct: factor ::= \"(\" expr \")\" lets an expr appear inside a factor inside an expr, to any depth.",
                "It is the other way round in a compiler: the lexer handles characters and the grammar works on tokens.",
                "Brackets are terminals in the grammar and are essential for describing nesting.",
              ],
              explain: "Recursion in the rules is what gives grammars the power to describe nesting.",
            },
            {
              type: "single",
              prompt: "Using `expr ::= expr \"+\" term | term`, `term ::= term \"*\" factor | factor` and `factor ::= NUMBER`, how many rule applications does a leftmost derivation of `NUMBER * NUMBER` need?",
              options: ["3", "5", "4", "6"],
              answer: 1,
              feedback: [
                "Three steps would only reach expr => term => term * factor; the NUMBERs are not produced yet.",
                "Correct: expr => term => term * factor => factor * factor => NUMBER * factor => NUMBER * NUMBER is 5 steps.",
                "Count again: after term * factor you still need factor, then two NUMBER steps.",
                "Six would include an extra step; no + appears, so expr => expr + term is never used.",
              ],
              explain: "Each level of the grammar costs a step: expr to term, term to term * factor, the left term to factor, then each factor to NUMBER.",
            },
          ],
          takeaways: [
            "A context-free grammar has terminals, nonterminals, productions and a start symbol.",
            "Self-referencing rules give grammars the power to describe unlimited nesting.",
            "A derivation proves a string is in the language; its parse tree records the structure the compiler uses.",
          ],
          body: `The lexer turns \`print (1 + 2) * x;\` into a flat list of tokens. The flat list says nothing about which parts belong together: that \`1 + 2\` sits inside the brackets, or that the whole product is what gets printed. Structure like this nests to any depth, and Lesson 2 showed that regular expressions cannot describe nesting. The next tool up is the **context-free grammar**.

## The parts of a grammar

A **context-free grammar (CFG)** has four parts:

- **Terminals**: the token kinds from the lexer, such as \`NUMBER\`, \`IDENT\`, \`"+"\` and \`"("\`. They are the leaves; nothing rewrites them.
- **Nonterminals**: names for structures, such as \`expr\` or \`statement\`.
- **Productions** (rules): each says a nonterminal may be replaced by a sequence of terminals and nonterminals.
- A **start symbol**, such as \`program\`, that every derivation begins from.

"Context-free" means a rule for \`expr\` can be applied wherever an \`expr\` appears, whatever surrounds it.

## BNF and EBNF

**Backus-Naur Form (BNF)** writes one rule per line, with \`::=\` for "can be replaced by" and \`|\` separating alternatives. Here is Kite's arithmetic in BNF:

\`\`\`text
expr   ::= expr "+" term | expr "-" term | term
term   ::= term "*" factor | term "/" factor | factor
factor ::= NUMBER | IDENT | "(" expr ")"
\`\`\`

Rules can mention themselves. \`factor\` can contain an \`expr\` in brackets, and that \`expr\` can contain another \`factor\`, so nesting depth is unlimited. That self-reference is exactly the power regular expressions lack.

**Extended BNF (EBNF)** adds shorthand: \`{ x }\` means zero or more repetitions of \`x\`, \`[ x ]\` means \`x\` is optional, and \`( a | b )\` groups alternatives. Kite's statements are easier to read in EBNF:

\`\`\`text
program   ::= { statement }
statement ::= "let" IDENT "=" expr ";"
            | IDENT "=" expr ";"
            | "print" expr ";"
            | "if" "(" expr ")" block [ "else" block ]
            | "while" "(" expr ")" block
            | "fn" IDENT "(" [ IDENT { "," IDENT } ] ")" block
            | "return" expr ";"
            | block
            | expr ";"
block     ::= "{" { statement } "}"
\`\`\`

Kite's full expression grammar adds comparisons above the arithmetic, and unary minus and calls below it. The rule called \`expr\` in the arithmetic grammar is \`sum\` here:

\`\`\`text
expr    ::= compare { ("==" | "!=") compare }
compare ::= sum { ("<" | "<=" | ">" | ">=") sum }
sum     ::= term { ("+" | "-") term }
term    ::= unary { ("*" | "/" | "%") unary }
unary   ::= "-" unary | call
call    ::= factor { "(" [ expr { "," expr } ] ")" }
factor  ::= NUMBER | "true" | "false" | IDENT | "(" expr ")"
\`\`\`

Every EBNF grammar can be rewritten in plain BNF with extra helper nonterminals, so EBNF adds convenience, not power. Python's own grammar, published in the language reference, is written in a similar extended notation.

## Derivations

A **derivation** proves that a token string belongs to the language. Start from the start symbol and repeatedly replace one nonterminal using one of its rules. A **leftmost derivation** always replaces the leftmost nonterminal. Each intermediate string is a **sentential form**.

This program applies rules mechanically and checks each step is legal:

\`\`\`python
GRAMMAR = {
    "expr":   [["expr", "+", "term"], ["expr", "-", "term"], ["term"]],
    "term":   [["term", "*", "factor"], ["term", "/", "factor"], ["factor"]],
    "factor": [["NUMBER"], ["IDENT"], ["(", "expr", ")"]],
}

def leftmost_derivation(steps):
    form = ["expr"]
    print(" ".join(form))
    for nonterminal, choice in steps:
        i = next(k for k, sym in enumerate(form) if sym in GRAMMAR)
        assert form[i] == nonterminal, f"leftmost is {form[i]}, not {nonterminal}"
        form[i:i + 1] = GRAMMAR[nonterminal][choice]
        print("=>", " ".join(form))
    return form

leftmost_derivation([
    ("expr", 0), ("expr", 2), ("term", 2), ("factor", 0),
    ("term", 0), ("term", 2), ("factor", 0), ("factor", 0),
])
\`\`\`

\`\`\`output
expr
=> expr + term
=> term + term
=> factor + term
=> NUMBER + term
=> NUMBER + term * factor
=> NUMBER + factor * factor
=> NUMBER + NUMBER * factor
=> NUMBER + NUMBER * NUMBER
\`\`\`

## Worked example

The derivation above proves that \`NUMBER + NUMBER * NUMBER\`, for example \`1 + 2 * 3\`, is a valid \`expr\`. Read it as a list of decisions:

1. \`expr\` becomes \`expr + term\`: the top operator is \`+\`.
2. The left \`expr\` becomes \`term\`, which becomes \`factor\`, which becomes \`NUMBER\` (the \`1\`). Three steps, because the grammar has three levels.
3. The right \`term\` becomes \`term * factor\`: the multiplication sits *under* the addition.
4. Two more \`factor\`s become \`NUMBER\`s, giving \`2\` and \`3\`.

Eight rule applications in total. Drawing each replacement as a parent with children gives the **parse tree**:

\`\`\`text
                expr
              /  |   \\
          expr  "+"   term
           |        /  |   \\
         term    term "*"  factor
           |       |         |
        factor  factor     NUMBER(3)
           |       |
     NUMBER(1)  NUMBER(2)
\`\`\`

The tree, not the order of steps, is what matters. A rightmost derivation applies the same rules in a different order and builds the same tree. Because \`*\` is lower in the tree, it is evaluated first: \`1 + (2 * 3)\` = 7.

:::warning Misconception: "If it parses, it is a correct program"
A grammar describes form, not meaning. \`let x = y + 1;\` matches the grammar even if \`y\` was never declared, and \`print 1 / 0;\` parses perfectly. Those checks happen later, in semantic analysis and at run time. A grammar answers one question only: is this token sequence well formed?
:::

## Costs and trade-offs

General algorithms can parse *any* context-free grammar. The CYK and Earley algorithms take O(n^3) time in the worst case for n tokens. That is acceptable for 30 tokens and painful for a 100,000-token source file.

Programming-language parsers therefore restrict the grammar so that parsing takes **O(n)** time. LL(1) grammars (Lesson 7) let a parser decide each step from the next token alone. LR grammars (Lesson 8) let a parser build the tree bottom-up with a stack. The price is that the grammar must be written carefully: some natural rules, such as \`expr ::= expr "+" term\`, must be rewritten before an LL parser can use them, which is the subject of the next lesson.

Grammar design is also language design. Kite's \`if\` requires brackets around the condition and braces around the body. That costs the programmer a few keystrokes but removes the classic "dangling else" ambiguity of C, where \`if (a) if (b) x(); else y();\` needs an extra rule to decide which \`if\` owns the \`else\`.`,
        },
        {
          id: "ambiguity-precedence",
          title: "Ambiguity, precedence and associativity",
          objectives: [
            "Show that a grammar is ambiguous by giving two parse trees for one string",
            "Encode precedence with grammar layers and associativity with the direction of recursion",
            "Remove left recursion so that a top-down parser can use a rule",
          ],
          keyTerms: [
            {
              term: "Ambiguous grammar",
              definition: "A grammar in which at least one string has more than one parse tree.",
            },
            {
              term: "Precedence",
              definition: "Which operator binds more tightly when different operators meet, such as * before +.",
            },
            {
              term: "Associativity",
              definition: "How repeats of the same operator group: left (10 - 4 - 3 = 3) or right (2 ** 3 ** 2 = 512).",
            },
            {
              term: "Left recursion",
              definition: "A rule whose right-hand side starts with its own nonterminal, such as expr ::= expr \"-\" term.",
            },
          ],
          exercise: {
            type: "predict",
            title: "A right-recursive parser",
            language: "python",
            prompt: "This parser uses the rule `expr ::= NUMBER \"-\" expr | NUMBER`. What does the program print?",
            code: `def parse_expr(tokens, i=0):
    left = int(tokens[i])
    if i + 1 < len(tokens) and tokens[i + 1] == "-":
        right, i = parse_expr(tokens, i + 2)
        return left - right, i
    return left, i + 1

print(parse_expr("10 - 4 - 3".split())[0])
print(parse_expr("20 - 5 - 3 - 2".split())[0])`,
            accept: [
              `9
16`,
            ],
            explain: "The rule is right-recursive, so the tree leans right: 10 - (4 - 3) = 9 and 20 - (5 - (3 - 2)) = 16. The correct left-associative answers would be 3 and 10.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A learner's calculator grammar is `E ::= E \"-\" E | NUMBER`. Their parser sometimes prints 3 and sometimes 9 for `10 - 4 - 3`, depending on how it explores the rules.",
              prompt: "What is the root cause?",
              options: [
                "The grammar is ambiguous",
                "Subtraction is right-associative",
                "The lexer splits 10 into two tokens",
                "The parser needs more lookahead",
              ],
              answer: 0,
              feedback: [
                "Correct: the string has two parse trees, (10 - 4) - 3 and 10 - (4 - 3), and the grammar does not say which is meant.",
                "Subtraction is left-associative by convention; in any case the problem is that the grammar allows both groupings.",
                "The two answers differ only in grouping, which is a parsing question, not a tokenizing one.",
                "More lookahead cannot choose between two trees that are both valid derivations; the grammar must change.",
              ],
              explain: "Fix ambiguity in the grammar itself: E ::= E \"-\" T | T with T ::= NUMBER allows only the left-leaning tree.",
            },
            {
              type: "single",
              prompt: "Why does `expr ::= expr \"-\" term | term` cause trouble for a recursive-descent parser?",
              options: [
                "It makes subtraction right-associative instead of left-associative",
                "The expr function would call itself before reading any token",
                "It describes a language that is not context-free",
                "It needs more than one token of lookahead to read numbers",
              ],
              answer: 1,
              feedback: [
                "Left recursion gives left associativity; the problem is how a top-down parser executes it.",
                "Correct: to parse an expr it must first parse an expr at the same position, so it recurses forever.",
                "It is a perfectly good context-free rule; LR parsers handle it directly.",
                "Reading numbers is the lexer's job and needs no extra lookahead.",
              ],
              explain: "Rewrite left recursion as a loop, expr ::= term { \"-\" term }, and build left-leaning nodes inside the loop.",
            },
          ],
          takeaways: [
            "An ambiguous grammar gives some strings several parse trees, and they can evaluate differently.",
            "Precedence comes from grammar layers; associativity comes from the direction of recursion.",
            "Rewrite left recursion as a loop for top-down parsers, and keep the tree left-leaning inside the loop.",
          ],
          body: `The three-level grammar in the last lesson may have looked more complicated than necessary. Why not simply say an expression is a number, or two expressions joined by an operator? This lesson shows what goes wrong, and how layering, recursion direction and rewriting fix it.

## An ambiguous grammar

Here is the "obvious" grammar:

\`\`\`text
E ::= E "+" E | E "*" E | NUMBER
\`\`\`

A grammar is **ambiguous** if some string has two different parse trees. \`1 + 2 * 3\` has two:

\`\`\`text
   tree A: (1 + 2) * 3          tree B: 1 + (2 * 3)

          E                             E
        / | \\                         / | \\
       E "*" E                       E "+" E
     / | \\    \\                      |   / | \\
    E "+" E    3                     1  E "*" E
    |     |                             |     |
    1     2                             2     3

   value 9                       value 7
\`\`\`

Both trees are legal derivations, and they give different answers. A compiler cannot pick one at random, so the grammar must be changed until each string has exactly one tree.

The number of trees grows fast. With n operands joined by n - 1 operators, the ambiguous grammar allows one tree for every way of bracketing them:

\`\`\`python
from functools import lru_cache

@lru_cache(maxsize=None)
def trees(n):
    """Number of parse trees for n operands under E ::= E op E | NUMBER."""
    if n == 1:
        return 1
    return sum(trees(k) * trees(n - k) for k in range(1, n))

print([trees(n) for n in range(1, 11)])
\`\`\`

\`\`\`output
[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862]
\`\`\`

These are the Catalan numbers. Ten operands, a short line of arithmetic, already have 4,862 readings.

## Precedence by layering

The fix is to give each precedence level its own nonterminal. Operators that bind more tightly appear lower in the grammar, closer to the numbers:

\`\`\`text
expr   ::= expr "+" term   | expr "-" term   | term
term   ::= term "*" factor | term "/" factor | factor
factor ::= NUMBER | "(" expr ")"
\`\`\`

An \`expr\` can only be split at a \`+\` or \`-\`. A \`*\` can only appear inside a \`term\`. So in \`1 + 2 * 3\`, the only possible top split is at \`+\`, and \`2 * 3\` must form a single \`term\`. Tree B is now the only tree. Brackets restart at the top through \`factor ::= "(" expr ")"\`, which is how you override precedence.

## Associativity by recursion direction

Precedence decides between *different* operators. **Associativity** decides between repeats of the *same* one. \`10 - 4 - 3\` could mean \`(10 - 4) - 3 = 3\` or \`10 - (4 - 3) = 9\`. Mathematics says 3, so subtraction is **left-associative**.

The side the recursion sits on decides this:

- \`expr ::= expr "-" term\` is **left-recursive**: the repeated part grows to the left, so the tree leans left and \`10 - 4\` is grouped first.
- \`expr ::= term "-" expr\` is **right-recursive**: the tree leans right and gives 9.

Some operators really are right-associative. In Python, \`**\` is:

\`\`\`python
print(2 ** 3 ** 2)
print((2 ** 3) ** 2)
print(10 - 4 - 3)
\`\`\`

\`\`\`output
512
64
3
\`\`\`

\`2 ** 3 ** 2\` is \`2 ** 9 = 512\`, not \`8 ** 2 = 64\`.

## Removing left recursion

Left recursion gives the right associativity, but it breaks top-down parsers. A recursive-descent parser turns each rule into a function, so \`expr ::= expr "-" term\` becomes "to parse an expr, first parse an expr", which calls itself forever without reading a token.

The standard rewrite replaces \`A ::= A x | y\` with two rules:

\`\`\`text
A  ::= y A'
A' ::= x A' | ε          (ε means "nothing")
\`\`\`

For subtraction, \`expr ::= expr "-" term | term\` becomes \`expr ::= term expr'\` and \`expr' ::= "-" term expr' | ε\`. The language is unchanged, but the parse tree now leans the wrong way, so the parser must rebuild left-leaning results as it goes. The cleanest way is to write the rule in EBNF as a loop:

\`\`\`text
expr ::= term { ("+" | "-") term }
\`\`\`

and build the tree inside the loop: each time round, the tree so far becomes the *left* child of the new operator node. You will write exactly this loop in the next lesson.

## Worked example

Parse \`10 - 4 - 3\` with the loop rule.

1. Parse a \`term\`: \`10\`. The tree so far is \`10\`.
2. Next token is \`-\`. Parse a \`term\`: \`4\`. The tree becomes \`(- 10 4)\`.
3. Next token is \`-\`. Parse a \`term\`: \`3\`. The tree becomes \`(- (- 10 4) 3)\`.
4. Next token is not \`+\` or \`-\`, so stop.

Evaluating: 10 - 4 = 6, then 6 - 3 = 3. The loop produced the left-associative tree without any left recursion.

:::warning Misconception: "Rewriting to right recursion is harmless because the language is the same"
The *set of strings* is the same, but the *trees* are not. Naively replacing \`expr ::= expr "-" term\` with \`expr ::= term "-" expr\` and evaluating the tree directly makes \`10 - 4 - 3\` equal 9. The language a grammar accepts and the structure it assigns are different things, and the compiler needs both right.
:::

## Costs and trade-offs

- Layered grammars need one nonterminal per precedence level. C has over a dozen levels, so a recursive-descent parser calls a dozen nested functions just to reach a single number. Lesson 8's Pratt parser avoids that overhead.
- Removing ambiguity in the grammar keeps the parser simple and deterministic. The alternative, used by parser generators such as Bison, is to keep the ambiguous grammar and add precedence declarations that tell the generator how to resolve each conflict. That is shorter to write but hides the rules in a separate table.
- C resolves the "dangling else" ambiguity by a rule outside the grammar: an \`else\` belongs to the nearest unmatched \`if\`. Languages that require braces, such as Kite and Go, avoid the question entirely.`,
        },
        {
          id: "recursive-descent",
          title: "Recursive-descent parsing and error recovery",
          objectives: [
            "Translate grammar rules into recursive-descent parsing functions",
            "Use FIRST sets to decide whether a grammar is LL(1)",
            "Report syntax errors with positions and recover with panic mode",
          ],
          keyTerms: [
            {
              term: "Recursive descent",
              definition: "A top-down parser with one function per nonterminal that calls the functions for the rule's symbols.",
            },
            {
              term: "LL(1)",
              definition: "A grammar a parser can handle left to right with a leftmost derivation and one token of lookahead.",
            },
            {
              term: "FIRST set",
              definition: "The set of tokens that can begin strings derived from a grammar symbol or alternative.",
            },
            {
              term: "Panic-mode recovery",
              definition: "After a syntax error, skipping tokens until a synchronisation point such as ; and then continuing.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Parse arithmetic into a tree",
            prompt: `Write \`parse(text)\` for the grammar

\`\`\`text
expr   ::= term   { ("+" | "-") term }
term   ::= factor { ("*" | "/") factor }
factor ::= NUMBER | "(" expr ")"
\`\`\`

Return Kite's tree nodes, without line numbers: \`("num", n)\` for a number and \`("bin", op, left, right)\` for an operation. Make \`+ - * /\` left-associative. For example \`parse("1 + 2")\` returns \`("bin", "+", ("num", 1), ("num", 2))\`. Raise \`SyntaxError\` if a token is missing or left over. \`tokenize\` and the helper \`raises_syntax_error\` are provided.`,
            starter: `import re

def tokenize(text):
    return re.findall(r"\\d+|[-+*/()]", text)

def parse(text):
    tokens = tokenize(text)
    pos = 0
    # Write expr(), term() and factor() as nested functions
    return None

def raises_syntax_error(text):
    try:
        parse(text)
    except SyntaxError:
        return True
    return False
`,
            solution: `import re

def tokenize(text):
    return re.findall(r"\\d+|[-+*/()]", text)

def parse(text):
    tokens = tokenize(text)
    pos = 0

    def peek():
        return tokens[pos] if pos < len(tokens) else None

    def advance():
        nonlocal pos
        tok = peek()
        if tok is None:
            raise SyntaxError("unexpected end of input")
        pos += 1
        return tok

    def expr():
        node = term()
        while peek() in ("+", "-"):
            op = advance()
            node = ("bin", op, node, term())
        return node

    def term():
        node = factor()
        while peek() in ("*", "/"):
            op = advance()
            node = ("bin", op, node, factor())
        return node

    def factor():
        tok = advance()
        if tok.isdigit():
            return ("num", int(tok))
        if tok == "(":
            node = expr()
            if advance() != ")":
                raise SyntaxError("expected )")
            return node
        raise SyntaxError("expected a number or (")

    tree = expr()
    if peek() is not None:
        raise SyntaxError("unexpected " + peek())
    return tree

def raises_syntax_error(text):
    try:
        parse(text)
    except SyntaxError:
        return True
    return False
`,
            tests: [
              {
                name: "multiplication binds tighter",
                check: "parse(\"1 + 2 * 3\") == (\"bin\", \"+\", (\"num\", 1), (\"bin\", \"*\", (\"num\", 2), (\"num\", 3)))",
              },
              {
                name: "subtraction is left-associative",
                check: "parse(\"10 - 4 - 3\") == (\"bin\", \"-\", (\"bin\", \"-\", (\"num\", 10), (\"num\", 4)), (\"num\", 3))",
              },
              {
                name: "brackets override precedence",
                check: "parse(\"(1 + 2) * 3\") == (\"bin\", \"*\", (\"bin\", \"+\", (\"num\", 1), (\"num\", 2)), (\"num\", 3))",
              },
              { name: "a single number is a leaf", check: "parse(\"42\") == (\"num\", 42)" },
              {
                name: "mixed levels",
                check: "parse(\"8 / 4 / 2 + 6 * (1 - 1)\") == (\"bin\", \"+\", (\"bin\", \"/\", (\"bin\", \"/\", (\"num\", 8), (\"num\", 4)), (\"num\", 2)), (\"bin\", \"*\", (\"num\", 6), (\"bin\", \"-\", (\"num\", 1), (\"num\", 1))))",
              },
              {
                name: "missing and extra tokens are errors",
                check: "raises_syntax_error(\"1 +\") and raises_syntax_error(\"(1 + 2\") and raises_syntax_error(\"(1 2\") and raises_syntax_error(\"1 2\") and raises_syntax_error(\"1 + )\")",
              },
            ],
            hints: [
              "Write peek() and advance() helpers; use nonlocal pos inside advance so it can move the position.",
              "In expr, loop while peek() is + or -, and build node = (\"bin\", op, node, term()) so the old tree becomes the left child.",
              "After the top-level expr returns, any token still left over means the input was malformed.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Kite statements can start with `let`, `print`, `if`, `while`, `fn`, `return` or an identifier. Which pair of alternatives makes the grammar not LL(1)?",
              options: [
                "let x = 1; and print x;",
                "x = 1; and x(1);",
                "if (...) and while (...)",
                "return x; and print x;",
              ],
              answer: 1,
              feedback: [
                "They begin with different keywords, LET and PRINT, so one token decides.",
                "Correct: both begin with IDENT, so the parser must peek at the second token (= or () to choose.",
                "IF and WHILE are different tokens, so the FIRST sets do not overlap.",
                "RETURN and PRINT are different tokens, so one token of lookahead is enough.",
              ],
              explain: "LL(1) needs disjoint FIRST sets for a nonterminal's alternatives. Assignment and expression statements share IDENT.",
            },
            {
              type: "scenario",
              scenario: "A compiler stops at the first syntax error. Users complain that fixing a 30-error file takes 30 compile runs.",
              prompt: "Which change addresses this most directly?",
              options: [
                "Switch to a bottom-up parser",
                "Add panic-mode recovery at ; and }",
                "Give the lexer more lookahead",
                "Stop parsing at the end of each function",
              ],
              answer: 1,
              feedback: [
                "Bottom-up parsers also need an explicit recovery strategy; the parsing direction does not fix this.",
                "Correct: after an error the parser skips to a synchronisation point and keeps parsing, so it can report many errors per run.",
                "Syntax errors are found by the parser; lexer lookahead does not help it continue.",
                "The parser would still give up at the first error it meets, so the later ones would stay hidden.",
              ],
              explain: "Panic mode trades some accuracy (an error can cause a spurious follow-on message) for reporting many errors in one run.",
            },
          ],
          takeaways: [
            "Recursive descent turns each rule into a function: terminals are checks, braces are loops and alternatives are if statements.",
            "A grammar is LL(1) when one token of lookahead always picks the alternative; overlapping FIRST sets break that.",
            "Panic-mode recovery skips to a synchronisation token so one run reports many errors.",
          ],
          body: `A **recursive-descent parser** is the most direct way to turn a grammar into code: write one function per nonterminal, and let each function call the functions for the symbols on the right-hand side of its rule. Clang and GCC parse C and C++ with hand-written recursive descent, and Crafting Interpreters builds its first parser the same way. It is the parser you will use for Kite.

## From rules to functions

Take the loop form of Kite's expression grammar:

\`\`\`text
expr   ::= term   { ("+" | "-") term }
term   ::= factor { ("*" | "/") factor }
factor ::= NUMBER | IDENT | "(" expr ")"
\`\`\`

Each rule becomes a function. A terminal becomes "check the current token and advance". A \`{ ... }\` becomes a \`while\` loop. A \`|\` becomes an \`if\` that looks at the current token to choose. Here is a parser for arithmetic plus \`let\` and \`print\` statements, with error reporting and recovery. Its \`lex\` is a short stand-in for the one you wrote in Lesson 4 and returns the same tokens:

\`\`\`python
import re
from collections import namedtuple

Token = namedtuple("Token", "kind text line col")
KEYWORDS = {"let", "fn", "if", "else", "while", "return", "print", "true", "false"}
PATTERN = re.compile(r"(?P<NUMBER>[0-9]+)|(?P<IDENT>[A-Za-z_][A-Za-z0-9_]*)"
                     r"|(?P<OP>[=!<>]=|[-+*/%(){},;=<>])"
                     r"|(?P<SKIP>[ \\t\\r]+|#[^\\n]*)|(?P<NEWLINE>\\n)|(?P<ERROR>.)")

def lex(src):                      # stands in for Lesson 4's lex: same tokens
    tokens, line, line_start = [], 1, 0
    for m in PATTERN.finditer(src):
        kind, text, col = m.lastgroup, m.group(), m.start() - line_start + 1
        if kind == "NEWLINE":
            line, line_start = line + 1, m.end()
        elif kind != "SKIP":
            if kind == "OP" or text in KEYWORDS:
                kind = text.upper()
            tokens.append(Token(kind, text, line, col))
    tokens.append(Token("EOF", "", line, len(src) - line_start + 1))
    return tokens

class Parser:
    def __init__(self, tokens):
        self.tokens, self.pos, self.errors = tokens, 0, []

    def peek(self):
        return self.tokens[self.pos]

    def advance(self):
        tok = self.tokens[self.pos]
        self.pos += 1
        return tok

    def fail(self, wanted):
        tok = self.peek()
        raise SyntaxError(f"Syntax error on line {tok.line}: "
                          f"expected {wanted} but found '{tok.text or 'end'}'")

    def expect(self, kind):
        if self.peek().kind != kind:
            self.fail(f"'{kind}'")
        return self.advance()

    def program(self):
        stmts = []
        while self.peek().kind != "EOF":
            try:
                stmts.append(self.statement())
            except SyntaxError as err:
                self.errors.append(str(err))
                self.synchronize()
        return stmts

    def synchronize(self):         # panic mode: skip to just after the next ;
        while self.peek().kind not in (";", "EOF"):
            self.advance()
        if self.peek().kind == ";":
            self.advance()

    def statement(self):
        line = self.peek().line
        if self.peek().kind == "LET":
            self.advance()
            name = self.expect("IDENT").text
            self.expect("=")
            value = self.expr()
            self.expect(";")
            return ("let", name, value, line)
        self.expect("PRINT")
        value = self.expr()
        self.expect(";")
        return ("print", value, line)

    def expr(self):
        node = self.term()
        while self.peek().kind in ("+", "-"):
            op = self.advance()                    # old tree becomes the LEFT child
            node = ("bin", op.kind, node, self.term(), op.line)
        return node

    def term(self):
        node = self.factor()
        while self.peek().kind in ("*", "/"):
            op = self.advance()
            node = ("bin", op.kind, node, self.factor(), op.line)
        return node

    def factor(self):
        tok = self.peek()
        if tok.kind == "NUMBER":
            self.advance()
            return ("num", int(tok.text), tok.line)
        if tok.kind == "IDENT":
            self.advance()
            return ("var", tok.text, tok.line)
        if tok.kind == "(":
            self.advance()
            node = self.expr()
            self.expect(")")
            return node
        self.fail("an expression")

SOURCE = """let x = 2 * 7;
print x - 1;
let = 5;
print (x + ;
print x;"""

p = Parser(lex(SOURCE))
for stmt in p.program():
    print(stmt)
print("\\n".join(p.errors))
\`\`\`

\`\`\`output
('let', 'x', ('bin', '*', ('num', 2, 1), ('num', 7, 1), 1), 1)
('print', ('bin', '-', ('var', 'x', 2), ('num', 1, 2), 2), 2)
('print', ('var', 'x', 5), 5)
Syntax error on line 3: expected 'IDENT' but found '='
Syntax error on line 4: expected an expression but found ';'
\`\`\`

Every node is a tuple. Its first element names the kind of node, and its last is the source line, so later stages can report errors. All of Kite's later stages use this format.

The program contains two mistakes, and the parser reports both and still returns the three good statements. That is **panic-mode recovery**: after an error, skip tokens until a **synchronisation point** (here \`;\`), then carry on as if a fresh statement starts. Without recovery, a compiler would stop at the first mistake, and you would fix errors one compile at a time.

## LL(1) and FIRST sets

Look at how \`statement\` and \`factor\` choose what to do: they inspect **one** token and pick an alternative. A grammar that allows this is called **LL(1)**: the parser reads Left to right, builds a Leftmost derivation, and uses 1 token of lookahead.

For each alternative, the **FIRST set** is the set of tokens that can begin it:

\`\`\`text
 alternative              FIRST set
 factor -> NUMBER         { NUMBER }
 factor -> IDENT          { IDENT }
 factor -> "(" expr ")"   { "(" }
 statement -> let ...     { LET }
 statement -> print ...   { PRINT }
\`\`\`

If the FIRST sets of a nonterminal's alternatives do not overlap, one token always decides. Kite's full grammar has one spot where they do overlap: both \`x = 1;\` (assignment) and \`x(1);\` (an expression statement) start with \`IDENT\`. The full parser below handles it by peeking at the token *after* the identifier, so that rule needs two tokens of lookahead.

The **FOLLOW set** of a nonterminal is the set of tokens that can come straight after it. It matters for optional parts. After \`if (...) { ... }\`, the parser must decide whether an \`else\` block follows. It checks whether the next token is \`ELSE\`; if not, it chooses the empty alternative. That is safe because \`ELSE\` cannot legally begin whatever comes after an \`if\` statement.

## The rest of Kite

The full grammar from Lesson 5 needs more functions of the same kinds. This class extends the parser above. Each precedence level calls the next one down, so \`level\` holds the shared loop:

\`\`\`text
class KiteParser(Parser):
    def level(self, ops, operand):         # one precedence level, left-associative
        node = operand()
        while self.peek().kind in ops:
            op = self.advance()
            node = ("bin", op.kind, node, operand(), op.line)
        return node

    def expr(self):    return self.level(("==", "!="), self.compare)
    def compare(self): return self.level(("<", "<=", ">", ">="), self.sum)
    def sum(self):     return self.level(("+", "-"), self.term)
    def term(self):    return self.level(("*", "/", "%"), self.unary)

    def unary(self):
        if self.peek().kind != "-":
            return self.call()
        line = self.advance().line
        return ("neg", self.unary(), line)

    def call(self):
        node = self.factor()
        while self.peek().kind == "(":     # f(1), and also f(1)(2)
            line = self.peek().line
            node = ("call", node, self.listed(self.expr), line)
        return node

    def factor(self):
        tok = self.peek()
        if tok.kind in ("TRUE", "FALSE"):
            self.advance()
            return ("bool", tok.kind == "TRUE", tok.line)
        return super().factor()

    def listed(self, item):                # "(" [ item { "," item } ] ")"
        self.expect("(")
        items = []
        if self.peek().kind != ")":
            items.append(item())
            while self.peek().kind == ",":
                self.advance()
                items.append(item())
        self.expect(")")
        return items

    def block(self):                       # a block is a plain list of statements
        self.expect("{")
        stmts = []
        while self.peek().kind not in ("}", "EOF"):
            stmts.append(self.statement())
        self.expect("}")
        return stmts

    def condition(self):
        self.expect("(")
        node = self.expr()
        self.expect(")")
        return node

    def statement(self):
        kind, line = self.peek().kind, self.peek().line
        if kind in ("LET", "PRINT"):
            return super().statement()
        if kind == "{":
            return ("block", self.block(), line)
        if kind in ("IF", "WHILE", "FN", "RETURN"):
            self.advance()
        if kind == "WHILE":
            return ("while", self.condition(), self.block(), line)
        if kind == "IF":
            cond, then, other = self.condition(), self.block(), []
            if self.peek().kind == "ELSE":
                self.advance()
                other = self.block()
            return ("if", cond, then, other, line)
        if kind == "FN":
            name = self.expect("IDENT").text
            params = self.listed(lambda: self.expect("IDENT").text)
            return ("fn", name, params, self.block(), line)
        if kind == "IDENT" and self.tokens[self.pos + 1].kind == "=":   # 2 tokens
            name = self.advance().text
            self.advance()
            node = ("assign", name, self.expr(), line)
        else:
            node = ("return" if kind == "RETURN" else "expr", self.expr(), line)
        self.expect(";")
        return node

SOURCE = """fn square(n) { return n * n; }
total = total + square(-2);
if (total % 2 == 0) { print true; }"""

p = KiteParser(lex(SOURCE))
for stmt in p.program():
    print(stmt)
\`\`\`

Placed after the first program in one file, it adds these lines to the output:

\`\`\`output
('fn', 'square', ['n'], [('return', ('bin', '*', ('var', 'n', 1), ('var', 'n', 1), 1), 1)], 1)
('assign', 'total', ('bin', '+', ('var', 'total', 2), ('call', ('var', 'square', 2), [('neg', ('num', 2, 2), 2)], 2), 2), 2)
('if', ('bin', '==', ('bin', '%', ('var', 'total', 3), ('num', 2, 3), 3), ('num', 0, 3), 3), [('print', ('bool', True, 3), 3)], [], 3)
\`\`\`

A block becomes a plain list of statements, and an \`if\` without an \`else\` gets the empty list \`[]\`. Recovery still skips only to the next \`;\`, so an error inside a block can cause a false second error at the \`}\` and lose good code after it. That is why the project reports only the first syntax error.

## Worked example

Parse \`print (1 + 2) * x;\` with the first parser and watch the call stack. Trees are written in the short form \`(op left right)\`.

1. \`statement\` sees \`PRINT\`, consumes it, calls \`expr\`.
2. \`expr\` calls \`term\`, which calls \`factor\`.
3. \`factor\` sees \`(\`, consumes it, and calls \`expr\` again: the recursion that handles nesting. That inner \`expr\` parses \`1 + 2\` into \`(+ 1 2)\`. \`factor\` then expects and consumes \`)\`.
4. Back in \`term\`, the next token is \`*\`. It consumes it, calls \`factor\`, which returns the node for \`x\`. The term becomes \`(* (+ 1 2) x)\`.
5. \`term\` sees \`;\`, which is not \`*\` or \`/\`, and returns. \`expr\` sees \`;\`, not \`+\` or \`-\`, and returns.
6. \`statement\` expects \`;\` and returns a \`print\` node holding that tree.

The deepest the call stack got was \`statement\`, \`expr\`, \`term\`, \`factor\`, \`expr\`, \`term\`, \`factor\`: seven frames for one level of brackets.

:::warning Misconception: "Recursive descent tries alternatives and backtracks, so it is slow"
An LL(1) recursive-descent parser never backtracks. Each decision is made from the next token, and each token is consumed exactly once. Backtracking parsers exist, but they are a design choice, not part of recursive descent itself.
:::

## Writing useful error messages

The parser knows exactly what it was looking for when it failed, and that knowledge makes good messages. In \`expect\`, the wanted token kind and the token actually found go straight into the message, with the found token's line. A message such as "Syntax error on line 3: expected 'IDENT' but found '='" tells the programmer where to look and what to type. Generic messages like "syntax error" force them to guess. Clang is well known for investing heavily in this: precise positions, the offending source line, and suggestions for likely fixes.

## Costs and trade-offs

- **Time**: O(n) for n tokens, because each token is consumed once and each decision costs a constant number of comparisons.
- **Space**: the call stack grows with nesting depth, not program length. A pathological input like 100,000 opening brackets can overflow it, so production parsers cap nesting depth.
- **Trade-off**: hand-written recursive descent gives excellent error messages and full control, but every grammar change means editing code. CPython takes the opposite route: since Python 3.9 its parser is *generated* from a PEG grammar file, a form of recursive descent that may backtrack and caches results to keep parsing fast.`,
        },
        {
          id: "pratt-parsing",
          title: "Shift-reduce intuition and Pratt parsing",
          objectives: [
            "Trace a shift-reduce parse and explain each shift or reduce decision",
            "Implement a Pratt parser using left and right binding powers",
            "Compare layered recursive descent, Pratt parsing and LR parser generators",
          ],
          keyTerms: [
            {
              term: "Shift",
              definition: "In a bottom-up parser, pushing the next input token onto the stack.",
            },
            {
              term: "Reduce",
              definition: "Replacing symbols on top of the stack that match a rule's right side with the rule's left side.",
            },
            {
              term: "Shift-reduce conflict",
              definition: "A parser state where both shifting and reducing are possible, usually caused by ambiguity.",
            },
            {
              term: "Binding power",
              definition: "A number giving how tightly an operator holds its operands in a Pratt parser.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A Pratt parser with right associativity",
            prompt: `Complete \`parse(src)\` using binding powers from \`BP\` (\`[left, right]\`). Return an S-expression string such as \`"(+ 1 (* 2 3))"\`.

- \`+ - * /\` are left-associative; \`^\` is right-associative and binds tightest.
- Brackets group: \`(1 + 2) * 3\` gives \`"(* (+ 1 2) 3)"\`.
- A lone operand is returned as itself: \`parse("7")\` is \`"7"\`.`,
            starter: `const BP = { "+": [10, 11], "-": [10, 11], "*": [20, 21], "/": [20, 21], "^": [31, 30] };

function tokenize(src) {
  return src.match(/\\d+|[a-z]+|[-+*/^()]/g);
}

function parse(src) {
  const tokens = tokenize(src);
  let pos = 0;
  function expr(minBp) {
    // Read an operand (or a bracketed expr), then absorb operators
    // while their left binding power is at least minBp
    return tokens[pos++];
  }
  return expr(0);
}
`,
            solution: `const BP = { "+": [10, 11], "-": [10, 11], "*": [20, 21], "/": [20, 21], "^": [31, 30] };

function tokenize(src) {
  return src.match(/\\d+|[a-z]+|[-+*/^()]/g);
}

function parse(src) {
  const tokens = tokenize(src);
  let pos = 0;
  function expr(minBp) {
    let left;
    const tok = tokens[pos++];
    if (tok === "(") {
      left = expr(0);
      pos++;
    } else {
      left = tok;
    }
    while (pos < tokens.length && tokens[pos] in BP) {
      const [lbp, rbp] = BP[tokens[pos]];
      if (lbp < minBp) break;
      const op = tokens[pos++];
      const right = expr(rbp);
      left = "(" + op + " " + left + " " + right + ")";
    }
    return left;
  }
  return expr(0);
}
`,
            tests: [
              { name: "precedence", check: "parse(\"1 + 2 * 3\") === \"(+ 1 (* 2 3))\"" },
              { name: "left associativity", check: "parse(\"10 - 4 - 3\") === \"(- (- 10 4) 3)\"" },
              { name: "right associativity for ^", check: "parse(\"2 ^ 3 ^ 2\") === \"(^ 2 (^ 3 2))\"" },
              { name: "brackets", check: "parse(\"(1 + 2) * 3\") === \"(* (+ 1 2) 3)\"" },
              { name: "brackets after an operator", check: "parse(\"2 * (1 + 3)\") === \"(* 2 (+ 1 3))\"" },
              { name: "a lone operand", check: "parse(\"7\") === \"7\"" },
              {
                name: "mixed expression",
                check: "parse(\"a * b + c / d ^ 2\") === \"(+ (* a b) (/ c (^ d 2)))\"",
              },
            ],
            hints: [
              "After reading the first operand, loop while the next token is an operator in BP.",
              "Stop the loop when the operator's left binding power is less than minBp; otherwise consume it and parse the right side with expr(rightBp).",
              "For (, call expr(0) for the inside, then skip the closing ) with pos++.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In the shift-reduce trace of `1 + 2 * 3`, the stack holds `E + T` and the next token is `*`. Why does the parser shift?",
              options: [
                "Reducing E + T would add 1 + 2 before multiplying",
                "The stack is too short to reduce",
                "Shift is always chosen before reduce",
                "The rule E ::= E + T does not match",
              ],
              answer: 0,
              feedback: [
                "Correct: * binds more tightly, so 2 must first combine with 3; reducing now would build (1 + 2) * 3.",
                "The stack matches E + T exactly, so a reduction is possible; the parser chooses not to.",
                "At the end of the trace the parser reduces repeatedly; neither action has fixed priority.",
                "E + T matches that rule's right-hand side exactly; that is what makes the decision interesting.",
              ],
              explain: "Shift-reduce parsers decide from the stack top and the next token; precedence tells them to wait here.",
            },
            {
              type: "single",
              prompt: "In a Pratt parser, `+` has binding powers (10, 11). What would (11, 10) make `+` do?",
              options: ["Bind tighter than *", "Group to the right", "Stop parsing at +", "Group to the left"],
              answer: 1,
              feedback: [
                "Precedence against * depends on comparing with *'s numbers (20, 21), which are still higher.",
                "Correct: with right bp below left bp, the inner call accepts a following + itself, so 1 + 2 + 3 becomes (+ 1 (+ 2 3)).",
                "The operator is still in the table and is still absorbed; only the grouping changes.",
                "Left grouping is what (10, 11) gives; swapping the numbers reverses it.",
              ],
              explain: "Right bp > left bp gives left associativity; right bp < left bp gives right associativity.",
            },
          ],
          takeaways: [
            "Bottom-up parsers shift tokens onto a stack and reduce rule right-hand sides, building the tree leaves first.",
            "LR parser generators such as Bison build the shift-or-reduce tables; ambiguity shows up as conflicts.",
            "Pratt parsing handles all precedence levels with one function and a table of left and right binding powers.",
          ],
          body: `Recursive descent builds the tree from the top: it decides "this is a statement" before it has read the statement. There is a second family of parsers that works the other way round, and a neat technique, Pratt parsing, that borrows ideas from both to handle expressions with very little code.

## Bottom-up parsing with a stack

A **shift-reduce parser** reads tokens left to right and keeps a stack. At each step it does one of two things:

- **Shift**: push the next token onto the stack.
- **Reduce**: the top of the stack matches the right-hand side of a rule, so pop those symbols and push the rule's left-hand side.

It accepts when the whole input is consumed and the stack holds just the start symbol. The tree is built from the leaves up, which is why this is called **bottom-up** parsing. Here is the trace for \`1 + 2 * 3\` with the layered grammar \`E ::= E + T | T\`, \`T ::= T * F | F\`, \`F ::= NUMBER\`:

\`\`\`text
 stack          remaining input   action
                1 + 2 * 3 $       shift 1
 1              + 2 * 3 $         reduce F -> NUMBER
 F              + 2 * 3 $         reduce T -> F
 T              + 2 * 3 $         reduce E -> T
 E              + 2 * 3 $         shift +
 E +            2 * 3 $           shift 2
 E + 2          * 3 $             reduce F -> NUMBER
 E + F          * 3 $             reduce T -> F
 E + T          * 3 $             shift *     (do NOT reduce E + T)
 E + T *        3 $               shift 3
 E + T * 3      $                 reduce F -> NUMBER
 E + T * F      $                 reduce T -> T * F
 E + T          $                 reduce E -> E + T
 E              $                 accept
\`\`\`

The interesting line is the ninth. The stack holds \`E + T\`, which matches the rule \`E ::= E + T\`, yet the parser shifts instead. Reducing now would compute \`1 + 2\` before the multiplication. The parser knows to wait because the next token is \`*\`, which binds more tightly. That decision, shift or reduce, made by looking at the stack top and the next token, is the heart of every bottom-up parser.

**LR parsers** make the decision with a precomputed table, and are powerful enough for most programming-language grammars, including left-recursive ones. The tables are far too large to write by hand, so parser generators such as yacc and GNU Bison build them (Bison builds LALR(1) tables by default). When the grammar is ambiguous, the generator reports a **shift-reduce conflict**: a state where both actions are possible.

## Pratt parsing: precedence as numbers

Layered grammars need a function per precedence level. **Pratt parsing** (also called top-down operator precedence) replaces the layers with a table of numbers called **binding powers**. Each infix operator has a left and a right binding power: how strongly it pulls on the operand to its left and to its right.

\`\`\`text
 operator   left bp   right bp   associativity
 + -        10        11         left
 * /        20        21         left
 ^          31        30         right
\`\`\`

The parser is one function, \`expr(min_bp)\`: parse an operand, then keep absorbing operators **as long as their left binding power is at least \`min_bp\`**. For each operator it absorbs, it parses the right operand by calling itself with the operator's right binding power. Higher numbers mean tighter binding. A left-associative operator has right bp > left bp, so a second \`-\` is too weak to continue the inner call and is handled by the outer loop. A right-associative operator does the opposite.

\`\`\`javascript
const BP = { "+": [10, 11], "-": [10, 11], "*": [20, 21], "/": [20, 21], "^": [31, 30] };

function parse(src) {
  const tokens = src.match(/\\d+|[a-z]+|[-+*/^()]/g);
  let pos = 0;

  function expr(minBp) {
    let tok = tokens[pos++];
    let left;
    if (tok === "(") {
      left = expr(0);
      pos++;                               // skip ")"
    } else if (tok === "-") {
      left = \`(neg \${expr(25)})\`;          // prefix minus: binds tighter than * /
    } else {
      left = tok;
    }
    while (pos < tokens.length && tokens[pos] in BP) {
      const [lbp, rbp] = BP[tokens[pos]];
      if (lbp < minBp) break;
      const op = tokens[pos++];
      left = \`(\${op} \${left} \${expr(rbp)})\`;
    }
    return left;
  }
  return expr(0);
}

for (const s of ["1 + 2 * 3 - 4", "10 - 4 - 3", "2 ^ 3 ^ 2", "-x * y", "(a + b) * c"]) {
  console.log(s.padEnd(14), "=>", parse(s));
}
\`\`\`

\`\`\`output
1 + 2 * 3 - 4  => (- (+ 1 (* 2 3)) 4)
10 - 4 - 3     => (- (- 10 4) 3)
2 ^ 3 ^ 2      => (^ 2 (^ 3 2))
-x * y         => (* (neg x) y)
(a + b) * c    => (* (+ a b) c)
\`\`\`

Every result matches normal mathematical convention, and adding a new operator means adding one line to the table.

## Worked example

Trace \`1 + 2 * 3 - 4\` through \`expr\`.

1. \`expr(0)\` reads \`1\`. Next is \`+\` (left bp 10 ≥ 0): absorb it and call \`expr(11)\` for the right side.
2. \`expr(11)\` reads \`2\`. Next is \`*\` (left bp 20 ≥ 11): absorb it and call \`expr(21)\`.
3. \`expr(21)\` reads \`3\`. Next is \`-\` (left bp 10 < 21): stop, return \`3\`.
4. Back in \`expr(11)\`: left is now \`(* 2 3)\`. Next is \`-\` (10 < 11): stop and return it.
5. Back in \`expr(0)\`: left is \`(+ 1 (* 2 3))\`. Next is \`-\` (10 ≥ 0): absorb it, call \`expr(11)\`, which returns \`4\`.
6. Left becomes \`(- (+ 1 (* 2 3)) 4)\`. No tokens remain.

Step 4 is where left associativity comes from: the second operator at the same level was refused by the inner call because 10 < 11, so the outer loop took it and wrapped the existing tree.

:::warning Misconception: "Bottom-up parsers read the input from right to left"
Both families read tokens left to right, once. "Bottom-up" describes the order in which tree nodes are *built*: leaves first, root last. Top-down parsers create the root first and fill in children as they go.
:::

## Costs and trade-offs

All three approaches parse in **O(n)** time for n tokens. They differ in effort and flexibility:

- **Layered recursive descent** calls one function per precedence level for every operand. With 12 levels, reaching the number \`7\` takes 12 nested calls.
- **Pratt parsing** makes one call per operand, whatever the number of levels, and keeps precedence in a single table that is easy to extend. Crafting Interpreters uses a Pratt parser for expressions in its bytecode compiler, clox.
- **LR parser generators** accept the widest range of grammars and detect ambiguity for you, but the generated tables are opaque, and producing friendly error messages from them is notoriously hard.

A common production design mixes them: recursive descent for statements, where keywords make decisions easy, and Pratt parsing for expressions, where precedence does the work.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A team adds a power operator `^` to their language using `term ::= term \"^\" factor | factor`. Users report that `2 ^ 3 ^ 2` evaluates to 64.",
            prompt: "What change gives the conventional answer of 512?",
            options: [
              "Make the rule right-recursive",
              "Move ^ to a lower precedence level",
              "Use a lexer with maximal munch",
              "Add brackets to the grammar",
            ],
            answer: 0,
            feedback: [
              "Correct: power ::= factor \"^\" power | factor makes the tree lean right, so 2 ^ (3 ^ 2) = 2 ^ 9 = 512.",
              "Precedence decides between different operators; the problem is grouping of the same operator.",
              "The tokens are already correct; the grouping is decided by the grammar.",
              "Brackets already exist through factor; users should not need them for the conventional reading.",
            ],
            explain: "Left recursion gives left associativity ((2 ^ 3) ^ 2 = 64); right recursion gives right associativity.",
          },
          {
            type: "single",
            prompt: "What does it mean for a grammar to be LL(1)?",
            options: [
              "A top-down parser can always choose a rule from the next token",
              "Every rule has exactly one alternative",
              "The parser can backtrack at most one token",
              "The grammar contains only left-recursive rules",
            ],
            answer: 0,
            feedback: [
              "Correct: Left-to-right, Leftmost derivation, 1 token of lookahead, with no backtracking.",
              "LL(1) grammars may have many alternatives as long as their FIRST sets do not overlap.",
              "LL(1) parsers never backtrack; the 1 is lookahead, not backtracking.",
              "Left recursion is exactly what an LL(1) parser cannot handle.",
            ],
            explain: "LL(1) is about deciding each step from one token of lookahead.",
          },
          {
            type: "fill",
            prompt: "Under the ambiguous grammar `E ::= E \"+\" E | NUMBER`, the string `1 + 2 + 3 + 4 + 5` has ____ different parse trees.",
            accept: ["14"],
            explain: "Five operands can be bracketed in Catalan(4) = 14 ways, as the trees(n) program computes.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the loop so that `+` and `-` are left-associative.",
            code: `def expr(self):
    node = self.term()
    while self.peek()[0] in ("+", "-"):
        op = self.advance()[0]
        node = ("bin", op, ____, self.term())
    return node`,
            accept: ["node"],
            explain: "The tree built so far becomes the left child of the new operator, which makes the result lean left.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This parser accepts `2 * 3 + 1` but rejects `1 + 2 * 3` with \"expected ';'\". Click the faulty line.",
            code: `def expr(self):
    node = self.term()
    while self.peek()[0] in ("+", "-"):
        op = self.advance()[0]
        node = ("bin", op, node, self.factor())
    return node

def term(self):
    node = self.factor()
    while self.peek()[0] in ("*", "/"):
        op = self.advance()[0]
        node = ("bin", op, node, self.factor())
    return node`,
            answerLine: 5,
            fix: "        node = (\"bin\", op, node, self.term())",
            explain: "The right operand of + must be a term, so that 2 * 3 is parsed as a unit. Calling factor stops at 2 and leaves * unconsumed.",
          },
          {
            type: "order",
            prompt: "With `T ::= T \"*\" F | F` and `F ::= NUMBER`, order the actions a shift-reduce parser takes for `2 * 3`.",
            items: [
              "Shift 2",
              "Reduce F -> NUMBER",
              "Reduce T -> F",
              "Shift *",
              "Shift 3",
              "Reduce F -> NUMBER (for 3)",
              "Reduce T -> T * F",
            ],
            explain: "The parser reduces 2 all the way to T before shifting *, so that the stack can later match T * F.",
          },
        ],
      },
    },
    {
      id: "meaning",
      title: "Meaning: trees, scope, types and interpretation",
      summary: "Turn parse results into abstract syntax trees, resolve names with environments and symbol tables, check types statically, and run Kite with a tree-walking interpreter that supports closures.",
      lessons: [
        {
          id: "abstract-syntax-trees",
          title: "Abstract syntax trees",
          objectives: [
            "Explain which details a parse tree keeps and an AST drops",
            "Design AST node shapes for expressions and statements",
            "Write recursive functions that traverse and evaluate an AST",
          ],
          keyTerms: [
            {
              term: "Abstract syntax tree (AST)",
              definition: "A tree with one node per meaningful operation, without punctuation or grammar helper rules.",
            },
            {
              term: "Concrete syntax",
              definition: "The exact surface form of the source: tokens, brackets, layout.",
            },
            {
              term: "Chain rule",
              definition: "A grammar rule such as term ::= factor that only passes one symbol through, used for precedence.",
            },
            {
              term: "Visitor pattern",
              definition: "A design where one dispatch routine calls a method per node type, so each pass defines only the methods it needs.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Evaluate an expression AST",
            prompt: `Write \`evaluate(node, env)\` for Kite expression ASTs given as nested tuples:

- \`("num", n)\` and \`("bool", b)\` evaluate to their value.
- \`("var", name)\` looks the name up in the dict \`env\`.
- \`("neg", e)\` is the negation of \`e\`.
- \`("bin", op, left, right)\` applies \`op\`, one of \`+ - * / % < <= > >= == !=\`. Kite's \`/\` is integer division rounding down, like Python's \`//\`.`,
            starter: `def evaluate(node, env):
    kind = node[0]
    if kind == "num":
        return node[1]
    # handle bool, var, neg and bin
    return None
`,
            solution: `OPS = {
    "+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b,
    "/": lambda a, b: a // b, "%": lambda a, b: a % b,
    "<": lambda a, b: a < b, "<=": lambda a, b: a <= b,
    ">": lambda a, b: a > b, ">=": lambda a, b: a >= b,
    "==": lambda a, b: a == b, "!=": lambda a, b: a != b,
}

def evaluate(node, env):
    kind = node[0]
    if kind in ("num", "bool"):
        return node[1]
    if kind == "var":
        return env[node[1]]
    if kind == "neg":
        return -evaluate(node[1], env)
    if kind == "bin":
        return OPS[node[1]](evaluate(node[2], env), evaluate(node[3], env))
    raise ValueError("unknown node " + kind)
`,
            tests: [
              { name: "a literal", check: "evaluate((\"num\", 7), {}) == 7" },
              {
                name: "precedence is in the tree shape",
                check: "evaluate((\"bin\", \"*\", (\"bin\", \"+\", (\"num\", 1), (\"num\", 2)), (\"var\", \"x\")), {\"x\": 4}) == 12",
              },
              {
                name: "integer division rounds down",
                check: "evaluate((\"bin\", \"/\", (\"num\", 7), (\"num\", 2)), {}) == 3 and evaluate((\"bin\", \"/\", (\"neg\", (\"num\", 7)), (\"num\", 2)), {}) == -4",
              },
              {
                name: "comparisons give booleans",
                check: "evaluate((\"bin\", \"<=\", (\"var\", \"a\"), (\"num\", 3)), {\"a\": 3}) is True",
              },
              {
                name: "equality on booleans",
                check: "evaluate((\"bin\", \"==\", (\"bool\", False), (\"bin\", \">\", (\"num\", 1), (\"num\", 2))), {}) is True",
              },
              {
                name: "the remaining operators",
                check: "[evaluate((\"bin\", op, (\"num\", 5), (\"num\", 3)), {}) for op in (\"-\", \"<\", \">=\", \"!=\")] == [2, False, True, True]",
              },
              {
                name: "nested negation and modulo",
                check: "evaluate((\"bin\", \"%\", (\"neg\", (\"neg\", (\"num\", 17))), (\"num\", 5)), {}) == 2",
              },
            ],
            hints: [
              "Handle each node kind with an if: literals return node[1], variables return env[node[1]].",
              "For bin nodes, evaluate both children recursively, then apply the operator.",
              "A dict from operator text to a small lambda keeps the bin case to one line; use // for /.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "The source `((a + b)) * c` and the source `(a + b) * c` are parsed. How do their ASTs compare?",
              options: [
                "They differ: the first AST has extra bracket nodes",
                "They are identical: brackets only guide the parser",
                "They differ: the first AST groups a + b twice",
                "The first cannot be parsed into an AST at all",
              ],
              answer: 1,
              feedback: [
                "ASTs keep no punctuation; brackets disappear once grouping is recorded in the tree shape.",
                "Correct: both give (* (+ a b) c). Redundant brackets leave no trace, as ast.unparse showed.",
                "Grouping is recorded once, as the + node sitting under the * node; extra brackets add nothing.",
                "factor ::= \"(\" expr \")\" allows any depth of brackets, so the input is valid.",
              ],
              explain: "An AST records meaning. Brackets matter for parsing, and their effect lives on as the shape of the tree.",
            },
            {
              type: "single",
              prompt: "Why do many compilers use a visitor or a single dispatch function rather than writing `if kind == ...` chains in every pass?",
              options: [
                "Chains of if statements give wrong answers for nested trees",
                "Visitors let each pass define only the node handlers it needs",
                "Visitors make every tree traversal run in less than O(n) time",
                "The parser cannot build ASTs without a visitor class",
              ],
              answer: 1,
              feedback: [
                "If chains work correctly; the problem is repetition and missed cases as node types multiply.",
                "Correct: dispatch lives in one place, so adding a pass means adding methods, as with ast.NodeVisitor.",
                "Any full traversal must visit every node, so it is O(n) either way.",
                "Parsers build trees directly; visitors are used by the passes that run afterwards.",
              ],
              explain: "The visitor pattern is about organising code, not speed: one dispatch routine, many small handlers.",
            },
          ],
          takeaways: [
            "An AST keeps one node per meaningful operation and drops brackets, chain rules and token text.",
            "Grouping and precedence are recorded in the tree's shape, so no information about meaning is lost.",
            "Later stages are recursive functions over the AST; the visitor pattern keeps them organised.",
          ],
          body: `A parse tree records every rule the parser used, including helper rules such as \`term\` and \`factor\` and punctuation such as brackets. Later stages do not care about any of that. They need to know *what* the program does: multiply this by that, assign the result to this name. The structure that keeps exactly that information is the **abstract syntax tree (AST)**.

## Parse tree versus AST

Compare the two trees for \`(1 + 2) * x\`:

\`\`\`text
 parse tree                            AST

          expr                          ("bin", "*")
            |                            /        \\
          term                 ("bin", "+")     ("var", "x")
        /   |   \\                /       \\
     term  "*"  factor     ("num", 1)  ("num", 2)
       |          |
    factor     IDENT x
   /   |   \\
 "("  expr  ")"
     /  |  \\
  expr "+" term
   |         |
  term    factor
   |         |
 factor    NUMBER 2
   |
 NUMBER 1
\`\`\`

The AST drops three kinds of detail:

- **Chain rules** such as \`expr -> term -> factor -> NUMBER\`, which exist only to encode precedence.
- **Punctuation** such as \`(\`, \`)\` and \`;\`. The brackets' job was to force \`1 + 2\` to group first, and the tree shape already records that.
- **Token text** that has been converted into values, such as the string \`"1"\` becoming the integer 1.

What is left is one node per meaningful operation. In practice your recursive-descent parser builds the AST directly, as the Lesson 7 parser did; the full parse tree is never stored.

## Designing AST nodes

Kite uses tuples whose first element names the kind of node:

\`\`\`text
 expressions                       statements
 ("num", 42)                       ("let", name, expr)
 ("bool", True)                    ("assign", name, expr)
 ("var", "x")                      ("print", expr)
 ("neg", expr)                     ("if", cond, block, else_block)
 ("bin", op, left, right)          ("while", cond, block)
 ("call", callee, [args])          ("fn", name, [params], block)
                                   ("return", expr)
                                   ("expr", expr)     a call used alone
                                   ("block", block)   a bare { ... }

 block = a plain list of statements, [] when empty
\`\`\`

The Lesson 7 parser also puts the line number at the end of every node, so \`node[-1]\` is always the line. Trees written by hand in these lessons usually leave it out. Code that reads the other parts by position works on both. Tuples are compact and quick to compare in tests. The alternative is a class per node type with named fields, which reads better (\`node.left\` instead of \`node[2]\`) and lets tools check field names. Python's own \`ast\` module uses classes: \`ast.BinOp\` has fields \`left\`, \`op\` and \`right\`, and every node records \`lineno\` and \`col_offset\`.

## Working with an AST

Almost every later stage is a recursive function over the tree: look at the node's kind, handle its children, combine the results. Here are three such functions for arithmetic, plus Python's own AST turned back into source:

\`\`\`python
import ast

TREE = ("bin", "*", ("bin", "+", ("num", 1), ("num", 2)), ("var", "x"))

def count_nodes(node):
    kind = node[0]
    if kind in ("num", "var"):
        return 1
    if kind == "neg":
        return 1 + count_nodes(node[1])
    return 1 + count_nodes(node[2]) + count_nodes(node[3])

def to_source(node):
    kind = node[0]
    if kind in ("num", "var"):
        return str(node[1])
    if kind == "neg":
        return "-" + to_source(node[1])
    return f"({to_source(node[2])} {node[1]} {to_source(node[3])})"

def variables(node):
    kind = node[0]
    if kind == "var":
        return {node[1]}
    if kind == "num":
        return set()
    if kind == "neg":
        return variables(node[1])
    return variables(node[2]) | variables(node[3])

print(count_nodes(TREE), to_source(TREE), variables(TREE))
print(ast.unparse(ast.parse("(1 + 2) * x")))
print(ast.unparse(ast.parse("((1 + 2)) + x")))
\`\`\`

\`\`\`output
5 ((1 + 2) * x) {'x'}
(1 + 2) * x
1 + 2 + x
\`\`\`

\`to_source\` brackets every operation because it has no precedence table. Python's \`ast.unparse\` puts back only the brackets that are needed: in the second example the original brackets were redundant, so they disappear. That is proof they were never stored in the tree.

When a language has dozens of node types, repeating the \`if kind == ...\` chain in every function gets error-prone. The **visitor pattern** centralises the dispatch: a base class looks up a method named after the node type, such as \`visit_BinOp\`, and each pass only defines the methods it needs. Python's \`ast.NodeVisitor\` and \`ast.NodeTransformer\` classes work exactly like that.

## Worked example

Build the AST for \`let area = (w + 2) * h;\` and count what was saved.

1. The parser reads \`let\`, the name \`area\` and \`=\`, then calls \`expr\`.
2. \`factor\` sees \`(\`, parses \`w + 2\` into \`("bin", "+", ("var", "w"), ("num", 2))\`, and consumes \`)\`.
3. \`term\` sees \`*\`, parses \`h\` as \`("var", "h")\`, and builds \`("bin", "*", <step 2>, ("var", "h"))\`.
4. The statement becomes \`("let", "area", <step 3>)\`.

The expression part has 5 AST nodes: two \`bin\`, two \`var\`, one \`num\`. Its parse tree has 18 nodes: the 7 tokens \`( w + 2 ) * h\` as leaves, plus 11 interior \`expr\`, \`term\` and \`factor\` nodes. The AST is under a third of the size, and every remaining node means something.

:::warning Misconception: "Dropping brackets from the tree loses information"
Brackets exist to tell the *parser* how to group. Once the tree is built, grouping is the tree's shape: \`(1 + 2) * x\` has the addition *under* the multiplication. Nothing about the program's meaning is lost. What is lost is formatting, which is why tools that must preserve the exact source, such as code formatters and refactoring tools, keep a separate concrete tree or the original token positions.
:::

## Costs and trade-offs

- **Size**: an AST has O(n) nodes for n tokens, usually several times fewer than the parse tree. In CPython every node is a full object, which costs dozens of bytes, so large files produce large trees. Compilers in C and Rust often pack nodes into arrays for this reason.
- **Speed**: each pass over the tree is O(n), but a compiler may make many passes (checking, optimising, generating code), and pointer-chasing through scattered objects is slow on modern processors. That is one reason compilers lower the AST to a flatter IR (Module 4).
- **Design trade-off**: a very abstract tree is easy to analyse but loses source detail; keeping positions on every node costs memory but makes error messages precise.`,
        },
        {
          id: "scope-environments",
          title: "Scope, environments and symbol tables",
          objectives: [
            "Apply lexical scoping and shadowing rules to find which declaration a name refers to",
            "Implement environments as a chain of dictionaries with parent links",
            "Use a stack of scopes to report undefined names before a program runs",
          ],
          keyTerms: [
            { term: "Scope", definition: "The region of a program where a declaration's name refers to it." },
            {
              term: "Lexical scope",
              definition: "Scoping decided by the program text: a name refers to the nearest enclosing declaration.",
            },
            {
              term: "Shadowing",
              definition: "An inner declaration hiding an outer one with the same name, without changing it.",
            },
            {
              term: "Environment",
              definition: "A run-time map from names to values, linked to the environment of the enclosing scope.",
            },
            {
              term: "Resolver",
              definition: "A compile-time pass that matches each use of a name to its declaration using a symbol table.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Report undefined names",
            prompt: `Write \`undefined_names(program)\` that returns, in program order, the names that are used before they are declared in any enclosing scope.

Statements are \`("let", name, expr)\`, \`("assign", name, expr)\`, \`("print", expr)\` and \`("block", [statements])\`. Expressions are \`("num", n)\`, \`("var", name)\` and \`("bin", op, left, right)\`.

- A \`block\` opens a new scope that ends with the block.
- In \`let\`, check the initializer **before** declaring the name, so \`let z = z + 1;\` reports \`z\` when no outer \`z\` exists.
- An \`assign\` to an undeclared name is reported (once, before its expression is checked).`,
            starter: `def undefined_names(program):
    errors = []
    scopes = [set()]
    # Walk the statements, pushing a set for each block
    return errors
`,
            solution: `def undefined_names(program):
    errors = []
    scopes = [set()]

    def declared(name):
        return any(name in scope for scope in scopes)

    def check_expr(e):
        if e[0] == "var":
            if not declared(e[1]):
                errors.append(e[1])
        elif e[0] == "bin":
            check_expr(e[2])
            check_expr(e[3])

    def check_stmt(s):
        if s[0] == "let":
            check_expr(s[2])
            scopes[-1].add(s[1])
        elif s[0] == "assign":
            if not declared(s[1]):
                errors.append(s[1])
            check_expr(s[2])
        elif s[0] == "print":
            check_expr(s[1])
        elif s[0] == "block":
            scopes.append(set())
            for inner in s[1]:
                check_stmt(inner)
            scopes.pop()

    for stmt in program:
        check_stmt(stmt)
    return errors
`,
            tests: [
              {
                name: "declared names are fine",
                check: "undefined_names([(\"let\", \"x\", (\"num\", 1)), (\"print\", (\"var\", \"x\"))]) == []",
              },
              {
                name: "an undeclared read is reported",
                check: "undefined_names([(\"print\", (\"bin\", \"+\", (\"num\", 1), (\"var\", \"y\")))]) == [\"y\"]",
              },
              {
                name: "block scope ends with the block",
                check: "undefined_names([(\"block\", [(\"let\", \"t\", (\"num\", 1))]), (\"print\", (\"var\", \"t\"))]) == [\"t\"]",
              },
              {
                name: "initializer is checked before declaring",
                check: "undefined_names([(\"let\", \"z\", (\"bin\", \"+\", (\"var\", \"z\"), (\"num\", 1)))]) == [\"z\"]",
              },
              {
                name: "an undeclared assignment is reported first and declares nothing",
                check: "undefined_names([(\"assign\", \"c\", (\"var\", \"d\")), (\"print\", (\"var\", \"c\"))]) == [\"c\", \"d\", \"c\"]",
              },
              {
                name: "outer names are visible; undeclared assignment is reported",
                check: "undefined_names([(\"let\", \"a\", (\"num\", 1)), (\"block\", [(\"print\", (\"var\", \"a\")), (\"assign\", \"b\", (\"var\", \"a\"))])]) == [\"b\"]",
              },
              {
                name: "assigning to a declared name is fine, also from an inner block",
                check: "undefined_names([(\"let\", \"a\", (\"num\", 1)), (\"assign\", \"a\", (\"num\", 2)), (\"block\", [(\"block\", [(\"assign\", \"a\", (\"num\", 3))])])]) == []",
              },
              {
                name: "shadowing reads the outer variable in the initializer",
                check: "undefined_names([(\"let\", \"x\", (\"num\", 1)), (\"block\", [(\"let\", \"x\", (\"var\", \"x\")), (\"print\", (\"var\", \"x\"))])]) == []",
              },
            ],
            hints: [
              "Keep scopes as a list of sets. A name is declared if any set in the list contains it.",
              "For a block, append a new set, check the inner statements, then pop it.",
              "For let, call check_expr on the initializer first, then add the name to scopes[-1].",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: `Kite program:

\`\`\`text
let x = 10;
fn show() { print x; }
fn run() { let x = 20; show(); }
run();
\`\`\``,
              prompt: "What does it print under Kite's lexical scoping?",
              options: ["20", "10", "An undefined variable error", "Both 10 and 20"],
              answer: 1,
              feedback: [
                "That is what dynamic scoping would print, where show would see the x of whoever called it.",
                "Correct: show was written in the global scope, so its x is the global x, wherever it is called from.",
                "The global x is declared before show is defined, so the name resolves.",
                "show prints exactly once, and its x refers to a single declaration.",
              ],
              explain: "Lexical scope looks outward through the text where the function was written, not through the chain of callers.",
            },
            {
              type: "single",
              prompt: "Why might the same loop run faster inside a CPython function than at module level?",
              options: [
                "Functions are compiled to machine code",
                "Local variables use array slots, not dict lookups",
                "Module-level code is re-parsed on each loop iteration",
                "Functions skip type checks on their arguments",
              ],
              answer: 1,
              feedback: [
                "CPython compiles both to bytecode; neither becomes machine code by default.",
                "Correct: the compiler resolves locals to fixed slots (LOAD_FAST), while module-level names need dictionary lookups.",
                "Source is parsed and compiled once; the loop then runs bytecode.",
                "Python is dynamically typed in both places; every operation still checks types at run time.",
              ],
              explain: "Resolving names at compile time lets an implementation replace chain or dict lookups with direct indexing.",
            },
          ],
          takeaways: [
            "Lexical scope resolves a name by looking outward through the program text from where it is used.",
            "Environments are dictionaries linked to their parent scope; lookup walks the chain, declaration writes to the innermost one.",
            "A resolver uses a stack of scopes to find undefined names before running, and can record where each name lives.",
          ],
          body: `When Kite meets the name \`x\`, which \`x\` does it mean? A program can declare many variables called \`x\`, in different functions and blocks. The rules that answer the question are **scope rules**, and the data structures that implement them are **environments** (at run time) and **symbol tables** (at compile time).

## Lexical scope

The **scope** of a declaration is the region of the program where the name refers to it. Kite, Python, JavaScript and almost every modern language use **lexical scope** (also called static scope): you can find which declaration a name refers to by reading the program text, moving outward from the use through the enclosing blocks.

\`\`\`text
let x = 1;                 +-- global scope: x, show
fn show() {                |   +-- function scope (no x here)
  print x;                 |   |   uses global x
}                          |   +--
{                          |   +-- block scope: x (shadows global)
  let x = 2;               |   |
  print x;                 |   |   prints 2
  show();                  |   |   prints 1, not 2
}                          |   +--
print x;                   |       prints 1
\`\`\`

The inner \`let x = 2;\` **shadows** the outer \`x\`: inside that block the name means the new variable, and the outer one is hidden but unchanged. The call \`show()\` prints 1 because \`show\` was *written* in the global scope, so its \`x\` is the global one, wherever it is *called* from.

The alternative, **dynamic scope**, resolves a name by searching the chain of active *calls*, so \`show()\` called from inside the block would print 2. Emacs Lisp used dynamic scope by default for decades. It makes functions hard to reason about, because their meaning depends on who calls them.

## Environments: a chain of dictionaries

At run time, an **environment** maps names to values. Each scope gets its own environment with a pointer to its **parent**, the environment of the enclosing scope.

\`\`\`text
 block env               global env
 +-----------+  parent   +----------------+  parent
 | x -> 2    | --------> | x    -> 1      | --------> None
 +-----------+           | show -> <fn>   |
                         +----------------+
\`\`\`

Looking up a name walks the chain outwards and stops at the first environment that has it. Declaring a name always writes to the *innermost* environment. Assigning to an existing name updates the environment where it was found.

\`\`\`python
class Environment:
    def __init__(self, parent=None):
        self.values, self.parent = {}, parent

    def define(self, name, value):
        self.values[name] = value

    def lookup(self, name):
        env, hops = self, 0
        while env is not None:
            if name in env.values:
                return env.values[name], hops
            env, hops = env.parent, hops + 1
        raise NameError(f"undefined variable '{name}'")

    def assign(self, name, value):
        env = self
        while env is not None:
            if name in env.values:
                env.values[name] = value
                return
            env = env.parent
        raise NameError(f"undefined variable '{name}'")

glob = Environment()
glob.define("x", 1)
glob.define("total", 0)
block = Environment(glob)
block.define("x", 2)              # shadows the global x
block.assign("total", 10)         # updates the global total
print(block.lookup("x"), glob.lookup("x"), block.lookup("total"))
try:
    block.lookup("y")
except NameError as err:
    print(err)
\`\`\`

\`\`\`output
(2, 0) (1, 0) (10, 1)
undefined variable 'y'
\`\`\`

The second number in each result is the number of **hops**: how many parent links the lookup followed.

## Symbol tables at compile time

A compiler does not want to discover undefined names at run time. Before running anything, a **resolver** walks the AST with a **symbol table**, a stack of sets (or dicts) that mirrors the scopes. Entering a block pushes a new table; leaving it pops. Each declaration is added to the top table; each use is looked up from the top down. A name not found anywhere is reported as an error before the program runs. The resolver can also record, for each use, how many scopes out the declaration lives. The interpreter can then jump straight to the right environment instead of searching. That is safe only if the resolver first collects every declaration in a scope: a \`let\` that comes later in the scope can change which variable a function finds, as described below.

This resolver covers every Kite node and reports errors with their lines. A function's name is declared before its body, so the body can call it, and its parameters share one scope with the body:

\`\`\`python
def check_names(program):
    errors, scopes, functions = [], [set()], []

    def use(name, line, problem):
        if not any(name in scope for scope in scopes):
            errors.append(f"error: line {line}: {problem} '{name}'")

    def check_expr(e):
        kind = e[0]
        if kind == "var":
            use(e[1], e[-1], "undefined variable")
        elif kind == "neg":
            check_expr(e[1])
        elif kind == "bin":
            check_expr(e[2])
            check_expr(e[3])
        elif kind == "call":
            for part in [e[1]] + e[2]:
                check_expr(part)
        elif kind not in ("num", "bool"):
            raise ValueError("unknown node " + kind)

    def check_block(stmts, names=()):
        scopes.append(set(names))
        for s in stmts:
            check_stmt(s)
        scopes.pop()

    def check_stmt(s):
        kind = s[0]
        if kind == "let":
            check_expr(s[2])                # the initializer first, then the name
            scopes[-1].add(s[1])
        elif kind == "assign":
            use(s[1], s[-1], "assignment to undeclared variable")
            check_expr(s[2])
        elif kind == "fn":
            scopes[-1].add(s[1])            # the name first, so the body can call it
            functions.append(s[1])
            check_block(s[3], s[2])         # parameters share the body's scope
            functions.pop()
        elif kind == "return" and not functions:
            errors.append(f"error: line {s[-1]}: return outside a function")
        elif kind in ("print", "expr", "return"):
            check_expr(s[1])
        elif kind == "block":
            check_block(s[1])
        elif kind in ("if", "while"):
            check_expr(s[1])
            for body in s[2:-1]:            # two blocks for if, one for while
                check_block(body)
        else:
            raise ValueError("unknown node " + kind)

    for stmt in program:
        check_stmt(stmt)
    return errors

# let a = 1;  print a + b;  c = 3;     (one statement per line)
program = [
    ("let", "a", ("num", 1, 1), 1),
    ("print", ("bin", "+", ("var", "a", 2), ("var", "b", 2), 2), 2),
    ("assign", "c", ("num", 3, 3), 3),
]
print("\\n".join(check_names(program)))
\`\`\`

\`\`\`output
error: line 2: undefined variable 'b'
error: line 3: assignment to undeclared variable 'c'
\`\`\`

It checks names in source order, so a function body may use only its own name and names declared above it. In one case the text above the function does not settle which variable is meant. A Kite function looks names up when its body runs. If its scope has since declared a new variable that shadows an outer one, the function sees the new variable. Lesson 12 shows an example.

Python makes this compile-time decision too, and you can see it. The compiler decides, per function, which names are local. Any name *assigned* anywhere in the function body is local for the *whole* function:

\`\`\`python
count = 0

def increment():
    print("before")
    count = count + 1     # assignment makes count local everywhere in this function

try:
    increment()
except UnboundLocalError as err:
    print(type(err).__name__)
\`\`\`

\`\`\`output
before
UnboundLocalError
\`\`\`

The read of \`count\` on the right-hand side refers to the local \`count\`, which has no value yet. A \`global count\` declaration would fix it. This surprises many Python programmers because the error happens on a line that "looks" like it reads the global.

## Worked example

Resolve every use in the program at the top of this lesson, with a stack of scopes.

1. Global scope \`{}\`. \`let x = 1;\` declares \`x\`: \`{x}\`. \`fn show\` declares \`show\`: \`{x, show}\`.
2. Enter \`show\`'s body: the stack is \`{x, show}\`, \`{}\`. \`print x;\` finds \`x\` one scope out: **1 hop**, the global. Leave: pop.
3. Enter the block: \`{x, show}\`, \`{}\`. \`let x = 2;\` adds \`x\` to the top: \`{x, show}\`, \`{x}\`.
4. \`print x;\` finds \`x\` in the top scope: **0 hops**, the block's own \`x\`. \`show();\` finds \`show\` 1 hop out.
5. Leave the block: pop. \`print x;\` finds the global \`x\`, 0 hops.

Four uses resolved, no errors, and no code executed.

:::warning Misconception: "Shadowing changes the outer variable"
A shadowing declaration creates a *new* variable in the inner scope. Assignments inside the block go to the new one, and when the block ends the outer variable reappears with its old value. Only plain assignment (\`x = 5;\` without \`let\`) reaches outward to update an existing variable.
:::

## Costs and trade-offs

- **Chain lookup** costs O(d) for a name d scopes out, plus a dictionary lookup per scope. Deeply nested code pays on every access.
- **Resolved lookup**: a compiler that knows each local's position can store locals in an array and access them by index in O(1). CPython does this inside functions: locals use \`LOAD_FAST\` with an array slot, while module-level names use dictionary lookups. That is one reason code inside a function often runs faster than the same code at module level.
- The trade-off is flexibility. Slot-based locals rule out adding new local variables at run time, which Python forbids inside functions for exactly this reason.`,
        },
        {
          id: "type-checking",
          title: "Static type checking",
          objectives: [
            "Read typing rules written with a type environment",
            "Implement a checker that synthesises expression types bottom-up",
            "Compare static and dynamic typing in cost, safety and flexibility",
          ],
          keyTerms: [
            { term: "Type", definition: "A set of values together with the operations allowed on them." },
            {
              term: "Type environment",
              definition: "A map from variable names to their types, written Γ in typing rules.",
            },
            {
              term: "Typing rule",
              definition: "A rule stating the type of an expression given the types of its parts.",
            },
            {
              term: "Type inference",
              definition: "Working out a type from how a value is built, without an annotation.",
            },
            {
              term: "Static typing",
              definition: "Checking types before the program runs, rather than on each operation at run time.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Infer expression types",
            prompt: `Write \`typeOf(expr, env)\` for expressions given as arrays: \`["num", n]\`, \`["bool", b]\`, \`["var", name]\` and \`["bin", op, left, right]\`. \`env\` maps names to \`"int"\` or \`"bool"\`.

- \`+ - * /\` need two ints and give \`"int"\`.
- \`< <= > >=\` need two ints and give \`"bool"\`.
- \`== !=\` need two operands of the **same** type and give \`"bool"\`.
- \`and\`, \`or\` need two bools and give \`"bool"\`.

Throw a \`TypeError\` for any violation, including an unknown variable. The helper \`fails(expr, env)\` is provided.`,
            starter: `function typeOf(expr, env) {
  if (expr[0] === "num") return "int";
  // handle bool, var and bin
  return "int";
}

function fails(expr, env) {
  try {
    typeOf(expr, env);
    return false;
  } catch (e) {
    return e instanceof TypeError;
  }
}
`,
            solution: `const ARITH = ["+", "-", "*", "/"];
const COMPARE = ["<", "<=", ">", ">="];

function typeOf(expr, env) {
  const kind = expr[0];
  if (kind === "num") return "int";
  if (kind === "bool") return "bool";
  if (kind === "var") {
    if (!(expr[1] in env)) throw new TypeError("undefined variable " + expr[1]);
    return env[expr[1]];
  }
  const op = expr[1];
  const left = typeOf(expr[2], env);
  const right = typeOf(expr[3], env);
  if (ARITH.includes(op) || COMPARE.includes(op)) {
    if (left !== "int" || right !== "int") throw new TypeError(op + " needs two ints");
    return ARITH.includes(op) ? "int" : "bool";
  }
  if (op === "==" || op === "!=") {
    if (left !== right) throw new TypeError("cannot compare " + left + " with " + right);
    return "bool";
  }
  if (op === "and" || op === "or") {
    if (left !== "bool" || right !== "bool") throw new TypeError(op + " needs two bools");
    return "bool";
  }
  throw new TypeError("unknown operator " + op);
}

function fails(expr, env) {
  try {
    typeOf(expr, env);
    return false;
  } catch (e) {
    return e instanceof TypeError;
  }
}
`,
            tests: [
              {
                name: "arithmetic gives int",
                check: "typeOf([\"bin\", \"+\", [\"num\", 1], [\"bin\", \"*\", [\"var\", \"x\"], [\"num\", 2]]], { x: \"int\" }) === \"int\"",
              },
              {
                name: "comparison gives bool",
                check: "typeOf([\"bin\", \"<\", [\"var\", \"x\"], [\"num\", 10]], { x: \"int\" }) === \"bool\"",
              },
              {
                name: "equality on matching types",
                check: "typeOf([\"bin\", \"==\", [\"var\", \"ok\"], [\"bool\", false]], { ok: \"bool\" }) === \"bool\"",
              },
              {
                name: "adding a bool is an error",
                check: "fails([\"bin\", \"+\", [\"num\", 1], [\"bool\", true]], {})",
              },
              {
                name: "mismatched equality and unknown names are errors",
                check: "fails([\"bin\", \"==\", [\"num\", 1], [\"bool\", true]], {}) && fails([\"var\", \"y\"], {})",
              },
              {
                name: "comparisons and logical operators check both operands",
                check: "fails([\"bin\", \"<\", [\"bool\", true], [\"num\", 1]], {}) && fails([\"bin\", \">=\", [\"num\", 1], [\"bool\", true]], {}) && fails([\"bin\", \"and\", [\"bool\", true], [\"num\", 1]], {})",
              },
              {
                name: "logical operators need bools",
                check: "typeOf([\"bin\", \"and\", [\"bin\", \"<\", [\"num\", 1], [\"num\", 2]], [\"bool\", true]], {}) === \"bool\" && fails([\"bin\", \"or\", [\"num\", 1], [\"bool\", true]], {})",
              },
              {
                name: "every operator accepts valid operands",
                check: "[\"+\", \"-\", \"*\", \"/\"].every((op) => typeOf([\"bin\", op, [\"num\", 6], [\"num\", 2]], {}) === \"int\") && [\"<\", \"<=\", \">\", \">=\", \"==\", \"!=\"].every((op) => typeOf([\"bin\", op, [\"num\", 6], [\"num\", 2]], {}) === \"bool\") && [\"and\", \"or\"].every((op) => typeOf([\"bin\", op, [\"bool\", true], [\"bool\", false]], {}) === \"bool\")",
              },
            ],
            hints: [
              "Handle the leaves first: num, bool and var (throw if the name is not in env).",
              "For bin, compute the types of both children recursively, then check them against the operator's rule.",
              "Keep lists of arithmetic and comparison operators so the rule for each group is written once.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "With Γ = {n: int, done: bool}, what type does `(n + 1) * 2 == 6` have?",
              options: ["int", "bool", "It is a type error", "It depends on n's value"],
              answer: 1,
              feedback: [
                "The arithmetic part is int, but == wraps it and produces a bool.",
                "Correct: n + 1 is int, times 2 is int, and int == int gives bool.",
                "Both sides of == are int, so the equality rule applies.",
                "A static checker works with types, not values, so n's value never matters.",
              ],
              explain: "Types are synthesised bottom-up: the outermost operator decides the final type.",
            },
            {
              type: "scenario",
              scenario: "A Python function contains `return \"total: \" + count` on a branch that only runs at month end. Tests run mid-month and pass.",
              prompt: "What does this illustrate?",
              options: [
                "Dynamic typing finds a type error only when the bad line runs",
                "Python silently converts the int to a string before adding them",
                "The error was caught at compile time",
                "Type inference fixed the bug",
              ],
              answer: 0,
              feedback: [
                "Correct: Python checks types per operation at run time, so the TypeError waits for month end.",
                "Python raises TypeError for str + int; it never converts implicitly here.",
                "CPython's compiler does not check types; the code compiles to bytecode without complaint.",
                "Python performs no static inference; a tool such as mypy would be needed to catch it early.",
              ],
              explain: "Static checking would reject the function outright. Dynamic checking reports the problem only for inputs that reach it.",
            },
          ],
          takeaways: [
            "Typing rules say what type an expression has given the types of its parts; the checker applies them bottom-up.",
            "Simple local inference, as in Java's var and C++'s auto, records a let's type from its initializer.",
            "Static checking costs one O(n) pass before running and removes per-operation checks; it also rejects some programs that would have run.",
          ],
          body: `The resolver from the last lesson catches names that do not exist. It does not catch \`print 1 + true;\` or \`if (5) { ... }\`, which are well formed and use only declared names, yet make no sense. Catching those before the program runs is the job of a **static type checker**.

## Types and typing rules

A **type** is a set of values plus the operations allowed on them. Kite has two value types the checker tracks: \`int\` and \`bool\`. A **type error** is an operation applied to values of the wrong type, such as adding a boolean.

Type systems are usually written as **typing rules**. Each rule says: if the parts above the line have these types, then the whole below the line has this type. Γ (gamma) is the **type environment**, the map from variable names to types.

\`\`\`text
                       Γ(x) = T
 -------------         ----------          ----------------
 Γ ⊢ n : int           Γ ⊢ x : T           Γ ⊢ true : bool

 Γ ⊢ a : int    Γ ⊢ b : int        Γ ⊢ a : int    Γ ⊢ b : int
 --------------------------        --------------------------
 Γ ⊢ a + b : int                   Γ ⊢ a < b : bool

 Γ ⊢ a : T    Γ ⊢ b : T            Γ ⊢ c : bool   body checks
 ----------------------            --------------------------
 Γ ⊢ a == b : bool                 "while (c) body" is well typed
\`\`\`

Read \`Γ ⊢ a + b : int\` as "in environment Γ, the expression \`a + b\` has type \`int\`". The rules are the specification; the type checker is code that applies them.

## A checker that synthesises types

The checker walks the AST **bottom-up**: it works out the types of the children first, then applies the matching rule to get the parent's type. For a \`let\`, it records the initializer's type in the environment, so \`let n = 5;\` needs no annotation. That is a small but real form of **type inference**: Java's \`var\` (since Java 10) and C++'s \`auto\` (since C++11) work the same way.

\`\`\`python
ARITH = {"+", "-", "*", "/", "%"}
COMPARE = {"<", "<=", ">", ">="}

def fits(wanted, *types):            # "error" fits anything: that mistake is reported already
    return all(t in (wanted, "error") for t in types)

def type_of(e, env):
    kind = e[0]
    if kind == "num":
        return "int"
    if kind == "bool":
        return "bool"
    if kind == "var":
        if e[1] not in env:
            raise TypeError(f"undefined variable '{e[1]}'")
        return env[e[1]]
    if kind == "neg":
        if not fits("int", type_of(e[1], env)):
            raise TypeError("operand of - must be int")
        return "int"
    if kind != "bin":
        raise ValueError("unknown node " + kind)
    op, left, right = e[1], type_of(e[2], env), type_of(e[3], env)
    if op in ARITH or op in COMPARE:
        if not fits("int", left, right):
            raise TypeError(f"cannot apply {op} to {left} and {right}")
        return "int" if op in ARITH else "bool"
    if not fits(left, right) and left != "error":       # == and !=
        raise TypeError(f"cannot compare {left} with {right}")
    return "bool"

def check_block(stmts, env, errors):
    for stmt in stmts:
        kind = stmt[0]
        try:
            if kind == "let":
                env[stmt[1]] = type_of(stmt[2], env)
            elif kind == "assign":
                old, new = type_of(("var", stmt[1]), env), type_of(stmt[2], env)
                if not fits(old, new) and old != "error":
                    raise TypeError(f"cannot assign {new} to {old} variable '{stmt[1]}'")
            elif kind in ("print", "expr"):
                type_of(stmt[1], env)
            elif kind in ("if", "while"):
                if not fits("bool", type_of(stmt[1], env)):
                    raise TypeError(f"{kind} condition must be bool")
            elif kind != "block":
                raise ValueError("unknown node " + kind)
        except TypeError as err:
            errors.append(f"line {stmt[-1]}: {err}")
            if kind == "let":
                env[stmt[1]] = "error"
        blocks = {"block": stmt[1:2], "while": stmt[2:3], "if": stmt[2:4]}
        for block in blocks.get(kind, ()):
            check_block(block, dict(env), errors)       # a copy: inner lets stay inside

program = [                          # each statement ends with its line number
    ("let", "x", ("num", 4), 1),
    ("let", "ok", ("bin", "<", ("bin", "*", ("var", "x"), ("num", 2)), ("num", 10)), 2),
    ("print", ("bin", "+", ("var", "x"), ("var", "ok")), 3),
    ("while", ("var", "x"), [("print", ("neg", ("var", "ok")), 5)], 4),
    ("print", ("bin", "==", ("var", "ok"), ("bool", False)), 7),
]
env, errors = {}, []
check_block(program, env, errors)
print(env)
print("\\n".join(errors))
\`\`\`

\`\`\`output
{'x': 'int', 'ok': 'bool'}
line 3: cannot apply + to int and bool
line 4: while condition must be bool
line 5: operand of - must be int
\`\`\`

Three errors are found without running a single line. When a \`let\` fails, its name gets the type \`"error"\`, which fits anything, so one mistake gives one message. The checker leaves out functions, because Kite's syntax has no way to state parameter types.

Line 4 would be legal at run time in Kite (any nonzero number is "truthy"), but this checker chooses to be stricter.

## Worked example

Check \`let ok = x * 2 < 10;\` with Γ = {x: int}, step by step, bottom-up:

1. \`x\`: look up Γ(x) = int.
2. \`2\`: a number literal, int.
3. \`x * 2\`: both operands are int and \`*\` is arithmetic, so the result is **int**.
4. \`10\`: int.
5. \`(x * 2) < 10\`: both operands int, \`<\` is a comparison, so the result is **bool**.
6. The \`let\` adds \`ok: bool\` to Γ.

Then \`print x + ok;\` needs Γ ⊢ x : int and Γ ⊢ ok : int for the \`+\` rule, but ok is bool. No rule applies, so it is a type error.

## Static versus dynamic typing

A **statically typed** implementation checks types before running. A **dynamically typed** one attaches a type tag to every value at run time and checks just before each operation. Python is dynamic:

\`\`\`python
def label(n):
    if n > 100:
        return "big: " + n      # bug: str + int
    return "small"

print(label(5))
try:
    print(label(500))
except TypeError as err:
    print("TypeError:", err)
\`\`\`

\`\`\`output
small
TypeError: can only concatenate str (not "int") to str
\`\`\`

The bug sat in the program unnoticed until an input large enough reached that line. A static checker would have rejected the function outright. Tools such as mypy add optional static checking to Python, and TypeScript adds it to JavaScript; TypeScript erases the types when it compiles to JavaScript, so they cost nothing at run time.

:::warning Misconception: "Static typing means writing type annotations everywhere"
Inference lets the checker work out most types itself, as \`let ok = x * 2 < 10;\` showed. Languages such as Haskell and OCaml infer types for whole functions. Static typing is about *when* errors are found, not how much you type.
:::

A checker is **sound** if every program it accepts is free of the errors it claims to prevent. Soundness is about a specific class of errors: even a sound type checker does not promise that \`10 / z\` will not divide by zero, or that a loop ends. Types rule out operations on the wrong *kind* of value, and nothing more. TypeScript deliberately accepts some unsound programs in exchange for convenience when working with existing JavaScript.

## Costs and trade-offs

- **Checking cost**: this checker visits each node once, so it is **O(n)** in program size, paid once at compile time rather than on every run.
- **Run-time cost**: a dynamic implementation checks the type tag on every operation, every time. A statically checked program can skip those checks and store plain machine integers, which is one reason statically typed languages are easier to compile to fast code.
- **Expressiveness trade-off**: every static checker rejects some programs that would have run fine, such as \`while (x)\` above. Dynamic typing accepts them, at the price of finding real type errors only when the bad line runs, and only for inputs that reach it.`,
        },
        {
          id: "tree-walking-interpreter",
          title: "A tree-walking interpreter with closures",
          objectives: [
            "Implement evaluate and execute functions that run an AST directly",
            "Represent functions as closures that capture their defining environment",
            "Explain the speed, memory and stack-depth costs of tree-walking",
          ],
          keyTerms: [
            {
              term: "Tree-walking interpreter",
              definition: "An interpreter that runs a program by recursively visiting its AST nodes.",
            },
            { term: "Closure", definition: "A function value plus the environment it was defined in." },
            {
              term: "Call environment",
              definition: "The new environment created for one call, holding the parameters, with the closure's environment as its parent.",
            },
            {
              term: "Non-local exit",
              definition: "Leaving several nested constructs at once, as return does; often implemented with an exception.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Execute Kite statements",
            prompt: `\`Environment\`, \`evaluate\` and \`run\` are provided. Write \`execute(stmt, env, out)\` for:

- \`("let", name, expr)\`: define \`name\` in \`env\`.
- \`("assign", name, expr)\`: update the existing variable wherever it lives (use \`env.find\`).
- \`("print", expr)\`: append the value to the list \`out\`.
- \`("if", cond, then_stmts, else_stmts)\` and \`("while", cond, body_stmts)\`: each branch or loop body runs its statements in **one new** \`Environment(env)\`, created fresh each time it runs.`,
            starter: `class Environment:
    def __init__(self, parent=None):
        self.values, self.parent = {}, parent

    def define(self, name, value):
        self.values[name] = value

    def find(self, name):
        env = self
        while env is not None and name not in env.values:
            env = env.parent
        if env is None:
            raise NameError(name)
        return env

OPS = {"+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b,
       "<": lambda a, b: a < b, "<=": lambda a, b: a <= b, "==": lambda a, b: a == b}

def evaluate(e, env):
    if e[0] in ("num", "bool"):
        return e[1]
    if e[0] == "var":
        return env.find(e[1]).values[e[1]]
    return OPS[e[1]](evaluate(e[2], env), evaluate(e[3], env))

def execute(stmt, env, out):
    kind = stmt[0]
    if kind == "print":
        out.append(evaluate(stmt[1], env))
    # handle let, assign, if and while

def run(program):
    env, out = Environment(), []
    for stmt in program:
        execute(stmt, env, out)
    return out
`,
            solution: `class Environment:
    def __init__(self, parent=None):
        self.values, self.parent = {}, parent

    def define(self, name, value):
        self.values[name] = value

    def find(self, name):
        env = self
        while env is not None and name not in env.values:
            env = env.parent
        if env is None:
            raise NameError(name)
        return env

OPS = {"+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b,
       "<": lambda a, b: a < b, "<=": lambda a, b: a <= b, "==": lambda a, b: a == b}

def evaluate(e, env):
    if e[0] in ("num", "bool"):
        return e[1]
    if e[0] == "var":
        return env.find(e[1]).values[e[1]]
    return OPS[e[1]](evaluate(e[2], env), evaluate(e[3], env))

def execute(stmt, env, out):
    kind = stmt[0]
    if kind == "let":
        env.define(stmt[1], evaluate(stmt[2], env))
    elif kind == "assign":
        env.find(stmt[1]).values[stmt[1]] = evaluate(stmt[2], env)
    elif kind == "print":
        out.append(evaluate(stmt[1], env))
    elif kind == "if":
        branch = stmt[2] if evaluate(stmt[1], env) else stmt[3]
        inner = Environment(env)
        for s in branch:
            execute(s, inner, out)
    elif kind == "while":
        while evaluate(stmt[1], env):
            inner = Environment(env)
            for s in stmt[2]:
                execute(s, inner, out)

def run(program):
    env, out = Environment(), []
    for stmt in program:
        execute(stmt, env, out)
    return out
`,
            tests: [
              {
                name: "let and print",
                check: "run([(\"let\", \"x\", (\"num\", 2)), (\"print\", (\"bin\", \"*\", (\"var\", \"x\"), (\"num\", 21)))]) == [42]",
              },
              {
                name: "while sums 1 to 5",
                check: "run([(\"let\", \"i\", (\"num\", 1)), (\"let\", \"s\", (\"num\", 0)), (\"while\", (\"bin\", \"<=\", (\"var\", \"i\"), (\"num\", 5)), [(\"assign\", \"s\", (\"bin\", \"+\", (\"var\", \"s\"), (\"var\", \"i\"))), (\"assign\", \"i\", (\"bin\", \"+\", (\"var\", \"i\"), (\"num\", 1)))]), (\"print\", (\"var\", \"s\"))]) == [15]",
              },
              {
                name: "if chooses the else branch",
                check: "run([(\"if\", (\"bin\", \"<\", (\"num\", 5), (\"num\", 3)), [(\"print\", (\"num\", 1))], [(\"print\", (\"num\", 2))])]) == [2]",
              },
              {
                name: "a let inside a branch shadows without changing the outer variable",
                check: "run([(\"let\", \"x\", (\"num\", 1)), (\"if\", (\"bool\", True), [(\"let\", \"x\", (\"num\", 99)), (\"print\", (\"var\", \"x\"))], []), (\"print\", (\"var\", \"x\"))]) == [99, 1]",
              },
              {
                name: "assignment inside a loop body updates the outer variable",
                check: "run([(\"let\", \"n\", (\"num\", 3)), (\"while\", (\"bin\", \"<\", (\"num\", 0), (\"var\", \"n\")), [(\"print\", (\"var\", \"n\")), (\"assign\", \"n\", (\"bin\", \"-\", (\"var\", \"n\"), (\"num\", 1)))]), (\"print\", (\"var\", \"n\"))]) == [3, 2, 1, 0]",
              },
              {
                name: "each pass round a loop gets a fresh scope",
                check: "run([(\"let\", \"x\", (\"num\", 1)), (\"let\", \"n\", (\"num\", 0)), (\"while\", (\"bin\", \"<\", (\"var\", \"n\"), (\"num\", 2)), [(\"let\", \"y\", (\"var\", \"x\")), (\"let\", \"x\", (\"num\", 9)), (\"print\", (\"var\", \"y\")), (\"assign\", \"n\", (\"bin\", \"+\", (\"var\", \"n\"), (\"num\", 1)))]), (\"print\", (\"var\", \"x\"))]) == [1, 1, 1]",
              },
              {
                name: "a false if with an empty else does nothing",
                check: "run([(\"if\", (\"bool\", False), [(\"print\", (\"num\", 1))], [])]) == []",
              },
            ],
            hints: [
              "let uses env.define; assign uses env.find(name) to locate the environment that already holds the name.",
              "For if, pick the branch list from the condition, create one Environment(env) and execute each statement in it.",
              "For while, re-evaluate the condition before every iteration and create a fresh inner environment each time round.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "When a Kite function is called, what is the parent of its new call environment?",
              options: [
                "The caller's current environment",
                "The environment saved when it was defined",
                "Always the global environment",
                "The previous call's environment",
              ],
              answer: 1,
              feedback: [
                "Using the caller's environment would give dynamic scoping, where meaning depends on who calls.",
                "Correct: the closure's saved environment is the parent, which is what makes scope lexical.",
                "Nested functions such as the counter's next need their enclosing function's variables, not just globals.",
                "Each call starts fresh; linking to a previous call would leak values between calls.",
              ],
              explain: "Closure environment as parent equals lexical scoping; caller environment as parent would be dynamic scoping.",
            },
            {
              type: "single",
              prompt: "After `let a = make_counter(); let b = make_counter(); a(); a();`, what does `print b();` show?",
              options: ["1", "3", "2", "0"],
              answer: 0,
              feedback: [
                "Correct: b's closure holds its own count, untouched by a's calls, so its first call returns 1.",
                "That would require a and b to share one count, but each make_counter call creates a new environment.",
                "a's two calls changed a's count to 2; b's count is separate.",
                "next increments count before returning it, so the first call returns 1.",
              ],
              explain: "Each call to make_counter creates a fresh environment, so every counter has its own captured count.",
            },
          ],
          takeaways: [
            "A tree-walking interpreter is a pair of mutually recursive functions: evaluate for expressions, execute for statements.",
            "Closures capture the defining environment; using it as the parent of each call environment gives lexical scope.",
            "Tree-walking is simple and a good reference implementation, but slow, and limited by the host language's stack.",
          ],
          body: `You now have every piece needed to *run* Kite: an AST, environments for scope, and checks that catch mistakes early. A **tree-walking interpreter** executes a program by recursively visiting its AST. Crafting Interpreters' first interpreter, jlox, works this way, and so did Ruby's main implementation until version 1.9 replaced it with the YARV bytecode VM.

## Two mutually recursive functions

The interpreter has two halves that call each other:

- \`evaluate(expr, env)\` returns a **value** for an expression.
- \`execute(stmt, env)\` performs a statement for its **effect**: defining a variable, printing, looping.

\`\`\`text
 execute(("while", cond, body), env)
   |
   +--> evaluate(cond, env) ---> True
   +--> execute(body, Environment(env))
   |        +--> execute(("assign", ...)) --> evaluate(...) --> ...
   +--> evaluate(cond, env) ---> False  (stop)
\`\`\`

Blocks create a fresh environment whose parent is the current one, which gives lexical scoping for free.

## Functions and closures

A Kite function declaration does not run the body. It creates a **function value** that holds three things: the parameter names, the body, and the environment in which the function was *defined*. That bundle is a **closure**.

Calling the function creates a new environment for the parameters whose parent is the closure's saved environment, *not* the caller's. That single choice is what makes scope lexical. A \`return\` statement must jump out of any depth of nested loops and blocks; the simplest way in Python is to raise an exception that the call site catches.

This interpreter runs every tree the Lesson 7 parser builds. Its \`find\` is Lesson 10's lookup, returning the environment that holds the name:

\`\`\`python
import operator

class Environment:
    def __init__(self, parent=None):
        self.values, self.parent = {}, parent

    def define(self, name, value):
        self.values[name] = value

    def find(self, name):                          # the environment that holds name
        env = self
        while env is not None and name not in env.values:
            env = env.parent
        if env is None:
            raise NameError(name)
        return env

class Function:
    def __init__(self, params, body, closure):
        self.params, self.body, self.closure = params, body, closure

class Return(Exception):
    def __init__(self, value):
        self.value = value

class KiteError(Exception):
    def __init__(self, line, problem):
        super().__init__(f"Runtime error on line {line}: {problem}")

OPS = {"+": operator.add, "-": operator.sub, "*": operator.mul,
       "/": operator.floordiv, "%": operator.mod, "==": operator.eq, "!=": operator.ne,
       "<": operator.lt, "<=": operator.le, ">": operator.gt, ">=": operator.ge}

def apply_op(op, a, b, line):
    if op in ("/", "%") and b == 0:
        raise KiteError(line, "division by zero")
    return OPS[op](a, b)

def show(value):
    return {True: "true", False: "false"}[value] if isinstance(value, bool) else str(value)

def evaluate(e, env):
    kind = e[0]
    if kind in ("num", "bool"):
        return e[1]
    if kind == "var":
        return env.find(e[1]).values[e[1]]
    if kind == "neg":
        return -evaluate(e[1], env)
    if kind == "bin":
        return apply_op(e[1], evaluate(e[2], env), evaluate(e[3], env), e[-1])
    if kind == "call":
        fn = evaluate(e[1], env)
        args = [evaluate(a, env) for a in e[2]]
        if not isinstance(fn, Function):
            raise KiteError(e[-1], "not a function")
        if len(args) != len(fn.params):
            raise KiteError(e[-1], f"expected {len(fn.params)} argument(s) but got {len(args)}")
        local = Environment(fn.closure)            # parent = definition env
        local.values.update(zip(fn.params, args))
        try:
            for s in fn.body:
                execute(s, local)
        except Return as r:
            return r.value
        return 0
    raise ValueError("unknown node " + kind)

def run_block(stmts, env):
    inner = Environment(env)                       # a fresh scope every time
    for s in stmts:
        execute(s, inner)

def execute(s, env):
    kind = s[0]
    if kind == "let":
        env.define(s[1], evaluate(s[2], env))
    elif kind == "assign":
        value = evaluate(s[2], env)
        env.find(s[1]).values[s[1]] = value
    elif kind == "print":
        print(show(evaluate(s[1], env)))
    elif kind == "expr":
        evaluate(s[1], env)
    elif kind == "block":
        run_block(s[1], env)
    elif kind == "if":
        run_block(s[2] if evaluate(s[1], env) else s[3], env)
    elif kind == "while":
        while evaluate(s[1], env):
            run_block(s[2], env)
    elif kind == "fn":
        env.define(s[1], Function(s[2], s[3], env))
    elif kind == "return":
        raise Return(evaluate(s[1], env))
    else:
        raise ValueError("unknown node " + kind)

def var(n): return ("var", n)
def num(v): return ("num", v)

program = [
    # fn fact(n) { if (n <= 1) { return 1; } else { return n * fact(n - 1); } }
    ("fn", "fact", ["n"], [
        ("if", ("bin", "<=", var("n"), num(1)),
         [("return", num(1))],
         [("return", ("bin", "*", var("n"), ("call", var("fact"), [("bin", "-", var("n"), num(1))])))]),
    ]),
    ("print", ("call", var("fact"), [num(5)])),
    # fn make_counter() { let count = 0; fn next() { count = count + 1; return count; } return next; }
    ("fn", "make_counter", [], [
        ("let", "count", num(0)),
        ("fn", "next", [], [
            ("assign", "count", ("bin", "+", var("count"), num(1))),
            ("return", var("count")),
        ]),
        ("return", var("next")),
    ]),
    ("let", "a", ("call", var("make_counter"), [])),
    ("let", "b", ("call", var("make_counter"), [])),
    ("expr", ("call", var("a"), [])),
    ("expr", ("call", var("a"), [])),
    ("print", ("call", var("a"), [])),
    ("print", ("call", var("b"), [])),
    ("print", ("bin", "/", num(1), num(0), 11), 11),     # with its line numbers
]
glob = Environment()
try:
    for stmt in program:
        execute(stmt, glob)
except KiteError as err:
    print(err)
\`\`\`

\`\`\`output
120
3
1
Runtime error on line 11: division by zero
\`\`\`

\`fact(5)\` prints 120 through ordinary recursion: each call gets its own environment holding its own \`n\`. The counters are more interesting. Each call to \`make_counter\` creates a new environment holding a new \`count\`, and the \`next\` function returned from that call keeps a pointer to it. \`a\` has been called three times, so its \`count\` is 3. \`b\` has its own \`count\`, untouched until now, so it prints 1. The last statement carries line numbers, as parsed trees do, so its error can name line 11.

A function also sees variables added to its environment after it was defined. Here only the outer \`x\` exists when \`show\` is defined, but the block has its own \`x\` by the time of the second call:

\`\`\`text
let x = 1;
{
  fn show() { print x; }
  show();                    prints 1
  let x = 2;
  show();                    prints 2
}
\`\`\`

## Worked example

Trace the environments for \`let a = make_counter();\` followed by two calls to \`a()\`.

1. Calling \`make_counter\` creates environment **E1** with parent = global. \`let count = 0;\` puts \`count -> 0\` in E1.
2. \`fn next\` creates a function value whose closure is **E1**, and stores it in E1. \`return next;\` hands it back, and the global \`a\` now refers to it.
3. \`make_counter\` has returned, but E1 is still reachable through \`a\`'s closure, so it stays alive.
4. First \`a()\`: create **E2** with parent = E1 (the closure, not the global caller). \`count = count + 1\` looks up \`count\`: not in E2, found in E1, value 0. It writes 1 into E1.
5. Second \`a()\`: a new E3 with parent E1. \`count\` becomes 2 in E1.

\`\`\`text
 global: a ----> <fn next, closure=E1>
                                  |
                                  v
                 E1: count -> 2   (outlived the call that made it)
                  ^
     E3 (empty) --+   parent link of the current call
\`\`\`

:::warning Misconception: "A closure copies the variable's value when it is created"
A closure keeps a reference to the *environment*, not a snapshot of values. That is why the counter can update \`count\`. It also explains a classic Python surprise:

\`\`\`python
funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])
\`\`\`

\`\`\`output
[2, 2, 2]
\`\`\`

All three lambdas share the same \`i\`, and when they finally run, \`i\` is 2.
:::

## The interpreter defines the language

Writing an interpreter forces decisions that a grammar never mentions. What does \`if (5)\` do? Kite answers: \`false\` and \`0\` count as false and everything else as true. What does a function return if it reaches the end without \`return\`? Kite returns 0. What happens on \`1 / 0\`? A run-time error with the line number. Every such rule lives in a line of \`evaluate\` or \`execute\`, which is why a small, clear interpreter is often used as the reference definition that faster implementations are tested against.

## Costs and trade-offs

- **Speed**: every node visit is a Python function call plus a chain of \`if kind == ...\` tests, and every variable read walks the environment chain. Tree-walkers are typically the slowest design. Lesson 14 compiles the same AST to bytecode to cut that overhead.
- **Memory**: closures keep whole environments alive. E1 above survives as long as \`a\` does, along with anything else E1 holds. Module 5 shows how a garbage collector decides when such environments can be freed.
- **Host stack**: each Kite call uses several Python frames, and CPython limits recursion depth (\`sys.getrecursionlimit()\` is 1000 by default). A deeply recursive Kite program will hit that limit long before it would in a VM that keeps its own call stack.
- **Simplicity** is the payoff: the interpreter above is about 100 lines, and its structure mirrors the language definition closely, which makes it an excellent reference for testing faster implementations.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A Kite resolver keeps a stack of scopes. For a let, it checks the initializer first and declares the new name afterwards. It meets `let total = total + 1;` inside a block, and an outer scope already declares `total`.",
            prompt: "What should the resolver conclude?",
            options: [
              "Valid: the initializer reads the outer total",
              "Error: total is used in its own initializer",
              "Valid: both totals are the same variable",
              "Error: a block may not shadow a name",
            ],
            answer: 0,
            feedback: [
              "Correct: the initializer is resolved before the new total is declared, so it refers to the outer one.",
              "That only happens when no outer total exists; here one does.",
              "The let creates a new inner variable; the outer one is shadowed, not shared.",
              "Kite allows shadowing: a let in an inner block creates a new variable and hides the outer one.",
            ],
            explain: "Checking the initializer before declaring the name makes `let x = x + 1;` read the outer x when one exists.",
          },
          {
            type: "multi",
            prompt: "Which of these are kept in a typical AST for `print (a + 1) * b;`? Select all that apply.",
            options: [
              "A node for the multiplication",
              "The bracket tokens around a + 1",
              "The variable names a and b",
              "The integer value 1",
              "A node for the addition",
            ],
            answers: [0, 2, 3, 4],
            feedback: [
              "Kept: it is the operation at the root of the expression.",
              "Dropped: grouping is recorded by placing + under *.",
              "Kept: later stages need to resolve them.",
              "Kept: converted from the token text \"1\" into the number 1.",
              "Kept: it is a meaningful operation, placed under the multiplication.",
            ],
            explain: "An AST keeps operations, names and values, and drops punctuation whose job ended with parsing.",
          },
          {
            type: "fill",
            prompt: "A tree-walking interpreter's call environment uses the ____ environment as its parent, which gives lexical scoping.",
            accept: ["closure", "closure's", "defining", "definition", "closure environment", "defining environment", "enclosing", "saved", "captured"],
            explain: "The function value remembers the environment where it was defined, its closure, and each call links to it.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the synthesis rule for comparisons in a type checker.",
            code: `def type_of(e, env):
    ...
    if op in ("<", "<=", ">", ">="):
        if left != "int" or right != "int":
            raise TypeError(op + " needs ints")
        return ____`,
            accept: ["\"bool\"", "'bool'"],
            explain: "Comparisons take two ints and produce a bool.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "In this interpreter, closures see the caller's variables instead of their own. Click the faulty line.",
            code: `def call(fn, args, caller_env):
    local = Environment(caller_env)
    for name, value in zip(fn.params, args):
        local.define(name, value)
    try:
        for stmt in fn.body:
            execute(stmt, local)
    except Return as r:
        return r.value
    return 0`,
            answerLine: 2,
            fix: "    local = Environment(fn.closure)",
            explain: "Linking the call environment to the caller gives dynamic scoping. It must link to the closure's saved environment.",
          },
          {
            type: "single",
            prompt: "What is the main cost of a tree-walking interpreter compared with a bytecode VM?",
            options: [
              "It must parse the source again on every call",
              "Each node visit pays for a call and dispatch",
              "It cannot support closures",
              "It needs a static type checker to run",
            ],
            answer: 1,
            feedback: [
              "The source is parsed once into an AST; the interpreter then walks that tree repeatedly.",
              "Correct: recursive calls, kind checks and pointer-chasing per node add up; bytecode flattens this work.",
              "Closures are natural in tree-walkers, as the counter example shows.",
              "Type checking is independent of the execution strategy; dynamic languages use tree-walkers too.",
            ],
            explain: "Tree-walkers trade speed for simplicity; compiling to bytecode removes much of the per-node overhead.",
          },
        ],
      },
    },
    {
      id: "code-generation",
      title: "Code generation: IR, bytecode and machines",
      summary: "Lower ASTs to three-address code and control-flow graphs, compile Kite to stack bytecode for a virtual machine, implement calls with stack frames, and allocate registers by graph colouring.",
      lessons: [
        {
          id: "intermediate-representations",
          title: "Intermediate representations: TAC, CFGs and SSA",
          objectives: [
            "Lower nested expressions and loops to three-address code",
            "Split code into basic blocks and build its control-flow graph",
            "Explain how SSA form and phi functions give each variable one definition",
          ],
          keyTerms: [
            {
              term: "Three-address code (TAC)",
              definition: "IR in which each instruction performs one operation on at most two operands into one destination.",
            },
            {
              term: "Temporary",
              definition: "A compiler-invented name, such as t1, that holds an intermediate result.",
            },
            {
              term: "Basic block",
              definition: "A straight-line run of instructions entered only at the top and left only at the bottom.",
            },
            {
              term: "Control-flow graph (CFG)",
              definition: "A graph of basic blocks with edges for every way control can pass between them.",
            },
            {
              term: "Phi function",
              definition: "An SSA instruction at a merge point that selects a variable's version according to the incoming path.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Lower an expression to three-address code",
            prompt: `Write \`to_tac(expr)\` that returns a pair \`(code, name)\`:

- \`code\` is a list of strings such as \`"t1 = a + b"\`, in execution order.
- \`name\` is the name or number holding the expression's value.

Leaves produce no code: \`("var", "x")\` gives \`([], "x")\` and \`("num", 5)\` gives \`([], "5")\`. For \`("bin", op, left, right)\`, lower the left side, then the right side, then emit one new temporary. Number temporaries \`t1\`, \`t2\`, ... in the order they are created.`,
            starter: `def to_tac(expr):
    code = []
    # Use a counter for temporaries and a recursive helper
    return code, ""
`,
            solution: `def to_tac(expr):
    code = []
    counter = [0]

    def lower(e):
        if e[0] == "num":
            return str(e[1])
        if e[0] == "var":
            return e[1]
        op, left, right = e[1:4]
        a = lower(left)
        b = lower(right)
        counter[0] += 1
        temp = "t" + str(counter[0])
        code.append(temp + " = " + a + " " + op + " " + b)
        return temp

    name = lower(expr)
    return code, name
`,
            tests: [
              {
                name: "a leaf needs no code",
                check: "to_tac((\"num\", 5)) == ([], \"5\") and to_tac((\"var\", \"x\")) == ([], \"x\")",
              },
              {
                name: "one operation",
                check: "to_tac((\"bin\", \"+\", (\"var\", \"a\"), (\"var\", \"b\"))) == ([\"t1 = a + b\"], \"t1\")",
              },
              {
                name: "left side is lowered first",
                check: "to_tac((\"bin\", \"*\", (\"bin\", \"-\", (\"var\", \"a\"), (\"var\", \"b\")), (\"bin\", \"-\", (\"var\", \"c\"), (\"var\", \"d\")))) == ([\"t1 = a - b\", \"t2 = c - d\", \"t3 = t1 * t2\"], \"t3\")",
              },
              {
                name: "a left-leaning chain",
                check: "to_tac((\"bin\", \"+\", (\"bin\", \"+\", (\"bin\", \"+\", (\"num\", 1), (\"num\", 2)), (\"num\", 3)), (\"num\", 4)))[0] == [\"t1 = 1 + 2\", \"t2 = t1 + 3\", \"t3 = t2 + 4\"]",
              },
              {
                name: "the lesson's example",
                check: "to_tac((\"bin\", \"+\", (\"bin\", \"*\", (\"var\", \"a\"), (\"var\", \"b\")), (\"bin\", \"*\", (\"var\", \"c\"), (\"bin\", \"-\", (\"var\", \"a\"), (\"num\", 4))))) == ([\"t1 = a * b\", \"t2 = a - 4\", \"t3 = c * t2\", \"t4 = t1 + t3\"], \"t4\")",
              },
            ],
            hints: [
              "Write a nested function lower(e) that returns the name holding e's value and appends to code as a side effect.",
              "Call lower on the left child before the right child, then create the temporary for this node.",
              "Keep the counter in a list (or use nonlocal) so the nested function can update it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which instruction always starts a new basic block?",
              options: [
                "Any arithmetic instruction",
                "The target of a jump",
                "The instruction before a jump",
                "Any print instruction",
              ],
              answer: 1,
              feedback: [
                "Arithmetic does not change control flow, so it never starts a block by itself.",
                "Correct: control can arrive there from somewhere else, so it must be the entry of a block.",
                "The jump itself ends a block; the instruction before it is in the same block.",
                "print does not change control flow, so it stays inside its block.",
              ],
              explain: "Leaders are the first instruction, every jump target, and every instruction straight after a jump.",
            },
            {
              type: "single",
              prompt: "In SSA form, why does `x3 = phi(x1, x2)` appear after an if statement that assigns x on one path?",
              options: [
                "To add x1 and x2 together",
                "To pick the version that arrived",
                "To delete the unused version",
                "To copy x into a register",
              ],
              answer: 1,
              feedback: [
                "phi selects; it does not compute anything from both values.",
                "Correct: x3 is x1 when control came one way and x2 when it came the other, so every later use has one definition.",
                "Both versions remain; phi chooses between them at run time.",
                "Register choice happens later, in register allocation, not in SSA construction.",
              ],
              explain: "Phi functions restore the single-definition property at points where control-flow paths merge.",
            },
          ],
          takeaways: [
            "Three-address code breaks nested expressions into one-operation steps with temporaries, by a post-order walk.",
            "Basic blocks start at leaders; the control-flow graph connects them along every possible jump.",
            "SSA gives each variable exactly one definition, using phi functions where paths merge; LLVM IR is in SSA form.",
          ],
          body: `An AST mirrors the source: nested expressions, statements inside blocks inside functions. That shape is ideal for checking, but awkward for optimising and generating code. Questions such as "is this value used again?" or "which code can run after this jump?" are hard to answer on a tree. Compilers therefore **lower** the AST into an **intermediate representation (IR)**: a flatter form made of small, uniform steps.

## Three-address code

The classic IR is **three-address code (TAC)**. Each instruction does one operation and names at most three things: a destination and up to two operands. Nested expressions are broken apart, with each intermediate result stored in a fresh **temporary** (\`t1\`, \`t2\`, ...). There is no limit on temporaries; deciding which ones fit in real registers comes later.

\`\`\`text
 source:   x = a * b + c * (a - 4)

 TAC:      t1 = a * b
           t2 = a - 4
           t3 = c * t2
           t4 = t1 + t3
           x  = t4
\`\`\`

Generating TAC is a post-order walk of the expression tree: produce code for the children first, then one instruction that combines their results.

\`\`\`python
def lower(expr, code, counter):
    """Append TAC for expr to code; return the name holding its value."""
    if expr[0] == "num":
        return str(expr[1])
    if expr[0] == "var":
        return expr[1]
    if expr[0] != "bin":
        raise ValueError("unknown node " + expr[0])
    op, left, right = expr[1:4]
    a = lower(left, code, counter)
    b = lower(right, code, counter)
    counter[0] += 1
    temp = f"t{counter[0]}"
    code.append(f"{temp} = {a} {op} {b}")
    return temp

expr = ("bin", "+", ("bin", "*", ("var", "a"), ("var", "b")),
        ("bin", "*", ("var", "c"), ("bin", "-", ("var", "a"), ("num", 4))))
code = []
result = lower(expr, code, [0])
code.append(f"x = {result}")
print("\\n".join(code))
\`\`\`

\`\`\`output
t1 = a * b
t2 = a - 4
t3 = c * t2
t4 = t1 + t3
x = t4
\`\`\`

Control flow becomes **labels** and **jumps**. A \`while\` loop turns into a test at the top, a conditional jump out, the body, and an unconditional jump back:

\`\`\`text
 Kite:                      TAC:
 let i = 0;                 0: i = 0
 let s = 0;                 1: s = 0
 while (i < n) {            2: L1: t1 = i < n
   s = s + i;               3: if not t1 goto L2
   i = i + 1;               4: s = s + i
 }                          5: i = i + 1
 print s;                   6: goto L1
                            7: L2: print s
\`\`\`

## Basic blocks and the control-flow graph

A **basic block** is a straight run of instructions with one way in (the first instruction) and one way out (the last). If the first instruction runs, they all run, in order. To find blocks, mark the **leaders**:

1. The first instruction is a leader.
2. Any instruction that is the target of a jump is a leader.
3. Any instruction straight after a jump is a leader.

Each block runs from one leader up to the next. Edges join a block to the blocks that can run next: its jump target and, unless it ends in an unconditional \`goto\`, the block that follows it. The result is the **control-flow graph (CFG)**.

\`\`\`python
TAC = ["i = 0", "s = 0", "L1: t1 = i < n", "if not t1 goto L2",
       "s = s + i", "i = i + 1", "goto L1", "L2: print s"]

labels = {line.split(":")[0]: k for k, line in enumerate(TAC) if line.startswith("L")}
target = lambda line: labels[line.split("goto ")[1]]

leaders = {0}
for k, line in enumerate(TAC):
    if "goto" in line:
        leaders.add(target(line))
        if k + 1 < len(TAC):
            leaders.add(k + 1)
starts = sorted(leaders)
blocks = [list(range(s, e)) for s, e in zip(starts, starts[1:] + [len(TAC)])]
block_of = {s: b for b, s in enumerate(starts)}

for b, lines in enumerate(blocks):
    last = TAC[lines[-1]]
    succ = []
    if "goto" in last:
        succ.append(block_of[target(last)])
    if not last.startswith("goto") and b + 1 < len(blocks):
        succ.append(b + 1)
    print(f"B{b}: lines {lines[0]}-{lines[-1]} -> {['B%d' % s for s in sorted(succ)]}")
\`\`\`

\`\`\`output
B0: lines 0-1 -> ['B1']
B1: lines 2-3 -> ['B2', 'B3']
B2: lines 4-6 -> ['B1']
B3: lines 7-7 -> []
\`\`\`

\`\`\`text
        +--------------+
        | B0: i = 0    |
        |     s = 0    |
        +--------------+
               |
               v
        +--------------+      false (t1 is not true)
  +---->| B1: t1 = i<n |---------------------+
  |     | if not t1 .. |                     |
  |     +--------------+                     v
  |            | true                 +--------------+
  |            v                      | B3: print s  |
  |     +--------------+              +--------------+
  +-----| B2: s = s+i  |
        |     i = i+1  |
        |     goto L1  |
        +--------------+
\`\`\`

The loop is now visible as a cycle, B1 to B2 and back. Optimisations in Module 5 work block by block and follow these edges.

## Static single assignment

In the code above, \`s\` and \`i\` are assigned several times, so "the value of \`s\`" depends on where you are. **Static single assignment (SSA)** form renames variables so that each name is assigned exactly once in the program text. Where control-flow paths merge, a **phi function** chooses the version that arrived:

\`\`\`text
 before SSA                    SSA
 x = 1                         x1 = 1
 if c goto L                   if c goto L
 x = 2                         x2 = 2
 L: y = x + 1                  L: x3 = phi(x1, x2)
                                  y1 = x3 + 1
\`\`\`

\`phi(x1, x2)\` means "x1 if we came from the jump, x2 if we fell through". In SSA, every use has exactly one definition, which makes many analyses simple lookups. LLVM's IR is in SSA form, and GCC lowers its trees to a three-address IR called GIMPLE and then to SSA.

## Worked example

Lower \`x = a * b + c * (a - 4)\` by hand with the post-order rule.

1. Visit \`a * b\`: both children are names. Emit \`t1 = a * b\`.
2. Visit \`c * (a - 4)\`: its left child is \`c\`; its right child \`a - 4\` needs code first: \`t2 = a - 4\`. Then \`t3 = c * t2\`.
3. Visit the root \`+\`: emit \`t4 = t1 + t3\`.
4. Store: \`x = t4\`.

Five instructions, four temporaries, and no instruction does more than one operation. Each line now corresponds closely to a single machine instruction.

:::warning Misconception: "IR is just assembly language"
IR is designed for analysis, not for one processor. It has unlimited temporaries, simple uniform instructions and explicit control flow, and the same IR can be turned into x86-64, ARM or bytecode. Assembly is tied to one processor's registers and instructions.
:::

## Costs and trade-offs

- Lowering is O(n) in the size of the AST, and the CFG is built in one more linear pass over the instructions.
- TAC uses more instructions and names than the source, so it costs memory, but every later analysis becomes simpler.
- Production compilers often use **several IRs** at different levels: a high-level one close to the AST for language-specific optimisations, and lower-level ones close to the machine for instruction selection and register allocation. Each lowering step throws away detail the later stages no longer need.
- SSA adds phi functions and many renamed variables. Building it needs extra analysis, but analyses such as constant propagation become faster and simpler on it. That trade is why most optimising compilers adopt SSA.`,
        },
        {
          id: "bytecode-vm",
          title: "Stack bytecode and a virtual machine",
          objectives: [
            "Compile expressions and loops to stack bytecode, backpatching forward jumps",
            "Implement a fetch-decode-execute loop for a stack virtual machine",
            "Count executed instructions and explain dispatch overhead",
          ],
          keyTerms: [
            {
              term: "Operand stack",
              definition: "The VM's stack of intermediate values; instructions pop inputs and push results.",
            },
            {
              term: "Instruction pointer",
              definition: "The index of the next instruction the VM will execute.",
            },
            {
              term: "Backpatching",
              definition: "Emitting a jump with a placeholder target and filling in the real address once it is known.",
            },
            {
              term: "Dispatch loop",
              definition: "The VM loop that fetches each instruction and branches to the code that handles it.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write the VM loop",
            prompt: `Write \`runVm(code)\` that executes stack bytecode and returns an array of printed values. Instructions are arrays:

- \`["PUSH", n]\`, \`["LOAD", name]\`, \`["STORE", name]\` (pops into a variable)
- \`["ADD"]\`, \`["SUB"]\`, \`["MUL"]\`, \`["LT"]\`: pop \`b\`, then pop \`a\`, push \`a op b\`
- \`["JUMP", addr]\`, \`["JUMP_IF_FALSE", addr]\` (always pops the condition)
- \`["PRINT"]\` pops a value into the output; \`["HALT"]\` returns the output.`,
            starter: `function runVm(code) {
  const stack = [];
  const vars = {};
  const out = [];
  let ip = 0;
  // fetch code[ip], advance ip, then execute it
  return out;
}
`,
            solution: `function runVm(code) {
  const stack = [];
  const vars = {};
  const out = [];
  let ip = 0;
  while (true) {
    const [op, arg] = code[ip];
    ip += 1;
    if (op === "PUSH") stack.push(arg);
    else if (op === "LOAD") stack.push(vars[arg]);
    else if (op === "STORE") vars[arg] = stack.pop();
    else if (op === "ADD" || op === "SUB" || op === "MUL" || op === "LT") {
      const b = stack.pop();
      const a = stack.pop();
      if (op === "ADD") stack.push(a + b);
      else if (op === "SUB") stack.push(a - b);
      else if (op === "MUL") stack.push(a * b);
      else stack.push(a < b);
    } else if (op === "JUMP") ip = arg;
    else if (op === "JUMP_IF_FALSE") {
      if (!stack.pop()) ip = arg;
    } else if (op === "PRINT") out.push(stack.pop());
    else if (op === "HALT") return out;
  }
}
`,
            tests: [
              {
                name: "add and print",
                check: "JSON.stringify(runVm([[\"PUSH\", 2], [\"PUSH\", 3], [\"ADD\"], [\"PRINT\"], [\"HALT\"]])) === \"[5]\"",
              },
              {
                name: "operand order for SUB",
                check: "JSON.stringify(runVm([[\"PUSH\", 10], [\"PUSH\", 4], [\"SUB\"], [\"PRINT\"], [\"HALT\"]])) === \"[6]\"",
              },
              {
                name: "variables",
                check: "JSON.stringify(runVm([[\"PUSH\", 6], [\"STORE\", \"x\"], [\"LOAD\", \"x\"], [\"LOAD\", \"x\"], [\"MUL\"], [\"PRINT\"], [\"HALT\"]])) === \"[36]\"",
              },
              {
                name: "a countdown loop",
                check: "JSON.stringify(runVm([[\"PUSH\", 3], [\"STORE\", \"x\"], [\"PUSH\", 0], [\"LOAD\", \"x\"], [\"LT\"], [\"JUMP_IF_FALSE\", 13], [\"LOAD\", \"x\"], [\"PRINT\"], [\"LOAD\", \"x\"], [\"PUSH\", 1], [\"SUB\"], [\"STORE\", \"x\"], [\"JUMP\", 2], [\"HALT\"]])) === \"[3,2,1]\"",
              },
              {
                name: "JUMP_IF_FALSE pops even when it does not jump",
                check: "JSON.stringify(runVm([[\"PUSH\", 7], [\"PUSH\", 1], [\"PUSH\", 2], [\"LT\"], [\"JUMP_IF_FALSE\", 6], [\"PRINT\"], [\"HALT\"]])) === \"[7]\"",
              },
              {
                name: "HALT stops before later instructions",
                check: "JSON.stringify(runVm([[\"PUSH\", 1], [\"PRINT\"], [\"HALT\"], [\"PUSH\", 2], [\"PRINT\"]])) === \"[1]\"",
              },
            ],
            hints: [
              "Loop forever: read code[ip], add 1 to ip, then use if/else on the opcode.",
              "For binary operators pop b first, then a, so that SUB computes a - b in source order.",
              "JUMP_IF_FALSE must pop the condition whether or not it jumps; only set ip when the value is false.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does the compiler backpatch the JUMP_IF_FALSE at the top of a while loop?",
              options: [
                "The loop's end address is unknown when the jump is emitted",
                "Jumps must be written in reverse order",
                "The VM cannot jump forwards",
                "It deletes the jump at compile time if the loop body never runs",
              ],
              answer: 0,
              feedback: [
                "Correct: the exit target is just past the body, which has not been compiled yet, so a placeholder is filled in later.",
                "Instructions are emitted in order; only the target operand is filled in afterwards.",
                "The VM can jump anywhere by setting ip; this jump is in fact a forward one.",
                "The jump is always kept; whether the loop runs is decided at run time.",
              ],
              explain: "Backpatching solves forward references: emit now, fill in the address when it becomes known.",
            },
            {
              type: "scenario",
              scenario: "A VM executes `CONST 7`, `CONST 2`, `BINARY -` with operands popped as b = pop(), then a = pop().",
              prompt: "What value is left on the stack?",
              options: ["5", "-5", "9", "2"],
              answer: 0,
              feedback: [
                "Correct: b = 2 (the top), a = 7, and a - b = 5, matching the source order 7 - 2.",
                "That is b - a; the first pop takes the right operand, which was pushed last.",
                "That would be addition; the instruction is subtraction.",
                "2 was the top value, but it was consumed by the subtraction.",
              ],
              explain: "The right operand is pushed last, so it is popped first.",
            },
          ],
          takeaways: [
            "A bytecode compiler walks the AST once and emits flat instructions; forward jumps are backpatched.",
            "The VM's dispatch loop fetches, decodes and executes one instruction at a time, using an operand stack for intermediate values.",
            "Bytecode beats tree-walking by removing per-node overhead, but every instruction still pays dispatch cost.",
          ],
          body: `The tree-walking interpreter re-examines the shape of the tree every time a loop goes round. A **bytecode compiler** does that work once: it walks the AST a single time and emits a flat list of simple instructions. A **virtual machine (VM)** then runs the list in a tight loop. CPython, the Java Virtual Machine and WebAssembly are all built around **stack machines** of this kind.

## A stack machine

Kite's VM keeps an **operand stack**. Instructions take their inputs from the top of the stack and push their results back:

\`\`\`text
 instruction        effect on the stack           other effect
 CONST v            ... -> ... v
 LOAD name          ... -> ... value              read a variable
 DEFINE name        ... value -> ...              create it in the innermost scope
 STORE name         ... value -> ...              update an existing variable
 BINARY op          ... a b -> ... (a op b)
 NEG                ... a -> ... (-a)
 PRINT              ... value -> ...              print the value
 POP                ... value -> ...              discard the value
 PUSH_SCOPE         unchanged                     open a scope
 POP_SCOPE          unchanged                     close the innermost scope
 JUMP addr          unchanged                     ip = addr
 JUMP_IF_FALSE addr ... cond -> ...               if not cond: ip = addr
 HALT               unchanged                     stop
\`\`\`

The **instruction pointer** (\`ip\`) holds the index of the next instruction. Most instructions just let it move on by one; jumps overwrite it.

\`let\` compiles to \`DEFINE\` and assignment to \`STORE\`. They differ inside a block: \`let x = 5;\` must leave an outer \`x\` alone, while \`x = 5;\` must change it.

## Compiling an AST

The compiler mirrors the evaluator, but instead of computing values it emits instructions that *will* compute them. For an expression, emit code for each operand (leaving both values on the stack), then the operator. That is the same post-order walk that produced three-address code, with the stack standing in for temporaries.

Control flow needs addresses that are not known yet. When the compiler emits the \`JUMP_IF_FALSE\` at the top of a \`while\` loop, it does not yet know where the loop ends. It emits the jump with a placeholder, remembers its index, compiles the body, and then **backpatches** the jump with the real address.

\`\`\`python
import operator

def compile_program(stmts, ending=(("HALT",),)):   # Lesson 15 uses another ending
    code = []

    def expr(e):
        kind = e[0]
        if kind in ("num", "bool"):
            code.append(("CONST", e[1]))
        elif kind == "var":
            code.append(("LOAD", e[1]))
        elif kind == "neg":
            expr(e[1])
            code.append(("NEG",))
        elif kind == "bin":
            expr(e[2])
            expr(e[3])
            code.append(("BINARY", e[1], e[-1]))      # e[-1]: line, for run-time errors
        else:
            raise ValueError("unknown node " + kind)

    def block(stmts):
        scoped = any(s[0] in ("let", "fn") for s in stmts)
        if scoped:
            code.append(("PUSH_SCOPE",))
        for s in stmts:
            stmt(s)
        if scoped:
            code.append(("POP_SCOPE",))

    def stmt(s):
        kind = s[0]
        if kind in ("let", "assign"):
            expr(s[2])
            code.append(("DEFINE" if kind == "let" else "STORE", s[1]))
        elif kind in ("print", "expr"):
            expr(s[1])
            code.append(("PRINT",) if kind == "print" else ("POP",))
        elif kind == "block":
            block(s[1])
        elif kind == "while":
            top = len(code)
            expr(s[1])
            jump_out = len(code)
            code.append(("JUMP_IF_FALSE", None))      # placeholder
            block(s[2])
            code.append(("JUMP", top))
            code[jump_out] = ("JUMP_IF_FALSE", len(code))  # backpatch
        elif kind == "if":
            expr(s[1])
            to_else = len(code)
            code.append(("JUMP_IF_FALSE", None))
            block(s[2])
            to_end = len(code)
            code.append(("JUMP", None))
            code[to_else] = ("JUMP_IF_FALSE", len(code))
            block(s[3])
            code[to_end] = ("JUMP", len(code))
        else:
            raise ValueError("unknown node " + kind)

    for s in stmts:
        stmt(s)
    return code + list(ending)

BINARY = {"+": operator.add, "-": operator.sub, "*": operator.mul,
          "/": operator.floordiv, "%": operator.mod, "==": operator.eq, "!=": operator.ne,
          "<": operator.lt, "<=": operator.le, ">": operator.gt, ">=": operator.ge}

def run(code):
    stack, scopes, ip, steps = [], [{}], 0, 0
    while True:
        op = code[ip]
        ip += 1
        steps += 1
        name = op[0]
        if name == "CONST":
            stack.append(op[1])
        elif name == "DEFINE":
            scopes[-1][op[1]] = stack.pop()
        elif name in ("LOAD", "STORE"):               # innermost scope that has the name
            scope = next(s for s in reversed(scopes) if op[1] in s)
            if name == "LOAD":
                stack.append(scope[op[1]])
            else:
                scope[op[1]] = stack.pop()
        elif name == "NEG":
            stack.append(-stack.pop())
        elif name == "BINARY":
            b = stack.pop()
            a = stack.pop()
            stack.append(BINARY[op[1]](a, b))
        elif name == "PRINT":
            print(stack.pop())
        elif name == "POP":
            stack.pop()
        elif name == "PUSH_SCOPE":
            scopes.append({})
        elif name == "POP_SCOPE":
            scopes.pop()
        elif name == "JUMP":
            ip = op[1]
        elif name == "JUMP_IF_FALSE":
            if not stack.pop():
                ip = op[1]
        elif name == "HALT":
            return steps

# let i = 0; let s = 0; while (i < 3) { s = s + i; i = i + 1; } print s;
program = [
    ("let", "i", ("num", 0)), ("let", "s", ("num", 0)),
    ("while", ("bin", "<", ("var", "i"), ("num", 3)), [
        ("assign", "s", ("bin", "+", ("var", "s"), ("var", "i"))),
        ("assign", "i", ("bin", "+", ("var", "i"), ("num", 1))),
    ]),
    ("print", ("var", "s")),
]
code = compile_program(program)
for addr, op in enumerate(code):
    print(f"{addr:2}  {' '.join(str(x) for x in op[:2])}")
print("steps:", run(code))
\`\`\`

\`\`\`output
 0  CONST 0
 1  DEFINE i
 2  CONST 0
 3  DEFINE s
 4  LOAD i
 5  CONST 3
 6  BINARY <
 7  JUMP_IF_FALSE 17
 8  LOAD s
 9  LOAD i
10  BINARY +
11  STORE s
12  LOAD i
13  CONST 1
14  BINARY +
15  STORE i
16  JUMP 4
17  LOAD s
18  PRINT
19  HALT
3
steps: 50
\`\`\`

The loop, test and body together, is compiled once into addresses 4 to 16, but executed three times. The VM never looks at the AST again. This body declares nothing, so the compiler left out the scope instructions. To stay short, this VM has no functions, no \`true\`/\`false\` printing and no line numbers in its errors; Lesson 15 adds them.

## Compiling if and else

An \`if\` with an \`else\` needs two forward jumps, both backpatched. The condition's jump skips the then-branch when the condition is false, and an unconditional jump at the end of the then-branch skips over the else-branch:

\`\`\`text
        <condition>
        JUMP_IF_FALSE else_start   --+
        <then statements>            |
        JUMP end            --+      |
 else_start:                  |  <---+
        <else statements>     |
 end:                     <---+
\`\`\`

Exactly one branch runs, and each branch is compiled once. That is the \`if\` case in the compiler above. A block that declares names is wrapped in \`PUSH_SCOPE\` and \`POP_SCOPE\`, so its \`let\` variables disappear when it ends.

Real bytecode is packed more tightly than a list of tuples. Since Python 3.6, CPython's bytecode is built from fixed two-byte units, an opcode byte and an argument byte, with an extra prefix instruction when an argument does not fit in one byte. Fixed-size units make fetching and decoding cheap.

## Worked example

Follow the stack through one pass of the loop, starting at address 4 with \`i = 0\` and \`s = 0\`.

\`\`\`text
 addr  instruction           stack after    note
  4    LOAD i                [0]
  5    CONST 3               [0, 3]
  6    BINARY <              [True]
  7    JUMP_IF_FALSE 17      []             True, so no jump
  8    LOAD s                [0]
  9    LOAD i                [0, 0]
 10    BINARY +              [0]
 11    STORE s               []             s = 0
 12    LOAD i                [0]
 13    CONST 1               [0, 1]
 14    BINARY +              [1]
 15    STORE i               []             i = 1
 16    JUMP 4                []             ip = 4
\`\`\`

Each pass costs 13 instructions. Three passes cost 39, the fourth test (addresses 4 to 7, then the jump to 17) costs 4, the setup costs 4 and the ending (\`LOAD s\`, \`PRINT\`, \`HALT\`) costs 3: 39 + 4 + 4 + 3 = 50, which matches the step count printed above. Notice the stack is empty at the start and end of each statement; only expressions use it.

:::warning Misconception: "Bytecode is machine code for a virtual processor, so it runs at machine speed"
No processor executes bytecode directly. Every bytecode instruction is carried out by a few dozen real machine instructions in the VM loop: fetch the opcode, branch to its handler, pop, push. Bytecode is faster than tree-walking because the decoding is cheap and the data is compact, not because it is native code.
:::

## Costs and trade-offs

- **Compilation** is one O(n) pass over the AST, done once, however many times the code then runs.
- **Dispatch overhead** is paid on every executed instruction. The 50 steps above each pass through the \`if\`/\`elif\` chain; real VMs use a jump table or "computed goto" so dispatch costs a single indirect branch. CPython's evaluation loop can use computed gotos when the C compiler supports them.
- **Stack versus naming**: stack bytecode is compact (no operand names for temporaries) and very easy to generate, but needs extra instructions to shuffle values. Lesson 16 compares register-based VMs.
- **Variables by name**: this VM stores variables in dicts keyed by name. Real VMs resolve local names to numbered slots at compile time, as CPython does with \`LOAD_FAST\`, which makes each variable access an array index.`,
        },
        {
          id: "stack-frames",
          title: "Stack frames, calls and recursion",
          objectives: [
            "Describe what a stack frame stores and when frames are pushed and popped",
            "Trace recursive calls through a VM's frame stack",
            "Explain calling conventions, stack depth limits and tail calls",
          ],
          keyTerms: [
            {
              term: "Stack frame",
              definition: "The record for one active call: arguments, locals, return address and saved state.",
            },
            {
              term: "Return address",
              definition: "The instruction in the caller where execution continues after a call returns.",
            },
            {
              term: "Calling convention",
              definition: "Rules for where arguments and results go and which registers each side must preserve.",
            },
            {
              term: "Tail call",
              definition: "A call that is a function's final action, so its frame can be reused by the callee.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Trace the call stack",
            language: "python",
            prompt: "This program keeps its own list of frames as it recurses. What does it print?",
            code: `stack = []

def total(n):
    stack.append(n)
    print("push", stack)
    result = 0 if n == 0 else n + total(n - 1)
    stack.pop()
    print("pop", n, "->", result)
    return result

print("answer", total(2))`,
            accept: [
              `push [2]
push [2, 1]
push [2, 1, 0]
pop 0 -> 0
pop 1 -> 1
pop 2 -> 3
answer 3`,
            ],
            explain: "Three frames are pushed (n = 2, 1, 0) before any returns. They are popped in reverse order: total(0) returns 0, total(1) returns 1, total(2) returns 3.",
          },
          check: [
            {
              type: "single",
              prompt: "How many frames are on a VM's call stack at the deepest point of `fact(6)`, counting main?",
              options: ["6", "7", "8", "1"],
              answer: 1,
              feedback: [
                "That counts only the fact calls with n from 6 down to 1, and forgets main.",
                "Correct: main plus fact(6), fact(5), ... fact(1) is 7 frames.",
                "fact(1) returns without calling fact(0), so there is no eighth frame.",
                "Recursion keeps every unfinished caller's frame, so the stack grows with depth.",
              ],
              explain: "The lesson's fact stops at n <= 1, so fact(n) is active n times at the deepest point (n down to 1), plus the frame of the caller.",
            },
            {
              type: "single",
              prompt: "Under the System V AMD64 convention on Linux, where does the first integer argument of a call go?",
              options: ["On the stack", "In rax", "In rdi", "In rcx"],
              answer: 2,
              feedback: [
                "Only arguments beyond the sixth go on the stack in this convention.",
                "rax carries the return value back to the caller.",
                "Correct: the first six integer or pointer arguments go in rdi, rsi, rdx, rcx, r8 and r9.",
                "rcx is the first argument register on Windows x64, and the fourth on System V.",
              ],
              explain: "Calling conventions are platform rules; mixing them up breaks calls between separately compiled code.",
            },
          ],
          takeaways: [
            "Each call pushes a frame with its own arguments, locals and return address; returning pops it.",
            "Recursion uses stack space proportional to its depth, which is why deep recursion hits limits such as Python's default of 1000.",
            "Calling conventions fix where arguments and results go; tail-call elimination lets some calls reuse their frame.",
          ],
          body: `The VM in the last lesson had no functions. Real programs call functions, which call other functions, which may call themselves. Each active call needs its own parameters, its own local variables and a note of where to continue when it finishes. That bundle is a **stack frame**, and the frames of all active calls form the **call stack**.

## What a frame holds

A frame is pushed when a function is called and popped when it returns. Whether the machine is a bytecode VM or a real processor, a frame holds roughly the same things:

\`\`\`text
 call stack while fact(1) runs (fact(3) called from main)

 +---------------------------+  <- top: the running call
 | fact   n = 1              |
 |        return to: fact+11 |
 +---------------------------+
 | fact   n = 2              |
 |        return to: fact+11 |
 +---------------------------+
 | fact   n = 3              |
 |        return to: main+2  |
 +---------------------------+
 | main   (no locals)        |
 +---------------------------+  <- bottom
\`\`\`

- **Arguments and locals**: each frame has its own \`n\`, which is why recursion works. Three calls to \`fact\` hold three different values of \`n\` at the same time.
- **Return address**: where to resume in the caller. All the inner calls return to the same instruction inside \`fact\`, the multiply that follows the call.
- **Saved state**: on a real processor, register values the caller needs back.

## Calls in a bytecode VM

Here is a small VM with \`CALL\` and \`RETURN\`. To keep the trace short, its bytecode names the function directly and each frame has a flat dict of locals. \`CALL\` pops the arguments, pushes a new frame whose instruction pointer starts at 0, and lets the loop continue there. \`RETURN\` pops the frame; the result stays on the operand stack for the caller, whose saved instruction pointer says where to carry on.

\`\`\`python
FACT = [
    ("LOAD", "n"), ("CONST", 1), ("BINARY", "<="), ("JUMP_IF_FALSE", 6),
    ("CONST", 1), ("RETURN",),
    ("LOAD", "n"), ("LOAD", "n"), ("CONST", 1), ("BINARY", "-"),
    ("CALL", "fact", 1), ("BINARY", "*"), ("RETURN",),
]
MAIN = [("CONST", 3), ("CALL", "fact", 1), ("PRINT",), ("HALT",)]
FUNCTIONS = {"fact": (["n"], FACT)}
OPS = {"<=": lambda a, b: a <= b, "-": lambda a, b: a - b, "*": lambda a, b: a * b}

def run():
    stack = []
    frames = [{"name": "main", "code": MAIN, "ip": 0, "locals": {}}]
    while True:
        frame = frames[-1]
        op = frame["code"][frame["ip"]]
        frame["ip"] += 1
        kind = op[0]
        if kind == "CONST":
            stack.append(op[1])
        elif kind == "LOAD":
            stack.append(frame["locals"][op[1]])
        elif kind == "BINARY":
            b, a = stack.pop(), stack.pop()
            stack.append(OPS[op[1]](a, b))
        elif kind == "JUMP_IF_FALSE":
            if not stack.pop():
                frame["ip"] = op[1]
        elif kind == "CALL":
            params, code = FUNCTIONS[op[1]]
            args = [stack.pop() for _ in range(op[2])][::-1]
            frames.append({"name": op[1], "code": code, "ip": 0,
                           "locals": dict(zip(params, args))})
            shown = ", ".join(map(str, args))
            print("  " * (len(frames) - 2) + f"call {op[1]}({shown})  depth {len(frames)}")
        elif kind == "RETURN":
            done = frames.pop()
            shown = ", ".join(map(str, done["locals"].values()))
            print("  " * (len(frames) - 1) + f"return {stack[-1]} from {done['name']}({shown})")
        elif kind == "PRINT":
            print("printed", stack.pop())
        elif kind == "HALT":
            return

run()
\`\`\`

\`\`\`output
call fact(3)  depth 2
  call fact(2)  depth 3
    call fact(1)  depth 4
    return 1 from fact(1)
  return 2 from fact(2)
return 6 from fact(3)
printed 6
\`\`\`

The deepest point has four frames: \`main\` and three \`fact\` calls. Each call's \`n\` lives in its own \`locals\` dict, so the inner calls never disturb the outer ones.

## Function values and closures

Kite functions are values: \`return next;\` hands one back, and it must remember its scope. So \`CALL\` cannot look a name up in a table. Three more cases complete Lesson 14's compiler. Put them before the final \`else\` of \`expr\` and \`stmt\`:

\`\`\`text
elif kind == "call":                      # goes in expr
    expr(e[1])                            # the function value itself
    for arg in e[2]:
        expr(arg)
    code.append(("CALL", len(e[2]), e[-1]))
elif kind == "return":                    # goes in stmt
    expr(s[1])
    code.append(("RETURN",))
elif kind == "fn":                        # goes in stmt
    body = compile_program(s[3], [("CONST", 0), ("RETURN",)])
    code.append(("CLOSURE", s[2], body))
    code.append(("DEFINE", s[1]))
\`\`\`

Every body ends with \`CONST 0\`, \`RETURN\`, so a function that reaches its end returns 0. A call pushes the function value, then the arguments. In the full VM, a frame holds an environment instead of a flat dict, and \`CLOSURE\` saves the current one:

\`\`\`python
import operator

class Environment:                         # as in Lesson 12
    def __init__(self, parent=None):
        self.values, self.parent = {}, parent

    def find(self, name):
        env = self
        while name not in env.values:
            env = env.parent
        return env

class KiteError(Exception):
    def __init__(self, line, problem):
        super().__init__(f"Runtime error on line {line}: {problem}")

BINARY = {"+": operator.add, "-": operator.sub, "*": operator.mul,
          "/": operator.floordiv, "%": operator.mod, "==": operator.eq, "!=": operator.ne,
          "<": operator.lt, "<=": operator.le, ">": operator.gt, ">=": operator.ge}

def show(value):
    return {True: "true", False: "false"}[value] if isinstance(value, bool) else str(value)

def run(code):
    stack = []
    frames = [{"code": code, "ip": 0, "env": Environment()}]
    while True:
        frame = frames[-1]
        env = frame["env"]
        op = frame["code"][frame["ip"]]
        frame["ip"] += 1
        kind = op[0]
        if kind == "CONST":
            stack.append(op[1])
        elif kind == "LOAD":
            stack.append(env.find(op[1]).values[op[1]])
        elif kind == "STORE":
            env.find(op[1]).values[op[1]] = stack.pop()
        elif kind == "DEFINE":
            env.values[op[1]] = stack.pop()
        elif kind == "PUSH_SCOPE":
            frame["env"] = Environment(env)
        elif kind == "POP_SCOPE":
            frame["env"] = env.parent
        elif kind == "NEG":
            stack.append(-stack.pop())
        elif kind == "BINARY":
            b, a = stack.pop(), stack.pop()
            if op[1] in ("/", "%") and b == 0:
                raise KiteError(op[2], "division by zero")
            stack.append(BINARY[op[1]](a, b))
        elif kind == "PRINT":
            print(show(stack.pop()))
        elif kind == "POP":
            stack.pop()
        elif kind == "JUMP":
            frame["ip"] = op[1]
        elif kind == "JUMP_IF_FALSE":
            if not stack.pop():
                frame["ip"] = op[1]
        elif kind == "CLOSURE":
            stack.append(("function", op[1], op[2], env))    # params, code, closure
        elif kind == "CALL":
            args = [stack.pop() for _ in range(op[1])][::-1]
            fn = stack.pop()
            if not isinstance(fn, tuple):
                raise KiteError(op[2], "not a function")
            _, params, body, closure = fn
            if len(args) != len(params):
                raise KiteError(op[2], f"expected {len(params)} argument(s) but got {len(args)}")
            local = Environment(closure)                     # parent = definition env
            local.values.update(zip(params, args))
            frames.append({"code": body, "ip": 0, "env": local})
        elif kind == "RETURN":
            frames.pop()                                     # drops its open scopes too
        elif kind == "HALT":
            return

NEXT = [("LOAD", "count"), ("CONST", 1), ("BINARY", "+", 4), ("STORE", "count"),
        ("LOAD", "count"), ("RETURN",), ("CONST", 0), ("RETURN",)]
MAKE_COUNTER = [("CONST", 0), ("DEFINE", "count"),
                ("CLOSURE", [], NEXT), ("DEFINE", "next"),
                ("LOAD", "next"), ("RETURN",), ("CONST", 0), ("RETURN",)]
MAIN = [("CLOSURE", [], MAKE_COUNTER), ("DEFINE", "make_counter"),
        ("LOAD", "make_counter"), ("CALL", 0, 9), ("DEFINE", "c"),
        ("LOAD", "c"), ("CALL", 0, 10), ("POP",),
        ("LOAD", "c"), ("CALL", 0, 11), ("PRINT",), ("HALT",)]
run(MAIN)
\`\`\`

\`\`\`output
2
\`\`\`

This is the bytecode for Lesson 12's \`make_counter\`, called twice. With the parts joined in one file, \`run(compile_program(KiteParser(lex(source)).program()))\` builds the same instructions from the source and prints the same 2. The new frame's environment has the *closure's* environment as its parent, never the caller's, so both calls update the same \`count\`. \`POP\` discards the unused result of \`c();\`. \`RETURN\` works from inside nested blocks too: the open scopes belong to the frame and go with it.

## Worked example

Trace \`fact(3)\` through the first VM's frames.

1. \`main\` pushes 3 and executes \`CALL fact 1\`. Frame 2 starts with \`n = 3\`. \`n <= 1\` is false, so it jumps to address 6, pushes \`n\` (3), then computes \`n - 1\` = 2 and calls \`fact\` again. Frame 3 starts with \`n = 2\`.
2. The same happens again: frame 4 starts with \`n = 1\`.
3. In frame 4, \`n <= 1\` is true. It pushes 1 and returns. Frame 4 is popped; the operand stack still holds the 3 and the 2 that frames 2 and 3 pushed before their calls, plus the result 1.
4. Frame 3 resumes at address 11, \`BINARY *\`: 2 x 1 = 2. It returns 2.
5. Frame 2 resumes at address 11: 3 x 2 = 6. It returns 6, and \`main\` prints it.

The maximum depth was 4 frames for \`fact(3)\`. In general, \`fact(n)\` needs n + 1 frames, so its memory use is **O(n)** even though it stores only one number per frame.

## Calling conventions on real hardware

On a real processor the frame lives in memory on the machine stack, and a **calling convention** fixes the details so that code from different compilers can call each other. On Linux and macOS, x86-64 code follows the System V AMD64 convention: the first six integer or pointer arguments go in the registers \`rdi\`, \`rsi\`, \`rdx\`, \`rcx\`, \`r8\` and \`r9\`, further arguments go on the stack, and the result comes back in \`rax\`. Windows x64 uses a different convention, with the first four arguments in \`rcx\`, \`rdx\`, \`r8\` and \`r9\`. The x86 \`call\` instruction pushes the return address; \`ret\` pops it and jumps there.

Conventions also split registers into **caller-saved** (a called function may overwrite them, so the caller must save any it needs) and **callee-saved** (a function that uses them must restore them before returning). That split is a trade-off: each side saves only what it actually uses.

:::warning Misconception: "Recursion copies the whole function each time"
The code exists once. A call only allocates a frame holding the arguments, locals and a return address, often a few dozen bytes. Recursion costs **stack space proportional to its depth**, which is why very deep recursion fails. CPython limits Python-level recursion: \`sys.getrecursionlimit()\` returns 1000 by default, and exceeding it raises \`RecursionError\`.
:::

## Costs and trade-offs

- **Time**: a call costs pushing arguments, a jump, setting up a frame, and the reverse on return. For tiny functions that overhead can exceed the work done, which is why optimising compilers **inline** small functions, copying their body into the caller.
- **Space**: O(depth) frames. A loop rewritten as recursion trades O(1) space for O(n).
- **Tail calls**: when a function's last action is to call another function and return its result, the caller's frame is no longer needed, and the callee can reuse it. The Scheme standard requires implementations to do this, so tail-recursive loops run in constant space. CPython deliberately does not, which keeps every frame visible in tracebacks at the cost of stack depth.`,
        },
        {
          id: "register-allocation",
          title: "Register machines and register allocation",
          objectives: [
            "Compare stack and register instruction sets for the same statement",
            "Build an interference graph from live sets",
            "Allocate registers by greedy graph colouring and decide when to spill",
          ],
          keyTerms: [
            {
              term: "Register",
              definition: "A small, very fast storage cell inside the processor that instructions operate on.",
            },
            {
              term: "Live range",
              definition: "The stretch of code over which a variable holds a value that may still be read.",
            },
            {
              term: "Interference graph",
              definition: "A graph with an edge between two variables that are live at the same time.",
            },
            {
              term: "Spilling",
              definition: "Keeping a value in memory instead of a register because no register is free.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Greedy register allocation",
            prompt: `Write \`allocate(graph, order, k)\`.

- \`graph\` maps each variable to the set of variables it interferes with.
- Visit variables in the list \`order\`. Give each the lowest register \`"r0"\`, \`"r1"\`, ... \`"r{k-1}"\` not already given to one of its neighbours.
- If none is free, assign \`"spill"\`. A spilled neighbour does not block any register.

Return a dict from variable to register name.`,
            starter: `def allocate(graph, order, k):
    result = {}
    for var in order:
        result[var] = "r0"
    return result
`,
            solution: `def allocate(graph, order, k):
    result = {}
    for var in order:
        taken = {result[n] for n in graph[var] if n in result}
        free = ["r" + str(i) for i in range(k) if "r" + str(i) not in taken]
        result[var] = free[0] if free else "spill"
    return result
`,
            tests: [
              {
                name: "a chain needs only two registers",
                check: "allocate({\"a\": {\"b\"}, \"b\": {\"a\", \"c\"}, \"c\": {\"b\"}}, [\"a\", \"b\", \"c\"], 2) == {\"a\": \"r0\", \"b\": \"r1\", \"c\": \"r0\"}",
              },
              {
                name: "a triangle spills with two registers",
                check: "allocate({\"x\": {\"y\", \"z\"}, \"y\": {\"x\", \"z\"}, \"z\": {\"x\", \"y\"}}, [\"x\", \"y\", \"z\"], 2) == {\"x\": \"r0\", \"y\": \"r1\", \"z\": \"spill\"}",
              },
              {
                name: "a triangle fits in three registers",
                check: "allocate({\"x\": {\"y\", \"z\"}, \"y\": {\"x\", \"z\"}, \"z\": {\"x\", \"y\"}}, [\"x\", \"y\", \"z\"], 3)[\"z\"] == \"r2\"",
              },
              {
                name: "variables with no interference share r0",
                check: "allocate({\"p\": set(), \"q\": set()}, [\"p\", \"q\"], 1) == {\"p\": \"r0\", \"q\": \"r0\"}",
              },
              {
                name: "order changes the result",
                check: "allocate({\"a\": {\"b\", \"c\"}, \"b\": {\"a\"}, \"c\": {\"a\"}}, [\"b\", \"c\", \"a\"], 2) == {\"b\": \"r0\", \"c\": \"r0\", \"a\": \"r1\"}",
              },
              {
                name: "spilled neighbours do not block registers",
                check: "allocate({\"x\": {\"y\", \"z\", \"w\"}, \"y\": {\"x\", \"z\", \"w\"}, \"z\": {\"x\", \"y\", \"w\"}, \"w\": {\"x\", \"y\", \"z\"}}, [\"x\", \"y\", \"z\", \"w\"], 2) == {\"x\": \"r0\", \"y\": \"r1\", \"z\": \"spill\", \"w\": \"spill\"}",
              },
            ],
            hints: [
              "For each variable, collect the registers already given to its neighbours that appear in result.",
              "Try r0, r1, ... up to r{k-1} and take the first one not in that set.",
              "If every register is taken, store \"spill\". Because spill is not a register name, it never blocks r0 to r{k-1}.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In a straight-line block (no branches or loops), five variables are such that no more than two of them are ever live together. What is the fewest registers that could hold them all without spilling?",
              options: ["5", "2", "3", "1"],
              answer: 1,
              feedback: [
                "Variables whose lifetimes do not overlap can share a register, so five is far more than needed.",
                "Correct: as in the lesson's first program, two registers suffice when at most two values are live at once (for straight-line code like this).",
                "A third register would only be needed if three values were live at the same time.",
                "Two values are live together at some point, so they cannot share one register.",
              ],
              explain: "Registers hold live values, not variables. The maximum number of simultaneously live values is the key quantity for straight-line code.",
            },
            {
              type: "single",
              prompt: "Why do JIT compilers often prefer linear-scan allocation to graph colouring?",
              options: [
                "It never needs to spill",
                "It allocates much faster",
                "It always finds optimal colourings",
                "It needs no liveness information",
              ],
              answer: 1,
              feedback: [
                "Linear scan spills when too many ranges overlap, like any allocator.",
                "Correct: one pass over sorted live ranges is fast, and a JIT's compile time is paid while the program runs.",
                "Optimal colouring is NP-complete; linear scan usually produces somewhat worse code.",
                "Linear scan works directly on live ranges, which come from liveness analysis.",
              ],
              explain: "Allocation is a speed-versus-quality trade-off, and JITs weight compile speed heavily.",
            },
          ],
          takeaways: [
            "Stack bytecode is compact and easy to generate; register code executes fewer, larger instructions.",
            "Variables that are live at the same time interfere; allocating registers is colouring the interference graph.",
            "When no register is free a value is spilled to memory; JITs often use fast linear-scan allocation instead of colouring.",
          ],
          body: `Kite's VM keeps intermediate values on a stack. Real processors do not work that way: they compute in a small set of **registers**, fast storage cells inside the processor. x86-64 has 16 general-purpose integer registers. A compiler that targets real hardware must decide which value lives in which register at each moment. That decision is **register allocation**, and it is one of the most important jobs in a native-code compiler.

## Stack machines versus register machines

Compare one Kite statement, \`a = b + c\`, in the two styles:

\`\`\`text
 stack machine                 register machine
 LOAD  b      push b           ADD  r0, r1, r2    r0 = r1 + r2
 LOAD  c      push c           (b in r1, c in r2, a in r0)
 ADD          pop 2, push 1
 STORE a      pop into a
 4 instructions, each small    1 instruction, but it names
 (operands are implicit)       three registers, so it is larger
\`\`\`

- A **stack machine** has short instructions because operands are implicit: "add the top two values". Code generation is trivial, as Lesson 14 showed. The cost is more instructions executed, so more dispatch overhead in a VM. The JVM, CPython and WebAssembly use stack bytecode.
- A **register machine** names its operands. Each instruction is bigger, but fewer are executed and values are not copied on and off a stack. Lua moved from a stack VM to a register VM in version 5.0, and Android's Dalvik VM was register-based.

For a bytecode VM, "registers" are just numbered slots in the current frame, so there can be as many as needed. For real hardware the number is fixed, and that is where allocation gets hard.

## Live ranges and interference

A variable is **live** at a point if its current value may still be read later. Two variables that are live at the same time cannot share a register. Variables whose live ranges do not overlap can.

Consider this three-address code:

\`\`\`text
 line  instruction     live after this line
 1     a = 1           {a}
 2     b = 2           {a, b}
 3     c = a + b       {a, c}       (b is dead: never read again)
 4     d = a * 2       {c, d}       (a is dead)
 5     e = c + d       {e}
 6     print e         {}
\`\`\`

Build an **interference graph**: one node per variable, and an edge between two variables whenever one is defined while the other is live. Allocating registers is then **graph colouring**: give each node a colour (register) so that no edge joins two nodes of the same colour.

\`\`\`text
   b --- a --- c --- d          e   (no edges)
\`\`\`

## Greedy colouring with spilling

Colouring a graph with the fewest colours is NP-complete in general, so compilers use heuristics. A simple one: visit the variables in some order and give each the lowest-numbered register not used by an already-coloured neighbour. If none is free, **spill** the variable: keep it in memory (on the stack frame) and load it when needed.

\`\`\`python
def live_after(code):
    """code: list of (dest, [sources]). Returns the live set after each line."""
    live, result = set(), []
    for dest, sources in reversed(code):
        result.append(set(live))
        live = (live - {dest}) | set(sources)
    return result[::-1]

def interference(code):
    graph = {dest: set() for dest, _ in code if dest}
    for (dest, _), live in zip(code, live_after(code)):
        for other in live - {dest}:
            if dest:
                graph[dest].add(other)
                graph[other].add(dest)
    return graph

def allocate(graph, k):
    colour = {}
    for var in graph:                                  # definition order
        taken = {colour[n] for n in graph[var] if n in colour}
        free = [f"r{r}" for r in range(k) if f"r{r}" not in taken]
        colour[var] = free[0] if free else "spill"
    return colour

program1 = [("a", []), ("b", []), ("c", ["a", "b"]), ("d", ["a"]),
            ("e", ["c", "d"]), (None, ["e"])]
program2 = [("a", []), ("b", []), ("c", []), ("t", ["a", "b"]),
            ("u", ["t", "c"]), (None, ["u"])]
for prog in (program1, program2):
    graph = interference(prog)
    print({v: sorted(ns) for v, ns in graph.items()})
    print(" 2 registers:", allocate(graph, 2))
\`\`\`

\`\`\`output
{'a': ['b', 'c'], 'b': ['a'], 'c': ['a', 'd'], 'd': ['c'], 'e': []}
 2 registers: {'a': 'r0', 'b': 'r1', 'c': 'r1', 'd': 'r0', 'e': 'r0'}
{'a': ['b', 'c'], 'b': ['a', 'c'], 'c': ['a', 'b', 't'], 't': ['c'], 'u': []}
 2 registers: {'a': 'r0', 'b': 'r1', 'c': 'spill', 't': 'r0', 'u': 'r0'}
\`\`\`

The first program has five variables but needs only two registers, because no more than two values are ever live at once. The second program keeps \`a\`, \`b\` and \`c\` live together after line 3, so with two registers one of them must be spilled.

## Worked example

Colour the first program's graph with two registers, r0 and r1, visiting variables in definition order.

1. \`a\`: no neighbour is coloured yet. Give it **r0**.
2. \`b\`: its neighbour \`a\` has r0. Give it **r1**.
3. \`c\`: its neighbours are \`a\` (r0) and \`d\` (not yet coloured). Give it **r1**. That is safe: \`b\` also has r1, but \`b\` is dead by the time \`c\` is written.
4. \`d\`: its only neighbour \`c\` has r1. Give it **r0**, reusing \`a\`'s register now that \`a\` is dead.
5. \`e\`: no neighbours. Give it **r0**.

Five variables fit in two registers. The result reads naturally as machine code: \`r1 = r0 + r1\` for line 3, \`r0 = r0 * 2\` for line 4, \`r0 = r1 + r0\` for line 5.

:::warning Misconception: "Every variable needs its own register"
Registers hold *values that are still needed*, not variables. Once a variable is dead its register is free for something else, which is why a function with 50 local variables can run comfortably on a processor with 16 registers. When too many values really are live at once, the compiler spills some to memory; the program still works, just a little slower.
:::

## Costs and trade-offs

- **Spill cost**: a spilled value costs a memory store and later loads. Memory is far slower than registers, so allocators spill values used least often, and avoid spilling inside loops.
- **Allocation time**: graph-colouring allocators (in the style of Chaitin's) produce good code but cost time roughly quadratic in the worst case, because the graph can have an edge for every pair of variables. **Linear-scan** allocation sorts live ranges and assigns registers in one pass. It produces somewhat worse code much faster, which is why it is popular in JIT compilers, where compile time is paid while the user waits.
- **Order matters**: greedy colouring depends on the visiting order. Better heuristics colour the most constrained variables first.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A team's VM spends most of its time in the dispatch loop. Profiling shows the average instruction does very little work.",
            prompt: "Which change most directly reduces the overhead they measured?",
            options: [
              "Generate fewer, larger instructions",
              "Add more temporaries to the IR",
              "Store variables in a dict by name",
              "Run constant folding on the source",
            ],
            answer: 0,
            feedback: [
              "Correct: fewer dispatches for the same work, as register-based or superinstruction designs aim for.",
              "Temporaries are an IR detail; they do not reduce the number of instructions dispatched at run time.",
              "Name lookups add work per variable access; slot indexes are faster.",
              "Folding removes an instruction only where every operand is a constant; the rest are dispatched as before.",
            ],
            explain: "Dispatch overhead is paid per executed instruction, so doing more work per instruction reduces it.",
          },
          {
            type: "multi",
            prompt: "Which of these does a stack frame typically hold? Select all that apply.",
            options: [
              "The return address in the caller",
              "The function's local variables",
              "A copy of the function's code",
              "The call's arguments",
              "The source file name of the caller",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Held: it tells the machine where to continue after the call.",
              "Held: each call needs its own locals, which is what makes recursion work.",
              "Not held: code exists once and every frame points into it.",
              "Held: arguments become the callee's parameters.",
              "Not held: debuggers find this from separate tables, not from the frame itself.",
            ],
            explain: "A frame is small: arguments, locals, return address and saved state.",
          },
          {
            type: "fill",
            prompt: "A compiled loop costs 13 VM instructions per pass. The code before it costs 4, its last, failing test costs 4 and the code after it costs 3. Counting `i` up from 0 while `i < 3`, the program executes 50 instructions. If the limit is changed to `i < 5`, it executes ____ instructions.",
            accept: ["76"],
            explain: "Setup 4 + five passes of 13 + the final test 4 + the ending 3 = 76, which the VM's step counter confirms.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the binary-operator case so that `a - b` is computed in source order.",
            code: `elif name == "BINARY":
    b = stack.pop()
    a = ____
    stack.append(BINARY[op[1]](a, b))`,
            accept: ["stack.pop()"],
            explain: "The right operand was pushed last and is popped first; the left operand is popped second.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "Programs compiled with this code never leave their while loops. Click the faulty line.",
            code: `elif s[0] == "while":
    top = len(code)
    expr(s[1])
    jump_out = len(code)
    code.append(("JUMP_IF_FALSE", None))
    for inner in s[2]:
        stmt(inner)
    code.append(("JUMP", top))
    code[jump_out] = ("JUMP_IF_FALSE", top)`,
            answerLine: 9,
            fix: "    code[jump_out] = (\"JUMP_IF_FALSE\", len(code))",
            explain: "The exit jump must go just past the loop, to len(code) after the back-jump is emitted. Jumping to top re-tests the condition forever.",
          },
          {
            type: "single",
            prompt: "What does a register allocator do when more values are live at once than there are registers?",
            options: [
              "Reports a compile error",
              "Spills some values to memory",
              "Merges the extra values",
              "Splits the program into threads",
            ],
            answer: 1,
            feedback: [
              "Compilers never reject a program for needing too many registers; they fall back to memory.",
              "Correct: spilled values live in the stack frame and are loaded when needed, at some speed cost.",
              "Two live values hold different data and cannot share storage.",
              "Allocation is about storage within one sequence of code, not about concurrency.",
            ],
            explain: "Spilling keeps the program correct and costs extra loads and stores.",
          },
          {
            type: "single",
            prompt: "A faulty Kite VM ignores the environment that `CLOSURE` saved. Its `CALL` links each new environment to the caller's instead. Which program fails on it?",
            options: [
              "fn f(n) { return n + 1; } print f(1);",
              "let x = 1; fn f() { return x; } print f();",
              "fn f() { let k = 5; fn g() { return k; } return g(); } print f();",
              "fn f() { let k = 5; fn g() { return k; } return g; } print f()();",
            ],
            answer: 3,
            feedback: [
              "n is a parameter, so it is in the new environment itself and the parent link is never followed.",
              "The caller is the global scope, which holds x, so the wrong link happens to lead to the right place.",
              "g is called while f is still running, so the caller's environment is the one that holds k.",
              "Correct: f has returned when g runs. The caller is the global scope, which has no k.",
            ],
            explain: "A function that outlives the call that made it needs the saved environment, because no active frame leads to its variables.",
          },
        ],
      },
    },
    {
      id: "optimisation-and-runtime",
      title: "Optimisation and runtime systems",
      summary: "Optimise three-address code within blocks, analyse liveness across a control-flow graph to a fixed point, manage memory with reference counting and tracing collectors, and see how JIT engines trade startup time for peak speed.",
      lessons: [
        {
          id: "local-optimisations",
          title: "Local optimisations: folding, propagation, CSE and DCE",
          objectives: [
            "Apply constant folding and propagation, common subexpression elimination and dead-code elimination to a basic block",
            "Run optimisation passes repeatedly until they reach a fixed point",
            "Identify transformations that would change a program's observable behaviour",
          ],
          keyTerms: [
            {
              term: "Constant folding",
              definition: "Computing an operation whose operands are known constants at compile time.",
            },
            {
              term: "Constant propagation",
              definition: "Replacing uses of a variable with the constant it is known to hold.",
            },
            {
              term: "Common subexpression elimination",
              definition: "Reusing an earlier result instead of recomputing an identical expression whose operands have not changed.",
            },
            {
              term: "Dead-code elimination",
              definition: "Removing instructions whose results are never used and that have no side effects.",
            },
            {
              term: "Side effect",
              definition: "An observable action beyond producing a value, such as printing or writing to memory others can see.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A constant-folding pass",
            prompt: `Write \`fold(expr)\` for Kite expression ASTs: \`("num", n)\`, \`("bool", b)\`, \`("var", name)\`, \`("neg", e)\`, \`("call", callee, args)\` and \`("bin", op, left, right)\`, where \`op\` is one of \`+ - * / % < <= > >= == !=\`.

- Fold children first, including a call's callee and arguments. Then fold this node if its operands are now all \`num\` nodes. \`/\` is integer division rounding down, like \`//\`.
- Arithmetic folds to a \`num\` node and a comparison to a \`bool\` node.
- Leave any \`/\` or \`%\` by zero unfolded (with its folded children), so the error still happens at run time.
- Do not apply algebra to variables: \`x * 0\` stays as it is.
- Parsed nodes have their line number as an extra last element. If a node has one, the node you return in its place must have it too.`,
            starter: `def fold(expr):
    # Fold the children, then this node
    return expr
`,
            solution: `import operator

OPS = {"+": operator.add, "-": operator.sub, "*": operator.mul,
       "/": operator.floordiv, "%": operator.mod, "==": operator.eq, "!=": operator.ne,
       "<": operator.lt, "<=": operator.le, ">": operator.gt, ">=": operator.ge}

def fold(expr):
    kind = expr[0]
    if kind == "neg":
        inner, line = fold(expr[1]), expr[2:]
        if inner[0] == "num":
            return ("num", -inner[1]) + line
        return ("neg", inner) + line
    if kind == "call":
        return ("call", fold(expr[1]), [fold(a) for a in expr[2]]) + expr[3:]
    if kind == "bin":
        op, left, right, line = expr[1], fold(expr[2]), fold(expr[3]), expr[4:]
        by_zero = op in ("/", "%") and right[1] == 0
        if left[0] == "num" and right[0] == "num" and not by_zero:
            value = OPS[op](left[1], right[1])
            return ("bool" if isinstance(value, bool) else "num", value) + line
        return ("bin", op, left, right) + line
    return expr
`,
            tests: [
              {
                name: "folds a product",
                check: "fold((\"bin\", \"*\", (\"num\", 60), (\"num\", 60))) == (\"num\", 3600)",
              },
              {
                name: "folds inside a larger expression",
                check: "fold((\"bin\", \"+\", (\"var\", \"x\"), (\"bin\", \"*\", (\"num\", 2), (\"num\", 3)))) == (\"bin\", \"+\", (\"var\", \"x\"), (\"num\", 6))",
              },
              {
                name: "folds nested constants completely",
                check: "fold((\"bin\", \"*\", (\"bin\", \"+\", (\"num\", 1), (\"num\", 2)), (\"bin\", \"+\", (\"num\", 3), (\"num\", 4)))) == (\"num\", 21)",
              },
              {
                name: "folds negation and floor division",
                check: "fold((\"neg\", (\"bin\", \"-\", (\"num\", 2), (\"num\", 5)))) == (\"num\", 3) and fold((\"bin\", \"/\", (\"num\", -7), (\"num\", 2))) == (\"num\", -4)",
              },
              {
                name: "division by zero is left for run time",
                check: "fold((\"bin\", \"/\", (\"num\", 1), (\"bin\", \"-\", (\"num\", 2), (\"num\", 2)))) == (\"bin\", \"/\", (\"num\", 1), (\"num\", 0))",
              },
              {
                name: "remainder by zero is left for run time",
                check: "fold((\"bin\", \"%\", (\"num\", 7), (\"num\", 0))) == (\"bin\", \"%\", (\"num\", 7), (\"num\", 0))",
              },
              {
                name: "comparisons fold to bool nodes",
                check: "fold((\"bin\", \"<\", (\"bin\", \"+\", (\"num\", 1), (\"num\", 2)), (\"num\", 4))) == (\"bool\", True) and fold((\"bin\", \"==\", (\"num\", 1), (\"num\", 2))) == (\"bool\", False)",
              },
              {
                name: "call arguments are folded",
                check: "fold((\"call\", (\"var\", \"f\"), [(\"bin\", \"*\", (\"num\", 2), (\"num\", 3)), (\"var\", \"x\")])) == (\"call\", (\"var\", \"f\"), [(\"num\", 6), (\"var\", \"x\")])",
              },
              {
                name: "line numbers are kept",
                check: "fold((\"bin\", \"+\", (\"num\", 1, 4), (\"num\", 2, 4), 4)) == (\"num\", 3, 4) and fold((\"bin\", \"/\", (\"num\", 1, 5), (\"bin\", \"-\", (\"num\", 2, 6), (\"num\", 2, 6), 6), 5)) == (\"bin\", \"/\", (\"num\", 1, 5), (\"num\", 0, 6), 5) and fold((\"neg\", (\"var\", \"x\", 7), 7)) == (\"neg\", (\"var\", \"x\", 7), 7)",
              },
              {
                name: "variables are never folded",
                check: "fold((\"bin\", \"*\", (\"var\", \"x\"), (\"num\", 0))) == (\"bin\", \"*\", (\"var\", \"x\"), (\"num\", 0))",
              },
              {
                name: "a constant on the left of a variable changes nothing",
                check: "fold((\"bin\", \"*\", (\"num\", 2), (\"var\", \"x\"))) == (\"bin\", \"*\", (\"num\", 2), (\"var\", \"x\"))",
              },
              {
                name: "constants under a minus sign are folded",
                check: "fold((\"neg\", (\"bin\", \"+\", (\"var\", \"x\"), (\"bin\", \"*\", (\"num\", 2), (\"num\", 3))))) == (\"neg\", (\"bin\", \"+\", (\"var\", \"x\"), (\"num\", 6)))",
              },
            ],
            hints: [
              "Recurse first: fold the left and right children, then look at what came back.",
              "Only when both folded children are num nodes can you compute the result. isinstance(value, bool) tells you whether to build a bool node.",
              "Check for / or % with a zero right operand before computing, and return the node with its folded children instead. For lines, add expr[4:] to the new bin node: it is () when there is no line.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "After optimisation, which instruction from this block must remain? `a = 2`, `b = a * 3`, `c = b + 1`, `print a`",
              options: ["b = a * 3", "print a", "c = b + 1", "a = 2"],
              answer: 1,
              feedback: [
                "b is used only by c, which is itself unused, so both are dead.",
                "Correct: print has a side effect. After propagation it becomes print 2, and nothing else is needed.",
                "c is never read, so DCE deletes it.",
                "Once 2 is propagated into the print, nothing reads a, and DCE deletes it.",
              ],
              explain: "Propagation turns print a into print 2; then every assignment is unused and side-effect free, so all of them go.",
            },
            {
              type: "scenario",
              scenario: "An optimiser folds `print 10 / (5 - 5);` in a branch that only runs on rare inputs, and the compiler itself crashes with a division error.",
              prompt: "What should the folder do instead?",
              options: [
                "Replace the division with 0",
                "Leave it for run time",
                "Delete the print statement",
                "Report a compile error",
              ],
              answer: 1,
              feedback: [
                "That silently changes the program's behaviour; the original raises an error when it runs.",
                "Correct: the program may never reach that line, and when it does it must fail exactly as unoptimised code would.",
                "print has a side effect, so deleting it changes what the program does.",
                "A correct program might never execute that branch; rejecting it would be wrong.",
              ],
              explain: "Optimisations must preserve observable behaviour, including run-time errors.",
            },
          ],
          takeaways: [
            "Folding, propagation, CSE and DCE remove work inside a basic block, and each pass exposes work for the others.",
            "Passes are repeated until a fixed point, a round in which nothing changes.",
            "Optimisations must keep side effects and run-time errors exactly as the original program had them.",
          ],
          body: `A compiler's first job is to be correct. Its second is to make the code it produces cheaper to run, without changing what the program does. These transformations are called **optimisations**, although they rarely produce the optimal program; they just remove work that is clearly unnecessary. This lesson covers the classic **local** optimisations, which work inside one basic block, and builds a working optimiser for three-address code.

## Four classic transformations

- **Constant folding**: if every operand of an operation is a known constant, compute the result at compile time. \`t = 60 * 60\` becomes \`t = 3600\`. You saw CPython do exactly this in Lesson 1.
- **Constant propagation**: after \`a = 4\`, replace later uses of \`a\` with \`4\`, as long as \`a\` is not reassigned in between. Propagation creates new folding opportunities, and folding creates new constants to propagate.
- **Common subexpression elimination (CSE)**: if \`x + b\` was already computed and neither \`x\` nor \`b\` has changed, reuse the earlier result instead of computing it again.
- **Dead-code elimination (DCE)**: remove instructions whose results are never used, provided they have no side effects such as printing.

\`\`\`text
 before                after propagation    after CSE and DCE
                       and folding
 a = 4                 a = 4                c = x + 8
 b = a * 2             b = 8                t = c * c
 c = x + b             c = x + 8            print t
 d = x + b             d = x + 8
 u = x * 3             u = x * 3
 t = c * d             t = c * d
 print t               print t
\`\`\`

## A working optimiser

The program below represents each instruction as \`(dest, op, left, right)\`. It runs the passes repeatedly until nothing changes, because each pass can expose work for the others.

\`\`\`python
OPS = {"+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b}

def is_const(v):
    return isinstance(v, int)

def propagate_and_fold(code):
    known, out = {}, []                 # known: name -> constant or copied name
    for dest, op, a, b in code:
        a, b = known.get(a, a), known.get(b, b)
        if op in OPS and is_const(a) and is_const(b):
            op, a, b = "=", OPS[op](a, b), None          # fold
        known = {k: v for k, v in known.items() if k != dest and v != dest}
        if op == "=":
            known[dest] = a                              # remember for later uses
        out.append((dest, op, a, b))
    return out

def eliminate_common(code):
    seen, out = {}, []                  # (op, a, b) -> name already holding it
    for dest, op, a, b in code:
        key = (op, a, b)
        if op in OPS and key in seen:
            out.append((dest, "=", seen[key], None))     # reuse: becomes a copy
        else:
            out.append((dest, op, a, b))
        # dest now holds a new value: forget facts that mention it
        seen = {k: v for k, v in seen.items() if dest not in k and v != dest}
        if op in OPS and dest not in (a, b):
            seen[key] = dest
    return out

def eliminate_dead(code, live_out):
    needed, out = set(live_out), []     # live_out: names read after this block
    for dest, op, a, b in reversed(code):
        if op == "print" or dest in needed:
            out.append((dest, op, a, b))
            needed.discard(dest)
            needed |= {v for v in (a, b) if isinstance(v, str)}
    return out[::-1]

def optimise(code, live_out=frozenset()):
    while True:
        new = eliminate_dead(eliminate_common(propagate_and_fold(code)), live_out)
        if new == code:
            return code
        code = new

def show(code):
    for dest, op, a, b in code:
        if op == "print":
            print(f"  print {a}")
        elif op == "=":
            print(f"  {dest} = {a}")
        else:
            print(f"  {dest} = {a} {op} {b}")

block = [("a", "=", 4, None), ("b", "*", "a", 2), ("c", "+", "x", "b"),
         ("d", "+", "x", "b"), ("u", "*", "x", 3), ("t", "*", "c", "d"),
         (None, "print", "t", None)]
result = optimise(block)
show(result)
print(len(block), "instructions ->", len(result))
\`\`\`

\`\`\`output
  c = x + 8
  t = c * c
  print t
7 instructions -> 3
\`\`\`

Seven instructions became three, and the program prints the same value for every \`x\`.

A block must keep every variable that a later block may read. Here the block is the whole program, so \`live_out\` is empty. For a block inside a larger program, leaving it empty would delete code that is still needed. Lesson 18 computes the right set.

## Worked example

Follow the first round of passes on the block above.

1. **Propagate and fold.** \`a = 4\` records \`a -> 4\`. In \`b = a * 2\`, \`a\` becomes 4, both operands are constants, and the instruction folds to \`b = 8\`, recording \`b -> 8\`. \`c = x + b\` becomes \`c = x + 8\`; so does \`d\`. \`x\` is unknown, so nothing else folds.
2. **CSE.** \`c = x + 8\` is new and is remembered. \`d = x + 8\` has the same key, so it becomes the copy \`d = c\`.
3. **DCE**, scanning backwards. \`print t\` is kept and needs \`t\`. \`t = c * d\` is kept and needs \`c\` and \`d\`. \`u = x * 3\` is not needed: deleted. \`d = c\` is kept, \`c = x + 8\` is kept. \`b = 8\` and \`a = 4\` are no longer needed by anyone: deleted.
4. **Second round.** Propagation records the copy \`d -> c\`, so \`t = c * d\` becomes \`t = c * c\`. Now nothing reads \`d\`, and DCE deletes it. A third round changes nothing, so the loop stops.

The interplay matters: CSE created a copy, propagation removed its use, and DCE removed the copy itself.

:::warning Misconception: "Dead-code elimination deletes every statement whose result is unused"
It may only delete code with no observable effect. \`print x;\` has no result but must stay. A call such as \`log(x)\` must stay too, unless the compiler can prove the function has no side effects. Folding has the same rule: Kite's \`1 / 0\` must not be folded into a compile-time crash, because the program might never reach it. The capstone folder leaves such expressions for run time.
:::

## Folding Kite's tree

Constant folding also works directly on the AST, before any IR exists. The exercise folds one expression. This function applies it to a whole program, and every node keeps its line number, so a division left for run time can still report where it is:

\`\`\`python
EXPRESSIONS = {"num", "bool", "var", "neg", "bin", "call"}

def fold_tree(part):
    """Fold every expression in a statement, a block or a whole program."""
    if isinstance(part, list):
        return [fold_tree(p) for p in part]
    if not isinstance(part, tuple):
        return part                              # a name or a line number
    if part[0] in EXPRESSIONS:
        return fold(part)                        # fold is this lesson's exercise
    return tuple(fold_tree(p) for p in part)
\`\`\`

## Peephole optimisation

A related technique works on the final instructions rather than the IR. A **peephole optimiser** slides a small window, two or three instructions wide, along the code and replaces wasteful patterns: a jump to the very next instruction is deleted, a \`STORE x\` immediately followed by \`LOAD x\` can become "duplicate the top of the stack, then store", saving a variable lookup, and multiplying by 2 can become an addition. CPython's compiler applies peephole-style clean-ups like these to the bytecode it generates.

## Costs and trade-offs

- **Compile time**: each pass here is one linear scan with dictionary lookups, O(n) per block, and the loop runs until a **fixed point**, a round in which nothing changes. Production compilers run dozens of passes, so optimisation is often most of the compile time. That is why \`gcc -O0\` and \`-O2\` exist: debug builds skip the work.
- **Debuggability**: after optimisation, variables like \`a\` and \`b\` no longer exist, and a debugger cannot show them. Optimised code is harder to step through.
- **Scope**: these are *local* optimisations, limited to one basic block. Propagating a constant across an \`if\` or into a loop needs **global** data-flow analysis, the subject of the next lesson.`,
        },
        {
          id: "liveness-analysis",
          title: "Data-flow analysis: computing liveness",
          objectives: [
            "Compute use and def sets for basic blocks",
            "Solve the liveness equations by iterating to a fixed point",
            "Explain why the iteration terminates and how its results are used",
          ],
          keyTerms: [
            {
              term: "Data-flow analysis",
              definition: "Computing facts about a program by propagating information along control-flow edges until it stabilises.",
            },
            {
              term: "Live variable",
              definition: "A variable whose current value may be read on some path before being overwritten.",
            },
            {
              term: "use and def sets",
              definition: "Variables a block reads before writing them, and variables it writes.",
            },
            {
              term: "Fixed point",
              definition: "A state in which applying the equations again changes nothing.",
            },
            {
              term: "Backward analysis",
              definition: "An analysis in which information flows from later program points to earlier ones.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Liveness to a fixed point",
            prompt: `Write \`liveness(blocks, succ)\` that returns a pair of dicts \`(live_in, live_out)\` mapping each block name to a set.

- \`blocks\` maps a block name to \`(use, defs)\`, two sets.
- \`succ\` maps a block name to a list of successor block names.

Use the equations \`out[B] = union of in[S] for S in succ[B]\` and \`in[B] = use[B] | (out[B] - defs[B])\`, starting from empty sets and repeating until a full round changes nothing.`,
            starter: `def liveness(blocks, succ):
    live_in = {b: set() for b in blocks}
    live_out = {b: set() for b in blocks}
    # Repeat the equations until nothing changes
    return live_in, live_out
`,
            solution: `def liveness(blocks, succ):
    live_in = {b: set() for b in blocks}
    live_out = {b: set() for b in blocks}
    changed = True
    while changed:
        changed = False
        for b in reversed(list(blocks)):
            use, defs = blocks[b]
            out = set()
            for s in succ[b]:
                out |= live_in[s]
            new_in = use | (out - defs)
            if out != live_out[b] or new_in != live_in[b]:
                live_out[b] = out
                live_in[b] = new_in
                changed = True
    return live_in, live_out
`,
            tests: [
              {
                name: "a single block with no successors",
                check: "liveness({\"B0\": ({\"x\"}, {\"y\"})}, {\"B0\": []}) == ({\"B0\": {\"x\"}}, {\"B0\": set()})",
              },
              {
                name: "straight-line blocks",
                check: "liveness({\"A\": (set(), {\"a\"}), \"B\": ({\"a\"}, {\"b\"}), \"C\": ({\"b\"}, set())}, {\"A\": [\"B\"], \"B\": [\"C\"], \"C\": []})[0] == {\"A\": set(), \"B\": {\"a\"}, \"C\": {\"b\"}}",
              },
              {
                name: "the lesson's loop: live in",
                check: "liveness({\"B0\": (set(), {\"i\", \"s\"}), \"B1\": ({\"i\", \"n\"}, {\"t1\"}), \"B2\": ({\"s\", \"i\"}, {\"s\", \"i\"}), \"B3\": ({\"s\"}, set())}, {\"B0\": [\"B1\"], \"B1\": [\"B2\", \"B3\"], \"B2\": [\"B1\"], \"B3\": []})[0] == {\"B0\": {\"n\"}, \"B1\": {\"i\", \"n\", \"s\"}, \"B2\": {\"i\", \"n\", \"s\"}, \"B3\": {\"s\"}}",
              },
              {
                name: "the lesson's loop: live out",
                check: "liveness({\"B0\": (set(), {\"i\", \"s\"}), \"B1\": ({\"i\", \"n\"}, {\"t1\"}), \"B2\": ({\"s\", \"i\"}, {\"s\", \"i\"}), \"B3\": ({\"s\"}, set())}, {\"B0\": [\"B1\"], \"B1\": [\"B2\", \"B3\"], \"B2\": [\"B1\"], \"B3\": []})[1][\"B2\"] == {\"i\", \"n\", \"s\"}",
              },
              {
                name: "keeps going until nothing changes",
                check: "liveness({b: ({\"A\": {\"x\"}, \"F\": {\"y\"}}.get(b, set()), set()) for b in \"ABCDEF\"}, {\"A\": [\"D\"], \"D\": [\"A\", \"B\"], \"B\": [\"D\", \"E\"], \"E\": [\"B\", \"C\"], \"C\": [\"E\", \"F\"], \"F\": [\"C\"]})[0] == {b: {\"x\", \"y\"} for b in \"ABCDEF\"}",
              },
              {
                name: "a value needed only around a loop back-edge",
                check: "liveness({\"H\": ({\"k\"}, set()), \"L\": (set(), {\"x\"}), \"E\": ({\"x\"}, set())}, {\"H\": [\"L\", \"E\"], \"L\": [\"H\"], \"E\": []})[1][\"L\"] == {\"k\", \"x\"}",
              },
            ],
            hints: [
              "Use a changed flag in a while loop and set it whenever any block's in or out set differs from before.",
              "out[B] is the union of live_in[S] over the successors; start from an empty set and use |=.",
              "Visiting blocks in reverse order is not required for correctness, but it makes the loop finish in fewer rounds.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A block reads x and later writes y. Nothing after it uses y. What is the block's live-in set, if x is not written in the block?",
              options: ["{x, y}", "{}", "{x}", "{y}"],
              answer: 2,
              feedback: [
                "y is written, not read first, and nothing later needs it, so it is not live on entry.",
                "The block reads x before any write to it, so x must be live on entry.",
                "Correct: in = use ∪ (out − def) = {x} ∪ ({} − {y}) = {x}.",
                "y is defined in the block; that removes it from the live-in set rather than adding it.",
              ],
              explain: "use[B] contributes variables read before being written; definitions only remove variables flowing in from out[B].",
            },
            {
              type: "single",
              prompt: "Why is iterative liveness analysis guaranteed to terminate?",
              options: [
                "Every CFG is acyclic",
                "Sets only grow and are finite",
                "It stops after two rounds",
                "Blocks are visited once",
              ],
              answer: 1,
              feedback: [
                "CFGs often have cycles (every loop is one); that is why iteration is needed at all.",
                "Correct: each round can only add variables, and there are finitely many, so the sets must stop changing.",
                "The number of rounds depends on the loop structure; two is typical for simple loops, not a rule.",
                "Blocks are revisited in every round until nothing changes.",
              ],
              explain: "Monotone equations over finite sets always reach a fixed point.",
            },
          ],
          takeaways: [
            "Liveness is a backward data-flow analysis: in = use ∪ (out − def), out = union of successors' in.",
            "Loops make the equations circular, so they are solved by iterating from empty sets to a fixed point.",
            "Liveness feeds register allocation, global dead-code elimination and use-before-assignment checks.",
          ],
          body: `Local optimisations stop at the edge of a basic block. To reason across branches and loops, a compiler needs facts that hold for the whole control-flow graph: "is this variable's value needed later?", "is this variable always assigned before it is read?". **Data-flow analysis** computes such facts by passing information along CFG edges until it settles. This lesson builds the most widely used analysis, **liveness**.

## Liveness, precisely

A variable \`v\` is **live** at a point if some path from that point reads \`v\` before writing it. Register allocation (Lesson 16) needs liveness to build its interference graph, and dead-code elimination across blocks needs it to know which assignments are useless.

For each basic block B, first summarise its own code:

- \`use[B]\`: variables read in B **before** any write to them in B.
- \`def[B]\`: variables written in B.

Then relate blocks with two equations:

\`\`\`text
 out[B] = union of in[S] for every successor S of B
 in[B]  = use[B]  ∪  (out[B] − def[B])
\`\`\`

The first says: a variable is live leaving B if any block that can run next needs it. The second says: a variable is live entering B if B reads it first, or if it is live leaving B and B does not overwrite it. Liveness is a **backward** analysis, because information flows from later uses to earlier points.

## Solving the equations by iteration

Loops make the equations circular: the loop body's \`out\` depends on the loop header's \`in\`, which depends on the body's \`in\`. The standard solution is to start with every set empty and repeatedly apply the equations until a whole round changes nothing. That stable answer is a **fixed point**.

Here is the loop from Lesson 13, \`i = 0; s = 0; while (i < n) { s = s + i; i = i + 1; } print s;\`:

\`\`\`text
          +------------------+
          | B0: i = 0        |   use {}        def {i, s}
          |     s = 0        |
          +------------------+
                   |
                   v
          +------------------+
   +----->| B1: t1 = i < n   |   use {i, n}    def {t1}
   |      |     if not t1 .. |
   |      +------------------+
   |         |            |
   |         v            v
   |  +-------------+  +-------------+
   +--| B2: s = s+i |  | B3: print s |   B2: use {s, i}  def {s, i}
      |     i = i+1 |  +-------------+   B3: use {s}     def {}
      +-------------+
\`\`\`

\`\`\`python
blocks = {                       # name: (use, def)
    "B0": (set(), {"i", "s"}),
    "B1": ({"i", "n"}, {"t1"}),
    "B2": ({"s", "i"}, {"s", "i"}),
    "B3": ({"s"}, set()),
}
succ = {"B0": ["B1"], "B1": ["B2", "B3"], "B2": ["B1"], "B3": []}

live_in = {b: set() for b in blocks}
live_out = {b: set() for b in blocks}
rounds = 0
changed = True
while changed:
    changed = False
    rounds += 1
    for b in reversed(list(blocks)):          # backward analysis: visit later blocks first
        use, defs = blocks[b]
        out = set().union(*(live_in[s] for s in succ[b]))
        new_in = use | (out - defs)
        if out != live_out[b] or new_in != live_in[b]:
            live_out[b], live_in[b] = out, new_in
            changed = True
    print(f"round {rounds}:", {b: sorted(live_in[b]) for b in blocks})

for b in blocks:
    print(b, "in", sorted(live_in[b]), "out", sorted(live_out[b]))
\`\`\`

\`\`\`output
round 1: {'B0': ['n'], 'B1': ['i', 'n', 's'], 'B2': ['i', 's'], 'B3': ['s']}
round 2: {'B0': ['n'], 'B1': ['i', 'n', 's'], 'B2': ['i', 'n', 's'], 'B3': ['s']}
round 3: {'B0': ['n'], 'B1': ['i', 'n', 's'], 'B2': ['i', 'n', 's'], 'B3': ['s']}
B0 in ['n'] out ['i', 'n', 's']
B1 in ['i', 'n', 's'] out ['i', 'n', 's']
B2 in ['i', 'n', 's'] out ['i', 'n', 's']
B3 in ['s'] out []
\`\`\`

The analysis settled after two rounds of updates, and a third round confirmed that nothing changes. The results say useful things: \`n\` is live on entry to the whole program (\`in[B0]\`), which means it is read before being assigned, so it must come from outside, or it is a bug. \`t1\` is never live outside B1, so it can live in a register only briefly. And \`out[B]\` is the \`live_out\` that Lesson 17's \`optimise\` needs to clean up one block of a larger program safely.

## Worked example

Compute round 1 by hand, visiting B3, B2, B1, B0 with all sets starting empty.

1. **B3**: no successors, so out = {}. in = use {s} ∪ ({} − {}) = **{s}**.
2. **B2**: successor B1, whose in is still {} this round, so out = {}. in = {s, i} ∪ ({} − {s, i}) = **{i, s}**.
3. **B1**: successors B2 and B3, so out = {i, s} ∪ {s} = {i, s}. in = {i, n} ∪ ({i, s} − {t1}) = **{i, n, s}**.
4. **B0**: successor B1, so out = {i, n, s}. in = {} ∪ ({i, n, s} − {i, s}) = **{n}**.

In round 2, B2 sees B1's new in set: out[B2] = {i, n, s}, so in[B2] = {i, s} ∪ {n} = {i, n, s}. Nothing else changes, and round 3 changes nothing at all.

## Why it always stops

The sets only ever grow: each round can add variables but never removes them, because the equations are built from unions and the inputs only grow. There are finitely many variables, so the sets cannot grow forever. Every data-flow analysis built this way, with a finite set of facts and equations that never shrink an answer, is guaranteed to reach a fixed point.

:::warning Misconception: "A variable is live from its declaration until the end of its scope"
Liveness is about *values*, not names. In B2, the old value of \`i\` is live until \`i = i + 1\` reads it, and the new value is live only because the loop goes back to B1. A variable can be dead in the middle of its scope, which is exactly what lets register allocators reuse registers.
:::

The same machinery powers many checks you meet as a programmer. Java's compiler applies the "definite assignment" rules of the language specification and rejects a local variable that might be read before it is assigned, with the message "variable might not have been initialized". That is a forward data-flow analysis over the method's control flow.

## Costs and trade-offs

- **Per round**: one pass over all blocks with set operations, roughly O(blocks × variables) using bit vectors, where each variable is one bit.
- **Rounds**: visiting blocks in reverse order suits a backward analysis and usually settles within a few rounds, with more needed for deeply nested loops. A poor visiting order still finds the same answer, just more slowly.
- **Precision trade-off**: the analysis assumes every CFG edge can be taken, even if a condition can never be true. Its answers are safe (it never claims a needed value is dead) but sometimes pessimistic.`,
        },
        {
          id: "garbage-collection",
          title: "Memory management and garbage collection",
          objectives: [
            "Define roots and reachability, and decide which heap objects are garbage",
            "Compare reference counting with mark-and-sweep, including cycles",
            "Explain copying and generational collection and the costs of each strategy",
          ],
          keyTerms: [
            {
              term: "Root",
              definition: "A reference the program holds directly, such as a global, a local in an active frame or a value on the VM stack.",
            },
            {
              term: "Reachable",
              definition: "Connected to a root by a chain of references; everything else is garbage.",
            },
            {
              term: "Reference counting",
              definition: "Tracking how many references point at each object and freeing it when the count reaches zero.",
            },
            {
              term: "Mark-and-sweep",
              definition: "A tracing collector that marks everything reachable from the roots, then frees every unmarked object.",
            },
            {
              term: "Generational hypothesis",
              definition: "The observation that most objects die young, which generational collectors exploit.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Mark and sweep a simulated heap",
            prompt: `Write \`collect(heap, roots)\` for a simulated heap.

- \`heap\` maps each object name to the list of object names it references.
- \`roots\` is a list of object names the program holds directly.

Mark every object reachable from the roots, then return a **sorted list** of the unmarked object names (the garbage). Cycles must not make the marking loop run forever.`,
            starter: `def collect(heap, roots):
    marked = set()
    # Mark from the roots, then sweep
    return []
`,
            solution: `def collect(heap, roots):
    marked = set()
    work = list(roots)
    while work:
        obj = work.pop()
        if obj in marked:
            continue
        marked.add(obj)
        work.extend(heap[obj])
    return sorted(obj for obj in heap if obj not in marked)
`,
            tests: [
              {
                name: "unreachable objects are garbage",
                check: "collect({\"A\": [\"B\"], \"B\": [], \"C\": []}, [\"A\"]) == [\"C\"]",
              },
              {
                name: "an unreachable cycle is collected",
                check: "collect({\"A\": [], \"D\": [\"E\"], \"E\": [\"D\"]}, [\"A\"]) == [\"D\", \"E\"]",
              },
              {
                name: "a reachable cycle is kept",
                check: "collect({\"R\": [\"X\"], \"X\": [\"Y\"], \"Y\": [\"X\"], \"Z\": []}, [\"R\"]) == [\"Z\"]",
              },
              {
                name: "self-references terminate",
                check: "collect({\"S\": [\"S\"], \"T\": [\"T\"]}, [\"S\"]) == [\"T\"]",
              },
              {
                name: "no roots means everything is garbage",
                check: "collect({\"b\": [], \"a\": [\"b\"]}, []) == [\"a\", \"b\"]",
              },
              {
                name: "shared objects are kept once",
                check: "collect({\"r\": [\"p\", \"q\"], \"p\": [\"z\"], \"q\": [\"z\"], \"z\": [], \"w\": [\"z\"]}, [\"r\"]) == [\"w\"]",
              },
            ],
            hints: [
              "Use a work list (a stack) initialised with the roots.",
              "Pop an object; if it is already marked, skip it. Otherwise mark it and push everything it references.",
              "The garbage is every key of heap that is not in marked, sorted.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A Python program builds two objects that reference each other, then deletes every variable that referred to them.",
              prompt: "Which part of CPython reclaims them?",
              options: ["Reference counting", "The cycle collector", "The bytecode compiler", "Nothing ever does"],
              answer: 1,
              feedback: [
                "Each object still has a count of 1 from the other, so counts never reach zero.",
                "Correct: CPython's gc module finds groups of objects that only reference each other and frees them.",
                "The compiler translates code; it plays no part in freeing memory at run time.",
                "CPython's cycle-detecting collector exists precisely for this case.",
              ],
              explain: "Reference counting cannot free cycles; CPython backs it with a tracing cycle collector.",
            },
            {
              type: "single",
              prompt: "Why do generational collectors usually collect the young generation by copying?",
              options: [
                "Copying costs scale with live objects",
                "Copying never needs extra memory",
                "Young objects cannot form cycles",
                "Copying avoids finding the roots",
              ],
              answer: 0,
              feedback: [
                "Correct: most young objects are dead, so copying the few survivors is cheap, and the dead ones cost nothing.",
                "Copying needs spare space to copy into; it trades memory for speed.",
                "Young objects can form cycles; tracing handles them anyway.",
                "Every tracing collector, copying included, starts from the roots.",
              ],
              explain: "Copying cost depends on survivors, which suits a region where most objects die young.",
            },
          ],
          takeaways: [
            "Collectors free unreachable objects: anything no chain of references from a root can reach.",
            "Reference counting frees promptly but misses cycles; tracing collectors handle cycles at the cost of pauses.",
            "Copying collectors cost O(live) and compact memory; generational collectors exploit the fact that most objects die young.",
          ],
          body: `Kite's closures keep environments alive after the call that created them returns, and every \`make_counter()\` call allocates a new one. Something must eventually free the memory those objects use, once the program can no longer reach them. In languages such as Python, JavaScript, Java and Kite, that something is the runtime's **garbage collector (GC)**.

## Reachability

The collector cannot know which objects the program will *use* again, so it works with a safe approximation: which objects the program could still *reach*. The **roots** are the references the program holds directly: global variables, local variables in every active stack frame, and values on the VM's operand stack. An object is **reachable** if a chain of references leads to it from a root. Everything else is **garbage**.

\`\`\`text
 roots                 heap
 +--------+     +---+     +---+
 | a  ----+---->| A |---->| B |
 +--------+     +---+     +---+
 | b  ----+---->| C |
 +--------+     +---+
                +---+     +---+
                | D |<--->| E |     D and E point at each other,
                +---+     +---+     but no root reaches them
\`\`\`

There are two families of collectors, and the cycle between D and E is exactly where they differ.

## Reference counting

Each object stores a **reference count**: how many references point at it. Creating a reference increments it; dropping one decrements it. When a count reaches zero the object is freed at once, and the references it held are dropped too, which can cascade.

CPython works this way: every object carries a reference count, and most objects are freed the moment the last reference disappears. Reference counting has a famous blind spot: in a **cycle**, each object keeps the other's count above zero forever. CPython therefore adds a separate cycle-detecting collector, exposed as the \`gc\` module, which periodically searches container objects for unreachable cycles.

## Tracing: mark and sweep

A **tracing** collector ignores counts. It starts from the roots, follows every reference, and marks each object it reaches (the **mark** phase). Then it walks the whole heap and frees every unmarked object (the **sweep** phase). Cycles are no problem: D and E are simply never marked.

This simulation runs both strategies on the heap in the diagram after the program drops root \`b\`:

\`\`\`python
heap = {"A": ["B"], "B": [], "C": [], "D": ["E"], "E": ["D"]}
roots = {"a": "A", "b": "C"}

# --- reference counting ---
counts = {obj: 0 for obj in heap}
for refs in list(heap.values()) + [list(roots.values())]:
    for target in refs:
        counts[target] += 1
print("counts:", counts)

def drop(obj, freed):
    counts[obj] -= 1
    if counts[obj] == 0:
        freed.append(obj)
        for target in heap[obj]:
            drop(target, freed)

freed = []
del roots["b"]
drop("C", freed)
print("refcount frees:", freed, "| still allocated:", sorted(o for o in heap if o not in freed))

# --- mark and sweep ---
def mark_and_sweep(heap, roots):
    marked, work = set(), list(roots.values())
    while work:
        obj = work.pop()
        if obj not in marked:
            marked.add(obj)
            work.extend(heap[obj])
    garbage = sorted(o for o in heap if o not in marked)
    return sorted(marked), garbage

live, garbage = mark_and_sweep(heap, roots)
print("mark-sweep keeps:", live, "| frees:", garbage)
\`\`\`

\`\`\`output
counts: {'A': 1, 'B': 1, 'C': 1, 'D': 1, 'E': 1}
refcount frees: ['C'] | still allocated: ['A', 'B', 'D', 'E']
mark-sweep keeps: ['A', 'B'] | frees: ['C', 'D', 'E']
\`\`\`

Reference counting freed C instantly but leaked the D-E cycle. Mark-and-sweep found all three garbage objects, but only because it examined the whole heap.

## Worked example

Trace mark-and-sweep on the heap above, with the single root \`a\`.

1. The work list starts as \`[A]\`. Pop A, mark it, push its reference B.
2. Pop B, mark it. B has no references. The work list is empty: marking is done. Marked = {A, B}.
3. Sweep the heap of 5 objects: A marked, keep. B marked, keep. C unmarked, free. D unmarked, free. E unmarked, free.

Marking cost 2 steps, one per *live* object. Sweeping cost 5 steps, one per object in the *heap*. That split matters: when most of the heap is garbage, a collector that never touches garbage at all would be far cheaper.

## Copying and generational collection

A **copying collector** does exactly that. The heap is split into two halves. Objects are allocated in one half; at collection time the collector copies every reachable object into the other half, packed together, and then treats the whole old half as free. Its cost depends only on live objects, it leaves no gaps between objects (no **fragmentation**), and allocation becomes a pointer bump. The price is that half the memory sits idle.

Most programs show the **generational hypothesis**: most objects die young. Temporary strings, intermediate lists and short-lived environments are garbage within moments. A **generational collector** keeps a small **young generation**, collected often and cheaply (usually by copying), and promotes objects that survive a few collections into an **old generation**, collected rarely. V8 uses a copying "scavenger" for its young generation and mark-sweep with compaction for the old generation; the HotSpot JVM's default collector, G1, is generational too. CPython's cycle collector also groups objects into generations.

:::warning Misconception: "Garbage collection means memory leaks are impossible"
A collector frees *unreachable* objects. If your program keeps a reference it no longer needs, such as an ever-growing cache dictionary or a list of old event handlers, those objects stay reachable and are never freed. That is a leak in a garbage-collected language, and it is common.
:::

## Costs and trade-offs

- **Reference counting**: frees memory immediately and predictably, with pauses spread thin, but every reference copy costs an update, and cycles need a backup collector.
- **Mark-and-sweep**: handles cycles and costs nothing between collections, but marking is O(live) and sweeping O(heap), and the program usually pauses while it runs.
- **Copying**: O(live) and compacting, but needs twice the memory for the collected space.
- **Generational**: makes the common case (young garbage) cheap, but must track references from old objects to young ones, which adds a small cost to pointer writes.`,
        },
        {
          id: "jit-and-real-engines",
          title: "JIT compilation and real language engines",
          objectives: [
            "Describe tiered execution, profiling and deoptimisation in JIT engines",
            "Calculate when compiling hot code pays for itself in a simple cost model",
            "Compare how CPython, V8 and HotSpot balance startup time and peak performance",
          ],
          keyTerms: [
            { term: "Hot code", definition: "Code that runs often enough for optimising it to pay off." },
            {
              term: "Tiered compilation",
              definition: "Running code in a cheap tier first and promoting hot code to more optimising tiers.",
            },
            {
              term: "Speculation",
              definition: "Generating code that assumes what profiling observed, protected by cheap guards.",
            },
            {
              term: "Deoptimisation",
              definition: "Abandoning optimised code when a guard fails and continuing in a less optimised tier.",
            },
            {
              term: "Inline cache",
              definition: "A per-site memory of where a property was found last time, reused when the object has the same shape.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Startup or peak?",
            prompt: "Sort each engine technique by the goal it mainly serves.",
            categories: ["Faster startup", "Higher peak speed"],
            items: [
              { text: "Starting every function in a bytecode interpreter", category: "Faster startup" },
              {
                text: "Using recorded types to emit specialised machine code",
                category: "Higher peak speed",
              },
              { text: "Waiting for a call-count threshold before compiling", category: "Faster startup" },
              { text: "Sending very hot loops to the optimising compiler", category: "Higher peak speed" },
              {
                text: "Using a quick baseline compiler before the optimising tier",
                category: "Faster startup",
              },
              { text: "Inlining small functions into their hot callers", category: "Higher peak speed" },
            ],
            explain: "Interpreting first, thresholds and quick baseline tiers avoid paying compile time before code proves it matters. Specialisation, optimising hot loops and inlining spend compile time to make long-running code fast.",
          },
          check: [
            {
              type: "single",
              prompt: "In the lesson's model (interpret 50, compile 5,000 once, compiled call 5), compiling before the first call beats never compiling from which call count onwards?",
              options: ["101", "112", "1,000", "5,000"],
              answer: 1,
              feedback: [
                "At 101 calls compiling costs 5,505 against 5,050 interpreted; it has not caught up yet.",
                "Correct: each call saves 45 units, and 5,000 / 45 = 111.1, so call 112 is the first where compiling is ahead.",
                "Compiling is far ahead by then: 10,000 against 50,000.",
                "That is the compile cost in units, not a number of calls.",
              ],
              explain: "Break-even is compile cost divided by per-call saving: 5,000 / (50 - 5), rounded up to the next whole call.",
            },
            {
              type: "scenario",
              scenario: "A JavaScript function has only ever received integers and has been optimised. One day it is called with a string.",
              prompt: "What does an engine such as V8 do?",
              options: [
                "Deoptimises and continues",
                "Converts the string to an integer",
                "Throws a type error",
                "Stays in the interpreter for good",
              ],
              answer: 0,
              feedback: [
                "Correct: a guard fails, the engine rebuilds the slower tier's state and keeps running correctly.",
                "The engine must follow JavaScript's rules for the operation; it cannot change the value to suit its guess.",
                "Passing a string is legal JavaScript; only the engine's speculation was wrong.",
                "Falling back is usually temporary: the engine records the new types and may optimise the function again.",
              ],
              explain: "Speculation with deoptimisation keeps the program correct while letting the common case run fast.",
            },
          ],
          takeaways: [
            "JIT engines interpret first, profile, and compile only hot code, often in several tiers.",
            "Optimising tiers speculate using observed types; failed guards trigger deoptimisation, never wrong answers.",
            "Compiling pays off only after enough calls, so engines balance startup time against peak performance.",
          ],
          body: `Your Kite VM pays dispatch overhead on every instruction, however many times a loop runs. An ahead-of-time compiler avoids that overhead but must compile everything before the program starts, without knowing which code matters or what types will flow through it. A **just-in-time (JIT) compiler** gets the best of both: it starts by interpreting, watches the running program, and compiles only the **hot** code (the parts that run often) to machine code, using what it has observed.

## Tiers and profiling

Modern engines are built in **tiers**. Code starts in the cheapest tier and is promoted when counters show it is hot:

\`\`\`text
 tier 0: interpreter       starts instantly, slow per operation,
   |                       counts calls and loop iterations,
   | hot                   records the types it sees
   v
 tier 1: baseline JIT      compiles quickly, modest speed-up
   |
   | very hot, stable types
   v
 tier 2: optimising JIT    compiles slowly, uses the recorded
   |                       types to generate specialised code
   | assumption broken
   +-----> deoptimise: return to a lower tier and keep running
\`\`\`

- **V8**, the JavaScript engine in Chrome and Node.js, starts in the Ignition bytecode interpreter, can move code to the Sparkplug baseline compiler and the Maglev mid-tier compiler, and sends the hottest code to the TurboFan optimising compiler.
- **HotSpot**, the main JVM, interprets bytecode first and uses tiered compilation with two JIT compilers, C1 (fast to compile) and C2 (slower, more optimising).
- **CPython** 3.11 and later have a **specialising adaptive interpreter**: after a few executions, generic instructions are rewritten in place into versions specialised for the types seen, such as integer addition. Python 3.13 added an experimental JIT that is disabled by default.

You can watch CPython's specialisation. Run a function enough times, then disassemble it with \`adaptive=True\`:

\`\`\`python
import dis

def add_all(values):
    total = 0
    for v in values:
        total = total + v
    return total

for _ in range(100):
    add_all(range(50))
dis.dis(add_all, adaptive=True)
\`\`\`

The listing differs between Python versions, so it is not reproduced here. Look at the line for \`total + v\`: where a cold function shows a generic \`BINARY_OP\`, the warmed-up one typically shows a specialised name ending in \`_INT\`, because every value seen so far was an integer.

## Speculation and deoptimisation

The optimising tier **speculates**. If \`total + v\` has only ever seen integers, it compiles plain integer addition, guarded by a cheap check. If a string arrives one day, the guard fails, the engine **deoptimises**: it rebuilds the interpreter's frame from the machine state and carries on in the slower tier, later perhaps recompiling with the new information. Correctness never depends on the guess; only speed does.

**Inline caches** apply the same idea to property access. The first time \`point.x\` runs, the engine does a full lookup and remembers where \`x\` was found for objects of that shape. Next time, if the object has the same shape, it reads the field directly.

## When does compiling pay off?

Compiling costs time before it saves any. This model uses illustrative costs, not measurements of a real engine: interpreting a call costs 50 units, compiling costs 5,000 units once, and a compiled call costs 5 units.

\`\`\`python
INTERP, COMPILE, COMPILED = 50, 5000, 5

def total_cost(calls, threshold):
    """Interpret until \`threshold\` calls, then compile and run compiled code."""
    if threshold is None or calls <= threshold:
        return calls * INTERP
    return threshold * INTERP + COMPILE + (calls - threshold) * COMPILED

print(f"{'calls':<7}" + "".join(f"{h:>11}" for h in ("never", "at 0", "after 100", "after 1000")))
for calls in (10, 100, 1000, 10000, 100000):
    row = [total_cost(calls, t) for t in (None, 0, 100, 1000)]
    print(f"{calls:<7}" + "".join(f"{c:>11,}" for c in row))
print("break-even calls:", COMPILE // (INTERP - COMPILED) + 1)
\`\`\`

\`\`\`output
calls        never       at 0  after 100 after 1000
10             500      5,050        500        500
100          5,000      5,500      5,000      5,000
1000        50,000     10,000     14,500     50,000
10000      500,000     55,000     59,500    100,000
100000   5,000,000    505,000    509,500    550,000
break-even calls: 112
\`\`\`

## Worked example

Read the table. Compiling up front (the "at 0" column) costs 5,000 units before any useful work, so for 10 calls it costs 5,050 against 500 for plain interpretation, ten times worse. Compiling saves 45 units per call, so it repays the 5,000-unit investment only after 5,000 / 45 = 111.1 calls: from call 112 onwards it is ahead. At 100,000 calls, compiling after 100 calls costs 509,500 against 5,000,000 for never compiling, almost ten times faster.

The threshold is the trade-off. Compile too early and you waste effort on code that runs a few times (bad **startup** time). Compile too late and you spend too long in the slow tier before reaching **peak performance**. Waiting 100 calls costs a little compared with compiling at once, and avoids paying 5,000 units for functions that only ever run a handful of times, which in real programs is most of them.

:::warning Misconception: "JIT-compiled code is always faster than ahead-of-time compiled code"
A JIT pays for compilation while the program runs, warms up slowly, and uses memory for profiles and compiled code. For short-running programs, such as command-line tools, an AOT compiler or even a plain interpreter often wins. A JIT's advantage appears in long-running programs, where profiling lets it specialise on the types and paths that actually occur.
:::

## Costs and trade-offs

- **Startup versus peak**: interpreters start fastest; optimising JITs reach the highest speed after warm-up; tiering tries to get both.
- **Memory**: profiles, compiled code and deoptimisation metadata all take space, which matters on phones and small devices.
- **Complexity and security**: a JIT writes machine code at run time, so bugs in it can be security holes, and the engine must manage memory that is both written and executed.
- **Predictability**: performance can change as the JIT recompiles or deoptimises, which makes benchmarking JIT-based systems harder than benchmarking AOT-compiled ones.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A long-running server written in Python grows from 200 MB to 4 GB over a week. The team says: \"Python has a garbage collector, so it cannot be leaking.\"",
            prompt: "What is the most likely explanation?",
            options: [
              "Objects stay reachable after use",
              "The collector is switched off",
              "Integers are never freed",
              "Bytecode is cached in memory",
            ],
            answer: 0,
            feedback: [
              "Correct: a growing cache or list keeps references alive, so the collector may not free them.",
              "Possible in principle, but reference counting would still free most objects promptly.",
              "Integers are objects like any other and are freed when unreachable.",
              "Bytecode is created once per function and does not grow over a week.",
            ],
            explain: "Collectors free unreachable objects only; leaks in managed languages are forgotten references.",
          },
          {
            type: "multi",
            prompt: "Which transformations are safe for a compiler to apply to `a = 2 * 8; b = x + a; c = x + a; print c;`? Select all that apply.",
            options: [
              "Replace 2 * 8 with 16",
              "Reuse b's value for c",
              "Remove print c",
              "Remove a = 16 once it is propagated",
              "Replace x + a with 16",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Safe: constant folding.",
              "Safe: CSE, since neither x nor a changes between the two additions.",
              "Unsafe: printing is a side effect.",
              "Safe: once 16 replaces a in both additions, nothing reads a, so the assignment is dead.",
              "Unsafe: x is unknown at compile time.",
            ],
            explain: "Optimisations must preserve observable behaviour; folding, CSE and removing unused side-effect-free work all do.",
          },
          {
            type: "fill",
            prompt: "In `i = 0; s = 0; while (i < n) { s = s + i; i = i + 1; } print s;`, the one variable that is live on entry to the very first block, and so must come from outside, is ____.",
            accept: ["n"],
            explain: "in[B0] = {n}: n is read in the loop test before the program ever assigns it.",
          },
          {
            type: "code",
            language: "python",
            prompt: "A block's three sets are held in `use`, `defs` and `out`. Complete the liveness equation for its live-in set.",
            code: "new_in = use | (out - ____)",
            accept: ["defs"],
            explain: "in[B] = use[B] ∪ (out[B] − def[B]): definitions kill liveness flowing back from later blocks.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This mark phase never finishes on heaps that contain cycles, because one test does not check enough. Click the faulty line.",
            code: `def mark(heap, roots):
    marked, work = set(), list(roots)
    while work:
        obj = work.pop()
        if obj not in heap:
            continue
        marked.add(obj)
        work.extend(heap[obj])
    return marked`,
            answerLine: 5,
            fix: "        if obj in marked or obj not in heap:",
            explain: "Without skipping already-marked objects, a cycle pushes the same objects back onto the work list forever. The fix keeps the existing check for references to missing objects.",
          },
          {
            type: "order",
            prompt: "Order the life of a hot function in a tiered JIT engine.",
            items: [
              "The interpreter runs it, counting calls and recording the types it sees",
              "A threshold is crossed and it is compiled",
              "Optimised code runs with type guards",
              "A guard fails and the engine deoptimises",
            ],
            explain: "Code is interpreted and profiled first (counting and type recording happen together), compiled when hot, runs speculatively, and falls back if an assumption breaks.",
          },
        ],
      },
    },
  ],
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which stage of the Kite pipeline from this course reports `let 9x = 1;` as an error?",
        options: [
          "The lexer, because 9x is not a token",
          "The parser",
          "The static checker for undeclared names",
          "The virtual machine at run time",
        ],
        answer: 1,
        feedback: [
          "The lexer happily produces NUMBER 9 then IDENT x by maximal munch; each piece is a valid token.",
          "Correct: after let the grammar requires an identifier, and the parser finds a NUMBER instead.",
          "The program never reaches the checker; it is not well formed.",
          "A syntax error stops the program before any code is generated or run.",
        ],
        explain: "Valid tokens in an invalid order are a grammar problem, found by the parser.",
      },
      {
        type: "scenario",
        scenario: "A tool reads TypeScript source and writes equivalent JavaScript source, which a browser then runs with its own engine.",
        prompt: "What is the tool?",
        options: [
          "A just-in-time compiler for TypeScript",
          "A compiler",
          "A bytecode virtual machine that runs TypeScript",
          "A tree-walking interpreter for TypeScript",
        ],
        answer: 1,
        feedback: [
          "It runs before the program, not while it executes, and produces source rather than machine code.",
          "Correct: a compiler translates one language into another; here the target is another high-level language.",
          "It produces no bytecode and executes nothing; the browser's engine runs the output.",
          "An interpreter executes the program; this tool only translates it.",
        ],
        explain: "Compilation means translation. The target can be machine code, bytecode or, as here, another source language.",
      },
      {
        type: "multi",
        prompt: "Which changes are part of the fix that makes `E ::= E \"-\" E | E \"*\" E | NUMBER` unambiguous while keeping the usual meaning? Select all that apply.",
        options: [
          "Put * on its own deeper grammar level",
          "Make the - rule left-recursive only",
          "Allow brackets around every expression",
          "Give the lexer longer lookahead",
          "Rewrite the - rule as E ::= T \"-\" E",
        ],
        answers: [0, 1],
        feedback: [
          "Needed: a separate level for * gives it higher precedence than -.",
          "Needed: left recursion on one side only fixes associativity so 10 - 4 - 3 groups left.",
          "Brackets let users force grouping but do not remove the ambiguity of unbracketed input.",
          "The ambiguity is in the grammar, not the tokens, so the lexer cannot fix it.",
          "This leaves one tree per string, but it groups 10 - 4 - 3 as 10 - (4 - 3), which is not the usual meaning.",
        ],
        explain: "Layering fixes precedence and one-sided recursion fixes associativity; together they leave one tree per string.",
      },
      {
        type: "fill",
        prompt: "A Pratt parser gives `^` binding powers (31, 30), so it is right-associative. The expression `2 ^ 2 ^ 3`, evaluated as powers, equals ____.",
        accept: ["256"],
        explain: "Right associativity groups it as 2 ^ (2 ^ 3) = 2 ^ 8 = 256. Left grouping would give (2 ^ 2) ^ 3 = 64.",
      },
      {
        type: "single",
        prompt: "Under lexical scoping, what does a Kite function's body use to find a free variable such as a global counter?",
        options: [
          "The chain of active callers on the call stack",
          "Its defining environment and its parents",
          "A copy of the variables made at each call",
          "Only its own parameters and locals",
        ],
        answer: 1,
        feedback: [
          "Searching the callers is dynamic scoping, which Kite does not use.",
          "Correct: the closure's saved environment links outward through the scopes where the function was written.",
          "Calls do not copy outer variables; closures share the environment, which is how counters work.",
          "Free variables are by definition not local, so lookups must continue outward.",
        ],
        explain: "Lexical scope follows the text: the function's defining environment, then its parents.",
      },
      {
        type: "order",
        prompt: "Order what happens when the tree-walking interpreter evaluates the call `add(1, 2)`.",
        items: [
          "Evaluate add to get the function value",
          "Evaluate the arguments 1 and 2",
          "Create an environment whose parent is the closure",
          "Bind the parameters to the argument values",
          "Execute the body until a return value is raised",
        ],
        explain: "The callee and arguments are evaluated in the caller's environment; the body then runs in a new environment linked to the closure.",
      },
      {
        type: "code",
        language: "text",
        prompt: "Complete the stack bytecode for `a * (b + c)`.",
        code: `LOAD a
LOAD b
LOAD c
____
BINARY *`,
        accept: ["BINARY +"],
        explain: "Post-order: both operands of + must be on the stack before BINARY +, and its result becomes the right operand of *.",
      },
      {
        type: "scenario",
        scenario: "A team ports their VM from stack bytecode to register bytecode. Their benchmark loop executes fewer instructions, but the compiled code is larger in bytes.",
        prompt: "Why are both results expected?",
        options: [
          "Register instructions name their operands",
          "Register VMs must spill every value to memory",
          "Stack machines cannot express loops efficiently",
          "The benchmark must have been measured incorrectly",
        ],
        answer: 0,
        feedback: [
          "Correct: one register instruction replaces several pushes and pops, but each carries operand fields.",
          "A VM's registers are slots in the frame, so there is no shortage forcing spills.",
          "Stack machines express loops with jumps perfectly well, as the Kite VM shows.",
          "Fewer but larger instructions is the classic, expected trade-off.",
        ],
        explain: "Stack code is compact but executes more instructions; register code executes fewer, larger ones.",
      },
      {
        type: "debug",
        language: "python",
        prompt: "In this VM, recursive calls corrupt each other's parameters. Click the faulty line.",
        code: `elif kind == "CALL":
    params, code = FUNCTIONS[op[1]]
    args = [stack.pop() for _ in range(op[2])][::-1]
    new_locals = frame["locals"]
    new_locals.update(zip(params, args))
    frames.append({"name": op[1], "code": code, "ip": 0, "locals": new_locals})`,
        answerLine: 4,
        fix: "    new_locals = {}",
        explain: "Each call needs its own locals. Reusing the caller's dict means the inner call overwrites the caller's n, so any code that reads n after the call, such as fact(n - 1) * n, gets the wrong value.",
      },
      {
        type: "single",
        prompt: "In SSA form, how many times is each variable assigned in the program text?",
        options: [
          "Once per basic block it appears in",
          "Exactly once",
          "Once per loop iteration that runs",
          "As often as the source assigns it",
        ],
        answer: 1,
        feedback: [
          "SSA renames across the whole function, not per block.",
          "Correct: every name has one definition; phi functions merge versions where paths meet.",
          "SSA is a property of the program text; a definition inside a loop still appears once.",
          "That describes the original code before renaming.",
        ],
        explain: "Static single assignment: one textual definition per name, which makes many analyses simple.",
      },
      {
        type: "fill",
        prompt: "A block has use = {a}, def = {b}, and out = {b, c}. Its live-in set, written with variables in alphabetical order, is {____}.",
        accept: ["a, c", "a,c", "a c", "{a, c}", "{a,c}"],
        explain: "in = use ∪ (out − def) = {a} ∪ ({b, c} − {b}) = {a, c}.",
      },
      {
        type: "single",
        prompt: "Which collector design frees an unreachable cycle without a separate backup pass?",
        options: [
          "Plain reference counting",
          "Mark-and-sweep",
          "Reference counting with weak references",
          "Manual malloc and free",
        ],
        answer: 1,
        feedback: [
          "Counts in a cycle never reach zero, so plain reference counting leaks it.",
          "Correct: tracing marks from the roots, so a cycle no root reaches is never marked and is swept.",
          "Weak references help only if the programmer breaks the cycle deliberately; nothing is automatic.",
          "Manual management frees whatever the programmer frees; nothing finds cycles.",
        ],
        explain: "Tracing collectors decide by reachability, so cycles are handled naturally.",
      },
      {
        type: "scenario",
        scenario: "A command-line tool runs for 40 milliseconds per invocation. Someone proposes running it on an engine with an aggressive optimising JIT to make it faster.",
        prompt: "What is the most likely outcome?",
        options: [
          "Little gain, as warm-up dominates",
          "A large speed-up, because JIT code is always faster",
          "A crash, because JITs cannot run short programs",
          "Identical timing, because JITs never compile anything",
        ],
        answer: 0,
        feedback: [
          "Correct: most of the run is spent interpreting and profiling, and compile time may never be repaid.",
          "JIT code is fast only after compilation, which costs time a short run may not recover.",
          "Short programs run fine; they just stay in the lower tiers.",
          "JITs do compile hot code; a 40 ms run may simply end before much becomes hot.",
        ],
        explain: "JITs trade startup for peak speed; short-lived programs see the cost and little of the benefit.",
      },
      {
        type: "short",
        prompt: "Your Kite project has both a tree-walking interpreter and a bytecode VM. Explain why keeping both and comparing their output is a useful testing strategy, and name one kind of bug it would catch.",
        modelAnswer: "The interpreter is simple and mirrors the language definition, so it acts as a reference, or test oracle, for the faster VM. Running every program on both and comparing output turns each test program into a check of the compiler and VM without hand-writing expected bytecode. It would catch bugs such as a jump backpatched to the wrong address, operands popped in the wrong order for subtraction, or a scope not popped at the end of a block, all of which change printed output.",
        keyPoints: [
          "The simpler interpreter acts as a reference or oracle for the VM",
          "Any difference in output points to a bug in the compiler or VM (or the interpreter)",
          "A concrete example, such as a wrong jump target, wrong operand order or a missing scope pop",
        ],
      },
    ],
  },
  project: {
    title: "Build a complete small language",
    brief: `Build a full implementation of **Kite** in Python, from source text to two independent execution engines that must agree.

Kite has integers, \`true\`/\`false\`, \`let\` declarations, assignment, \`print\`, \`if\`/\`else\`, \`while\`, functions declared with \`fn\` (which are closures and may be recursive), \`return\`, \`#\` comments, and the operators \`== != < <= > >= + - * / %\` all left-associative, plus unary minus. This is the whole grammar, as in Lesson 5:

\`\`\`text
program   ::= { statement }
statement ::= "let" IDENT "=" expr ";" | IDENT "=" expr ";" | "print" expr ";"
            | "if" "(" expr ")" block [ "else" block ]
            | "while" "(" expr ")" block
            | "fn" IDENT "(" [ IDENT { "," IDENT } ] ")" block
            | "return" expr ";" | block | expr ";"
block     ::= "{" { statement } "}"
expr      ::= compare { ("==" | "!=") compare }
compare   ::= sum { ("<" | "<=" | ">" | ">=") sum }
sum       ::= term { ("+" | "-") term }
term      ::= unary { ("*" | "/" | "%") unary }
unary     ::= "-" unary | call
call      ::= factor { "(" [ expr { "," expr } ] ")" }
factor    ::= NUMBER | "true" | "false" | IDENT | "(" expr ")"
\`\`\`

**Language rules**

- \`/\` and \`%\` round down, like Python's \`//\` and \`%\`. \`false\` and \`0\` count as false in conditions, and everything else as true.
- \`true\` and \`false\` act as 1 and 0 in arithmetic and comparisons, so \`1 + true\` is 2 and \`true == 1\` is true.
- A block opens a new scope. A function's parameters share one scope with its body. A second \`let\` or \`fn\` of the same name in one scope replaces the value.
- A function body may use only its own name, its parameters and locals, and names declared above it. So two functions cannot call each other.
- A function looks each name up when its body runs, starting from the scope it was written in. So a \`let\` or \`fn\` that comes later in that scope can hide an outer name from then on: \`let x = 1; { fn show() { print x; } let x = 2; show(); }\` prints 2.
- A function that ends without a \`return\` returns 0. A \`return\` outside a function is a static error, and the checker does not look at its expression.
- A call evaluates the function first, then its arguments from left to right, and then checks that it can make the call.
- An unexpected character is reported where the parser meets it, as the token it found. At the end of the file, the token found is \`end\`.
- Both engines must handle calls nested 100 deep. Python's default recursion limit can stop the interpreter sooner, so raise it there with \`sys.setrecursionlimit(10000)\`.
- Not covered, so your engines may differ: calls nested more than 100 deep, and printing, comparing or calculating with a function value.

Your implementation reads a program and prints each \`print\` value on its own line (\`true\`/\`false\` for booleans). Errors use these exact formats, and output printed before a run-time error stays printed:

\`\`\`text
error: line 2: undefined variable 'b'                 (static check, nothing runs)
error: line 3: assignment to undeclared variable 'c'  (static check)
error: line 4: return outside a function              (static check)
Syntax error on line 2: expected ';' but found 'print'
Syntax error on line 2: expected an expression but found ';'
Runtime error on line 3: division by zero
Runtime error on line 3: not a function
Runtime error on line 3: expected 2 argument(s) but got 1
\`\`\`

The pipeline is: lexer, recursive-descent parser producing a tuple AST with line numbers, a static checker for undeclared names, an optional constant-folding pass, and then **either** a tree-walking interpreter **or** a compiler to stack bytecode run by a VM. The pieces from the lessons share one tree format, so they join: \`lex\` (Lesson 4), \`KiteParser\` (7), \`check_names\` (10), the interpreter (12), \`fold\` and \`fold_tree\` (17), the compiler (14, with the three cases from 15) and the full VM (15). Use them as your reference, and write and test your own version of each stage. The folder counts one fold for every operator node it replaces with a constant.

Both engines, with and without folding, must produce identical output for every test program. Treat the interpreter as the reference: it is the simplest to get right, so every disagreement is a bug to investigate in the VM.`,
    requirements: [
      "A hand-written lexer produces tokens with kind, text and line number, applies maximal munch to two-character operators, skips whitespace and # comments, and reports unexpected characters as syntax errors with their line",
      "A recursive-descent parser builds a tuple AST for every statement and expression form, encodes precedence and left associativity correctly, and reports the first syntax error as \"Syntax error on line N: expected 'X' but found 'Y'\"",
      "A static checker walks the AST with a stack of scopes and reports every use of an undeclared variable, every assignment to an undeclared variable and every return outside a function, in source order, before anything runs",
      "A tree-walking interpreter supports block scope, shadowing, recursion and closures, and reports division by zero, calls to non-functions and wrong argument counts as runtime errors with their line",
      "A bytecode compiler emits stack instructions (with backpatched jumps, scope push/pop and function objects), and a VM with its own frame stack runs them with output identical to the interpreter",
      "A constant-folding pass replaces constant subexpressions with their values, never folds a division or remainder by zero, keeps each node's line number, and does not change any program's output",
      "An automated test suite runs every test program through all four configurations (interpreter or VM, with or without folding) and fails on any difference from the expected output",
    ],
    milestones: [
      {
        id: "lexer-and-parser",
        title: "Lexer and parser",
        description: "Turn Kite source into a tuple AST with line numbers, and report syntax errors with positions.",
        checks: [
          "Lexing `x<=10` gives IDENT, <= and NUMBER tokens, and `letter` lexes as an identifier",
          "Parsing `print 10 - 4 - 3;` produces a left-leaning tree for the two subtractions",
          "The program `let x = 1` followed by `print x;` on line 2 reports \"Syntax error on line 2: expected ';' but found 'print'\"",
        ],
      },
      {
        id: "checker-and-interpreter",
        title: "Static checks and tree-walking interpreter",
        description: "Reject programs that use undeclared names, then run valid programs by walking the AST with environments and closures.",
        checks: [
          "The undefined-variable test program prints both error lines and nothing else",
          "Recursive factorial prints 120 and 3628800",
          "The counter closure program prints 3, and two counters keep separate counts",
        ],
      },
      {
        id: "compiler-and-vm",
        title: "Bytecode compiler and VM",
        description: "Compile the same AST to stack bytecode and run it on a VM with its own frames.",
        checks: [
          "A disassembly of the sum-loop program shows a JUMP_IF_FALSE whose target is the instruction after the loop's backward JUMP",
          "Every test program prints exactly the same lines on the VM as on the interpreter",
          "Division by zero on the VM reports the same line number as on the interpreter",
        ],
      },
      {
        id: "optimiser-and-tests",
        title: "Constant folding and the test suite",
        description: "Add the folding pass and an automated suite that runs every program in all four configurations.",
        checks: [
          "Folding `let secs = 60 * 60 * 24; print secs; print 1 + 2 < 4;` performs 4 folds and shrinks its bytecode from 15 to 7 instructions",
          "Folding never turns `10 / (5 - 5)` into a compile-time crash; the program still prints its earlier output and then the runtime error",
          "The test suite reports a pass for all four configurations of every test case",
        ],
      },
    ],
    testCases: [
      {
        name: "Loop and assignment",
        steps: `Run:

\`\`\`text
let total = 0;
let i = 1;
while (i <= 10) {
  total = total + i;
  i = i + 1;
}
print total;
\`\`\``,
        expected: "Prints `55` in all four configurations.",
      },
      {
        name: "Recursion",
        steps: `Run:

\`\`\`text
fn fact(n) {
  if (n <= 1) { return 1; }
  return n * fact(n - 1);
}
print fact(5);
print fact(10);
\`\`\``,
        expected: "Prints `120` then `3628800`.",
      },
      {
        name: "Precedence, associativity and integer division",
        steps: `Run:

\`\`\`text
print 2 + 3 * 4;
print (2 + 3) * 4;
print 10 - 4 - 3;
print -7 / 2;
print 7 % 3 == 1;
\`\`\``,
        expected: "Prints `14`, `20`, `3`, `-4`, `true` on separate lines.",
      },
      {
        name: "Closures keep their own environment",
        steps: `Run:

\`\`\`text
fn make_counter() {
  let count = 0;
  fn next() {
    count = count + 1;
    return count;
  }
  return next;
}
let c = make_counter();
c();
c();
print c();
\`\`\``,
        expected: "Prints `3`.",
      },
      {
        name: "Functions as values and block scope",
        steps: `Run:

\`\`\`text
fn twice(f, x) { return f(f(x)); }
fn inc(v) { return v + 1; }
print twice(inc, 5);
let y = 1;
if (y < 0) { print 0; } else { let y = 2; print y; }
print y;
\`\`\``,
        expected: "Prints `7`, `2`, `1`: the inner `let y` shadows the outer one only inside the else block.",
      },
      {
        name: "A function passed as a value sees a later let",
        steps: `Run:

\`\`\`text
fn twice(f, n) { return f(f(n)); }
let k = 1;
{
  fn add(n) { return n + k; }
  print twice(add, 5);
  let k = 10;
  print twice(add, 5);
}
print k;
\`\`\``,
        expected: "Prints `7`, `25`, `1`: after the inner `let k`, `add` finds that `k` first.",
      },
      {
        name: "Static check for undeclared names",
        steps: `Run:

\`\`\`text
let a = 1;
print a + b;
c = 3;
\`\`\``,
        expected: "Prints exactly two lines and runs nothing: `error: line 2: undefined variable 'b'` and `error: line 3: assignment to undeclared variable 'c'`.",
      },
      {
        name: "Runtime error keeps earlier output",
        steps: `Run:

\`\`\`text
let z = 0;
print 1;
print 10 / z;
print 2;
\`\`\``,
        expected: "Prints `1`, then `Runtime error on line 3: division by zero`, and never prints `2`.",
      },
      {
        name: "Early return and a wrong argument count",
        steps: `Run:

\`\`\`text
fn find(n) {
  while (true) {
    if (n * n > 50) { let found = n; return found; }
    n = n + 1;
  }
}
print find(1);
print find(1, 2);
\`\`\``,
        expected: "Prints `8`, then `Runtime error on line 8: expected 1 argument(s) but got 2`.",
      },
      {
        name: "Syntax error position",
        steps: `Run:

\`\`\`text
let x = 1
print x;
\`\`\``,
        expected: "Prints `Syntax error on line 2: expected ';' but found 'print'`.",
      },
      {
        name: "Constant folding preserves behaviour",
        steps: `Run with and without folding:

\`\`\`text
fn f(n) { return n * (2 + 3); }
print f(4);
print 10 / (5 - 5);
\`\`\``,
        expected: "Both modes print `20`, then `Runtime error on line 3: division by zero`. The folder performs exactly 2 folds (`2 + 3` and `5 - 5`) and leaves the division for run time.",
      },
    ],
    rubric: [
      {
        criterion: "Front end: lexing and parsing",
        levels: {
          excellent: "Lexer and parser handle every construct, precedence and associativity are correct, and syntax errors name the right line and the expected and found tokens.",
          proficient: "All test programs parse correctly; error messages are present but sometimes report a less precise position.",
          developing: "Some constructs or precedence levels are missing, or a syntax error crashes the program instead of being reported.",
        },
      },
      {
        criterion: "Semantics: scope, closures and static checks",
        levels: {
          excellent: "Block scope, shadowing, recursion and closures all behave as specified, and the checker reports every undeclared name in source order without running anything.",
          proficient: "Scope and closures work for the test programs; the checker misses an edge case such as a name used in its own initializer.",
          developing: "Closures share state incorrectly or the checker is missing, so undeclared names surface only at run time.",
        },
      },
      {
        criterion: "Engine agreement: compiler and VM",
        levels: {
          excellent: "The VM matches the interpreter on every program the language rules cover, including error messages and partial output, and jumps are backpatched cleanly.",
          proficient: "The VM matches on all successful programs but differs in a detail of error reporting.",
          developing: "The VM fails on functions, scopes or loops, or its output differs from the interpreter on test programs.",
        },
      },
      {
        criterion: "Optimisation and testing",
        levels: {
          excellent: "Folding is correct and measurable (fold count, smaller bytecode), never changes behaviour, and an automated suite checks all four configurations.",
          proficient: "Folding works and tests exist, but some configurations are checked by hand.",
          developing: "Folding changes some output, for example by crashing on division by zero, or there is no repeatable test suite.",
        },
      },
      {
        criterion: "Code quality and explanation",
        levels: {
          excellent: "Each stage is a separate, readable module with clear data shapes, and a short write-up explains one design trade-off per stage.",
          proficient: "Stages are separated and readable, with brief notes on design decisions.",
          developing: "Stages are tangled together, making it hard to test or explain any one of them.",
        },
      },
    ],
    estimatedMinutes: 780,
    stretch: [
      "Add dead-branch elimination: when folding turns an if condition into a constant, keep only the branch that can run, and show the bytecode shrinking",
      "Resolve local variables to frame slots at compile time and replace the VM's name lookups with indexed loads, then count how many dictionary lookups disappear. A later let that hides an outer name must still behave as the language rules say",
      "Add a step counter to both engines and compare how many evaluate calls the interpreter makes with how many instructions the VM executes for the same programs",
    ],
  },
};
