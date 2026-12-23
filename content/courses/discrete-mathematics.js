export default {
  id: "discrete-mathematics",
  version: 1,
  status: "published",
  title: "Discrete Mathematics",
  subtitle: "Logic, proof, counting, number theory and graphs for computing",
  summary: "Learn the mathematics underneath computer science: logic as a language for proof, sets and relations, induction and recurrences, formal asymptotics, counting, modular arithmetic with a toy RSA, and graph theory, each checked in Python.",
  description: `Discrete mathematics studies objects you can count: truth values, integers, finite sets, sequences and networks. It is the mathematics of programs. Every loop invariant is proved by induction, every complexity bound is a statement with quantifiers, many hash tables pick a slot with modular arithmetic and every network is a graph.

You will learn to read and write proofs. The course starts with truth tables and concrete examples, then builds up to the arguments a first-year university course expects: proofs by induction, the Master theorem for divide-and-conquer recurrences, inclusion–exclusion, modular inverses and a working toy RSA, and Euler's formula for planar graphs.

Every lesson pairs the mathematics with Python. You use code to test conjectures, hunt for counterexamples and check identities, and the course is clear about the difference between evidence and proof. The capstone asks you to verify and analyse a small cryptosystem and a scheduling graph, with both proofs and code.`,
  school: "cs",
  track: "Mathematics",
  level: "intermediate",
  audience: "Learners who can write basic Python and want the first-year university mathematics behind algorithms, cryptography and networks.",
  updated: "2026-12",
  tags: [
    "discrete mathematics",
    "logic",
    "proof",
    "induction",
    "sets",
    "relations",
    "recurrences",
    "big-o",
    "master theorem",
    "counting",
    "combinatorics",
    "number theory",
    "modular arithmetic",
    "rsa",
    "graph theory",
    "python",
  ],
  skills: [
    "Write and check direct, contrapositive, contradiction and induction proofs",
    "Translate between English, propositional logic and quantified statements",
    "Prove asymptotic bounds with explicit witnesses and solve recurrences with the Master theorem",
    "Count arrangements with permutations, combinations, the binomial theorem and inclusion–exclusion",
    "Compute gcds, modular inverses and a toy RSA key pair, and explain why RSA decrypts correctly",
    "Prove and apply core graph-theory results: the handshake lemma, tree edge counts, Euler trails, bipartiteness and Euler's formula",
    "Use Python to test conjectures and verify identities without mistaking evidence for proof",
  ],
  objectives: [
    "Use truth tables, logical laws and quantifier rules to decide, simplify and negate statements",
    "Choose and write a correct proof strategy for a claim about integers, sets or functions",
    "Classify functions and relations and prove properties of bijections, equivalence relations and partial orders",
    "Prove statements by ordinary and strong induction and solve linear and divide-and-conquer recurrences",
    "Count structured outcomes and prove counting identities, including the pigeonhole principle and inclusion–exclusion",
    "Apply Euclid's algorithm, modular arithmetic and Fermat's little theorem, including a complete toy RSA",
    "Prove and apply results about degrees, trees, Euler trails, bipartite graphs, colouring and planar graphs",
  ],
  prerequisites: {
    courses: ["python-for-beginners"],
    knowledge: [
      "High-school algebra: expanding brackets, factorising, solving linear equations",
      "Exponents and logarithms, including log₂ and the rule log(ab) = log a + log b",
      "Sums of a few terms and the idea of a sequence",
      "The number sets ℕ = {0, 1, 2, …}, ℤ, ℚ and ℝ, and what a prime number is",
      "Writing Python functions with loops, lists, sets and dictionaries",
      "Python 3.8 or later on your own computer with NumPy and SymPy (python -m pip install numpy sympy) to run the examples in Lessons 8, 10, 11, 13 and 16; the exercises and capstone need only the standard library",
      "Optional: matrix multiplication, used only for one example in Lesson 16",
    ],
  },
  resources: [
    {
      title: "Discrete mathematics (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Discrete_mathematics",
      note: "Overview of the field and its main branches",
    },
    {
      title: "Mathematical induction (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Mathematical_induction",
      note: "Ordinary and strong induction with examples",
    },
    {
      title: "Master theorem (analysis of algorithms) (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Master_theorem_(analysis_of_algorithms)",
      note: "Statement and cases of the Master theorem",
    },
    {
      title: "RSA (cryptosystem) (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/RSA_(cryptosystem)",
      note: "Key generation, encryption, decryption and a worked example",
    },
    {
      title: "itertools (Python docs)",
      url: "https://docs.python.org/3/library/itertools.html",
      note: "product, permutations and combinations for brute-force counting",
    },
    {
      title: "math (Python docs)",
      url: "https://docs.python.org/3/library/math.html",
      note: "math.comb, math.perm, math.gcd and math.factorial",
    },
  ],
  glossary: [
    {
      term: "Proposition",
      definition: "A declarative statement that is either true or false.",
    },
    {
      term: "Tautology",
      definition: "A compound proposition that is true under every assignment of truth values.",
    },
    {
      term: "Logical equivalence",
      definition: "Two formulas are logically equivalent when they have the same truth value under every assignment.",
    },
    {
      term: "Contrapositive",
      definition: "The conditional ¬q → ¬p, which is logically equivalent to p → q.",
    },
    {
      term: "Predicate",
      definition: "A statement containing variables that becomes a proposition when values are substituted.",
    },
    {
      term: "Quantifier",
      definition: "∀ (for all) or ∃ (there exists), which turn a predicate into a proposition over a domain.",
    },
    {
      term: "Bijection",
      definition: "A function that is both injective (one-to-one) and surjective (onto).",
    },
    {
      term: "Equivalence relation",
      definition: "A relation that is reflexive, symmetric and transitive.",
    },
    {
      term: "Partial order",
      definition: "A relation that is reflexive, antisymmetric and transitive.",
    },
    {
      term: "Mathematical induction",
      definition: "A proof technique: prove a base case, then prove that each case implies the next.",
    },
    {
      term: "Recurrence relation",
      definition: "An equation that defines each term of a sequence from earlier terms.",
    },
    {
      term: "Big-O",
      definition: "f(n) = O(g(n)) if there are constants c > 0 and n₀ with f(n) ≤ c·g(n) for all n ≥ n₀.",
    },
    {
      term: "Floor and ceiling",
      definition: "⌊x⌋ is the largest integer that is at most x; ⌈x⌉ is the smallest integer that is at least x.",
    },
    {
      term: "Binomial coefficient",
      definition: "C(n, k), the number of k-element subsets of an n-element set, equal to n!/(k!(n − k)!).",
    },
    {
      term: "Pigeonhole principle",
      definition: "If more than k·m objects go into m boxes, some box holds more than k objects.",
    },
    {
      term: "Greatest common divisor",
      definition: "The largest positive integer dividing both of two integers that are not both zero.",
    },
    {
      term: "Modular inverse",
      definition: "An integer x with ax ≡ 1 (mod n); it exists exactly when gcd(a, n) = 1.",
    },
    {
      term: "Graph",
      definition: "A set of vertices together with a set of edges, each joining two vertices.",
    },
    {
      term: "Tree",
      definition: "A connected graph with no cycles.",
    },
    {
      term: "Euler trail",
      definition: "A walk that uses every edge of a graph exactly once.",
    },
    {
      term: "Bipartite graph",
      definition: "A graph whose vertices split into two sets so that every edge joins the two sets.",
    },
    {
      term: "Planar graph",
      definition: "A graph that can be drawn in the plane with no edges crossing.",
    },
  ],
  modules: [
    {
      id: "logic-and-proof",
      title: "Logic and proof",
      summary: "Propositions, truth tables, equivalences, quantifiers and the standard proof techniques.",
      lessons: [
        {
          id: "propositions-and-truth-tables",
          title: "Propositions and truth tables",
          objectives: [
            "Decide whether a sentence is a proposition",
            "Build the truth table of a compound proposition with ¬, ∧, ∨ and ⊕",
            "Classify a formula as a tautology, a contradiction or satisfiable",
          ],
          keyTerms: [
            {
              term: "Proposition",
              definition: "A declarative sentence that is true or false, but not both.",
            },
            {
              term: "Truth table",
              definition: "A table listing every assignment of truth values and the resulting value of a formula; n variables give 2ⁿ rows.",
            },
            {
              term: "Tautology",
              definition: "A formula that is true in every row of its truth table.",
            },
            {
              term: "Satisfiable",
              definition: "True in at least one row of the truth table.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Count satisfying assignments",
            prompt: `Write three functions that work for any Boolean function \`f\` of \`n\` arguments:

- \`count_true(f, n)\` returns how many of the 2ⁿ assignments make \`f\` true;
- \`is_tautology(f, n)\` returns \`True\` exactly when \`f\` is true for every assignment;
- \`satisfying(f, n)\` returns the list of assignments (tuples) that make \`f\` true, in the order \`product\` gives them.

Use \`itertools.product([True, False], repeat=n)\` to generate the assignments and call \`f(*row)\` on each. For example, \`count_true(lambda p, q: p and q, 2)\` is \`1\` and \`satisfying(lambda p, q: p and q, 2)\` is \`[(True, True)]\`.`,
            starter: `from itertools import product

def count_true(f, n):
    # Loop over every assignment and count the rows where f is true
    return 0

def is_tautology(f, n):
    return False

def satisfying(f, n):
    return []
`,
            solution: `from itertools import product

def count_true(f, n):
    return sum(1 for row in product([True, False], repeat=n) if f(*row))

def is_tautology(f, n):
    return count_true(f, n) == 2 ** n

def satisfying(f, n):
    return [row for row in product([True, False], repeat=n) if f(*row)]
`,
            tests: [
              {
                name: "p and q is true in one row",
                check: "count_true(lambda p, q: p and q, 2) == 1",
              },
              {
                name: "p or q or r is true in seven rows",
                check: "count_true(lambda p, q, r: p or q or r, 3) == 7",
              },
              {
                name: "exclusive or is true in two rows",
                check: "count_true(lambda p, q: p != q, 2) == 2",
              },
              {
                name: "p or not p is a tautology",
                check: "is_tautology(lambda p: p or not p, 1) is True",
              },
              {
                name: "p or q is not a tautology",
                check: "is_tautology(lambda p, q: p or q, 2) is False",
              },
              {
                name: "p or not (p and q) is a tautology",
                check: "is_tautology(lambda p, q: p or not (p and q), 2) is True",
              },
              {
                name: "p == q holds in the first and last rows but is not a tautology",
                check: "is_tautology(lambda p, q: p == q, 2) is False",
              },
              {
                name: "satisfying lists the rows of (p or q) and not r",
                check: "satisfying(lambda p, q, r: (p or q) and not r, 3) == [(True, True, False), (True, False, False), (False, True, False)]",
              },
              {
                name: "a contradiction has no satisfying rows",
                check: "satisfying(lambda p: p and not p, 1) == []",
              },
            ],
            hints: [
              "sum(1 for row in ... if f(*row)) counts the rows where f is true.",
              "A formula with n variables is a tautology when it is true in all 2 ** n rows.",
              "satisfying keeps the rows themselves instead of counting them.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A formula uses the four variables p, q, r and s. How many rows does its full truth table have?",
              options: ["8 rows", "4 rows, one per variable", "32 rows", "16 rows"],
              answer: 3,
              feedback: [
                "8 = 2³ is the count for three variables; the fourth variable doubles it again.",
                "Rows list combinations of values, not variables. Four variables give 2⁴ combinations.",
                "32 = 2⁵ would need a fifth variable.",
                "Right: each variable doubles the number of rows, giving 2⁴ = 16.",
              ],
              explain: "With n variables there are 2ⁿ assignments, so four variables need 2⁴ = 16 rows.",
            },
            {
              type: "single",
              prompt: "Which formula is true in exactly one row of its truth table?",
              options: ["¬p ∧ ¬q", "p ∨ q", "p ⊕ q", "¬(p ∧ q)"],
              answer: 0,
              feedback: [
                "Correct: ¬p ∧ ¬q needs both p and q false, which happens in one row only.",
                "p ∨ q is inclusive, so it is true in three rows.",
                "p ⊕ q is true when exactly one variable is true: two rows.",
                "¬(p ∧ q) is false only when both are true, so it is true in three rows.",
              ],
              explain: "A conjunction is true only when all its parts are true. ¬p ∧ ¬q is true only in the row p = F, q = F.",
            },
          ],
          takeaways: [
            "A proposition has a definite truth value; commands and open sentences do not.",
            "∨ is inclusive; use ⊕ for exactly one.",
            "A formula with n variables has a truth table with 2ⁿ rows, so brute force works only for small n.",
          ],
          body: `**Builds on:** Python booleans, functions and loops from [Python for Beginners](#/course/python-for-beginners); no earlier lesson.

Every proof in this course is built from statements that are either true or false. **Propositional logic** is the precise language for combining such statements, and its main tool is the truth table.

## Propositions

A **proposition** is a declarative sentence that is either true or false, but not both. You do not need to know *which* it is, only that it has a definite truth value.

- "7 is a prime number." Proposition (true).
- "2 + 2 = 5." Proposition (false).
- "Every even number greater than 2 is the sum of two primes." Proposition, though nobody knows which value it has.
- "Close the door." Not a proposition: a command has no truth value.
- "x + 1 = 4." Not a proposition yet: its truth depends on x. Lesson 3 handles sentences with variables.

We name propositions with lowercase letters such as p, q and r, called **propositional variables**. Each is T (true) or F (false).

## Connectives

Connectives build compound propositions from simpler ones. Their meaning is *defined* by how the truth value of the compound depends on the parts.

| Name | Symbol | Read as | True exactly when |
|---|---|---|---|
| Negation | ¬p | "not p" | p is false |
| Conjunction | p ∧ q | "p and q" | both p and q are true |
| Disjunction | p ∨ q | "p or q" | at least one of p, q is true |
| Exclusive or | p ⊕ q | "p xor q" | exactly one of p, q is true |

Notice that ∨ is **inclusive**: p ∨ q is true when both are true. English "or" is often exclusive ("soup or salad"); mathematics writes that as ⊕.

Precedence works like arithmetic: ¬ binds tightest, then ∧, then ∨. So ¬p ∨ q ∧ r means (¬p) ∨ (q ∧ r). When in doubt, write the brackets.

## Truth tables

A **truth table** lists every possible assignment of truth values to the variables, one row each, and the value of the compound proposition in that row. Here are the basic connectives together:

| p | q | ¬p | p ∧ q | p ∨ q | p ⊕ q |
|---|---|---|---|---|---|
| T | T | F | T | T | F |
| T | F | F | F | T | T |
| F | T | T | F | T | T |
| F | F | T | F | F | F |

How many rows? One variable gives 2 rows, and each new variable can be T or F alongside every existing row, doubling the count. So n variables need 2ⁿ rows: 8 for three, 1,024 for ten. Brute force is fine for small formulas and hopeless for large ones.

## Tautologies, contradictions and satisfiable formulas

A compound proposition is a:

- **tautology** if it is true in every row, for example p ∨ ¬p;
- **contradiction** if it is false in every row, for example p ∧ ¬p;
- **satisfiable** if it is true in at least one row. Every tautology is satisfiable; a contradiction is not.

Deciding satisfiability is the famous SAT problem: a truth table always answers it, but needs 2ⁿ rows.

## Worked example

Show that (p ∨ q) ∧ ¬(p ∧ q) has the same truth table as p ⊕ q.

Build the table column by column, computing each sub-formula from columns already filled in:

| p | q | p ∨ q | p ∧ q | ¬(p ∧ q) | (p ∨ q) ∧ ¬(p ∧ q) | p ⊕ q |
|---|---|---|---|---|---|---|
| T | T | T | T | F | F | F |
| T | F | T | F | T | T | T |
| F | T | T | F | T | T | T |
| F | F | F | F | T | F | F |

1. By the definition of ∨, p ∨ q is false only in the last row.
2. p ∧ q is true only in the first row, so ¬(p ∧ q) is F, T, T, T.
3. The conjunction of those two columns is true only in rows 2 and 3.
4. That matches the p ⊕ q column, so the formulas agree on all 2² = 4 assignments.

In words: "at least one, and not both" means "exactly one".

## In code

Python's \`and\`, \`or\` and \`not\` behave like ∧, ∨ and ¬ on \`True\` and \`False\`, and \`!=\` on booleans behaves like ⊕. The function \`itertools.product([True, False], repeat=n)\` produces all 2ⁿ assignments in the same order as the tables above, so a truth table is a short loop.

\`\`\`python
from itertools import product

def show_table(f, names):
    print(" ".join(names), "| result")
    for row in product([True, False], repeat=len(names)):
        cells = " ".join("T" if v else "F" for v in row)
        print(cells, "|", "T" if f(*row) else "F")

xor_by_parts = lambda p, q: (p or q) and not (p and q)
show_table(xor_by_parts, ["p", "q"])
print(all(xor_by_parts(p, q) == (p != q) for p, q in product([True, False], repeat=2)))
\`\`\`

\`\`\`text
p q | result
T T | F
T F | T
F T | T
F F | F
True
\`\`\`

The last line checks the worked example: \`all(...)\` is \`True\` only if the formulas agree in every row. Counting satisfying rows is just as short:

\`\`\`python
from itertools import product

def count_true(f, n):
    return sum(1 for row in product([True, False], repeat=n) if f(*row))

print(count_true(lambda p, q, r: (p or q) and not r, 3))
print(count_true(lambda p: p or not p, 1), "of", 2 ** 1, "rows: tautology")
print(count_true(lambda p: p and not p, 1), "of", 2 ** 1, "rows: contradiction")
\`\`\`

\`\`\`text
3
2 of 2 rows: tautology
0 of 2 rows: contradiction
\`\`\`

## Common mistakes

- **Reading ∨ as exclusive.** p ∨ q is true when both parts are true. If you mean "exactly one", write p ⊕ q.
- **Calling an open sentence a proposition.** "n is even" has no truth value until n is fixed or quantified (Lesson 3).
- **Missing rows.** A table with three variables needs 2³ = 8 rows. List them systematically, halving the T/F blocks in each column, so none is skipped or repeated.
- **Ignoring precedence.** ¬p ∧ q means (¬p) ∧ q, not ¬(p ∧ q).

## Practice problems

1. How many rows does the truth table of a formula with 5 variables need?
2. Give the truth table of ¬p ∨ q.
3. Is (p ∧ ¬p) ∨ q a tautology, a contradiction, or neither? Which simpler formula has the same table?
4. Show that p ∨ ¬(p ∧ q) is a tautology without writing the full table.

## Solutions

1. Each variable doubles the number of rows, so 2⁵ = 32 rows.
2. Rows in the order TT, TF, FT, FF give ¬p = F, F, T, T, and ¬p ∨ q = T, F, T, T. It is false only when p is true and q is false.
3. p ∧ ¬p is false in every row, and F ∨ q has the same value as q. So the formula is true exactly when q is true: neither a tautology nor a contradiction, and equivalent to q.
4. Argue by cases on p. If p is true, the left side of the disjunction is true, so the whole formula is true. If p is false, then p ∧ q is false, so ¬(p ∧ q) is true and again the disjunction is true. Both cases cover every row, so the formula is a tautology.`,
        },
        {
          id: "equivalence-and-conditionals",
          title: "Logical equivalence and conditionals",
          objectives: [
            "Evaluate p → q and p ↔ q and explain vacuous truth",
            "Distinguish the converse, inverse and contrapositive of a conditional",
            "Prove equivalences with truth tables and with the laws of logic",
          ],
          keyTerms: [
            {
              term: "Conditional",
              definition: "p → q, false only when p is true and q is false.",
            },
            {
              term: "Contrapositive",
              definition: "¬q → ¬p, logically equivalent to p → q.",
            },
            {
              term: "Converse",
              definition: "q → p, not equivalent to p → q in general.",
            },
            {
              term: "De Morgan's laws",
              definition: "¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "An equivalence checker",
            prompt: `Write \`counterexample(f, g, n)\`. It takes two Boolean functions of \`n\` arguments and returns the **first** assignment (a tuple, in the order produced by \`itertools.product([True, False], repeat=n)\`) where \`f\` and \`g\` disagree, or \`None\` if they agree on every assignment.

Then write \`equivalent(f, g, n)\`, which returns \`True\` exactly when there is no counterexample, and \`differences(f, g, n)\`, which returns a list of **every** assignment where \`f\` and \`g\` disagree, in the same order. A helper \`imp(a, b)\` for the conditional is provided.`,
            starter: `from itertools import product

def imp(a, b):
    return (not a) or b

def counterexample(f, g, n):
    return None

def equivalent(f, g, n):
    return True

def differences(f, g, n):
    return []
`,
            solution: `from itertools import product

def imp(a, b):
    return (not a) or b

def counterexample(f, g, n):
    for row in product([True, False], repeat=n):
        if f(*row) != g(*row):
            return row
    return None

def equivalent(f, g, n):
    return counterexample(f, g, n) is None

def differences(f, g, n):
    return [row for row in product([True, False], repeat=n) if f(*row) != g(*row)]
`,
            tests: [
              {
                name: "contrapositive is equivalent",
                check: "equivalent(lambda p, q: imp(p, q), lambda p, q: imp(not q, not p), 2)",
              },
              {
                name: "converse is not equivalent",
                check: "not equivalent(lambda p, q: imp(p, q), lambda p, q: imp(q, p), 2)",
              },
              {
                name: "converse first differs at p true, q false",
                check: "counterexample(lambda p, q: imp(p, q), lambda p, q: imp(q, p), 2) == (True, False)",
              },
              {
                name: "De Morgan holds",
                check: "counterexample(lambda p, q: not (p and q), lambda p, q: (not p) or (not q), 2) is None",
              },
              {
                name: "conditional is not associative",
                check: "counterexample(lambda p, q, r: imp(imp(p, q), r), lambda p, q, r: imp(p, imp(q, r)), 3) == (False, True, False)",
              },
              {
                name: "the converse differs in exactly two rows",
                check: "differences(lambda p, q: imp(p, q), lambda p, q: imp(q, p), 2) == [(True, False), (False, True)]",
              },
              {
                name: "equivalent formulas have no differences",
                check: "differences(lambda p, q: imp(p, q), lambda p, q: (not p) or q, 2) == []",
              },
            ],
            hints: [
              "Loop over product([True, False], repeat=n) and return the first row where f(*row) != g(*row).",
              "equivalent can simply call counterexample and test whether the result is None.",
              "differences uses the same comparison but collects every row instead of returning at the first.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What is the contrapositive of \"If a page is cached, then it loads quickly\"?",
              options: [
                "A page is cached and it does not load quickly",
                "If a page does not load quickly, then it is not cached",
                "If a page loads quickly, then it is cached",
                "If a page is not cached, then it does not load quickly either",
              ],
              answer: 1,
              feedback: [
                "That is the negation p ∧ ¬q, which is true exactly when the original is false.",
                "Correct: the contrapositive of p → q is ¬q → ¬p, and it is equivalent to the original.",
                "That is the converse q → p, which can be false while the original is true.",
                "That is the inverse ¬p → ¬q, which is equivalent to the converse, not to the original.",
              ],
              explain: "Swap and negate both parts: p → q becomes ¬q → ¬p.",
            },
            {
              type: "scenario",
              scenario: "A test report must state precisely when this rule is broken: \"If the build passes, the release is deployed.\"",
              prompt: "Which statement is the negation of the rule?",
              options: [
                "The build fails and the release is deployed",
                "If the build fails, then the release is not deployed",
                "The build passes and the release is not deployed",
                "If the build passes, the release is not deployed",
              ],
              answer: 2,
              feedback: [
                "When the build fails the rule is vacuously true, so this situation does not break it.",
                "This is the inverse of the rule. It says nothing about the case that actually breaks the rule.",
                "Correct: ¬(p → q) ≡ p ∧ ¬q. The rule is broken only when the build passes and nothing is deployed.",
                "Negating a conditional does not give another conditional. This one is still true when the build fails.",
              ],
              explain: "p → q ≡ ¬p ∨ q, and De Morgan gives ¬(¬p ∨ q) ≡ p ∧ ¬q.",
            },
          ],
          takeaways: [
            "p → q is false only when p is true and q is false; a false hypothesis makes it vacuously true.",
            "The contrapositive is equivalent to the original; the converse and inverse are not.",
            "¬(p → q) ≡ p ∧ ¬q, and the laws of logic let you prove equivalences without full truth tables.",
          ],
          body: `**Builds on:** Lesson 1 (propositions, ¬ ∧ ∨, truth tables, tautologies).

Most theorems have the shape "if this, then that". To prove them, and to avoid proving the wrong thing, you need to know exactly what a conditional statement claims, which statements are equivalent to it, and which only look similar.

## The conditional

The **conditional** p → q is read "if p then q" or "p implies q". Here p is the **hypothesis** and q is the **conclusion**. Its truth table is a definition:

| p | q | p → q |
|---|---|---|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

The only way to break a promise "if p then q" is to have p happen and q fail. When p is false the promise was never tested, so the conditional counts as true. This is called **vacuous truth**: "if 2 + 2 = 5 then the Moon is cheese" is true.

English has many phrasings of p → q: "q if p", "p only if q", "p is sufficient for q", "q is necessary for p". Note that "p only if q" is p → q, not q → p.

The **biconditional** p ↔ q ("p if and only if q") is true exactly when p and q have the same truth value. It is the same as (p → q) ∧ (q → p).

The connectives → and ↔ bind more loosely than ¬, ∧ and ∨, so p ∧ q → r means (p ∧ q) → r.

## Logical equivalence

Two formulas A and B are **logically equivalent**, written A ≡ B, if they have the same truth value in every row of the truth table. Equivalently, A ↔ B is a tautology. Comparing tables gives a first equivalence: p → q ≡ ¬p ∨ q. Both are false only in the row p = T, q = F.

## Converse, inverse and contrapositive

From a conditional p → q you can form three relatives:

| Name | Form | Equivalent to p → q? |
|---|---|---|
| Converse | q → p | No |
| Inverse | ¬p → ¬q | No |
| Contrapositive | ¬q → ¬p | Yes |

**Claim.** p → q ≡ ¬q → ¬p.

**Proof.** Using p → q ≡ ¬p ∨ q twice: ¬q → ¬p ≡ ¬(¬q) ∨ ¬p ≡ q ∨ ¬p ≡ ¬p ∨ q ≡ p → q. The steps use double negation and the fact that ∨ is commutative. ∎

The converse is not equivalent: in the row p = F, q = T, p → q is true but q → p is false. (The inverse is the contrapositive of the converse, so the inverse and the converse are equivalent to each other.) "If a number is divisible by 4 then it is even" is true; its converse, "if a number is even then it is divisible by 4", is false (take 6).

## Laws of logic

Every law below can be checked with a truth table. With them you can rewrite formulas the way you rewrite algebra.

| Law | Equivalence |
|---|---|
| Double negation | ¬¬p ≡ p |
| De Morgan | ¬(p ∧ q) ≡ ¬p ∨ ¬q, and ¬(p ∨ q) ≡ ¬p ∧ ¬q |
| Distributive | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r), and p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) |
| Commutative, associative | p ∧ q ≡ q ∧ p; (p ∨ q) ∨ r ≡ p ∨ (q ∨ r) |
| Absorption | p ∨ (p ∧ q) ≡ p, and p ∧ (p ∨ q) ≡ p |
| Conditional | p → q ≡ ¬p ∨ q |

A useful consequence: the **negation of a conditional** is ¬(p → q) ≡ ¬(¬p ∨ q) ≡ p ∧ ¬q (conditional law, then De Morgan, then double negation). The negation of "if it rains, the match is cancelled" is "it rains and the match is not cancelled", not "if it rains, the match is not cancelled".

## Worked example

Prove (p → q) ∧ (p → r) ≡ p → (q ∧ r) using the laws.

\`\`\`text
(p → q) ∧ (p → r)
  ≡ (¬p ∨ q) ∧ (¬p ∨ r)      conditional law, twice
  ≡ ¬p ∨ (q ∧ r)             distributive law (∨ over ∧), read right to left
  ≡ p → (q ∧ r)              conditional law
\`\`\`

Each line is equivalent to the one before it, and ≡ is transitive, so the first and last formulas are equivalent. In words: "p guarantees q, and p guarantees r" says the same as "p guarantees both". A truth-table check needs 2³ = 8 rows; the algebraic proof needs three steps and also explains why.

## In code

A brute-force checker compares two formulas on all 2ⁿ assignments and reports the first row where they differ.

\`\`\`python
from itertools import product

def counterexample(f, g, n):
    for row in product([True, False], repeat=n):
        if f(*row) != g(*row):
            return row
    return None

imp = lambda a, b: (not a) or b
print(counterexample(lambda p, q: imp(p, q), lambda p, q: imp(not q, not p), 2))
print(counterexample(lambda p, q: imp(p, q), lambda p, q: imp(q, p), 2))
print(counterexample(lambda p, q, r: imp(p, q) and imp(p, r),
                     lambda p, q, r: imp(p, q and r), 3))
\`\`\`

\`\`\`text
None
(True, False)
None
\`\`\`

\`None\` means "no counterexample": the contrapositive and the worked example are equivalences. The converse first differs at \`(True, False)\`, where p → q is false but q → p is true; it differs again at \`(False, True)\`. The same idea prints all four relatives side by side:

\`\`\`python
from itertools import product

imp = lambda a, b: (not a) or b
print("p q | p→q q→p ¬p→¬q ¬q→¬p")
for p, q in product([True, False], repeat=2):
    vals = [imp(p, q), imp(q, p), imp(not p, not q), imp(not q, not p)]
    print("TF"[not p], "TF"[not q], "|", "   ".join("TF"[not v] for v in vals))
\`\`\`

\`\`\`text
p q | p→q q→p ¬p→¬q ¬q→¬p
T T | T   T   T   T
T F | F   T   T   F
F T | T   F   F   T
F F | T   T   T   T
\`\`\`

## Common mistakes

- **Proving the converse.** Showing "if q then p" does not prove "if p then q". Check which statement is the hypothesis before you start.
- **Wrong negation of a conditional.** ¬(p → q) is p ∧ ¬q. It is not a conditional at all.
- **Misreading "only if".** "p only if q" means p → q. "p if q" means q → p.
- **Assuming → is associative.** (p → q) → r and p → (q → r) are different formulas (see Problem 4).
- **Applying De Morgan halfway.** Negating p ∧ q flips both the parts *and* the connective: ¬p ∨ ¬q.

## Practice problems

1. Write the contrapositive and the converse of "If n² is even, then n is even."
2. Negate "If the server is down, then an alert is sent," and simplify.
3. Prove p → (q → r) ≡ (p ∧ q) → r using the laws.
4. Are (p → q) → r and p → (q → r) equivalent? Find a counterexample or prove it.

## Solutions

1. Contrapositive: "If n is odd, then n² is odd." (Here "not even" is "odd".) Converse: "If n is even, then n² is even." Both happen to be true, but only the contrapositive is guaranteed to have the same truth value as the original.
2. With d = "the server is down" and a = "an alert is sent", ¬(d → a) ≡ d ∧ ¬a: "The server is down and no alert is sent."
3. p → (q → r) ≡ ¬p ∨ (¬q ∨ r) by the conditional law twice. By associativity this is (¬p ∨ ¬q) ∨ r, which by De Morgan is ¬(p ∧ q) ∨ r, and by the conditional law that is (p ∧ q) → r.
4. Not equivalent. Take p = F, q = F, r = F. Then p → q is T, so (p → q) → r is T → F = F. But p → (q → r) has a false hypothesis, so it is T. One differing row is enough.`,
        },
        {
          id: "predicates-and-quantifiers",
          title: "Predicates and quantifiers",
          objectives: [
            "Evaluate statements with ∀ and ∃ over a stated domain",
            "Negate quantified statements by moving ¬ inward",
            "Explain why the order of mixed quantifiers matters",
          ],
          keyTerms: [
            {
              term: "Predicate",
              definition: "A sentence with variables that becomes a proposition when values are substituted.",
            },
            {
              term: "Domain",
              definition: "The set of values a variable may take.",
            },
            {
              term: "Counterexample",
              definition: "One element for which a universal statement fails, which is enough to refute it.",
            },
            {
              term: "Witness",
              definition: "One element for which an existential statement holds, which is enough to prove it.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Quantifier order in code",
            language: "python",
            code: `D = range(0, 5)
a = all(any(y > x for y in D) for x in D)
b = any(all(y >= x for x in D) for y in D)
c = all(any((x + y) % 5 == 0 for y in D) for x in D)
print(a, b, c)`,
            prompt: "The domain is D = {0, 1, 2, 3, 4}. Predict the exact output.",
            accept: ["False True True"],
            explain: "a is ∀x ∃y (y > x): false, because x = 4 has no larger y in D. b is ∃y ∀x (y ≥ x): true with witness y = 4. c is ∀x ∃y (x + y is divisible by 5): true, because y = (5 − x) % 5 is in D for every x.",
          },
          check: [
            {
              type: "single",
              prompt: "The domain is ℤ. Which statement is true?",
              options: ["∃y ∀x (x + y = 0)", "∀x ∃y (x · y = 1)", "∀x ∃y (y² = x + 1)", "∀x ∃y (x + y = 0)"],
              answer: 3,
              feedback: [
                "This needs one y that works for every x. x = 0 forces y = 0, and then x = 1 fails.",
                "x = 2 is a counterexample: no integer y has 2y = 1.",
                "x = 1 is a counterexample: y² = 2 has no integer solution.",
                "Correct: for each x choose the witness y = −x, which depends on x.",
              ],
              explain: "In ∀x ∃y the witness may depend on x, so y = −x works. Swapping the order to ∃y ∀x demands one y for all x, which fails.",
            },
            {
              type: "single",
              prompt: "Which statement is the negation of \"Every request has a response time under 200 ms\"?",
              options: [
                "Some request has a response time of at least 200 ms",
                "No request has a response time under 200 ms",
                "All requests take at least 200 ms",
                "Some request has a response time under 200 ms",
              ],
              answer: 0,
              feedback: [
                "Correct: ¬∀x P(x) ≡ ∃x ¬P(x), and the negation of \"under 200\" is \"at least 200\".",
                "That is ∀x ¬P(x), far stronger than the negation. One slow request is enough to falsify the claim.",
                "That flips the predicate but keeps the universal quantifier. The quantifier has to flip as well.",
                "That keeps the predicate unchanged. It can be true at the same time as the original claim.",
              ],
              explain: "Move ¬ inside: the ∀ becomes ∃ and the predicate is negated.",
            },
          ],
          takeaways: [
            "∀ over a finite domain is a big ∧ and ∃ is a big ∨; in Python they are all() and any().",
            "¬∀x P(x) ≡ ∃x ¬P(x) and ¬∃x P(x) ≡ ∀x ¬P(x).",
            "∀x ∃y and ∃y ∀x are different claims: in the first, y may depend on x.",
          ],
          body: `**Builds on:** Lesson 1 (propositions, ∧ and ∨), Lesson 2 (→, De Morgan's laws, negating a conditional); the number sets ℕ = {0, 1, 2, …} and ℤ from school algebra.

Propositional logic cannot express "some input crashes the program", because that sentence talks about *some* member of a collection. Predicate logic adds variables and quantifiers; almost every definition in this course is written in it.

## Predicates and domains

A **predicate** is a sentence with one or more variables that becomes a proposition once you substitute values. Write P(x) for "x > 3". Then P(5) is true and P(2) is false. A predicate can have several variables: Q(x, y) for "x + y = 10".

Every variable ranges over a **domain** (also called the universe of discourse): the set of values it may take. The domain matters: "x² = 2 has a solution" is false over ℤ, true over ℝ.

From here on, the definitions of even and odd are written with predicates: an integer n is **even** if n = 2k for some integer k, and **odd** if n = 2k + 1 for some integer k.

## Quantifiers

- The **universal quantifier** ∀x P(x) ("for all x, P(x)") is true when P(x) is true for every x in the domain.
- The **existential quantifier** ∃x P(x) ("there exists x such that P(x)") is true when P(x) is true for at least one x in the domain.

On a finite domain {a₁, a₂, …, aₙ}, ∀x P(x) is the long conjunction P(a₁) ∧ P(a₂) ∧ … ∧ P(aₙ), and ∃x P(x) is the long disjunction P(a₁) ∨ … ∨ P(aₙ). That view explains how to check and negate them.

To show ∀x P(x) is **false**, one **counterexample** is enough: a single x with P(x) false. One **witness** proves ∃x P(x). Showing ∀x P(x) is true on an infinite domain needs an argument, not examples.

Restricted quantifiers are common shorthand: ∀x ∈ ℤ P(x), or "∀x > 0, …". Note how a restriction translates: "every prime greater than 2 is odd" is ∀x (Prime(x) ∧ x > 2 → Odd(x)), with →, while "some prime is even" is ∃x (Prime(x) ∧ Even(x)), with ∧. Using ∧ under ∀ or → under ∃ is a classic translation error.

## Negating quantifiers

Because ∀ is a big ∧ and ∃ is a big ∨, De Morgan's laws give:

\`\`\`text
¬∀x P(x)  ≡  ∃x ¬P(x)
¬∃x P(x)  ≡  ∀x ¬P(x)
\`\`\`

To negate a statement, move ¬ inward one step at a time: each quantifier it passes flips (∀ ↔ ∃), and when it reaches the inside you apply the propositional rules from Lesson 2. For example,

\`\`\`text
¬∀x (P(x) → Q(x))  ≡  ∃x ¬(P(x) → Q(x))  ≡  ∃x (P(x) ∧ ¬Q(x)).
\`\`\`

"Not every passing test is fast" means "some test passes and is not fast".

## Nested quantifiers and order

With two variables you can nest quantifiers. Quantifiers of the *same* kind commute: ∀x ∀y means the same as ∀y ∀x. Mixed quantifiers do **not** commute.

- ∀x ∃y (y > x) over ℤ: "every integer has a larger integer". True: given x, choose y = x + 1. The witness y may depend on x.
- ∃y ∀x (y > x) over ℤ: "some integer is larger than every integer". False: whatever y you pick, x = y is not smaller than y.

Read nested quantifiers as a game: for ∀x ∃y an opponent picks x and you answer with y; for ∃y ∀x you commit to y before seeing x.

## Worked example

Domain D = {1, 2, …, 10}. Decide each statement and justify it.

**(i) ∀x ∃y (x + y = 11).** Given any x in D, choose y = 11 − x. Since 1 ≤ x ≤ 10, we get 1 ≤ y ≤ 10, so y is in D and x + y = 11. True.

**(ii) ∃y ∀x (x + y = 11).** Suppose some y works for every x. Then x = 1 gives y = 10 and x = 2 gives y = 9, which is impossible for a single y. False.

**(iii) The negation of (ii)**, simplified: ¬∃y ∀x (x + y = 11) ≡ ∀y ∃x (x + y ≠ 11). For every y there is an x that misses 11: take x = 1 if y ≠ 10 and x = 2 if y = 10. This is true, consistent with (ii) being false.

## In code

On a finite domain, \`all()\` is ∀ and \`any()\` is ∃, and nesting them follows the quantifier order exactly.

\`\`\`python
D = range(1, 11)
forall_exists = all(any(x + y == 11 for y in D) for x in D)
exists_forall = any(all(x + y == 11 for x in D) for y in D)
negation = all(any(x + y != 11 for x in D) for y in D)
print(forall_exists, exists_forall, negation)

# A counterexample search: is n*n + n + 41 prime for every n in 0..50?
def is_prime(m):
    return m > 1 and all(m % d for d in range(2, int(m ** 0.5) + 1))
print([n for n in range(51) if not is_prime(n * n + n + 41)][:3])
\`\`\`

\`\`\`text
True False True
[40, 41, 44]
\`\`\`

The last line finds counterexamples to "∀n, n² + n + 41 is prime": at n = 40 the value is 1681 = 41 · 41, after forty primes in a row. Many confirming examples prove nothing about ∀.

## Common mistakes

- **Swapping quantifier order.** ∀x ∃y and ∃y ∀x say different things; in the first, y may depend on x.
- **Wrong connective under a quantifier.** "All A are B" is ∀x (A(x) → B(x)); "some A is B" is ∃x (A(x) ∧ B(x)).
- **Negating only the predicate.** ¬∀x P(x) is ∃x ¬P(x), not ∀x ¬P(x). "Not everyone passed" does not mean "everyone failed".
- **Proving ∀ with examples.** Examples can refute a ∀ statement but never prove one on an infinite domain.

## Practice problems

1. Negate ∀x (P(x) → Q(x)) and simplify so that ¬ applies only to predicates.
2. Over the domain {1, 2, 3, 4}, decide ∃x (x² = 2x) and ∀x (x² ≥ x).
3. Over ℕ, is ∃m ∀n (m ≤ n) true? Over ℤ?
4. Express "between any two integers x < y there is an integer strictly between them" with quantifiers over ℤ, and show that it is false.

## Solutions

1. ¬∀x (P(x) → Q(x)) ≡ ∃x ¬(P(x) → Q(x)) ≡ ∃x (P(x) ∧ ¬Q(x)).
2. ∃x (x² = 2x): x = 2 is a witness, since 4 = 4. True. ∀x (x² ≥ x): for x ≥ 1, x² = x · x ≥ 1 · x = x, so it holds for all four values. True.
3. Over ℕ it is true with witness m = 0, since 0 ≤ n for every n in ℕ. Over ℤ it is false: given any m, the integer n = m − 1 satisfies n < m, so no m works.
4. ∀x ∀y (x < y → ∃z (x < z ∧ z < y)) over ℤ. Counterexample: x = 0, y = 1. Any integer z with 0 < z has z ≥ 1, so z < 1 fails. The statement is false over ℤ (it is true over ℝ, where z = (x + y)/2 works).`,
        },
        {
          id: "proof-techniques",
          title: "Proof techniques: direct, contrapositive, contradiction",
          objectives: [
            "Write direct proofs by unpacking and repacking definitions",
            "Choose between direct proof, contrapositive and contradiction",
            "Prove a statement by cases and disprove one by counterexample",
          ],
          keyTerms: [
            {
              term: "Direct proof",
              definition: "Assume the hypothesis and deduce the conclusion.",
            },
            {
              term: "Proof by contrapositive",
              definition: "Prove ¬q → ¬p in place of p → q.",
            },
            {
              term: "Proof by contradiction",
              definition: "Assume the claim is false and derive a false statement.",
            },
            {
              term: "Proof by cases",
              definition: "Split the domain into cases that cover everything and prove the claim in each.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Name the proof strategy",
            prompt: "Each sketch proves a claim about integers. Classify it by the strategy it uses.",
            categories: ["Direct proof", "Contrapositive", "Contradiction", "Cases"],
            items: [
              {
                text: "To show 'if n is odd then n² is odd': write n = 2k + 1 and expand n² = 2(2k² + 2k) + 1.",
                category: "Direct proof",
              },
              {
                text: "To show 'if n² is even then n is even': assume n is odd and show n² is odd.",
                category: "Contrapositive",
              },
              {
                text: "To show √2 is irrational: suppose √2 = a/b in lowest terms and show a and b are both even.",
                category: "Contradiction",
              },
              {
                text: "To show n² + n is even: handle n = 2k and n = 2k + 1 separately.",
                category: "Cases",
              },
              {
                text: "To show 'if 3n + 2 is odd then n is odd': assume n = 2k and show 3n + 2 = 2(3k + 1).",
                category: "Contrapositive",
              },
              {
                text: "To show no integers satisfy 4m + 6n = 7: assume some do and note the left side is even while 7 is odd.",
                category: "Contradiction",
              },
              {
                text: "To show the sum of two even integers is even: write 2j + 2k = 2(j + k).",
                category: "Direct proof",
              },
              {
                text: "To show n³ − n is even: check n even and n odd one at a time.",
                category: "Cases",
              },
            ],
            explain: "A direct proof starts from the hypothesis. A contrapositive proof starts from the negated conclusion and reaches the negated hypothesis. A contradiction proof assumes the whole claim is false and derives something impossible. A proof by cases splits the domain into exhaustive pieces.",
          },
          check: [
            {
              type: "single",
              prompt: "You prove \"if n² is even, then n is even\" by contrapositive. What do you assume, and what do you show?",
              options: [
                "Assume n² is even and n is odd; derive a contradiction",
                "Assume n is odd; show n² is odd",
                "Assume n is even; show n² is even",
                "Assume n² is odd; show that n is odd",
              ],
              answer: 1,
              feedback: [
                "This is a valid proof by contradiction, not a proof by contrapositive.",
                "Correct: the contrapositive of p → q is ¬q → ¬p, so assume \"n is not even\" and show \"n² is not even\".",
                "That proves the converse, \"if n is even then n² is even\", a different statement.",
                "That is the inverse, which is equivalent to the converse, not to the claim.",
              ],
              explain: "Contrapositive: assume the negated conclusion (n odd) and prove the negated hypothesis (n² odd).",
            },
            {
              type: "single",
              prompt: "A claim says \"for all integers n ≥ 1, 2ⁿ > n²\". What is the least you need to show it is false?",
              options: [
                "Failures for infinitely many n",
                "Failures at two values of n",
                "One integer n ≥ 1 where it fails",
                "Proof it fails for all n ≥ 1",
              ],
              answer: 2,
              feedback: [
                "One failure is enough. Here the claim fails only for n = 2, 3 and 4.",
                "A single counterexample already makes the ∀ statement false.",
                "Correct: one counterexample refutes a universal statement. n = 2 gives 4 > 4, which is false.",
                "The negation of ∀ is ∃, so you do not need it to fail everywhere. In fact it holds for n ≥ 5.",
              ],
              explain: "¬∀n P(n) ≡ ∃n ¬P(n): a single counterexample suffices.",
            },
          ],
          takeaways: [
            "Direct proof: assume the hypothesis, unpack definitions, compute, repack.",
            "Use the contrapositive when the negated conclusion gives a concrete form to work with.",
            "Contradiction must reach something false; one counterexample disproves a ∀ claim, but examples never prove one.",
          ],
          body: `**Builds on:** Lesson 2 (conditionals, contrapositive, negation), Lesson 3 (quantifiers, counterexamples, the definitions of even and odd).

A **proof** is a chain of statements, each justified by a definition, an earlier result or a rule of logic, that ends with the claim. Most claims you will prove are universal conditionals, ∀x (P(x) → Q(x)). This lesson gives the four standard strategies for them and the one way to disprove them.

## Direct proof

To prove p → q directly, **assume p** and deduce q. For a universal statement, let x be an *arbitrary* element of the domain, so your argument works for every x at once.

**Theorem.** If n is an odd integer, then n² is odd.

**Proof.** Let n be odd. By definition n = 2k + 1 for some integer k. Then n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1. Since 2k² + 2k is an integer, n² has the form 2m + 1, so n² is odd. ∎

Pattern: unpack the definitions, compute, repack.

## Proof by contrapositive

Lesson 2 showed p → q ≡ ¬q → ¬p. Sometimes the contrapositive is easier to prove directly.

**Theorem.** If n² is even, then n is even.

A direct attempt stalls: from n² = 2k you cannot easily extract n. The contrapositive is "if n is odd then n² is odd" (every integer is even or odd, so "not even" means "odd"). That is exactly the previous theorem. ∎

Use it when the negated conclusion gives a concrete form, such as n = 2k + 1.

## Proof by contradiction

To prove a statement s, **assume ¬s** and derive something false, typically a statement and its negation. Since an assumption that leads to a contradiction cannot be true, s holds.

**Theorem.** √2 is irrational.

**Proof.** Suppose, for contradiction, that √2 is rational. Then √2 = a/b for integers a, b with b ≠ 0, and we may cancel common factors so the fraction is in lowest terms: a and b are not both even. Squaring, 2 = a²/b², so a² = 2b². Thus a² is even, and by the contrapositive theorem above, a is even: a = 2c. Substituting, 4c² = 2b², so b² = 2c², so b² is even and therefore b is even. Now a and b are both even, contradicting lowest terms. Hence √2 is irrational. ∎

## Proof by cases

If every element falls into one of several cases, prove the claim in each case.

**Theorem.** For every integer n, n² + n is even.

**Proof.** Case 1: n is even, n = 2k. Then n² + n = 4k² + 2k = 2(2k² + k), even. Case 2: n is odd, n = 2k + 1. Then n² + n = (4k² + 4k + 1) + (2k + 1) = 2(2k² + 3k + 1), even. Every integer is even or odd, so the claim holds for all n. ∎

## Disproof by counterexample

To show ∀x P(x) is false, exhibit one x with P(x) false (Lesson 3). The claim "for all integers n ≥ 1, 2ⁿ > n²" is false: n = 2 gives 4 > 4, which fails. One counterexample settles it.

## Worked example

**Claim.** For all integers n, if 3n + 2 is odd then n is odd.

1. *Choose a strategy.* A direct proof would start from 3n + 2 = 2k + 1, which gives 3n = 2k − 1; finishing from there needs a trick (n = 3n − 2n = 2(k − n) − 1). The contrapositive is "if n is even then 3n + 2 is even". It starts from a usable form, so use it.
2. *Assume the negated conclusion.* Let n be even: n = 2k for some integer k.
3. *Compute.* 3n + 2 = 6k + 2 = 2(3k + 1).
4. *Repack.* 3k + 1 is an integer, so 3n + 2 is even.
5. *Conclude.* We proved ¬(n odd) → ¬(3n + 2 odd), which is equivalent to the claim. ∎

## In code

Code cannot prove a statement about all of ℤ, but it can test conjectures and hunt for counterexamples.

\`\`\`python
# Evidence (not proof): n^2 + n is even for n in -1000..1000
print(all((n * n + n) % 2 == 0 for n in range(-1000, 1001)))

# Counterexample hunt: is 2**n > n**2 for all n >= 1?
print([n for n in range(1, 20) if not 2 ** n > n ** 2])

# The rational-square-root search behind the sqrt(2) proof:
# no fraction a/b with b <= 200 squares exactly to 2
from fractions import Fraction
print(any(Fraction(a, b) ** 2 == 2 for b in range(1, 201) for a in range(1, 2 * b + 1)))
\`\`\`

\`\`\`text
True
[2, 3, 4]
False
\`\`\`

The second line shows the claim fails for n = 2, 3 and 4 and then holds from 5 on: a hint that "2ⁿ > n² for n ≥ 5" might be provable, which Lesson 8 does by induction. The third line is consistent with the irrationality proof, but only the proof covers *every* fraction.

## Common mistakes

- **Proving the converse.** Assuming q and deriving p proves q → p, not p → q.
- **Using a specific example as a proof.** "n = 3 gives 9, which is odd" checks one case. Let n be arbitrary.
- **Reusing a letter.** If m = 2k and n = 2k, you have silently assumed m = n. Use different letters: m = 2k, n = 2j.
- **Contradiction without a contradiction.** Ending with a merely surprising statement proves nothing; you must reach something false, such as "a and b are both even" alongside "not both even".
- **Assuming the conclusion.** Manipulating the claim until you reach something true proves the wrong direction.

## Practice problems

1. Prove that the product of two odd integers is odd.
2. Use the definitions to prove that the sum of an even integer and an odd integer is odd.
3. Disprove: "for every integer n ≥ 2, n² − n + 11 is prime." Give the smallest counterexample.
4. Prove by contradiction that there are no integers m and n with 4m + 6n = 7.

## Solutions

1. Let a = 2j + 1 and b = 2k + 1 for integers j, k. Then ab = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1, which is odd.
2. Let a = 2j and b = 2k + 1. Then a + b = 2(j + k) + 1, which is odd.
3. Check n = 2, 3, … : the values are 13, 17, 23, 31, 41, 53, 67, 83, 101 for n = 2 to 10, all prime. At n = 11 the value is 121 − 11 + 11 = 121 = 11 · 11, not prime. So n = 11 is the smallest counterexample.
4. Suppose integers m, n satisfy 4m + 6n = 7. The left side is 2(2m + 3n), which is even, while 7 is odd. An integer cannot be both even and odd (if 2a = 2b + 1 then 2(a − b) = 1, but 1 is not a multiple of 2), so this is a contradiction. Hence no such integers exist.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which formula is a tautology?",
            options: ["(p → q) → p", "p ∧ (p → q)", "¬(p ∧ q) → (p ∨ q)", "(p → q) ∨ (q → p)"],
            answer: 3,
            feedback: [
              "Take p = F, q = F: p → q is T, and T → F is F. Not a tautology.",
              "This is false whenever p is false.",
              "Take p = F, q = F: the hypothesis ¬(p ∧ q) is true and the conclusion p ∨ q is false.",
              "Correct: if q is true then p → q is true; if q is false then q → p is true. Each row makes one side true.",
            ],
            explain: "Case on q. Whichever value q has, one of the two conditionals is true, so the disjunction is true in all four rows.",
          },
          {
            type: "multi",
            prompt: "Select every formula that is logically equivalent to p → q.",
            options: ["¬p → ¬q", "¬(p ∧ ¬q)", "¬q → ¬p", "¬p ∨ q", "q → p"],
            answers: [1, 2, 3],
            feedback: [
              "Not equivalent: this is the inverse, which is equivalent to the converse.",
              "Equivalent: ¬(p ∧ ¬q) ≡ ¬p ∨ q by De Morgan and double negation.",
              "Equivalent: this is the contrapositive.",
              "Equivalent: this is the conditional law.",
              "Not equivalent: this is the converse, which fails at p = F, q = T.",
            ],
            explain: "p → q ≡ ¬p ∨ q ≡ ¬(p ∧ ¬q) ≡ ¬q → ¬p. The converse and inverse differ from p → q in the row p = F, q = T.",
          },
          {
            type: "scenario",
            scenario: "A security policy says: \"A login is allowed only if the password is correct.\" Let L be \"the login is allowed\" and C be \"the password is correct\".",
            prompt: "Which formula expresses the policy?",
            options: ["¬L → ¬C", "L → C", "C → L", "L ↔ C"],
            answer: 1,
            feedback: [
              "This is the contrapositive of C → L, so it makes the same unjustified promise that a correct password guarantees a login.",
              "Correct: \"p only if q\" means p → q. An allowed login requires a correct password.",
              "This says a correct password guarantees a login. The policy does not promise that, since other checks may still block it.",
              "This adds the converse as well, which the policy does not state.",
            ],
            explain: "\"L only if C\" is L → C: whenever L is true, C must be true.",
          },
          {
            type: "fill",
            prompt: "A formula contains 6 distinct propositional variables. Its full truth table has ____ rows. (Give a whole number.)",
            accept: ["64", "2^6", "2**6", "2⁶", "sixty-four", "sixty four"],
            explain: "Each variable doubles the number of rows, so 2⁶ = 64.",
          },
          {
            type: "single",
            prompt: "Over the domain ℤ, which statement is the negation of ∀x ∃y (y > x), with ¬ moved all the way in?",
            options: ["∃x ∃y (y ≤ x)", "∀x ∀y (y ≤ x)", "∃x ∀y (y ≤ x)", "∀x ∃y ¬(y > x)"],
            answer: 2,
            feedback: [
              "The inner ∃ must become ∀ as ¬ passes it.",
              "The outer ∀ must become ∃ as ¬ passes it.",
              "Correct: each quantifier flips as ¬ passes it, and ¬(y > x) is y ≤ x.",
              "Only the predicate was negated; both quantifiers have to flip as ¬ moves inward.",
            ],
            explain: "¬∀x ∃y P ≡ ∃x ¬∃y P ≡ ∃x ∀y ¬P, and ¬(y > x) ≡ y ≤ x.",
          },
          {
            type: "order",
            prompt: "Put the steps of the proof that √2 is irrational in order.",
            items: [
              "Suppose √2 = a/b with integers a, b, b ≠ 0, in lowest terms",
              "Square both sides to get a² = 2b²",
              "Conclude a² is even, so a is even: write a = 2c",
              "Substitute to get b² = 2c², so b is even",
              "Both a and b are even, contradicting lowest terms",
            ],
            explain: "Assume the opposite, derive a² = 2b², use \"square even implies even\" twice, and contradict the lowest-terms assumption.",
          },
          {
            type: "short",
            prompt: "Prove that for every integer n, if n is even then n² + 3n is even. State the definitions you use.",
            modelAnswer: "Let n be even, so n = 2k for some integer k (definition of even). Then n² + 3n = 4k² + 6k = 2(2k² + 3k). Since 2k² + 3k is an integer, n² + 3n has the form 2m with m an integer, so it is even. Because n was an arbitrary even integer, the statement holds for all even n.",
            keyPoints: [
              "Uses the definition: n even means n = 2k for an integer k",
              "Computes n² + 3n = 4k² + 6k correctly",
              "Factors out 2 and notes the bracket is an integer",
              "Treats n as arbitrary rather than checking examples",
            ],
          },
        ],
      },
    },
    {
      id: "sets-functions-relations",
      title: "Sets, functions and relations",
      summary: "Set operations and proofs, injective and surjective functions, equivalence relations and partial orders.",
      lessons: [
        {
          id: "sets-and-set-operations",
          title: "Sets and set operations",
          objectives: [
            "Use set notation, subsets, power sets and Cartesian products correctly",
            "Prove set identities by element chasing and double inclusion",
            "Compute the size of a power set and of a union of two sets",
          ],
          keyTerms: [
            {
              term: "Subset",
              definition: "A ⊆ B when every element of A is an element of B.",
            },
            {
              term: "Power set",
              definition: "𝒫(A), the set of all subsets of A; it has 2ⁿ elements when |A| = n.",
            },
            {
              term: "Cartesian product",
              definition: "A × B, the set of ordered pairs (a, b) with a ∈ A and b ∈ B.",
            },
            {
              term: "Double inclusion",
              definition: "Proving A = B by proving A ⊆ B and B ⊆ A.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Build a power set",
            prompt: `Write \`power_set(items)\` that returns a **list of frozensets**, one for each subset of \`items\` (a list of distinct values), including the empty set and the whole set. Each subset must appear exactly once.

One approach: start with \`[frozenset()]\`, and for each item extend the list with a copy of every existing subset plus that item. That is the doubling argument from the lesson, in code.`,
            starter: `def power_set(items):
    return [frozenset(items)]
`,
            solution: `def power_set(items):
    subsets = [frozenset()]
    for x in items:
        subsets = subsets + [s | {x} for s in subsets]
    return subsets
`,
            tests: [
              {
                name: "three items give eight subsets",
                check: "len(power_set([1, 2, 3])) == 8",
              },
              {
                name: "the empty set is included",
                check: "frozenset() in power_set([1, 2, 3])",
              },
              {
                name: "no subset is repeated",
                check: "len(power_set(list(range(5)))) == 32 and len(set(power_set(list(range(5))))) == 32",
              },
              {
                name: "the empty list has one subset",
                check: "power_set([]) == [frozenset()]",
              },
              {
                name: "subsets of size 2 from 4 items",
                check: "sum(1 for s in power_set('abcd') if len(s) == 2) == 6",
              },
            ],
            hints: [
              "Each new item doubles the list: keep the old subsets and add a copy of each with the item included.",
              "frozenset supports | for union, so s | {x} is a new frozenset.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A set A has 5 elements. How many elements does its power set 𝒫(A) have?",
              options: ["25", "31", "120", "32"],
              answer: 3,
              feedback: [
                "5² counts ordered pairs from A × A, not subsets.",
                "31 forgets the empty set, which is a subset of every set.",
                "120 = 5! counts the orderings of the elements, not the subsets.",
                "Correct: each element is in or out of a subset, so there are 2⁵ = 32 subsets.",
              ],
              explain: "A set with n elements has 2ⁿ subsets, so a 5-element set has 2⁵ = 32.",
            },
            {
              type: "single",
              prompt: "Which statement is true?",
              options: ["∅ ⊆ {1, 2}", "∅ ∈ {1, 2}", "{1} ∈ {1, 2}", "{1, 2} ⊆ {1}"],
              answer: 0,
              feedback: [
                "Correct: the empty set is a subset of every set, vacuously.",
                "The elements of {1, 2} are the numbers 1 and 2; ∅ is not one of them.",
                "{1} is a subset of {1, 2}, not an element of it.",
                "2 is in {1, 2} but not in {1}, so this inclusion fails.",
              ],
              explain: "∅ ⊆ B holds for every B because \"x ∈ ∅ → x ∈ B\" is vacuously true.",
            },
          ],
          takeaways: [
            "A ⊆ B means ∀x (x ∈ A → x ∈ B); prove A = B by double inclusion or a chain of ⟺ steps.",
            "A set with n elements has 2ⁿ subsets; |A × B| = |A| · |B|.",
            "Set operations mirror logical connectives, so De Morgan's laws hold for sets too.",
          ],
          body: `**Builds on:** Lesson 2 (De Morgan's laws, equivalence), Lesson 3 (quantifiers), Lesson 4 (direct proof); Python sets from [Python for Beginners](#/course/python-for-beginners).

Sets are the containers of mathematics. Functions, relations, graphs and probability spaces are all defined as sets, and proofs about sets reuse exactly the logic you already know.

## Sets and membership

A **set** is an unordered collection of distinct objects, its **elements**. Write x ∈ A for "x is an element of A" and x ∉ A otherwise. Order and repetition do not matter: {1, 2, 2, 3} = {3, 2, 1}.

You can describe a set by listing (**roster notation**, {2, 3, 5, 7}) or by a property (**set-builder notation**, {n ∈ ℤ : n is even}, read "the set of integers n such that n is even"). The **empty set** ∅ has no elements. The number of elements of a finite set A is its **cardinality** |A|.

## Subsets and equality

A is a **subset** of B, written A ⊆ B, if ∀x (x ∈ A → x ∈ B). A **proper subset** A ⊂ B also has A ≠ B. Two facts follow straight from the definition:

- ∅ ⊆ A for every set A, because "x ∈ ∅" is always false, so the conditional is vacuously true (Lesson 2).
- A = B exactly when A ⊆ B and B ⊆ A. This **double inclusion** is the standard way to prove two sets are equal.

The **power set** 𝒫(A) is the set of all subsets of A. For A = {1, 2}, 𝒫(A) = {∅, {1}, {2}, {1, 2}}.

**Theorem.** If |A| = n, then |𝒫(A)| = 2ⁿ.

**Proof.** A subset is determined by deciding, for each element, whether it is in or out. Adding a new element to A doubles the number of subsets: every old subset appears once without the new element and once with it, and these are all different. Starting from |𝒫(∅)| = 1 (just ∅), n elements give 2ⁿ subsets. ∎ (Lesson 8 turns this "keep doubling" argument into a formal induction.)

## Operations

Fix a **universe** U containing every set under discussion.

| Operation | Notation | Definition |
|---|---|---|
| Union | A ∪ B | {x : x ∈ A ∨ x ∈ B} |
| Intersection | A ∩ B | {x : x ∈ A ∧ x ∈ B} |
| Difference | A \\ B | {x : x ∈ A ∧ x ∉ B} |
| Complement | Aᶜ | {x ∈ U : x ∉ A} |
| Cartesian product | A × B | {(a, b) : a ∈ A, b ∈ B} |

Each operation is a logical connective in disguise, so each law of logic gives a set identity. De Morgan's laws become (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ and (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ. A × B contains ordered pairs, so (1, 2) ≠ (2, 1), and |A × B| = |A| · |B| because each of the |A| first entries pairs with each of the |B| second entries. Sets with A ∩ B = ∅ are **disjoint**.

Counting a union needs care: adding |A| and |B| counts the elements of A ∩ B twice, so the size of A ∪ B is |A| + |B| − |A ∩ B|. Lesson 13 extends this to many sets.

## Worked example

Prove A \\ (B ∪ C) = (A \\ B) ∩ (A \\ C) by **element chasing**: show each side is a subset of the other by following an arbitrary element.

\`\`\`text
x ∈ A \\ (B ∪ C)
  ⟺ x ∈ A ∧ ¬(x ∈ B ∨ x ∈ C)          definitions of \\ and ∪
  ⟺ x ∈ A ∧ (x ∉ B ∧ x ∉ C)           De Morgan (logic)
  ⟺ (x ∈ A ∧ x ∉ B) ∧ (x ∈ A ∧ x ∉ C)  p ≡ p ∧ p, then regroup
  ⟺ x ∈ (A \\ B) ∩ (A \\ C)              definitions of \\ and ∩
\`\`\`

Every step is an equivalence, so the chain proves both inclusions at once: an element is in the left set exactly when it is in the right set. ∎

## In code

Python's \`set\` supports \`|\`, \`&\` and \`-\` for union, intersection and difference. Checking an identity for *every* pair of subsets of a small universe is a useful sanity test, though not a proof for all sets.

\`\`\`python
from itertools import combinations

U = {1, 2, 3, 4}
def subsets(s):
    s = sorted(s)
    return [set(c) for r in range(len(s) + 1) for c in combinations(s, r)]

P = subsets(U)
print(len(P), "subsets of a 4-element set")
ok = all(U - (A | B) == (U - A) & (U - B) for A in P for B in P)
print("De Morgan holds for all", len(P) ** 2, "pairs:", ok)
A, B = {1, 2, 3}, {3, 4}
print(len(A | B) == len(A) + len(B) - len(A & B), len({(a, b) for a in A for b in B}))
\`\`\`

\`\`\`text
16 subsets of a 4-element set
De Morgan holds for all 256 pairs: True
True 6
\`\`\`

## Common mistakes

- **Confusing ∈ with ⊆.** 1 ∈ {1, 2} but {1} ⊆ {1, 2}. Also ∅ ⊆ {1}, while ∅ ∉ {1}.
- **Thinking ∅ and {∅} are equal.** ∅ has no elements; {∅} has one element, namely ∅.
- **Proving equality with one inclusion.** You need both A ⊆ B and B ⊆ A (or a chain of ⟺ steps).
- **Treating A × B as unordered.** (a, b) and (b, a) are different pairs, and A × B ≠ B × A in general.
- **Forgetting the overlap.** |A ∪ B| equals |A| + |B| only when A and B are disjoint.

## Practice problems

1. Let A = {1, 2, 3, 4} and B = {3, 4, 5}. Find A ∪ B, A ∩ B, A \\ B and B \\ A.
2. How many subsets does {a, b, c, d, e} have? How many elements does 𝒫({1, 2, 3}) × {0, 1} have?
3. Decide: ∅ ∈ {∅}, ∅ ⊆ ∅, {1} ∈ {1, 2}. What is |{∅, {∅}}|?
4. Prove that A ⊆ B if and only if A ∪ B = B.

## Solutions

1. A ∪ B = {1, 2, 3, 4, 5}, A ∩ B = {3, 4}, A \\ B = {1, 2}, B \\ A = {5}.
2. 2⁵ = 32 subsets. 𝒫({1, 2, 3}) has 2³ = 8 elements, so the product has 8 · 2 = 16 elements.
3. ∅ ∈ {∅} is true (∅ is the listed element). ∅ ⊆ ∅ is true (vacuously). {1} ∈ {1, 2} is false: the elements are the numbers 1 and 2, not the set {1}. The set {∅, {∅}} has 2 elements.
4. (⇒) Suppose A ⊆ B. Clearly B ⊆ A ∪ B. If x ∈ A ∪ B, then x ∈ A or x ∈ B; in the first case x ∈ B because A ⊆ B. So A ∪ B ⊆ B, and by double inclusion A ∪ B = B. (⇐) Suppose A ∪ B = B. If x ∈ A then x ∈ A ∪ B = B, so A ⊆ B. ∎`,
        },
        {
          id: "functions-and-bijections",
          title: "Functions, injections, surjections and bijections",
          objectives: [
            "Decide whether a rule defines a function with a given domain and codomain",
            "Prove or disprove that a function is injective or surjective",
            "Prove that a function has an inverse exactly when it is a bijection",
          ],
          keyTerms: [
            {
              term: "Injective",
              definition: "Different inputs give different outputs: f(a₁) = f(a₂) implies a₁ = a₂.",
            },
            {
              term: "Surjective",
              definition: "Every element of the codomain is an output.",
            },
            {
              term: "Bijective",
              definition: "Both injective and surjective; exactly the functions with an inverse.",
            },
            {
              term: "Image",
              definition: "The set of outputs f(A), a subset of the codomain.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Invert a finite function",
            prompt: `Write \`inverse(f, A, B)\`. Here \`f\` is a Python function, \`A\` the domain and \`B\` the codomain (both lists). If \`f\` is a bijection from \`A\` to \`B\`, return a dictionary mapping each \`b\` in \`B\` to the unique \`a\` with \`f(a) == b\`. Otherwise return \`None\`.

Check injectivity (no output repeats) and surjectivity (every element of \`B\` is hit) before building the dictionary.`,
            starter: `def inverse(f, A, B):
    return {f(a): a for a in A}
`,
            solution: `def inverse(f, A, B):
    table = {}
    for a in A:
        b = f(a)
        if b in table:
            return None
        table[b] = a
    if set(table) != set(B):
        return None
    return table
`,
            tests: [
              {
                name: "3x + 2 mod 10 is invertible",
                check: "inverse(lambda x: (3 * x + 2) % 10, list(range(10)), list(range(10)))[5] == 1",
              },
              {
                name: "2x mod 10 is not injective",
                check: "inverse(lambda x: (2 * x) % 10, list(range(10)), list(range(10))) is None",
              },
              {
                name: "a non-surjective map has no inverse",
                check: "inverse(lambda x: x, [1, 2], [1, 2, 3]) is None",
              },
              {
                name: "a map that hits all of B but repeats an output has no inverse",
                check: "inverse(lambda x: x % 2, [0, 1, 2], [0, 1]) is None",
              },
              {
                name: "equal sizes are not enough when an output lies outside B",
                check: "inverse(lambda x: x + 1, [1, 2], [1, 2]) is None",
              },
              {
                name: "inverse undoes f",
                check: "all(inverse(lambda x: (7 * x) % 12, list(range(12)), list(range(12)))[(7 * a) % 12] == a for a in range(12))",
              },
            ],
            hints: [
              "Build the dictionary one input at a time and stop with None as soon as an output repeats.",
              "After the loop, compare set(table) with set(B) to test surjectivity.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Classify f : ℤ → ℤ with f(x) = 2x.",
              options: [
                "Neither property holds",
                "Injective but not surjective",
                "Surjective but not injective",
                "Bijective",
              ],
              answer: 1,
              feedback: [
                "It is injective: 2x₁ = 2x₂ gives x₁ = x₂.",
                "Correct: 2x₁ = 2x₂ forces x₁ = x₂, but odd integers such as 1 are never outputs.",
                "Different inputs always give different outputs here, and odd numbers are missed.",
                "Bijective needs surjective too, but 1 = 2x has no integer solution.",
              ],
              explain: "Injective by cancelling 2; not surjective because the image is the even integers only.",
            },
            {
              type: "scenario",
              scenario: "A school assigns each of its 600 students a locker numbered 1 to 500.",
              prompt: "What can you conclude about the assignment, viewed as a function from students to lockers?",
              options: [
                "It is both surjective and injective",
                "It is injective if each locker is used",
                "Two students share a locker",
                "It can be injective with a careful plan",
              ],
              answer: 2,
              feedback: [
                "It cannot be injective at all: the domain is larger than the codomain.",
                "Using every locker makes it surjective; there are still 100 more students than lockers.",
                "Correct: an injection needs |A| ≤ |B|, and 600 > 500.",
                "No plan can fit 600 different outputs into 500 lockers.",
              ],
              explain: "An injective f : A → B has |A| distinct outputs in B, so |A| ≤ |B|. Here 600 > 500.",
            },
          ],
          takeaways: [
            "A function assigns exactly one output in the codomain to each input in the domain.",
            "Prove injectivity from f(a₁) = f(a₂); prove surjectivity by constructing a preimage.",
            "A function has an inverse exactly when it is a bijection; between finite sets a bijection needs equal sizes.",
          ],
          body: `**Builds on:** Lesson 4 (direct proof, counterexamples), Lesson 5 (sets, Cartesian products, cardinality).

A Python function can print, crash or return different values on different calls. A mathematical function is stricter, which makes its properties provable. They matter in computing: an injective hash has no collisions, and an encoding can be decoded without ambiguity exactly when it is injective, because it is then a bijection onto the set of valid codes.

## Definition

A **function** f : A → B assigns to **each** element a ∈ A **exactly one** element f(a) ∈ B. A is the **domain** and B the **codomain**. The **image** (or range) is f(A) = {f(a) : a ∈ A}, the outputs actually produced; it is a subset of B and may be smaller.

Formally, f is a subset of A × B containing exactly one pair (a, b) for each a ∈ A. Two failures disqualify a rule: some input with no output, or some input with two outputs. "√x" is not a function from ℝ to ℝ (negative inputs have no output), and "a number whose square is x" is not a function from ℝ≥0 to ℝ (4 has two candidates, 2 and −2).

## Injective, surjective, bijective

- f is **injective** (one-to-one) if different inputs give different outputs: ∀a₁ ∀a₂ (f(a₁) = f(a₂) → a₁ = a₂).
- f is **surjective** (onto) if every element of the codomain is hit: ∀b ∈ B ∃a ∈ A (f(a) = b).
- f is **bijective** if it is both.

To prove injectivity, assume f(a₁) = f(a₂) and deduce a₁ = a₂. To disprove it, find two different inputs with the same output. To prove surjectivity, take an arbitrary b and construct an a with f(a) = b. To disprove it, find a b that nothing reaches.

For finite sets these properties constrain sizes. If f : A → B is injective then |A| ≤ |B|, since the |A| outputs are all different elements of B. If f is surjective then |A| ≥ |B|, since each of the |B| elements needs at least one input. So a bijection between finite sets forces |A| = |B|.

## Composition and inverses

If f : A → B and g : B → C, the **composition** g ∘ f : A → C is (g ∘ f)(a) = g(f(a)). Apply f first.

A function g : B → A is an **inverse** of f if g(f(a)) = a for all a ∈ A and f(g(b)) = b for all b ∈ B. We write f⁻¹.

**Theorem.** f : A → B has an inverse if and only if f is a bijection.

**Proof.** (⇐) Let f be bijective and b ∈ B. Surjectivity gives some a with f(a) = b, and injectivity says that a is unique. Define g(b) to be that a. Then f(g(b)) = b by construction, and g(f(a)) = a because a is the unique input mapping to f(a). (⇒) Suppose g is an inverse. If f(a₁) = f(a₂), apply g: a₁ = g(f(a₁)) = g(f(a₂)) = a₂, so f is injective. For any b ∈ B, the input a = g(b) satisfies f(a) = b, so f is surjective. ∎

## Worked example

Let f : ℤ → ℤ and g : ℝ → ℝ both be given by x ↦ 3x + 2.

1. *f is injective.* Assume f(x₁) = f(x₂). Then 3x₁ + 2 = 3x₂ + 2, so 3x₁ = 3x₂, so x₁ = x₂.
2. *f is not surjective.* Is 0 in the image? 3x + 2 = 0 needs x = −2/3, which is not an integer. So 0 has no preimage in ℤ.
3. *g is bijective.* Injectivity is the same algebra. For surjectivity, take any y ∈ ℝ and set x = (y − 2)/3, a real number with g(x) = 3(y − 2)/3 + 2 = y.
4. *Inverse.* Solving y = 3x + 2 for x gives g⁻¹(y) = (y − 2)/3.

The same formula gives a non-surjective f and a bijective g: the properties depend on the domain and codomain, not only on the rule.

## In code

On finite sets, both properties can be checked by brute force. The code also counts all functions from a 3-element set to a 2-element set, listing each as a tuple of outputs.

\`\`\`python
from itertools import product

def is_injective(f, A):
    outputs = [f(a) for a in A]
    return len(set(outputs)) == len(outputs)

def is_surjective(f, A, B):
    return {f(a) for a in A} == set(B)

A = range(10)
print(is_injective(lambda x: (3 * x + 2) % 10, A), is_surjective(lambda x: (3 * x + 2) % 10, A, range(10)))
print(is_injective(lambda x: (2 * x) % 10, A), is_surjective(lambda x: (2 * x) % 10, A, range(10)))

functions = list(product("ab", repeat=3))
onto = [t for t in functions if set(t) == {"a", "b"}]
print(len(functions), "functions;", len(onto), "surjective; none injective:", not any(len(set(t)) == 3 for t in functions))
\`\`\`

\`\`\`text
True True
False False
8 functions; 6 surjective; none injective: True
\`\`\`

The map x ↦ 3x + 2 on the remainders 0 to 9 is a bijection, but x ↦ 2x is not: it sends 0 and 5 both to 0 and never reaches an odd remainder. No function from 3 elements to 2 is injective, matching the size argument. Lessons 12 and 13 derive the counts 8 and 6 without listing.

## Common mistakes

- **Mixing up the codomain and the image.** Surjectivity compares the image with the stated codomain; change the codomain and the answer can change.
- **Proving injectivity with examples.** Checking that f(1) ≠ f(2) shows nothing about all pairs.
- **Proving the converse for injectivity.** a₁ = a₂ → f(a₁) = f(a₂) is true for every function. You need f(a₁) = f(a₂) → a₁ = a₂.
- **Inverting a non-bijection.** x ↦ x² on ℝ has no inverse; √ is its inverse only after restricting both the domain and the codomain to the non-negative reals.
- **Composing in the wrong order.** g ∘ f applies f first.

## Practice problems

1. f : {1, 2, 3} → {a, b, c} has f(1) = b, f(2) = c, f(3) = b. Is f injective? Surjective?
2. Classify x ↦ x² as a function ℤ → ℤ and as a function ℕ → ℕ.
3. Show that h : ℝ → ℝ, h(x) = (2x − 1)/5, is a bijection and find h⁻¹.
4. Prove that if f : A → B and g : B → C are injective, then g ∘ f is injective.

## Solutions

1. f(1) = f(3) = b with 1 ≠ 3, so not injective. Nothing maps to a, so not surjective.
2. On ℤ: (−1)² = 1², so not injective; 2 is not a square of an integer, so not surjective. On ℕ: if x² = y² with x, y ≥ 0 then x = y (the non-negative square root is unique), so injective; 2 is still missed, so not surjective.
3. Injective: (2x₁ − 1)/5 = (2x₂ − 1)/5 gives x₁ = x₂. Surjective: for any y, x = (5y + 1)/2 gives h(x) = (5y + 1 − 1)/5 = y. So h⁻¹(y) = (5y + 1)/2.
4. Suppose g(f(a₁)) = g(f(a₂)). Since g is injective, f(a₁) = f(a₂). Since f is injective, a₁ = a₂. ∎`,
        },
        {
          id: "relations-and-orders",
          title: "Relations, equivalence relations and partial orders",
          objectives: [
            "Test a relation for reflexivity, symmetry, antisymmetry and transitivity",
            "Prove that an equivalence relation partitions its set into classes",
            "Draw the Hasse diagram of a small partial order",
          ],
          keyTerms: [
            {
              term: "Equivalence relation",
              definition: "A relation that is reflexive, symmetric and transitive.",
            },
            {
              term: "Equivalence class",
              definition: "[a], the set of elements related to a.",
            },
            {
              term: "Partial order",
              definition: "A relation that is reflexive, antisymmetric and transitive.",
            },
            {
              term: "Hasse diagram",
              definition: "A drawing of a partial order showing only covering pairs, with larger elements higher.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Partial orders and Hasse diagrams",
            prompt: `A relation \`R\` on a finite set \`A\` is a set of pairs. Write:

- \`is_partial_order(R, A)\`: \`True\` when \`R\` is reflexive, antisymmetric and transitive on \`A\`;
- \`covers(R, A)\`: the set of pairs \`(a, b)\` with \`a ≠ b\`, \`(a, b)\` in \`R\`, and no \`c\` different from both with \`(a, c)\` and \`(c, b)\` in \`R\`. These are the edges of the Hasse diagram.`,
            starter: `def is_partial_order(R, A):
    return all((a, a) in R for a in A)

def covers(R, A):
    return {(a, b) for (a, b) in R if a != b}
`,
            solution: `def is_partial_order(R, A):
    reflexive = all((a, a) in R for a in A)
    antisymmetric = all(a == b for (a, b) in R if (b, a) in R)
    transitive = all((a, d) in R for (a, b) in R for (c, d) in R if b == c)
    return reflexive and antisymmetric and transitive

def covers(R, A):
    return {(a, b) for (a, b) in R if a != b
            and not any(c != a and c != b and (a, c) in R and (c, b) in R for c in A)}
`,
            tests: [
              {
                name: "divisibility on divisors of 18 is a partial order",
                check: "is_partial_order({(a, b) for a in [1, 2, 3, 6, 9, 18] for b in [1, 2, 3, 6, 9, 18] if b % a == 0}, [1, 2, 3, 6, 9, 18])",
              },
              {
                name: "congruence mod 2 is not a partial order",
                check: "not is_partial_order({(a, b) for a in range(4) for b in range(4) if (a - b) % 2 == 0}, range(4))",
              },
              {
                name: "strict < is not a partial order",
                check: "not is_partial_order({(a, b) for a in range(3) for b in range(3) if a < b}, range(3))",
              },
              {
                name: "a relation that is not transitive is not a partial order",
                check: "not is_partial_order({(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)}, [1, 2, 3])",
              },
              {
                name: "Hasse diagram of divisors of 18 has 7 edges",
                check: "len(covers({(a, b) for a in [1, 2, 3, 6, 9, 18] for b in [1, 2, 3, 6, 9, 18] if b % a == 0}, [1, 2, 3, 6, 9, 18])) == 7",
              },
              {
                name: "1 does not cover 6",
                check: "(1, 6) not in covers({(a, b) for a in [1, 2, 3, 6] for b in [1, 2, 3, 6] if b % a == 0}, [1, 2, 3, 6])",
              },
            ],
            hints: [
              "Antisymmetry: whenever both (a, b) and (b, a) are in R, a must equal b.",
              "For covers, keep (a, b) only if no third element c sits strictly between a and b.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which relation on ℤ is a partial order?",
              options: ["a < b", "a ≡ b (mod 2)", "a ≠ b", "a ≤ b"],
              answer: 3,
              feedback: [
                "< is not reflexive, since a < a is false.",
                "Congruence is symmetric, and 0 ≡ 2 with 2 ≡ 0 breaks antisymmetry.",
                "≠ is not reflexive and not transitive: 1 ≠ 2 and 2 ≠ 1, yet 1 = 1.",
                "Correct: ≤ is reflexive, antisymmetric and transitive.",
              ],
              explain: "A partial order needs reflexive, antisymmetric and transitive; ≤ has all three.",
            },
            {
              type: "fill",
              prompt: "Congruence modulo 5 is an equivalence relation on ℤ. How many equivalence classes does it have? ____ (Give a whole number.)",
              accept: ["5", "five"],
              explain: "Every integer is congruent to exactly one of the remainders 0, 1, 2, 3, 4, giving 5 classes.",
            },
          ],
          takeaways: [
            "Equivalence relations are reflexive, symmetric and transitive, and their classes partition the set.",
            "Partial orders are reflexive, antisymmetric and transitive; not every pair needs to be comparable.",
            "A Hasse diagram keeps only covering pairs and drops loops and transitive edges.",
          ],
          body: `**Builds on:** Lesson 5 (sets, subsets, Cartesian products), Lesson 6 (functions as sets of pairs), Lesson 4 (direct proof).

"Has the same remainder as", "is a prerequisite of", "is a subset of": a relation records which pairs of objects are linked. Two special kinds of relation appear everywhere in computing. Equivalence relations group things that are "the same for our purposes" (hash buckets, connected components). Partial orders describe "must come before" (task dependencies, version histories).

## Relations and their properties

A **relation** R on a set A is a subset of A × A. Write a R b when (a, b) ∈ R. A relation R on A is:

| Property | Definition |
|---|---|
| Reflexive | ∀a (a R a) |
| Symmetric | ∀a ∀b (a R b → b R a) |
| Antisymmetric | ∀a ∀b (a R b ∧ b R a → a = b) |
| Transitive | ∀a ∀b ∀c (a R b ∧ b R c → a R c) |

Antisymmetric is not the opposite of symmetric. The relation = is both; the relation {(1, 2), (2, 1), (1, 3)} on {1, 2, 3} is neither.

## Divisibility and congruence

For integers d and a, say d **divides** a, written d ∣ a, if a = dk for some integer k. So 3 ∣ 12, and every integer divides 0. For a positive integer n, a is **congruent** to b **modulo** n, written a ≡ b (mod n), if n ∣ (a − b). For example 17 ≡ 2 (mod 5) because 17 − 2 = 15 = 5 · 3. Lesson 15 turns congruence into arithmetic.

## Equivalence relations

A relation that is reflexive, symmetric and transitive is an **equivalence relation**. The **equivalence class** of a is [a] = {x ∈ A : x R a}.

**Theorem.** The equivalence classes of an equivalence relation R on A form a **partition** of A: every element lies in some class, and any two classes are either equal or disjoint.

**Proof.** Reflexivity gives a ∈ [a], so every element lies in a class. Now suppose [a] and [b] share an element c, so c R a and c R b. By symmetry a R c, and by transitivity a R b. Take any x ∈ [a]: x R a and a R b give x R b, so x ∈ [b]. Thus [a] ⊆ [b], and the same argument with a and b swapped gives [b] ⊆ [a]. So two classes that overlap are equal. ∎

## Partial orders

A relation that is reflexive, antisymmetric and transitive is a **partial order**, and (A, ≼) is a **poset**. Examples: ≤ on ℤ; ⊆ on 𝒫(S); divisibility ∣ on the positive integers. Elements a and b are **comparable** if a ≼ b or b ≼ a. In ≤ every pair is comparable (a **total order**); under divisibility 2 and 3 are not.

A **Hasse diagram** draws a poset compactly: put b above a and join them when b **covers** a, meaning a ≼ b, a ≠ b, and nothing lies strictly between. Reflexive loops and edges implied by transitivity are omitted.

## Worked example

**Claim.** Congruence modulo 3 is an equivalence relation on ℤ, with three classes.

1. *Reflexive.* a − a = 0 = 3 · 0, so 3 ∣ (a − a).
2. *Symmetric.* If a − b = 3k then b − a = 3(−k), and −k is an integer.
3. *Transitive.* If a − b = 3k and b − c = 3j then a − c = (a − b) + (b − c) = 3(k + j).
4. *Classes.* Every integer has remainder 0, 1 or 2 on division by 3, and a and its remainder r differ by a multiple of 3, so a ∈ [r]. The classes [0], [1], [2] are different, since no two of 0, 1, 2 differ by a multiple of 3. So the partition is

\`\`\`text
[0] = {…, −3, 0, 3, 6, …}   [1] = {…, −2, 1, 4, 7, …}   [2] = {…, −1, 2, 5, 8, …}
\`\`\`

## In code

A finite relation is a set of pairs, and each property is an all() over the definition. The second block prints the covering pairs of divisibility on the divisors of 12, then a text Hasse diagram.

\`\`\`python
def props(R, A):
    return {
        "reflexive": all((a, a) in R for a in A),
        "symmetric": all((b, a) in R for (a, b) in R),
        "antisymmetric": all(a == b for (a, b) in R if (b, a) in R),
        "transitive": all((a, d) in R for (a, b) in R for (c, d) in R if b == c),
    }

A = range(-6, 7)
cong3 = {(a, b) for a in A for b in A if (a - b) % 3 == 0}
print(props(cong3, A))
classes = {frozenset(x for x in A if (x - a) % 3 == 0) for a in A}
print(sorted(sorted(c) for c in classes))
\`\`\`

\`\`\`text
{'reflexive': True, 'symmetric': True, 'antisymmetric': False, 'transitive': True}
[[-6, -3, 0, 3, 6], [-5, -2, 1, 4], [-4, -1, 2, 5]]
\`\`\`

\`\`\`python
D = [d for d in range(1, 13) if 12 % d == 0]
below = lambda a, b: a != b and b % a == 0
covers = [(a, b) for a in D for b in D
          if below(a, b) and not any(below(a, c) and below(c, b) for c in D)]
print(covers)
print("""
      12
     /  \\\\
    4    6
    |  /  \\\\
    2      3
     \\\\    /
       1""")
\`\`\`

\`\`\`text
[(1, 2), (1, 3), (2, 4), (2, 6), (3, 6), (4, 12), (6, 12)]

      12
     /  \\
    4    6
    |  /  \\
    2      3
     \\    /
       1
\`\`\`

## Common mistakes

- **Treating antisymmetric as "not symmetric".** Antisymmetry only forbids two-way links between *different* elements.
- **Forgetting reflexivity on every element.** A relation on A must contain (a, a) for each a ∈ A, including elements that appear in no other pair.
- **Checking transitivity on one chain.** You need a R c for every pair of links a R b, b R c, including chains like a R b, b R a.
- **Drawing implied edges.** A Hasse diagram omits 1–4 when 1–2–4 already shows it.

## Practice problems

1. On A = {1, 2, 3}, is R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)} an equivalence relation? If so, list its classes.
2. Show that "a − b is even" is an equivalence relation on ℤ and describe its classes.
3. List the covering pairs of divisibility on {1, 2, 3, 6, 9, 18}.
4. Is divisibility a partial order on all of ℤ (negative numbers included)?

## Solutions

1. Reflexive (all three loops present), symmetric ((1, 2) and (2, 1) both present), transitive (each chain such as 1 R 2, 2 R 1 gives 1 R 1, which is present). Classes: {1, 2} and {3}.
2. This is congruence modulo 2; the worked-example proof works with 2 in place of 3. The classes are the even integers and the odd integers.
3. (1, 2), (1, 3), (2, 6), (3, 6), (3, 9), (6, 18), (9, 18): seven covering pairs.
4. No. 2 ∣ −2 (−2 = 2 · (−1)) and −2 ∣ 2, but 2 ≠ −2, so antisymmetry fails. It is reflexive and transitive, so restricting to positive integers repairs it.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Let A = {1, 2, 3} and B = {2, 3, 4}. How many elements does A × B have?",
            options: ["9", "6", "5", "16"],
            answer: 0,
            feedback: [
              "Correct: |A × B| = |A| · |B| = 3 · 3 = 9.",
              "6 adds the sizes. Each first entry pairs with every second entry, so multiply.",
              "5 is the size of A ∪ B, not of the product.",
              "16 = 4² counts pairs drawn from A ∪ B, including pairs such as (4, 1) that are not in A × B.",
            ],
            explain: "Each of the 3 first coordinates pairs with each of the 3 second coordinates: 3 · 3 = 9 ordered pairs.",
          },
          {
            type: "multi",
            prompt: "Select every statement that holds for all sets A and B (with complements taken in a fixed universe U).",
            options: ["A ⊆ A ∪ B", "A \\ B ⊆ B", "(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ", "A × B = B × A", "A \\ B = A ∩ Bᶜ", "A ∩ B ⊆ A"],
            answers: [0, 2, 4, 5],
            feedback: [
              "Holds: every element of A is in A ∪ B.",
              "Fails: elements of A \\ B are by definition not in B. Take A = {1}, B = ∅.",
              "Holds: this is De Morgan's law for sets.",
              "Fails: (1, 2) ∈ {1} × {2} but (1, 2) ∉ {2} × {1}.",
              "Holds: x ∈ A and x ∉ B is the same as x ∈ A and x ∈ Bᶜ.",
              "Holds: every element of A ∩ B is in A.",
            ],
            explain: "Translate each set statement into logic and check it, or find a counterexample with small sets.",
          },
          {
            type: "scenario",
            scenario: "A shuffle routine maps positions {0, 1, …, 11} to positions {0, 1, …, 11} by f(x) = 5x mod 12.",
            prompt: "Which statement about f is correct?",
            options: [
              "It is surjective but not injective",
              "It is neither injective nor surjective",
              "It is a bijection",
              "It is injective but not surjective",
            ],
            answer: 2,
            feedback: [
              "A map between finite sets of the same size that is surjective is automatically injective.",
              "Listing the 12 outputs shows no repeats and no gaps.",
              "Correct: the outputs 0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7 are all different and cover all 12 positions.",
              "A map between finite sets of the same size that is injective is automatically surjective.",
            ],
            explain: "The 12 outputs are distinct, so f is injective; 12 distinct outputs in a 12-element codomain cover it, so f is surjective too.",
          },
          {
            type: "fill",
            prompt: "A set has 7 elements. How many subsets does it have, including ∅ and the set itself? ____ (Give a whole number.)",
            accept: ["128", "2^7", "2**7", "2⁷"],
            explain: "Each element is in or out: 2⁷ = 128 subsets.",
          },
          {
            type: "multi",
            prompt: "On A = {1, 2, 3}, let R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)}. Which properties does R have?",
            options: ["Symmetric", "Antisymmetric", "Transitive", "Reflexive"],
            answers: [1, 3],
            feedback: [
              "Lacks it: (1, 2) is present but (2, 1) is not.",
              "Has it: there is no pair of different elements related both ways.",
              "Lacks it: (1, 2) and (2, 3) are present but (1, 3) is not.",
              "Has it: all three loops (1, 1), (2, 2), (3, 3) are present.",
            ],
            explain: "Check each definition directly. The missing pair (1, 3) breaks transitivity, and the missing reverse pairs break symmetry.",
          },
          {
            type: "fill",
            prompt: "f : ℝ → ℝ is f(x) = 3x + 2. What is f⁻¹(11)? ____ (Give an exact number.)",
            accept: ["3", "3.0", "x = 3"],
            explain: "f⁻¹(y) = (y − 2)/3, so f⁻¹(11) = 9/3 = 3. Check: f(3) = 11.",
          },
          {
            type: "order",
            prompt: "Order the steps of the proof that two overlapping equivalence classes [a] and [b] are equal.",
            items: [
              "Suppose c lies in both [a] and [b], so c R a and c R b",
              "By symmetry a R c, then by transitivity a R b",
              "For any x ∈ [a], x R a and a R b give x R b, so [a] ⊆ [b]",
              "Swap the roles of a and b to get [b] ⊆ [a], so [a] = [b]",
            ],
            explain: "Use the shared element to link a and b, then show each class lies inside the other.",
          },
          {
            type: "short",
            prompt: "Prove that f : ℝ → ℝ, f(x) = 5 − 2x, is a bijection, and give its inverse.",
            modelAnswer: "Injective: if 5 − 2x₁ = 5 − 2x₂ then −2x₁ = −2x₂, so x₁ = x₂. Surjective: given y ∈ ℝ, let x = (5 − y)/2, a real number; then f(x) = 5 − (5 − y) = y. So f is a bijection, and its inverse is f⁻¹(y) = (5 − y)/2.",
            keyPoints: [
              "Injectivity starts from f(x₁) = f(x₂) and deduces x₁ = x₂",
              "Surjectivity takes an arbitrary y and constructs x = (5 − y)/2",
              "Checks that the constructed x is in the domain ℝ and that f(x) = y",
              "States the inverse f⁻¹(y) = (5 − y)/2",
            ],
          },
        ],
      },
    },
    {
      id: "induction-recursion-growth",
      title: "Induction, recursion and growth",
      summary: "Ordinary and strong induction, recursive definitions, solving recurrences, formal asymptotics and the Master theorem.",
      lessons: [
        {
          id: "mathematical-induction",
          title: "Mathematical induction",
          objectives: [
            "State the principle of induction and justify it from well-ordering",
            "Write complete induction proofs for sums, divisibility and inequalities",
            "Prove the geometric series formula and use it",
          ],
          keyTerms: [
            {
              term: "Base case",
              definition: "The first value b for which P(b) is proved directly.",
            },
            {
              term: "Inductive step",
              definition: "A proof that P(k) implies P(k + 1) for every k ≥ b.",
            },
            {
              term: "Inductive hypothesis",
              definition: "The assumption P(k) used inside the inductive step.",
            },
            {
              term: "Geometric series",
              definition: "1 + r + … + rⁿ = (rⁿ⁺¹ − 1)/(r − 1) for r ≠ 1.",
            },
          ],
          exercise: {
            type: "order",
            title: "Assemble an induction proof",
            prompt: "Put the steps of an induction proof that 1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1 for all n ≥ 0 in order.",
            items: [
              "State P(n): 1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1",
              "Base case: for n = 0 both sides equal 1",
              "Let k ≥ 0 be arbitrary and assume P(k)",
              "Add 2ᵏ⁺¹ to both sides of the equation in P(k)",
              "Simplify 2ᵏ⁺¹ − 1 + 2ᵏ⁺¹ to 2ᵏ⁺² − 1, which is P(k + 1)",
              "Conclude by induction that P(n) holds for all n ≥ 0",
            ],
            explain: "An induction proof states the predicate, proves the base case, assumes P(k) for an arbitrary k, derives P(k + 1) using that assumption, and then concludes for every n.",
          },
          check: [
            {
              type: "single",
              prompt: "You want to prove P(n) for all n ≥ 1 by induction. What does the inductive step assume, and what does it prove?",
              options: [
                "It assumes P(k) for an arbitrary k ≥ 1 and proves P(k + 1)",
                "It assumes P(k + 1) and proves P(k)",
                "It assumes P(n) for all n and proves P(k + 1)",
                "It checks P(1), P(2) and P(3) and proves P(4)",
              ],
              answer: 0,
              feedback: [
                "Correct: the step proves the conditional P(k) → P(k + 1) for an arbitrary k.",
                "This runs the implication backwards, which does not let you climb from the base case.",
                "Assuming P(n) for all n assumes the very statement you are trying to prove.",
                "Checking cases is evidence, and one more case does not cover all n.",
              ],
              explain: "The inductive hypothesis is P(k) for an arbitrary k ≥ 1; the step derives P(k + 1) from it.",
            },
            {
              type: "fill",
              prompt: "Use the geometric series formula: 1 + 3 + 9 + 27 + 81 + 243 = ____ (Give a whole number.)",
              accept: ["364"],
              explain: "The sum is Σᵢ₌₀⁵ 3ⁱ = (3⁶ − 1)/(3 − 1) = 728/2 = 364.",
            },
            {
              type: "scenario",
              scenario: "A student proves the inductive step \"if k² + k + 1 is even then (k + 1)² + (k + 1) + 1 is even\" correctly, using (k + 1)² + (k + 1) + 1 = (k² + k + 1) + 2(k + 1). They conclude n² + n + 1 is even for all n ≥ 0.",
              prompt: "What is wrong?",
              options: [
                "The proof needs strong induction",
                "There is no true base case: n² + n + 1 is odd for each n",
                "The inductive step uses the hypothesis incorrectly",
                "Nothing; a correct step is enough for induction",
              ],
              answer: 1,
              feedback: [
                "Strong induction also needs a true base case, so it would not rescue this proof.",
                "Correct: n² + n = n(n + 1) is even, so n² + n + 1 is odd. The step is valid but never gets started.",
                "The step is fine: adding the even number 2(k + 1) to an even number gives an even number.",
                "Induction needs both a base case and a step. A valid step alone can \"prove\" false statements.",
              ],
              explain: "The base case n = 0 gives 1, which is odd. Since n² + n is always even (Lesson 4), the claim is false for every n.",
            },
          ],
          takeaways: [
            "Induction needs a true base case and a proof of P(k) → P(k + 1) for an arbitrary k.",
            "Well-ordering of ℕ is why induction is valid: a least counterexample would contradict the step.",
            "Geometric series: 1 + r + … + rⁿ = (rⁿ⁺¹ − 1)/(r − 1), within a constant factor of its largest term.",
          ],
          body: `**Builds on:** Lesson 3 (∀ over ℕ), Lesson 4 (direct proof, counterexamples, the claim 2ⁿ > n² for n ≥ 5), Lesson 5 (the doubling argument for power sets), Lesson 7 (divisibility d ∣ a).

Code can check a formula for the first million values of n; it cannot check all of them. **Mathematical induction** is the tool that turns a pattern into a proof for every natural number. It is also how you prove that loops and recursive functions are correct.

## The principle

Let P(n) be a predicate on integers n ≥ b. If

1. **Base case:** P(b) is true, and
2. **Inductive step:** for every k ≥ b, P(k) → P(k + 1),

then P(n) is true for every integer n ≥ b.

Why is this valid? Suppose some n ≥ b had P(n) false. The set of such counterexamples is a non-empty set of integers ≥ b, so it has a least element m (the **well-ordering principle**: every non-empty set of natural numbers has a smallest element; we take it as an axiom of ℕ). m ≠ b because P(b) is true, so m − 1 ≥ b, and P(m − 1) is true because m was the least counterexample. The inductive step then gives P(m), a contradiction.

Inside the inductive step, the assumption P(k) is called the **inductive hypothesis** (IH). You are not assuming what you want to prove: you prove the *conditional* P(k) → P(k + 1) for an arbitrary k.

## A first proof

**Theorem.** For all n ≥ 1, 1 + 2 + … + n = n(n + 1)/2.

**Proof.** Base case n = 1: the left side is 1 and the right side is 1 · 2/2 = 1. Inductive step: let k ≥ 1 and assume 1 + … + k = k(k + 1)/2 (IH). Then

\`\`\`text
1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1)        by the IH
                    = (k + 1)(k/2 + 1)
                    = (k + 1)(k + 2)/2,
\`\`\`

which is the formula with n = k + 1. By induction it holds for all n ≥ 1. ∎

The same pattern makes Lesson 5's doubling argument formal: if every k-element set has 2ᵏ subsets, then adding one element doubles the count to 2ᵏ⁺¹.

## The geometric series

This sum appears in every divide-and-conquer analysis (Lesson 11).

**Theorem.** For every real r ≠ 1 and n ≥ 0, Σᵢ₌₀ⁿ rⁱ = 1 + r + … + rⁿ = (rⁿ⁺¹ − 1)/(r − 1).

**Proof.** Base case n = 0: the sum is r⁰ = 1, and (r − 1)/(r − 1) = 1. Inductive step: assume the formula for n = k. Then

\`\`\`text
Σᵢ₌₀ᵏ⁺¹ rⁱ = (rᵏ⁺¹ − 1)/(r − 1) + rᵏ⁺¹
          = (rᵏ⁺¹ − 1 + rᵏ⁺² − rᵏ⁺¹)/(r − 1)
          = (rᵏ⁺² − 1)/(r − 1). ∎
\`\`\`

For 0 < r < 1 every partial sum is below 1/(1 − r); for r > 1 the sum is less than rⁿ⁺¹/(r − 1). So a geometric sum is within a constant factor of its largest term, a fact Lesson 11 relies on.

## Worked example

**Claim.** 2ⁿ > n² for every integer n ≥ 5. (Lesson 4 found that it fails for n = 2, 3, 4.)

1. *Base case, n = 5.* 2⁵ = 32 > 25 = 5².
2. *Inductive hypothesis.* Let k ≥ 5 and assume 2ᵏ > k².
3. *Goal.* Show 2ᵏ⁺¹ > (k + 1)² = k² + 2k + 1.
4. *Use the IH.* 2ᵏ⁺¹ = 2 · 2ᵏ > 2k² = k² + k².
5. *Bound the extra k².* For k ≥ 5, k² = k · k ≥ 5k = 2k + 3k > 2k + 1.
6. *Combine.* 2ᵏ⁺¹ > k² + k² > k² + 2k + 1 = (k + 1)². ∎

Step 5 is where the condition k ≥ 5 is used. The base case had to start at 5: the inductive step is actually valid from k ≥ 3, but P(3) and P(4) are false, so there is nothing true to build on until 5.

## In code

Checking many cases does not replace the proof, but it catches a wrong formula before you waste time proving it. Exact arithmetic with \`Fraction\` avoids rounding doubts, and SymPy can confirm a closed form symbolically. SymPy is a separate package: install it with \`python -m pip install sympy\` and run this example on your own computer, because the in-app Python runner does not load it.

\`\`\`python
from fractions import Fraction
import sympy as sp

print(all(sum(range(1, n + 1)) == n * (n + 1) // 2 for n in range(1, 51)))
r = Fraction(1, 3)
print(all(sum(r ** i for i in range(n + 1)) == (r ** (n + 1) - 1) / (r - 1) for n in range(51)))
print([n for n in range(0, 51) if not 2 ** n > n ** 2])

n, i = sp.symbols("n i", integer=True, positive=True)
print(sp.factor(sp.summation(i ** 2, (i, 1, n))))
\`\`\`

\`\`\`text
True
True
[2, 3, 4]
n*(n + 1)*(2*n + 1)/6
\`\`\`

The last line gives the closed form for the sum of squares used in Practice problem 3. Note that \`2 ** n > n ** 2\` also holds at n = 0 and 1; the worked example only claims n ≥ 5.

## Common mistakes

- **Skipping or fudging the base case.** Without a true base case the inductive step proves nothing (see Problem 4).
- **Assuming P(k + 1).** The IH is P(k). Manipulating the target equation until it becomes true assumes the conclusion.
- **An inductive step that silently needs a larger k.** If the step uses k ≥ 5, the base case must be at 5 or later.
- **Not using the IH.** If your step never uses P(k), either the claim is easy without induction or the step is wrong.
- **Proving the step for one k.** "For k = 3 the step works" is an example. Let k be arbitrary.

## Practice problems

1. Prove that 1 + 3 + 5 + … + (2n − 1) = n² for all n ≥ 1.
2. Prove that 3 ∣ (n³ − n) for all n ≥ 0.
3. Prove that 1² + 2² + … + n² = n(n + 1)(2n + 1)/6 for all n ≥ 1.
4. "Claim: in any group of n ≥ 1 horses, all have the same colour. Step: remove horse 1 from k + 1 horses, the rest share a colour by the IH; remove horse k + 1, the rest share a colour; the groups overlap, so all k + 1 match." Find the flaw.

## Solutions

1. Base n = 1: 1 = 1². Step: assume 1 + … + (2k − 1) = k². Adding the next odd number 2(k + 1) − 1 = 2k + 1 gives k² + 2k + 1 = (k + 1)². ∎
2. Base n = 0: 0 − 0 = 0 = 3 · 0. Step: assume k³ − k = 3m. Then (k + 1)³ − (k + 1) = k³ + 3k² + 3k + 1 − k − 1 = (k³ − k) + 3(k² + k) = 3(m + k² + k). ∎
3. Base n = 1: 1 = 1 · 2 · 3/6. Step: assume the formula for k. Then the sum to k + 1 is k(k + 1)(2k + 1)/6 + (k + 1)² = (k + 1)(2k² + k + 6k + 6)/6 = (k + 1)(k + 2)(2k + 3)/6, which is the formula at k + 1. ∎
4. The step fails from k = 1 to k + 1 = 2. Removing either horse from a pair leaves groups {horse 2} and {horse 1}, which do not overlap, so nothing links their colours. The step is valid only for k ≥ 2, but P(2) was never proved (and is false).`,
        },
        {
          id: "strong-induction-and-recursion",
          title: "Strong induction and recursive definitions",
          objectives: [
            "Use strong induction with the right number of base cases",
            "Prove properties of recursively defined sequences such as the Fibonacci numbers",
            "Relate a recursive function to the induction proof of its correctness",
          ],
          keyTerms: [
            {
              term: "Strong induction",
              definition: "Induction in which the step may assume P(b), …, P(k) to prove P(k + 1).",
            },
            {
              term: "Recursive definition",
              definition: "A definition giving initial values and a rule computing later values from earlier ones.",
            },
            {
              term: "Fibonacci numbers",
              definition: "F₀ = 0, F₁ = 1 and Fₙ = Fₙ₋₁ + Fₙ₋₂ for n ≥ 2.",
            },
            {
              term: "Structural induction",
              definition: "Induction over a recursively defined set: prove the base elements, then show each rule preserves the property.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Factorisation by strong induction",
            prompt: `Write \`factorise(n)\` for integers \`n ≥ 2\`. It returns a **list of primes** whose product is \`n\`, in non-decreasing order.

Mirror the strong-induction proof: find the smallest divisor \`d\` of \`n\` with \`2 ≤ d ≤ n\`. If \`d == n\`, then \`n\` is prime; otherwise return \`[d]\` followed by \`factorise(n // d)\`. (The smallest divisor greater than 1 is always prime, and n // d is smaller than n, so the recursion reaches its base case.)`,
            starter: `def factorise(n):
    return [n]
`,
            solution: `def factorise(n):
    d = 2
    while n % d != 0:
        d += 1
    if d == n:
        return [n]
    return [d] + factorise(n // d)
`,
            tests: [
              {
                name: "360 = 2·2·2·3·3·5",
                check: "factorise(360) == [2, 2, 2, 3, 3, 5]",
              },
              {
                name: "a prime is its own factorisation",
                check: "factorise(97) == [97]",
              },
              {
                name: "1001 = 7·11·13",
                check: "factorise(1001) == [7, 11, 13]",
              },
              {
                name: "product of factors is n for n up to 300",
                check: "all(__import__('math').prod(factorise(n)) == n for n in range(2, 301))",
              },
              {
                name: "factors are in non-decreasing order",
                check: "all(factorise(n) == sorted(factorise(n)) for n in range(2, 301))",
              },
              {
                name: "289 = 17·17",
                check: "factorise(289) == [17, 17]",
              },
            ],
            hints: [
              "Count d upwards from 2 until n % d == 0.",
              "If that divisor is n itself, return [n]; otherwise combine [d] with the factorisation of n // d.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "The proof that every n ≥ 12 is 4a + 5b uses the step \"k + 1 = (k − 3) + 4\". How many base cases does it need?",
              options: ["Two: 12 and 13", "Five: 12, 13, 14, 15 and 16", "Four: 12, 13, 14 and 15", "One: 12"],
              answer: 2,
              feedback: [
                "The step reaches back 4, so 14 and 15 would still be uncovered.",
                "16 already follows from 12 by the step, so it does not need its own proof.",
                "Correct: the step reaches back 4 places, so 12 to 15 must be proved directly.",
                "From 12 alone the step only reaches 16, 20, 24, … and misses 13.",
              ],
              explain: "If the step uses P(k − 3) to prove P(k + 1), the base cases must cover 4 consecutive values.",
            },
            {
              type: "fill",
              prompt: "Let a₀ = 1 and aₙ = 3aₙ₋₁ + 2 for n ≥ 1. What is a₄? ____ (Give a whole number.)",
              accept: ["161"],
              explain: "a₁ = 5, a₂ = 17, a₃ = 53, a₄ = 161. In fact aₙ = 2 · 3ⁿ − 1, which induction confirms.",
            },
          ],
          takeaways: [
            "Strong induction may use every earlier case; it suits recursions that jump back more than one step.",
            "If the step reaches back j places, prove j consecutive base cases.",
            "A recursive function and the induction proof of its correctness have the same shape.",
          ],
          body: `**Builds on:** Lesson 8 (induction, base case, inductive hypothesis, well-ordering), Lesson 4 (proof by cases); recursion in Python.

Ordinary induction lets the step from k to k + 1 use only P(k). Many facts need more: to factor 30 you split it as 5 · 6, and 6 is not 29. **Strong induction** lets the step use *every* earlier case, and it is the natural partner of recursive definitions.

## Strong induction

Let P(n) be a predicate on integers n ≥ b. If

1. P(b) is true (sometimes several base cases P(b), …, P(b + j)), and
2. for every k from the last base case on, [P(b) ∧ P(b + 1) ∧ … ∧ P(k)] → P(k + 1),

then P(n) holds for all n ≥ b. The justification is the same least-counterexample argument as in Lesson 8: if m were the least counterexample, m would lie beyond the base cases and P would hold for every value from b to m − 1, so the step would give P(m).

Strong induction is no more powerful than ordinary induction (apply ordinary induction to "P(b), …, P(n) all hold"), just more convenient.

**Theorem.** Every integer n ≥ 2 is a product of one or more primes.

**Proof.** Base case: 2 is prime, a product of one prime. Step: let k ≥ 2 and assume every integer from 2 to k is a product of primes. Consider k + 1. If it is prime, we are done. Otherwise k + 1 = ab with 2 ≤ a, b ≤ k. By the strong IH, a and b are products of primes, so their product k + 1 is too. ∎

Ordinary induction is stuck here: factoring k says nothing about k + 1.

## Recursive definitions

A **recursive definition** of a sequence gives initial terms and a rule for later terms from earlier ones. The **Fibonacci numbers** are

\`\`\`text
F₀ = 0,  F₁ = 1,  Fₙ = Fₙ₋₁ + Fₙ₋₂ for n ≥ 2,
\`\`\`

giving 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, … Because each term needs the *two* previous terms, proofs about Fₙ usually need strong induction with two base cases.

**Claim.** Fₙ < 2ⁿ for all n ≥ 0.

**Proof.** Base cases: F₀ = 0 < 1 = 2⁰ and F₁ = 1 < 2 = 2¹. Step: let k ≥ 1 and assume Fⱼ < 2ʲ for all j ≤ k. Then Fₖ₊₁ = Fₖ + Fₖ₋₁ < 2ᵏ + 2ᵏ⁻¹ < 2ᵏ + 2ᵏ = 2ᵏ⁺¹. ∎

Two base cases are needed because the step at k + 1 = 2 reaches back to both F₁ and F₀.

Sets can be defined recursively too. The **well-formed bracket strings** are: the empty string; (s) whenever s is well formed; st whenever s and t are well formed. Claims about such sets are proved by **structural induction**: prove the claim for the base element, then show each rule preserves it. For example, each rule preserves "equal numbers of ( and )", so every well-formed string has as many ( as ). The converse fails: )( has equal numbers but is not well formed.

A recursive Python function mirrors a recursive definition exactly. The naive Fibonacci function recomputes the same values exponentially often; [Algorithms and Data Structures](#/course/algorithms-data-structures) shows how memoisation fixes that. Here the focus is on proving facts about the values.

## Worked example

**Claim.** Every integer n ≥ 12 can be written as 4a + 5b with integers a, b ≥ 0 (postage with 4p and 5p stamps).

1. *Base cases.* 12 = 4 · 3, 13 = 4 · 2 + 5 · 1, 14 = 4 · 1 + 5 · 2, 15 = 5 · 3.
2. *Strong IH.* Let k ≥ 15 and assume every integer from 12 to k is representable.
3. *Step.* Since k ≥ 15, k + 1 − 4 = k − 3 ≥ 12, so k − 3 = 4a + 5b by the IH. Then k + 1 = 4(a + 1) + 5b.
4. *Why four base cases?* The step reaches back 4 places. To cover 13, 14 and 15 the step would need 9, 10 and 11, which are not in range, so they are proved directly.

The bound is sharp: 11 is not representable, since 11 − 4a would have to be a multiple of 5 with a ∈ {0, 1, 2}, and 11, 7 and 3 are not.

## In code

Code mirrors the strong-induction proof: the function calls itself on n − 4 exactly as the step does.

\`\`\`python
def stamps(n):
    base = {12: (3, 0), 13: (2, 1), 14: (1, 2), 15: (0, 3)}
    if n in base:
        return base[n]
    a, b = stamps(n - 4)
    return a + 1, b

print(stamps(12), stamps(31), stamps(100))
print(all(4 * a + 5 * b == n and a >= 0 and b >= 0
          for n in range(12, 500) for a, b in [stamps(n)]))
print([n for n in range(1, 12) if not any(4 * a + 5 * b == n
                                           for a in range(4) for b in range(3))])

F = [0, 1]
while len(F) < 31:
    F.append(F[-1] + F[-2])
print(F[:12], all(F[n] < 2 ** n for n in range(31)))
\`\`\`

\`\`\`text
(3, 0) (4, 3) (25, 0)
True
[1, 2, 3, 6, 7, 11]
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89] True
\`\`\`

The third line lists every amount below 12 that cannot be made: 11 is the largest, matching the sharpness argument.

## Common mistakes

- **Too few base cases.** If the step reaches back j places, you need j consecutive base cases.
- **Applying the IH outside its range.** In the stamp proof, n − 4 must be at least 12; that is why the step starts at k ≥ 15.
- **Confusing the definition with a proof.** A recursive definition tells you what Fₙ is; a closed form or bound still needs proof.
- **Forgetting the "one or more" in factorisation.** The base case 2 is a product of a single prime.

## Practice problems

1. Prove that every integer n ≥ 8 can be written as 3a + 5b with a, b ≥ 0.
2. Define a₀ = 1 and aₙ = 2aₙ₋₁ + 1 for n ≥ 1. Compute a₅ and prove aₙ = 2ⁿ⁺¹ − 1.
3. Prove that F₀ + F₁ + … + Fₙ = Fₙ₊₂ − 1 for all n ≥ 0.
4. Prove that Fₙ ≥ \`2^((n − 2)/2)\` for all n ≥ 2. (Hint: show Fₙ ≥ 2Fₙ₋₂.)

## Solutions

1. Base cases: 8 = 3 + 5, 9 = 3 · 3, 10 = 5 · 2. For k ≥ 10, assume all of 8, …, k are representable. Then k + 1 − 3 = k − 2 ≥ 8, so k − 2 = 3a + 5b and k + 1 = 3(a + 1) + 5b. ∎
2. a₁ = 3, a₂ = 7, a₃ = 15, a₄ = 31, a₅ = 63. Base: a₀ = 1 = 2¹ − 1. Step: if aₖ = 2ᵏ⁺¹ − 1 then aₖ₊₁ = 2(2ᵏ⁺¹ − 1) + 1 = 2ᵏ⁺² − 1. (Ordinary induction suffices here.) ∎
3. Base n = 0: F₀ = 0 = F₂ − 1. Step: if the sum to k is Fₖ₊₂ − 1, the sum to k + 1 is Fₖ₊₂ − 1 + Fₖ₊₁ = Fₖ₊₃ − 1. ∎
4. For n ≥ 3, Fₙ = Fₙ₋₁ + Fₙ₋₂ ≥ 2Fₙ₋₂, because Fₙ₋₁ ≥ Fₙ₋₂ (the sequence never decreases from F₁ on). Base cases: F₂ = 1 ≥ 2⁰ = 1 and F₃ = 2 ≥ \`2^(1/2)\` ≈ 1.414. Step: for k ≥ 3, assume the bound for all values from 2 to k. Then Fₖ₊₁ ≥ 2Fₖ₋₁ ≥ 2 · \`2^((k − 3)/2)\` = \`2^((k − 1)/2)\`. ∎ So Fibonacci numbers grow exponentially.`,
        },
        {
          id: "recurrence-relations",
          title: "Recurrence relations",
          objectives: [
            "Find closed forms by unrolling and prove them by induction",
            "Solve second-order linear homogeneous recurrences with the characteristic equation",
            "Handle repeated roots and fit constants to initial conditions",
          ],
          keyTerms: [
            {
              term: "Recurrence relation",
              definition: "An equation defining each term of a sequence from earlier terms.",
            },
            {
              term: "Closed form",
              definition: "A formula giving the n-th term directly, without earlier terms.",
            },
            {
              term: "Characteristic equation",
              definition: "r² = c₁r + c₂ for the recurrence aₙ = c₁aₙ₋₁ + c₂aₙ₋₂.",
            },
            {
              term: "Binet's formula",
              definition: "Fₙ = (φⁿ − ψⁿ)/√5 with φ = (1 + √5)/2 and ψ = (1 − √5)/2.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Find and check a closed form",
            prompt: `The sequence aₙ = 2aₙ₋₁ + 3aₙ₋₂ has a₀ = 2 and a₁ = 2.

1. Write \`iterate(n)\` that computes aₙ from the recurrence with a loop.
2. Solve the recurrence by hand with the characteristic equation, then write \`closed(n)\` that returns aₙ from your closed form using only integer arithmetic. It must not call \`iterate\`.
3. Write \`terms()\` that returns your closed form as a dictionary mapping each characteristic root to its constant. For the lesson's example 2·3ⁿ − 2ⁿ it would return \`{3: 2, 2: -1}\`.

The tests compare \`closed\` with \`iterate\` for n up to 40 and check your roots and constants.`,
            starter: `def iterate(n):
    a, b = 2, 2
    return a

def closed(n):
    return 0

def terms():
    return {}
`,
            solution: `def iterate(n):
    a, b = 2, 2
    for _ in range(n):
        a, b = b, 2 * b + 3 * a
    return a

def closed(n):
    # r^2 = 2r + 3 has roots 3 and -1; A + B = 2 and 3A - B = 2 give A = B = 1
    return 3 ** n + (-1) ** n

def terms():
    return {3: 1, -1: 1}
`,
            tests: [
              {
                name: "iterate gives a2 = 10",
                check: "iterate(2) == 10",
              },
              {
                name: "iterate gives a5 = 242",
                check: "iterate(5) == 242",
              },
              {
                name: "closed form matches the initial terms",
                check: "closed(0) == 2 and closed(1) == 2",
              },
              {
                name: "closed form matches the recurrence up to n = 40",
                check: "all(closed(n) == iterate(n) for n in range(41))",
              },
              {
                name: "closed does not call iterate",
                check: "'iterate' not in closed.__code__.co_names",
              },
              {
                name: "the roots and constants are right",
                check: "terms() == {3: 1, -1: 1}",
              },
            ],
            hints: [
              "The characteristic equation is r² − 2r − 3 = 0. Factorise it.",
              "With roots 3 and −1, write aₙ = A·3ⁿ + B·(−1)ⁿ and use a₀ and a₁ to find A and B.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What are the roots of the characteristic equation of aₙ = 7aₙ₋₁ − 10aₙ₋₂?",
              options: ["−2 and −5", "7 and −10", "1 and 10", "2 and 5"],
              answer: 3,
              feedback: [
                "Moving the terms across flips signs: the equation is r² − 7r + 10 = 0, whose roots are positive.",
                "The coefficients are not the roots; solve r² = 7r − 10.",
                "These multiply to 10 but add to 11, not 7.",
                "Correct: r² − 7r + 10 = (r − 2)(r − 5).",
              ],
              explain: "Substituting aₙ = rⁿ gives r² = 7r − 10, that is (r − 2)(r − 5) = 0.",
            },
            {
              type: "fill",
              prompt: "How many moves does the Towers of Hanoi need for 6 discs, using H(n) = 2H(n − 1) + 1 with H(1) = 1? ____ (Give a whole number.)",
              accept: ["63"],
              explain: "H(n) = 2ⁿ − 1, so H(6) = 64 − 1 = 63.",
            },
          ],
          takeaways: [
            "Unrolling suggests a closed form; induction proves it.",
            "For aₙ = c₁aₙ₋₁ + c₂aₙ₋₂, solve r² = c₁r + c₂ and fit A·r₁ⁿ + B·r₂ⁿ to the initial terms.",
            "A repeated root r gives (A + Bn)rⁿ.",
          ],
          body: `**Builds on:** Lesson 8 (induction, geometric series), Lesson 9 (strong induction, recursive definitions, Fibonacci); solving quadratic equations from school algebra.

A recursive algorithm's running time satisfies a recurrence: the cost for size n is defined from the cost for smaller sizes. A **closed form** expresses the n-th term directly. This lesson gives two methods for finding closed forms and shows how induction proves them.

## Method 1: unrolling

Substitute the recurrence into itself until a pattern appears, then prove the pattern by induction.

The **Towers of Hanoi** moves n discs of different sizes from one peg to another. There are three pegs. You move one disc at a time, always the top disc of a peg, and never put a larger disc on a smaller one. Moving n discs means moving n − 1 discs aside, moving the largest disc, and moving n − 1 discs back on top, which takes 2H(n − 1) + 1 moves if H(n) is the least number of moves for n discs.

No method does better. Before the largest disc first moves, the other n − 1 discs must all be on one other peg, which takes at least H(n − 1) moves. After its last move they must go from one peg back on top of it, which takes at least H(n − 1) more. The largest disc itself moves at least once. So H(1) = 1 and H(n) = 2H(n − 1) + 1 exactly. Unrolling:

\`\`\`text
H(n) = 2H(n − 1) + 1
     = 4H(n − 2) + 2 + 1
     = 8H(n − 3) + 4 + 2 + 1
     = 2ʲ H(n − j) + (2ʲ⁻¹ + … + 2 + 1)
     = 2ⁿ⁻¹ H(1) + (2ⁿ⁻¹ − 1)        taking j = n − 1, geometric series
     = 2ⁿ − 1.
\`\`\`

Unrolling is a guess-generator, not a proof (the "…" hides an induction). Prove it: H(1) = 1 = 2¹ − 1, and if H(k) = 2ᵏ − 1 then H(k + 1) = 2(2ᵏ − 1) + 1 = 2ᵏ⁺¹ − 1. ∎

## Method 2: linear recurrences with constant coefficients

A **second-order linear homogeneous recurrence with constant coefficients** has the form

\`\`\`text
aₙ = c₁aₙ₋₁ + c₂aₙ₋₂   (n ≥ 2),  with a₀ and a₁ given.
\`\`\`

Try a solution of the form aₙ = rⁿ with r ≠ 0. Substituting and dividing by rⁿ⁻² gives the **characteristic equation** r² = c₁r + c₂.

**Theorem (distinct roots).** If the characteristic equation has two different roots r₁ and r₂, then aₙ = A·r₁ⁿ + B·r₂ⁿ, where A and B are the unique solution of A + B = a₀ and A·r₁ + B·r₂ = a₁.

**Proof.** *Each power solves the recurrence:* multiplying r² = c₁r + c₂ by rⁿ⁻² gives rⁿ = c₁rⁿ⁻¹ + c₂rⁿ⁻². *Combinations solve it too:* if sₙ and tₙ both satisfy the recurrence, then so does A·sₙ + B·tₙ, by adding A times one equation to B times the other. *The initial conditions can be matched:* the two equations have determinant r₂ − r₁ ≠ 0, so they have exactly one solution A, B. *Uniqueness:* let bₙ = A·r₁ⁿ + B·r₂ⁿ. Then aₙ and bₙ agree at n = 0 and n = 1 and satisfy the same recurrence, so by strong induction they agree at every n: if they agree at k − 1 and k, the recurrence gives the same value at k + 1. ∎

**Repeated root.** If r ≠ 0 is a double root, then c₁ = 2r and c₂ = −r², and aₙ = (A + Bn)rⁿ. The new ingredient is that n·rⁿ solves the recurrence: c₁(n − 1)rⁿ⁻¹ + c₂(n − 2)rⁿ⁻² = rⁿ(2(n − 1) − (n − 2)) = n·rⁿ. The rest of the proof is the same.

Fibonacci has characteristic equation r² = r + 1, with roots φ = (1 + √5)/2 ≈ 1.618 and ψ = (1 − √5)/2 ≈ −0.618. Matching F₀ = 0 and F₁ = 1 gives **Binet's formula** Fₙ = (φⁿ − ψⁿ)/√5. Since ψⁿ/√5 has absolute value below 1/2 for n ≥ 0, Fₙ is the integer nearest to φⁿ/√5: Fibonacci grows like 1.618ⁿ.

## Worked example

Solve aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1, a₁ = 4.

1. *Characteristic equation.* r² = 5r − 6, so r² − 5r + 6 = (r − 2)(r − 3) = 0: roots 2 and 3.
2. *General solution.* aₙ = A·2ⁿ + B·3ⁿ.
3. *Initial conditions.* n = 0: A + B = 1. n = 1: 2A + 3B = 4. Subtracting twice the first from the second gives B = 2, so A = −1.
4. *Closed form.* aₙ = 2·3ⁿ − 2ⁿ.
5. *Check.* The recurrence gives a₂ = 5 · 4 − 6 · 1 = 14, and the formula gives 2 · 9 − 4 = 14.

## In code

Comparing the recurrence with the closed form for many n catches algebra slips. SymPy's \`rsolve\` solves linear recurrences symbolically.

\`\`\`python
import sympy as sp

def iterate(c1, c2, a0, a1, n):
    a, b = a0, a1
    for _ in range(n):
        a, b = b, c1 * b + c2 * a
    return a

print([iterate(5, -6, 1, 4, n) for n in range(8)])
print(all(iterate(5, -6, 1, 4, n) == 2 * 3 ** n - 2 ** n for n in range(60)))

n = sp.symbols("n", integer=True)
a = sp.Function("a")
print(sp.factor(sp.rsolve(a(n) - 4 * a(n - 1) + 4 * a(n - 2), a(n), {a(0): 1, a(1): 6})))
phi = (1 + 5 ** 0.5) / 2
print([round(phi ** k / 5 ** 0.5) for k in range(11)])
\`\`\`

\`\`\`text
[1, 4, 14, 46, 146, 454, 1394, 4246]
True
2**n*(2*n + 1)
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
\`\`\`

The \`rsolve\` result is Practice problem 3's answer, and the last line reproduces F₀ to F₁₀ from Binet's formula.

## Common mistakes

- **Treating unrolling as a proof.** The "…" step needs an induction to be a proof.
- **Fitting constants to the wrong indices.** Use the given initial terms (here a₀ and a₁) and the same indexing as the formula.
- **Using A·rⁿ + B·rⁿ for a repeated root.** That is just (A + B)rⁿ, one free constant; use (A + Bn)rⁿ.
- **Applying the method to a non-homogeneous recurrence.** H(n) = 2H(n − 1) + 1 has a "+ 1" term; unroll it, or remove the constant first (H(n) + 1 doubles each step).

## Practice problems

1. Solve aₙ = aₙ₋₁ + 2 with a₀ = 3.
2. How many moves does the Towers of Hanoi need for 10 discs?
3. Solve aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1, a₁ = 6.
4. Solve aₙ = aₙ₋₁ + 6aₙ₋₂ with a₀ = 3, a₁ = 4, and check a₂.

## Solutions

1. Unrolling: aₙ = a₀ + 2n = 2n + 3. Induction: a₀ = 3, and if aₖ = 2k + 3 then aₖ₊₁ = 2k + 5 = 2(k + 1) + 3.
2. H(10) = 2¹⁰ − 1 = 1023.
3. r² − 4r + 4 = (r − 2)² has the double root 2, so aₙ = (A + Bn)2ⁿ. a₀ = A = 1; a₁ = 2(1 + B) = 6 gives B = 2. So aₙ = (2n + 1)2ⁿ. Check: a₂ = 4 · 6 − 4 · 1 = 20 and (5)(4) = 20.
4. r² − r − 6 = (r − 3)(r + 2) = 0, roots 3 and −2. A + B = 3 and 3A − 2B = 4 give A = 2, B = 1, so aₙ = 2·3ⁿ + (−2)ⁿ. Check: the recurrence gives a₂ = 4 + 6 · 3 = 22 and the formula gives 18 + 4 = 22.`,
        },
        {
          id: "asymptotics-and-master-theorem",
          title: "Asymptotic notation and the Master theorem",
          objectives: [
            "State the formal definitions of O, Ω and Θ with witnesses c and n₀",
            "Prove and disprove asymptotic bounds",
            "Prove the Master theorem for exact powers and apply it to divide-and-conquer recurrences",
          ],
          keyTerms: [
            {
              term: "Big-O",
              definition: "f(n) = O(g(n)) if f(n) ≤ c·g(n) for all n ≥ n₀, for some constants c > 0 and n₀.",
            },
            {
              term: "Big-Omega",
              definition: "f(n) = Ω(g(n)) if f(n) ≥ c·g(n) for all n ≥ n₀, for some c > 0 and n₀.",
            },
            {
              term: "Big-Theta",
              definition: "f(n) = Θ(g(n)) if f(n) is both O(g(n)) and Ω(g(n)).",
            },
            {
              term: "Master theorem",
              definition: "Solves T(n) = aT(n/b) + Θ(nᵈ) by comparing d with log_b a.",
            },
          ],
          exercise: {
            type: "match",
            title: "Solve recurrences with the Master theorem",
            prompt: "Match each recurrence to its asymptotic solution.",
            pairs: [
              ["T(n) = T(n/2) + 1", "Θ(log n)"],
              ["T(n) = 2T(n/2) + n", "Θ(n log n)"],
              ["T(n) = 8T(n/2) + n²", "Θ(n³)"],
              ["T(n) = 2T(n/2) + n²", "Θ(n²)"],
              ["T(n) = 3T(n/3) + 1", "Θ(n)"],
              ["T(n) = 4T(n/2) + n²", "Θ(n² log n)"],
            ],
            explain: "Compare d with log_b a: equal gives Θ(nᵈ log n), d larger gives Θ(nᵈ), d smaller gives n to the power log_b a. For 3T(n/3) + 1, log₃ 3 = 1 > 0 = d, so Θ(n).",
          },
          check: [
            {
              type: "single",
              prompt: "Which witness pair (c, n₀) proves that 4n + 9 = O(n)?",
              options: ["c = 13, n₀ = 1", "c = 4, n₀ = 1", "c = 5, n₀ = 1", "c = 4, n₀ = 9"],
              answer: 0,
              feedback: [
                "Correct: for n ≥ 1, 4n + 9 ≤ 4n + 9n = 13n.",
                "4n + 9 > 4n for every n, so c = 4 never works.",
                "4n + 9 ≤ 5n needs n ≥ 9, so it fails for n = 1 to 8.",
                "With c = 4 the inequality 4n + 9 ≤ 4n is false for every n, whatever n₀ is.",
              ],
              explain: "You need one c and one n₀ that make 4n + 9 ≤ c·n true for all n ≥ n₀. Bounding 9 ≤ 9n for n ≥ 1 gives c = 13.",
            },
            {
              type: "single",
              prompt: "Strassen's algorithm satisfies T(n) = 7T(n/2) + Θ(n²). What does the Master theorem give?",
              options: ["Θ(n³)", "Θ(`n^(log₂ 7)`)", "Θ(n² log n)", "Θ(n²)"],
              answer: 1,
              feedback: [
                "n³ comes from the ordinary 8T(n/2) + n² recursion, not from 7 subproblems.",
                "Correct: log₂ 7 ≈ 2.807 > 2 = d, so the leaves dominate.",
                "That is case 2, which needs d = log₂ 7, but log₂ 7 ≈ 2.807 is not 2.",
                "That is case 1, which needs d > log₂ 7.",
              ],
              explain: "a = 7, b = 2, d = 2 and log₂ 7 ≈ 2.807 > 2, so T(n) = Θ(`n^(log₂ 7)`) ≈ Θ(`n^2.807`).",
            },
          ],
          takeaways: [
            "f = O(g) means one pair (c, n₀) makes f(n) ≤ c·g(n) for all n ≥ n₀; Θ needs matching lower and upper bounds.",
            "For T(n) = aT(n/b) + Θ(nᵈ), compare d with log_b a: the recursion tree's level sums form a geometric series.",
            "The Master theorem here is proved for n a power of b; floors and ceilings need extra arguments.",
          ],
          body: `**Builds on:** Lesson 3 (nested quantifiers), Lesson 8 (induction, geometric series, 2ⁿ > n² for n ≥ 5), Lesson 10 (unrolling recurrences); logarithm rules.

[Algorithms and Data Structures](#/course/algorithms-data-structures) uses Big-O informally to count steps and name growth classes. This lesson gives the formal definitions, shows how to *prove* a bound with explicit constants, and proves the Master theorem for divide-and-conquer recurrences. Here f and g map ℕ to the non-negative reals; log₂ is the base-2 logarithm.

## Definitions with witnesses

\`\`\`text
f(n) = O(g(n))  ⟺  ∃c > 0 ∃n₀ ∀n ≥ n₀ :  f(n) ≤ c·g(n)
f(n) = Ω(g(n))  ⟺  ∃c > 0 ∃n₀ ∀n ≥ n₀ :  f(n) ≥ c·g(n)
f(n) = Θ(g(n))  ⟺  f(n) = O(g(n)) and f(n) = Ω(g(n))
\`\`\`

The pair (c, n₀) is a **witness**. Note the quantifier order from Lesson 3: c and n₀ are chosen *once*, before n. The "=" is traditional but one-directional: O(g(n)) names a set of functions, and f(n) = O(g(n)) means f belongs to it.

**Proving an upper bound.** Claim: 3n² + 5n + 2 = O(n²). For n ≥ 1 we have n ≤ n² and 1 ≤ n², so 3n² + 5n + 2 ≤ 3n² + 5n² + 2n² = 10n². Witness: c = 10, n₀ = 1. Larger c or n₀ also work.

**Disproving a bound.** n² is not O(n). Suppose c and n₀ worked, so n² ≤ cn for all n ≥ n₀. Dividing by n gives n ≤ c, which fails for n = max(n₀, ⌈c⌉ + 1). Contradiction. Here ⌈x⌉ (**ceiling**) is the smallest integer ≥ x, and ⌊x⌋ (**floor**) is the largest integer ≤ x.

**Useful facts.** Logarithm bases do not matter: \`log_a n\` = log₂ n / log₂ a, a constant multiple, so every log is Θ(log₂ n). Every polynomial is dominated by every exponential with base above 1; we state this without proof. Lesson 8 proved one case: n² < 2ⁿ for n ≥ 5, so n² = O(2ⁿ) with witness c = 1, n₀ = 5.

## The Master theorem

A divide-and-conquer algorithm that splits a problem of size n into a subproblems of size n/b, and does Θ(nᵈ) work to split and combine, has running time

\`\`\`text
T(n) = a·T(n/b) + Θ(nᵈ),   with constants a ≥ 1, b > 1, d ≥ 0.
\`\`\`

**Master theorem.** Let q = a/bᵈ. Then

| Case | Condition | Solution |
|---|---|---|
| 1 | d > \`log_b a\` (q < 1) | T(n) = Θ(nᵈ) |
| 2 | d = \`log_b a\` (q = 1) | T(n) = Θ(nᵈ log n) |
| 3 | d < \`log_b a\` (q > 1) | T(n) = Θ(\`n^(log_b a)\`) |

Case numbers differ between books. In the Wikipedia article linked from this course, cases 1 and 3 are swapped, so quote the condition as well as the number.

**Proof for n = bᵏ.** Suppose the extra work f(n) satisfies c₁nᵈ ≤ f(n) ≤ c₂nᵈ and T(1) is a positive constant. Unroll the recurrence as a tree. Level j has aʲ subproblems of size n/bʲ, so its work lies between c₁ and c₂ times

\`\`\`text
aʲ · (n/bʲ)ᵈ = nᵈ · (a/bᵈ)ʲ = nᵈ · qʲ.
\`\`\`

Levels j = 0, …, k − 1 do this work, and the aᵏ leaves cost aᵏ·T(1). Since \`a^(log_b n)\` = \`n^(log_b a)\`, the leaves cost Θ(\`n^(log_b a)\`). The internal levels sum to a geometric series nᵈ(1 + q + … + qᵏ⁻¹), which Lesson 8 bounds:

- q < 1: the series lies between 1 and 1/(1 − q), so internal work is Θ(nᵈ). Here d > \`log_b a\`, so the leaves are smaller and T(n) = Θ(nᵈ).
- q = 1: the series is k = \`log_b n\`, so internal work is Θ(nᵈ log n), and the leaves cost aᵏ = \`n^(log_b a)\` = nᵈ. Total Θ(nᵈ log n).
- q > 1: the series is Θ(qᵏ), and nᵈqᵏ = bᵏᵈ · aᵏ/bᵏᵈ = aᵏ = \`n^(log_b a)\`. Total Θ(\`n^(log_b a)\`). ∎

This proof covers n that are exact powers of b. Extending it to all n, where the recurrence uses ⌊n/b⌋ or ⌈n/b⌉, needs monotonicity arguments that this course states without proof.

| Recurrence | a, b, d | Case | Solution |
|---|---|---|---|
| Binary search T(n) = T(n/2) + 1 | 1, 2, 0 | 2 | Θ(log n) |
| Merge sort T(n) = 2T(n/2) + n | 2, 2, 1 | 2 | Θ(n log n) |
| Karatsuba T(n) = 3T(n/2) + n | 3, 2, 1 | 3 | Θ(\`n^(log₂ 3)\`) ≈ Θ(\`n^1.585\`) |
| T(n) = 2T(n/2) + n² | 2, 2, 2 | 1 | Θ(n²) |

## Worked example

Solve T(n) = 4T(n/2) + n.

1. *Parameters.* a = 4, b = 2, d = 1, so \`log_b a\` = log₂ 4 = 2.
2. *Compare.* d = 1 < 2, so q = 4/2 = 2 > 1: case 3.
3. *Conclusion.* T(n) = Θ(n²).
4. *Exact check for n = 2ᵏ with T(1) = 1.* Unrolling gives T(n) = n² + n(n − 1) = 2n² − n. Check: T(2) = 4 · 1 + 2 = 6 = 2 · 4 − 2. Witnesses: n² ≤ 2n² − n ≤ 2n² for n ≥ 1, so c = 2 for O and c = 1 for Ω.

## In code

Computing T exactly on powers of 2 and dividing by the predicted growth shows the ratio settling to a constant. NumPy's least-squares line through (log₂ n, log₂ T(n)) estimates the exponent of a polynomial growth rate. NumPy is a separate package too (\`python -m pip install numpy\`), so run this example on your own computer.

\`\`\`python
import math
import numpy as np

def T(n, a, b, d):
    return 1 if n == 1 else a * T(n // b, a, b, d) + n ** d

for k in (4, 8, 12, 16):
    n = 2 ** k
    print(n, T(n, 4, 2, 1) / n ** 2, T(n, 2, 2, 1) / (n * math.log2(n)))

ks = np.arange(4, 17)
logT = np.log2([T(2 ** int(k), 3, 2, 1) for k in ks])
slope = np.polyfit(ks, logT, 1)[0]
print(round(float(slope), 3), round(math.log2(3), 3))
\`\`\`

\`\`\`text
16 1.9375 1.25
256 1.99609375 1.125
4096 1.999755859375 1.0833333333333333
65536 1.9999847412109375 1.0625
1.598 1.585
\`\`\`

The first ratio tends to 2 (since T(n) = 2n² − n); the merge-sort ratio is 1 + 1/log₂ n, tending to 1. The fitted slope is close to log₂ 3 ≈ 1.585 but slightly above it: here T(n) = 3·3ᵏ − 2n for n = 2ᵏ, and the lower-order −2n term matters most for small n.

## Common mistakes

- **Choosing n₀ after n.** The witness must work for *all* n ≥ n₀ at once.
- **Reading O as Θ.** n = O(n²) is true; O is only an upper bound.
- **Comparing a with b instead of log_b a with d.** For 4T(n/2) + n the deciding quantity is log₂ 4 = 2.
- **Applying the theorem to T(n) = T(n − 1) + n.** That is not of the form aT(n/b) + Θ(nᵈ); unroll it instead.

## Practice problems

1. Give witnesses showing 5n + 7 = O(n).
2. Prove 2n² + 3n = Θ(n²) with explicit witnesses.
3. Solve T(n) = 9T(n/3) + n².
4. Solve T(n) = 2T(n/4) + √n and T(n) = 8T(n/2) + n².

## Solutions

1. For n ≥ 1, 5n + 7 ≤ 5n + 7n = 12n. Witness c = 12, n₀ = 1. (Also c = 6, n₀ = 7.)
2. For n ≥ 1, 2n² ≤ 2n² + 3n ≤ 2n² + 3n² = 5n². Lower witness c = 2, upper witness c = 5, both with n₀ = 1.
3. a = 9, b = 3, d = 2, log₃ 9 = 2 = d: case 2, Θ(n² log n).
4. a = 2, b = 4, d = 1/2, log₄ 2 = 1/2 = d: case 2, Θ(√n log n). For 8T(n/2) + n²: log₂ 8 = 3 > 2, case 3, Θ(n³).`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "To prove n! > 2ⁿ for all n ≥ 4, a student checks n = 4 (24 > 16) and then argues: if k! > 2ᵏ with k ≥ 4, then (k + 1)! = (k + 1)·k! > (k + 1)·2ᵏ ≥ 2·2ᵏ = 2ᵏ⁺¹.",
            prompt: "Which statement about this proof is correct?",
            options: [
              "It fails unless n = 1, 2 and 3 are checked as well",
              "It proves n! > 2ⁿ for all n ≥ 0",
              "It is a valid proof for all n ≥ 4",
              "It also needs base cases n = 5 and n = 6",
            ],
            answer: 2,
            feedback: [
              "The claim starts at n = 4; in fact it is false for n = 1, 2, 3 (for example 3! = 6 < 8).",
              "The base case is n = 4, so the proof says nothing about smaller n, where the claim is false.",
              "Correct: the base case is true and the step is valid for every k ≥ 4, since k + 1 ≥ 2.",
              "The step reaches back only one place, so a single base case is enough.",
            ],
            explain: "Ordinary induction from base n = 4 with a step valid for k ≥ 4 proves the claim for all n ≥ 4.",
          },
          {
            type: "fill",
            prompt: "Using n(n + 1)/2, compute 1 + 2 + 3 + … + 100 = ____ (Give a whole number.)",
            accept: ["5050", "5,050"],
            explain: "100 · 101 / 2 = 5050.",
          },
          {
            type: "single",
            prompt: "Solve aₙ = 3aₙ₋₁ + 4aₙ₋₂ with a₀ = 2 and a₁ = 3.",
            options: ["aₙ = 4ⁿ + 1", "aₙ = (2 + n)·4ⁿ", "aₙ = 2·4ⁿ − (−1)ⁿ", "aₙ = 4ⁿ + (−1)ⁿ"],
            answer: 3,
            feedback: [
              "This uses the root +1 in place of −1. It gives a₁ = 5, not 3.",
              "The repeated-root form applies only when the characteristic equation has a double root, which it does not.",
              "This gives a₀ = 2 − 1 = 1, not 2. The constants must match both initial terms.",
              "Correct: r² − 3r − 4 = (r − 4)(r + 1), and A + B = 2, 4A − B = 3 give A = B = 1.",
            ],
            explain: "Roots 4 and −1; fitting a₀ = 2 and a₁ = 3 gives aₙ = 4ⁿ + (−1)ⁿ. Check a₂: 3 · 3 + 4 · 2 = 17 = 16 + 1.",
          },
          {
            type: "multi",
            prompt: "Select every true statement.",
            options: [
              "n log₂ n = Ω(n)",
              "n² = Ω(n³)",
              "n² + 3n = O(n²)",
              "n² = O(n log₂ n)",
              "log₂ n = Θ(log₁₀ n)",
              "2ⁿ = O(n¹⁰)",
            ],
            answers: [0, 2, 4],
            feedback: [
              "True: n log₂ n ≥ n for n ≥ 2.",
              "False: n² ≥ c·n³ would need n ≤ 1/c for all large n.",
              "True: n² + 3n ≤ 4n² for n ≥ 1.",
              "False: n²/(n log₂ n) = n/log₂ n grows without bound.",
              "True: log₂ n = log₁₀ n / log₁₀ 2, a constant multiple.",
              "False: exponentials eventually dominate every polynomial.",
            ],
            explain: "Check each claim against the definitions: find witnesses for the true ones and a contradiction for the false ones.",
          },
          {
            type: "scenario",
            scenario: "A divide-and-conquer routine splits an input of size n into 3 parts of size n/3, solves each recursively, and merges the results in linear time.",
            prompt: "What is its running time?",
            options: ["Θ(`n^1.585`)", "Θ(n log n)", "Θ(n)", "Θ(n²)"],
            answer: 1,
            feedback: [
              "That exponent is log₂ 3, from 3 subproblems of size n/2, not n/3.",
              "Correct: a = 3, b = 3, d = 1 and log₃ 3 = 1 = d, so case 2 gives Θ(n log n).",
              "The linear merge happens at each of the log₃ n levels, so the total exceeds Θ(n).",
              "Θ(n²) would need more subproblems, for example 9 of size n/3.",
            ],
            explain: "T(n) = 3T(n/3) + Θ(n). Since log₃ 3 = 1 = d, each level costs about n and there are log₃ n levels.",
          },
          {
            type: "order",
            prompt: "Put the steps for applying the Master theorem in order.",
            items: [
              "Write the recurrence as T(n) = aT(n/b) + Θ(nᵈ)",
              "Read off the constants a, b and d",
              "Compute log_b a",
              "Compare d with log_b a",
              "State the Θ bound for the matching case",
            ],
            explain: "Identify the parameters, compute the critical exponent log_b a, compare it with d, and read off the case.",
          },
          {
            type: "fill",
            prompt: "T(1) = 1 and T(n) = 2T(n/2) + n for n a power of 2, so T(n) = n log₂ n + n. What is T(1024)? ____ (Give a whole number.)",
            accept: ["11264", "11,264"],
            explain: "log₂ 1024 = 10, so T(1024) = 1024 · 10 + 1024 = 11264.",
          },
          {
            type: "short",
            prompt: "Prove by induction that 3 ∣ (4ⁿ − 1) for all n ≥ 0.",
            modelAnswer: "Base case n = 0: 4⁰ − 1 = 0 = 3 · 0. Inductive step: let k ≥ 0 and assume 4ᵏ − 1 = 3m for an integer m. Then 4ᵏ⁺¹ − 1 = 4 · 4ᵏ − 1 = 4(3m + 1) − 1 = 12m + 3 = 3(4m + 1), which is divisible by 3. By induction, 3 ∣ (4ⁿ − 1) for all n ≥ 0.",
            keyPoints: [
              "Checks the base case n = 0 (or n = 1) explicitly",
              "States the inductive hypothesis 4ᵏ − 1 = 3m for an arbitrary k",
              "Rewrites 4ᵏ⁺¹ − 1 using the hypothesis",
              "Shows the result is 3 times an integer and concludes for all n",
            ],
          },
        ],
      },
    },
    {
      id: "counting-and-number-theory",
      title: "Counting and number theory",
      summary: "Counting rules, permutations and combinations, the binomial theorem, pigeonhole, inclusion–exclusion, Euclid's algorithm, modular arithmetic and a toy RSA.",
      lessons: [
        {
          id: "counting-rules-permutations-combinations",
          title: "Counting rules, permutations and combinations",
          objectives: [
            "Apply the sum, product and complement rules to count outcomes",
            "Distinguish permutations from combinations and compute both",
            "Prove counting formulas by double counting",
          ],
          keyTerms: [
            {
              term: "Product rule",
              definition: "A sequence of choices with n₁, …, nₖ options has n₁·…·nₖ outcomes.",
            },
            {
              term: "Permutation",
              definition: "An ordering of distinct objects; P(n, k) = n!/(n − k)! ordered selections of k from n.",
            },
            {
              term: "Combination",
              definition: "An unordered selection; C(n, k) = n!/(k!(n − k)!) subsets of size k.",
            },
            {
              term: "Double counting",
              definition: "Counting one set in two ways and equating the results.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Count distinct arrangements",
            prompt: `Write \`arrangements(word)\` that returns the number of **distinct** orderings of the letters of \`word\`, using the formula n!/(k₁!·k₂!·…) where kᵢ counts how often each letter occurs. Use \`math.factorial\` and integer division; do not generate the permutations.

For example, \`arrangements("AAB")\` is 3 (AAB, ABA, BAA).`,
            starter: `import math

def arrangements(word):
    return math.factorial(len(word))
`,
            solution: `import math
from collections import Counter

def arrangements(word):
    total = math.factorial(len(word))
    for count in Counter(word).values():
        total //= math.factorial(count)
    return total
`,
            tests: [
              {
                name: "AAB has 3 arrangements",
                check: "arrangements('AAB') == 3",
              },
              {
                name: "distinct letters give n!",
                check: "arrangements('ABCDE') == 120",
              },
              {
                name: "MISSISSIPPI has 34650",
                check: "arrangements('MISSISSIPPI') == 34650",
              },
              {
                name: "matches brute force on short words",
                check: "all(arrangements(w) == len(set(__import__('itertools').permutations(w))) for w in ['BANANA', 'LETTER', 'AABBC', 'X'])",
              },
              {
                name: "exact on a 27-letter word",
                check: "arrangements('ABCDEFGHIJKLMNOPQRSTUVWXYZA') == __import__('math').factorial(27) // 2",
              },
            ],
            hints: [
              "collections.Counter(word) gives the number of times each letter appears.",
              "Start from len(word)! and divide by the factorial of each count.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "How many 4-digit PINs (digits 0–9) have no repeated digit?",
              options: ["210", "24", "5040", "10000"],
              answer: 2,
              feedback: [
                "C(10, 4) = 210 ignores order, but 1234 and 4321 are different PINs.",
                "4! = 24 orders a fixed set of four digits but does not choose them.",
                "Correct: order matters and digits cannot repeat, so P(10, 4) = 10 · 9 · 8 · 7 = 5040.",
                "10⁴ allows repeated digits.",
              ],
              explain: "Choose the digits in order: 10 options, then 9, 8 and 7, giving 5040.",
            },
            {
              type: "scenario",
              scenario: "Eight runners compete. Gold, silver and bronze go to three different runners.",
              prompt: "How many different podiums (gold, silver, bronze) are possible?",
              options: ["56", "512", "6", "336"],
              answer: 3,
              feedback: [
                "C(8, 3) = 56 counts the sets of medallists but not who gets which medal.",
                "8³ = 512 would let one runner win several medals.",
                "3! = 6 counts the ways to hand out medals to three runners already chosen.",
                "Correct: P(8, 3) = 8 · 7 · 6 = 336; the medals make the order matter.",
              ],
              explain: "An ordered selection of 3 from 8 distinct runners: 8 · 7 · 6 = 336.",
            },
          ],
          takeaways: [
            "Sum rule for disjoint cases, product rule for sequences of choices, complement rule for 'at least one'.",
            "Order matters: P(n, k) = n!/(n − k)!. Order does not matter: C(n, k) = P(n, k)/k!.",
            "Divide out overcounting, as in n!/(k₁!k₂!…) for words with repeated letters.",
          ],
          body: `**Builds on:** Lesson 5 (cardinality, Cartesian products, power sets), Lesson 6 (functions, injections, bijections), Lesson 8 (induction).

How many passwords, test cases, schedules or hash inputs are there? Counting answers these questions exactly, and it underlies probability, complexity and cryptography. Almost every counting argument combines a few rules, each of which is a statement about sizes of sets.

## The sum and product rules

**Sum rule.** If A and B are disjoint finite sets, then |A ∪ B| = |A| + |B|. A task done in one of two non-overlapping ways has (ways of the first kind) + (ways of the second kind) outcomes.

**Product rule.** |A × B| = |A| · |B| (Lesson 5). A task done as a sequence of two choices, with m options for the first and n for the second *whatever the first choice was*, has m · n outcomes. By induction on the number of steps, a sequence of k choices with n₁, n₂, …, nₖ options has n₁ · n₂ · … · nₖ outcomes.

Consequences you have already met:

- A truth table with n variables has 2 · 2 · … · 2 = 2ⁿ rows, and a set with n elements has 2ⁿ subsets.
- The number of functions from a k-element set to an n-element set is nᵏ: each of the k inputs independently picks one of n outputs. Lesson 6 listed 2³ = 8 functions from 3 elements to 2.

**Complement rule.** If S ⊆ U then |S| = |U| − |U \\ S|. Counting what you do *not* want is often easier.

## Permutations

A **permutation** of n distinct objects is an ordering of all of them. There are n choices for the first position, n − 1 for the second, and so on, so there are n! = n(n − 1)···2·1 permutations, with 0! = 1.

A **k-permutation** is an ordered selection of k distinct objects from n:

\`\`\`text
P(n, k) = n(n − 1)···(n − k + 1) = n!/(n − k)!.
\`\`\`

It also counts the **injective** functions from a k-set to an n-set: the first input has n possible images, the next n − 1 (it must differ), and so on.

## Combinations

A **combination** is an unordered selection: a k-element subset of an n-element set. Write C(n, k), read "n choose k".

**Theorem.** C(n, k) = n!/(k!(n − k)!) for 0 ≤ k ≤ n.

**Proof (double counting).** Count the k-permutations in two ways. Directly, there are P(n, k) = n!/(n − k)!. Alternatively, first choose the k-element subset (C(n, k) ways), then order it (k! ways); each k-permutation arises exactly once. So C(n, k) · k! = n!/(n − k)!, and dividing by k! gives the formula. ∎

Choosing which k elements to take is the same as choosing which n − k to leave, a bijection between k-subsets and (n − k)-subsets, so C(n, k) = C(n, n − k).

**Arrangements with repeated letters.** The distinct arrangements of MISSISSIPPI (1 M, 4 I, 4 S, 2 P) number 11!/(1! 4! 4! 2!) = 34,650. Label the repeated letters to make all 11 distinct, giving 11! orderings; each distinct word then appears 1! · 4! · 4! · 2! times, once for each way of permuting the labels.

## Worked example

**(i) Passwords.** A password has 8 characters, each a lowercase letter or a digit (36 symbols). How many contain at least one digit?

1. *All passwords.* Product rule: 36⁸ = 2,821,109,907,456.
2. *Complement.* Passwords with no digit use only the 26 letters: 26⁸ = 208,827,064,576.
3. *Answer.* 36⁸ − 26⁸ = 2,612,282,842,880.

Counting directly by "position of the first digit" also works but needs a sum of eight terms; the complement needs one subtraction.

**(ii) Team with a captain.** Choose a 5-person team from 12 people and make one member captain. Method 1: choose the captain (12 ways), then the other 4 from the remaining 11: 12 · C(11, 4) = 12 · 330 = 3960. Method 2: choose the team (C(12, 5) = 792), then the captain within it (5 ways): 5 · 792 = 3960. Two valid counts of the same set must agree; this is the double-counting idea from the proof above.

## In code

\`math.perm\` and \`math.comb\` compute P(n, k) and C(n, k). \`itertools\` enumerates the objects themselves, which gives an independent brute-force check on small cases.

\`\`\`python
import math
from itertools import permutations, combinations, product

print(math.perm(10, 3), len(list(permutations(range(10), 3))))
print(math.comb(10, 3), len(list(combinations(range(10), 3))))
print(math.factorial(11) // (math.factorial(4) ** 2 * math.factorial(2)))
print(len({"".join(p) for p in permutations("BANANA")}),
      math.factorial(6) // (math.factorial(3) * math.factorial(2)))
print(36 ** 8 - 26 ** 8, sum(1 for w in product("ab0", repeat=4) if "0" in w), 3 ** 4 - 2 ** 4)
\`\`\`

\`\`\`text
720 720
120 120
34650
60 60
2612282842880 65 65
\`\`\`

Enumerating all 11! ≈ 4 × 10⁷ orderings of MISSISSIPPI is slow, so the third line uses the formula; BANANA is small enough to check by brute force. The last line repeats the password argument on a tiny alphabet {a, b, 0} with length 4, where 3⁴ − 2⁴ = 65 can be confirmed by listing.

## Common mistakes

- **Using the product rule when later choices depend on earlier ones in number.** The rule needs the *count* of options at each step to be fixed.
- **Adding overlapping cases.** The sum rule needs disjoint cases; overlaps need inclusion–exclusion (Lesson 13).
- **Ordered or unordered?** A committee is a combination; a ranking is a permutation. Ask whether swapping two chosen items gives a different outcome.
- **Forgetting to divide out overcounting.** Repeated letters, or labelled positions that should be identical, inflate the count by the number of rearrangements.

## Practice problems

1. A licence plate has 3 letters followed by 3 digits. How many plates are possible?
2. In how many ways can 6 people sit in a row? Around a round table, if rotations count as the same seating?
3. How many 10-bit strings contain exactly three 1s? Explain the link to C(10, 3).
4. How many 5-card hands come from a 52-card deck? How many of them are all hearts?

## Solutions

1. 26³ · 10³ = 17,576 · 1000 = 17,576,000.
2. In a row: 6! = 720. Round table: each circular seating corresponds to 6 row seatings (one per rotation), so 720/6 = 120 = 5!.
3. A string is determined by the set of positions holding a 1, a bijection with 3-subsets of {1, …, 10}. So there are C(10, 3) = 120.
4. C(52, 5) = 2,598,960 hands. All hearts: choose 5 of the 13 hearts, C(13, 5) = 1287.`,
        },
        {
          id: "binomial-pigeonhole-inclusion-exclusion",
          title: "The binomial theorem, pigeonhole principle and inclusion–exclusion",
          objectives: [
            "Prove the binomial theorem and Pascal's rule combinatorially",
            "Apply the pigeonhole principle with well-chosen boxes",
            "Count unions and derangements with inclusion–exclusion",
          ],
          keyTerms: [
            {
              term: "Binomial theorem",
              definition: "(x + y)ⁿ = Σₖ C(n, k) xᵏ yⁿ⁻ᵏ.",
            },
            {
              term: "Pascal's rule",
              definition: "C(n, k) = C(n − 1, k − 1) + C(n − 1, k).",
            },
            {
              term: "Pigeonhole principle",
              definition: "N objects in k boxes put at least ⌈N/k⌉ objects in some box.",
            },
            {
              term: "Inclusion–exclusion",
              definition: "The size of a union is the alternating sum of the sizes of all intersections.",
            },
            {
              term: "Derangement",
              definition: "A permutation with no fixed points.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Derangements by inclusion–exclusion",
            prompt: `Write \`derangements(n)\` that returns the number of permutations of n items with no fixed point, using the inclusion–exclusion formula

Dₙ = Σⱼ₌₀ⁿ (−1)ʲ · C(n, j) · (n − j)!

with exact integer arithmetic (\`math.comb\` and \`math.factorial\`). The tests compare your answer with a brute-force count for small n.`,
            starter: `import math

def derangements(n):
    return math.factorial(n)
`,
            solution: `import math

def derangements(n):
    return sum((-1) ** j * math.comb(n, j) * math.factorial(n - j) for j in range(n + 1))
`,
            tests: [
              {
                name: "D0 to D7",
                check: "[derangements(n) for n in range(8)] == [1, 0, 1, 2, 9, 44, 265, 1854]",
              },
              {
                name: "matches brute force for n = 6",
                check: "derangements(6) == sum(1 for p in __import__('itertools').permutations(range(6)) if all(p[i] != i for i in range(6)))",
              },
              {
                name: "close to n!/e for n = 12",
                check: "derangements(12) == round(__import__('math').factorial(12) / __import__('math').e)",
              },
              {
                name: "exact for n = 25, where floating point is not",
                check: "derangements(25) == 5706255282633466762357224",
              },
            ],
            hints: [
              "Term j counts permutations fixing a chosen set of j points: C(n, j) choices of the set, (n − j)! ways to arrange the rest.",
              "Alternate the signs with (-1) ** j and add the terms for j = 0 to n.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "What is the coefficient of x²y³ in the expansion of (x + y)⁵? ____ (Give a whole number.)",
              accept: ["10"],
              explain: "Choose which 2 of the 5 factors contribute x: C(5, 2) = 10.",
            },
            {
              type: "single",
              prompt: "What is the smallest number of people that guarantees at least three share a birth month?",
              options: ["25", "13", "24", "37"],
              answer: 0,
              feedback: [
                "Correct: with 24 people, two per month is possible; with 25, ⌈25/12⌉ = 3.",
                "13 guarantees two in a month, not three.",
                "24 people can be split exactly two per month, so three is not forced.",
                "37 guarantees four in some month, which is more than needed.",
              ],
              explain: "Pigeonhole with 12 boxes: N people force ⌈N/12⌉ in some month, and ⌈N/12⌉ ≥ 3 first happens at N = 25.",
            },
          ],
          takeaways: [
            "The coefficient of xᵏyⁿ⁻ᵏ in (x + y)ⁿ is C(n, k): choose which factors give x.",
            "Pigeonhole proves existence; choosing the boxes is the creative step.",
            "Inclusion–exclusion alternates signs over intersections, and each element ends up counted exactly once.",
          ],
          body: `**Builds on:** Lesson 12 (product rule, C(n, k), double counting), Lesson 5 (unions, the two-set overlap rule), Lesson 4 (proof by contradiction), Lesson 7 (congruence).

Three tools extend basic counting. The binomial theorem explains where C(n, k) gets its name. The pigeonhole principle proves that something *must* happen without finding it. Inclusion–exclusion counts unions of overlapping sets exactly.

## The binomial theorem

**Theorem.** For every n ≥ 0,

\`\`\`text
(x + y)ⁿ = Σₖ₌₀ⁿ C(n, k) xᵏ yⁿ⁻ᵏ.
\`\`\`

**Proof (combinatorial).** Expanding (x + y)(x + y)···(x + y), with n factors, produces one term for each way of picking x or y from every factor. A term equals xᵏyⁿ⁻ᵏ exactly when x is picked from k of the n factors, and there are C(n, k) ways to choose those factors. Collecting like terms gives the coefficient C(n, k). ∎

Two corollaries: x = y = 1 gives Σₖ C(n, k) = 2ⁿ (every subset has some size k), and x = −1, y = 1 gives Σₖ (−1)ᵏ C(n, k) = 0 for n ≥ 1.

**Pascal's rule.** C(n, k) = C(n − 1, k − 1) + C(n − 1, k) for 1 ≤ k ≤ n − 1. *Proof:* fix one element s of an n-set. The k-subsets containing s correspond to (k − 1)-subsets of the other n − 1 elements; those avoiding s are k-subsets of the other n − 1. These two kinds are disjoint and cover everything, so the sum rule gives the identity. ∎

## The pigeonhole principle

**Theorem.** If N objects are placed in k boxes, some box contains at least ⌈N/k⌉ objects. In particular, k + 1 objects in k boxes put two objects in one box.

**Proof.** Suppose every box held at most ⌈N/k⌉ − 1 objects. Since ⌈N/k⌉ < N/k + 1, the total would be at most k(⌈N/k⌉ − 1) < k · N/k = N, a contradiction. ∎

The skill is choosing the boxes:

- Among any 5 integers, two are congruent modulo 4 (boxes: the 4 remainders).
- Any 6 different numbers chosen from {1, …, 10} include two that sum to 11 (boxes: the pairs {1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6}).
- A hash table with 1,000 slots receiving 5,000 keys has some slot with at least ⌈5000/1000⌉ = 5 keys, however good the hash function.

## Inclusion–exclusion

For two sets, |A ∪ B| = |A| + |B| − |A ∩ B|. For three:

\`\`\`text
|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|.
\`\`\`

In general, add the sizes of single sets, subtract all pairwise intersections, add all triple intersections, and so on with alternating signs.

**Proof that each element is counted once.** Take an element x lying in exactly m ≥ 1 of the sets. It is counted in C(m, 1) single sets, C(m, 2) pairwise intersections, and so on, so its net count is

\`\`\`text
C(m, 1) − C(m, 2) + C(m, 3) − … = 1 − Σⱼ₌₀ᵐ (−1)ʲ C(m, j) = 1 − 0 = 1,
\`\`\`

using the alternating-sum corollary above. An element in none of the sets is counted 0 times. ∎

**Derangements.** A derangement is a permutation with no fixed point, such as a secret-Santa draw where nobody gets themselves. Let Aᵢ be the permutations of {1, …, n} fixing i. Any j specified points can be fixed in (n − j)! ways, and there are C(n, j) ways to specify them, so inclusion–exclusion gives

\`\`\`text
Dₙ = n! − C(n, 1)(n − 1)! + C(n, 2)(n − 2)! − … = n! Σⱼ₌₀ⁿ (−1)ʲ / j!.
\`\`\`

So D₄ = 24 − 24 + 12 − 4 + 1 = 9, and Dₙ/n! approaches 1/e ≈ 0.368.

## Worked example

How many integers from 1 to 1000 are divisible by 2, 3 or 5?

1. *Sets.* Let A, B, C be the multiples of 2, 3, 5 in {1, …, 1000}. The multiples of d number ⌊1000/d⌋.
2. *Singles.* |A| = 500, |B| = 333, |C| = 200.
3. *Pairs.* The common multiples of 2 and 3 are the multiples of their least common multiple 6, so |A ∩ B| = ⌊1000/6⌋ = 166. Likewise |A ∩ C| = ⌊1000/10⌋ = 100 and |B ∩ C| = ⌊1000/15⌋ = 66.
4. *Triple.* |A ∩ B ∩ C| = ⌊1000/30⌋ = 33.
5. *Combine.* 500 + 333 + 200 − 166 − 100 − 66 + 33 = 734.

So 1000 − 734 = 266 integers in the range are divisible by none of 2, 3 and 5.

## In code

Brute force confirms each formula on small cases.

\`\`\`python
import math
from itertools import permutations
import sympy as sp

print(sum(1 for k in range(1, 1001) if k % 2 == 0 or k % 3 == 0 or k % 5 == 0))
D = [sum(1 for p in permutations(range(n)) if all(p[i] != i for i in range(n))) for n in range(8)]
print(D)
print([round(math.factorial(n) * sum((-1) ** j / math.factorial(j) for j in range(n + 1))) for n in range(8)])
x, y = sp.symbols("x y")
print(sp.expand((x + y) ** 4))
print(all(math.comb(n, k) == math.comb(n - 1, k - 1) + math.comb(n - 1, k)
          for n in range(2, 40) for k in range(1, n)))
\`\`\`

\`\`\`text
734
[1, 0, 1, 2, 9, 44, 265, 1854]
[1, 0, 1, 2, 9, 44, 265, 1854]
x**4 + 4*x**3*y + 6*x**2*y**2 + 4*x*y**3 + y**4
True
\`\`\`

## Common mistakes

- **Stopping inclusion–exclusion early.** With three sets you must add the triple intersection back.
- **Wrong intersections.** Multiples of 4 and of 6 meet in multiples of 12, not 24; multiply only when the numbers share no factor.
- **Pigeonhole with the wrong boxes.** The principle is easy; choosing boxes that make "two in one box" mean what you want is the real work.
- **Reading pigeonhole as a construction.** It proves existence, not which box overflows.

## Practice problems

1. What is the coefficient of x³ in (2x + 1)⁵?
2. How many integers from 1 to 100 are divisible by none of 2, 3 and 5?
3. Prove that among any 7 integers, two differ by a multiple of 6.
4. How many functions from a 4-element set onto a 3-element set are there?

## Solutions

1. The term is C(5, 3)(2x)³ · 1² = 10 · 8x³, so the coefficient is 80.
2. Divisible by at least one: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74. So 100 − 74 = 26 are divisible by none.
3. Put each integer in the box of its remainder modulo 6. There are 6 boxes and 7 integers, so two share a remainder r: a = 6s + r and b = 6t + r, and a − b = 6(s − t).
4. Let Aᵢ be the functions missing output i. All functions: 3⁴ = 81. Missing a chosen output: 2⁴ each, missing two chosen outputs: 1⁴ each. Onto functions: 81 − 3 · 16 + 3 · 1 − 0 = 36.`,
        },
        {
          id: "divisibility-primes-euclid",
          title: "Divisibility, primes and Euclid's algorithm",
          objectives: [
            "Prove the division algorithm and that there are infinitely many primes",
            "Compute gcds with Euclid's algorithm and Bézout coefficients with its extended form",
            "Prove and use Euclid's lemma",
          ],
          keyTerms: [
            {
              term: "Division algorithm",
              definition: "For n > 0, every a has unique q, r with a = qn + r and 0 ≤ r < n.",
            },
            {
              term: "gcd",
              definition: "The greatest common divisor of two integers that are not both zero.",
            },
            {
              term: "Bézout's identity",
              definition: "gcd(a, b) = ax + by for some integers x and y.",
            },
            {
              term: "Euclid's lemma",
              definition: "If a prime p divides ab, then p divides a or p divides b.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Extended Euclidean algorithm",
            prompt: `Write \`egcd(a, b)\` for non-negative integers, not both zero. It returns a tuple \`(g, x, y)\` where \`g = gcd(a, b)\` and \`a*x + b*y == g\`.

Use the recursion from the lesson: if \`b == 0\` return \`(a, 1, 0)\`; otherwise call \`egcd(b, a % b)\` and convert its coefficients.

Then write \`solve(a, b, c)\` for the same kind of \`a\` and \`b\` and any integer \`c\`. It returns a pair of integers \`(x, y)\` with \`a*x + b*y == c\`, or \`None\` when no such pair exists. Any valid pair is accepted.`,
            starter: `def egcd(a, b):
    return (1, 0, 0)

def solve(a, b, c):
    return None
`,
            solution: `def egcd(a, b):
    if b == 0:
        return (a, 1, 0)
    g, x, y = egcd(b, a % b)
    return (g, y, x - (a // b) * y)

def solve(a, b, c):
    g, x, y = egcd(a, b)
    if c % g != 0:
        return None
    k = c // g
    return (x * k, y * k)
`,
            tests: [
              {
                name: "gcd(252, 198) = 18 with valid coefficients",
                check: "(lambda g, x, y: g == 18 and 252 * x + 198 * y == 18)(*egcd(252, 198))",
              },
              {
                name: "gcd(240, 46) = 2",
                check: "egcd(240, 46)[0] == 2",
              },
              {
                name: "coprime pair",
                check: "(lambda g, x, y: g == 1 and 17 * x + 3120 * y == 1)(*egcd(17, 3120))",
              },
              {
                name: "agrees with math.gcd on many pairs",
                check: "all(egcd(a, b)[0] == __import__('math').gcd(a, b) and a * egcd(a, b)[1] + b * egcd(a, b)[2] == egcd(a, b)[0] for a in range(0, 60) for b in range(1, 60))",
              },
              {
                name: "252x + 198y = c is solved when 18 divides c",
                check: "all((lambda x, y: isinstance(x, int) and isinstance(y, int) and 252 * x + 198 * y == c)(*solve(252, 198, c)) for c in (18, 54, 0, -36))",
              },
              {
                name: "252x + 198y = 20 has no solution",
                check: "solve(252, 198, 20) is None",
              },
            ],
            hints: [
              "If egcd(b, a % b) returns (g, x, y), then b*x + (a % b)*y == g.",
              "Substitute a % b = a - (a // b) * b and collect the coefficients of a and b.",
              "gcd(a, b) divides every a*x + b*y, so it must divide c. If it does, multiply the Bézout coefficients by c // g.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What is gcd(84, 36)?",
              options: ["252", "12", "6", "4"],
              answer: 1,
              feedback: [
                "252 is the least common multiple, not the greatest common divisor.",
                "Correct: 84 = 2 · 36 + 12 and 36 = 3 · 12 + 0, so the gcd is 12.",
                "6 divides both, but 12 is a larger common divisor.",
                "4 divides both, but it is not the greatest common divisor.",
              ],
              explain: "Euclid's algorithm: gcd(84, 36) = gcd(36, 12) = gcd(12, 0) = 12.",
            },
            {
              type: "single",
              prompt: "Which pair of integers is coprime?",
              options: ["15 and 25", "18 and 81", "35 and 64", "21 and 49"],
              answer: 2,
              feedback: [
                "Both are multiples of 5.",
                "Both are multiples of 9.",
                "Correct: 35 = 5 · 7 and 64 = 2⁶ share no prime factor, so gcd(35, 64) = 1.",
                "Both are multiples of 7.",
              ],
              explain: "Two integers are coprime when their gcd is 1, that is, when they share no prime factor.",
            },
          ],
          takeaways: [
            "Division with remainder is unique with 0 ≤ r < n; Python's % follows this for positive n.",
            "Euclid's algorithm uses gcd(a, b) = gcd(b, a mod b) and runs in O(log₂ a) steps.",
            "Extended Euclid gives Bézout coefficients, which prove Euclid's lemma.",
          ],
          body: `**Builds on:** Lesson 7 (divisibility d ∣ a, congruence), Lesson 8 (well-ordering), Lesson 9 (every n ≥ 2 is a product of primes), Lesson 4 (proof by contradiction).

Number theory studies the integers, and it is the engine of modern cryptography. This lesson builds the tools Lesson 15 needs for RSA: division with remainder, the greatest common divisor, Euclid's algorithm and its extended form, and the key fact about primes known as Euclid's lemma.

## Division with remainder

**Theorem (division algorithm).** For every integer a and every integer n > 0 there are unique integers q and r with a = qn + r and 0 ≤ r < n.

**Proof.** *Existence:* the set S = {a − qn : q ∈ ℤ, a − qn ≥ 0} is a non-empty set of natural numbers (take q = −|a|), so it has a least element r = a − qn ≥ 0 by well-ordering. If r ≥ n, then r − n = a − (q + 1)n would be a smaller element of S, so r < n. *Uniqueness:* if qn + r = q′n + r′ with both remainders in [0, n), then n ∣ (r − r′) while the gap r − r′ lies strictly between −n and n, so r = r′ and then q = q′. ∎

We write r = a mod n. Python's \`divmod(a, n)\` and \`a % n\` follow this convention for n > 0, even for negative a: \`divmod(-17, 5)\` is \`(-4, 3)\`, because −17 = (−4) · 5 + 3.

A basic fact used constantly: **if d ∣ a and d ∣ b, then d ∣ (ax + by) for all integers x, y**, since a = dj and b = dk give ax + by = d(jx + ky).

## Primes

An integer p ≥ 2 is **prime** if its only positive divisors are 1 and p.

**Theorem (Euclid).** There are infinitely many primes.

**Proof.** Suppose p₁, …, pₖ were all the primes, and let N = p₁p₂···pₖ + 1. By Lesson 9, N ≥ 2 has a prime factor p, which must be some pᵢ. Then pᵢ divides both N and p₁···pₖ, so it divides their difference, 1. That is impossible. ∎

## Greatest common divisor and Euclid's algorithm

For integers a, b not both 0, **gcd(a, b)** is the largest integer dividing both. If gcd(a, b) = 1, a and b are **coprime**.

**Lemma.** If a = qb + r, then gcd(a, b) = gcd(b, r).

**Proof.** If d divides a and b, it divides r = a − qb. If d divides b and r, it divides a = qb + r. So the pairs (a, b) and (b, r) have exactly the same common divisors, and hence the same greatest one. ∎

**Euclid's algorithm** applies the lemma repeatedly, replacing (a, b) by (b, a mod b) until the second number is 0; then gcd(a, 0) = a. The remainders strictly decrease and stay non-negative, so the algorithm stops. It is fast: every two steps at least halve the first number, so it needs O(log₂ a) steps.

## Bézout's identity and Euclid's lemma

**Theorem (Bézout).** For a, b not both 0, there are integers x, y with ax + by = gcd(a, b).

**Proof.** Each remainder in Euclid's algorithm is an integer combination of a and b: a and b trivially are, and r = (one combination) − q · (another) is too. The last non-zero remainder is the gcd. ∎ Running the algorithm while tracking those combinations is the **extended Euclidean algorithm**.

**Euclid's lemma.** If p is prime and p ∣ ab, then p ∣ a or p ∣ b.

**Proof.** Suppose p ∤ a. The only positive divisors of p are 1 and p, so gcd(p, a) = 1, and Bézout gives px + ay = 1. Multiply by b: b = pbx + aby. Now p divides pbx and p divides ab, so p divides b. ∎

Euclid's lemma is what makes prime factorisation **unique** (the Fundamental Theorem of Arithmetic), and Lesson 15 uses it to prove RSA correct.

## Worked example

Find gcd(252, 198) and integers x, y with 252x + 198y = gcd.

\`\`\`text
252 = 1 · 198 + 54
198 = 3 · 54  + 36
 54 = 1 · 36  + 18
 36 = 2 · 18  + 0        so gcd(252, 198) = 18
\`\`\`

Now back-substitute, each time replacing the latest remainder:

\`\`\`text
18 = 54 − 36
   = 54 − (198 − 3 · 54)       = 4 · 54 − 198
   = 4 · (252 − 198) − 198     = 4 · 252 − 5 · 198
\`\`\`

So x = 4, y = −5. Check: 1008 − 990 = 18.

## In code

The extended algorithm is short when written recursively: if b = 0 the answer is (a, 1, 0); otherwise solve for (b, a mod b) and convert back.

\`\`\`python
def egcd(a, b):
    if b == 0:
        return a, 1, 0
    g, x, y = egcd(b, a % b)
    return g, y, x - (a // b) * y

for a, b in [(252, 198), (1071, 462), (240, 46)]:
    g, x, y = egcd(a, b)
    print(f"gcd({a}, {b}) = {g} = {a}*({x}) + {b}*({y})", a * x + b * y == g)

import math
print(divmod(-17, 5), math.gcd(252, 198))
sieve = [True] * 100
sieve[0] = sieve[1] = False
for p in range(2, 10):
    if sieve[p]:
        for m in range(p * p, 100, p):
            sieve[m] = False
print(sum(sieve), "primes below 100")
\`\`\`

\`\`\`text
gcd(252, 198) = 18 = 252*(4) + 198*(-5) True
gcd(1071, 462) = 21 = 1071*(-3) + 462*(7) True
gcd(240, 46) = 2 = 240*(-9) + 46*(47) True
(-4, 3) 18
25 primes below 100
\`\`\`

The conversion step works because if bx′ + (a mod b)y′ = g and a mod b = a − ⌊a/b⌋b, then ay′ + b(x′ − ⌊a/b⌋y′) = g.

## Common mistakes

- **Negative remainders.** In mathematics (and Python with n > 0) the remainder satisfies 0 ≤ r < n. Some languages, such as C and JavaScript, return −2 for −17 % 5.
- **Stopping one step early.** The gcd is the last non-zero remainder.
- **Assuming Bézout coefficients are unique.** 4 · 252 − 5 · 198 = 18, and so does (4 + 11) · 252 − (5 + 14) · 198.
- **Applying Euclid's lemma to composites.** 6 ∣ 4 · 9 but 6 divides neither 4 nor 9.

## Practice problems

1. Find q and r with −17 = 5q + r and 0 ≤ r < 5.
2. Compute gcd(1071, 462) with Euclid's algorithm.
3. Find integers x, y with 240x + 46y = gcd(240, 46).
4. Prove that consecutive integers n and n + 1 are always coprime.

## Solutions

1. q = −4, r = 3, since (−4) · 5 + 3 = −17.
2. 1071 = 2 · 462 + 147; 462 = 3 · 147 + 21; 147 = 7 · 21 + 0. So gcd = 21.
3. 240 = 5 · 46 + 10; 46 = 4 · 10 + 6; 10 = 1 · 6 + 4; 6 = 1 · 4 + 2; 4 = 2 · 2. Back-substituting gives 2 = 240 · (−9) + 46 · 47. Check: −2160 + 2162 = 2.
4. If d divides n and n + 1, it divides (n + 1) − n = 1, so d = 1. ∎`,
        },
        {
          id: "modular-arithmetic-and-rsa",
          title: "Modular arithmetic and a toy RSA",
          objectives: [
            "Compute with congruences, powers and inverses modulo n, and count the multiplications in repeated squaring",
            "Prove Fermat's little theorem",
            "Generate a toy RSA key pair and prove that decryption recovers every message",
          ],
          keyTerms: [
            {
              term: "Modular inverse",
              definition: "x with ax ≡ 1 (mod n); it exists exactly when gcd(a, n) = 1.",
            },
            {
              term: "Fermat's little theorem",
              definition: "For a prime p not dividing a, a to the power p − 1 is congruent to 1 modulo p.",
            },
            {
              term: "RSA",
              definition: "A public-key cryptosystem: c = mᵉ mod n encrypts, and raising c to the private exponent modulo n decrypts.",
            },
            {
              term: "Repeated squaring",
              definition: "Computing a power modulo n with O(log₂ e) multiplications.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Build a toy RSA",
            prompt: `Write three functions for toy RSA (small primes only):

- \`keygen(p, q, e)\` returns \`(n, d)\` where \`n = p*q\` and \`d\` is the inverse of \`e\` modulo \`(p - 1)*(q - 1)\`, reduced to lie between 0 and that modulus;
- \`encrypt(m, n, e)\` returns mᵉ mod n;
- \`decrypt(c, n, d)\` returns cᵈ mod n.

Use \`pow(a, k, n)\` for modular powers and \`pow(e, -1, phi)\` for the inverse.`,
            starter: `def keygen(p, q, e):
    n = p * q
    return n, pow(e, -1, n)

def encrypt(m, n, e):
    return m ** e

def decrypt(c, n, d):
    return c ** d
`,
            solution: `def keygen(p, q, e):
    n = p * q
    phi = (p - 1) * (q - 1)
    return n, pow(e, -1, phi)

def encrypt(m, n, e):
    return pow(m, e, n)

def decrypt(c, n, d):
    return pow(c, d, n)
`,
            tests: [
              {
                name: "keygen(61, 53, 17) gives (3233, 2753)",
                check: "keygen(61, 53, 17) == (3233, 2753)",
              },
              {
                name: "keygen(11, 13, 7) gives (143, 103)",
                check: "keygen(11, 13, 7) == (143, 103)",
              },
              {
                name: "65 encrypts to 2790",
                check: "encrypt(65, 3233, 17) == 2790",
              },
              {
                name: "round trip for every message mod 143",
                check: "all(decrypt(encrypt(m, 143, 7), 143, 103) == m for m in range(143))",
              },
            ],
            hints: [
              "The private exponent is the inverse of e modulo phi = (p - 1)(q - 1), not modulo n.",
              "pow(m, e, n) reduces as it goes, so it stays fast even for large exponents.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "What is the inverse of 3 modulo 11? ____ (Give the integer between 0 and 10.)",
              accept: ["4"],
              explain: "3 · 4 = 12 = 11 + 1 ≡ 1 (mod 11).",
            },
            {
              type: "single",
              prompt: "In toy RSA with p = 61, q = 53 and e = 17, the private exponent is the inverse of 17 modulo which number?",
              options: ["3233", "60", "52", "3120"],
              answer: 3,
              feedback: [
                "3233 is n = pq. Inverting modulo n does not satisfy the correctness proof, which needs ed ≡ 1 (mod (p − 1)(q − 1)).",
                "60 = p − 1 alone covers only the Fermat step modulo p, not modulo q.",
                "52 = q − 1 alone covers only the Fermat step modulo q, not modulo p.",
                "Correct: φ = (61 − 1)(53 − 1) = 3120, and the private exponent is the inverse of e modulo φ.",
              ],
              explain: "ed ≡ 1 (mod (p − 1)(q − 1)) is what the correctness proof uses, so invert e modulo 3120.",
            },
          ],
          takeaways: [
            "You may reduce modulo n after every addition and multiplication, but division needs an inverse.",
            "a has an inverse modulo n exactly when gcd(a, n) = 1; extended Euclid finds it.",
            "RSA decrypts correctly because of Fermat's little theorem modulo p and q and Euclid's lemma.",
          ],
          body: `**Builds on:** Lesson 7 (congruence a ≡ b (mod n) as an equivalence relation), Lesson 11 (Θ with witnesses, floor), Lesson 14 (division algorithm, gcd, extended Euclid, Euclid's lemma), Lesson 6 (bijections), Lesson 12 (product rule).

Modular arithmetic is arithmetic on remainders. Many hash tables, checksums and public-key cryptosystems use it. This lesson proves Fermat's little theorem and uses it to build and prove a deliberately tiny RSA.

## Arithmetic modulo n

Fix n ≥ 2. Lesson 7 showed that congruence modulo n is an equivalence relation with the n classes [0], [1], …, [n − 1].

**Theorem.** If a ≡ a′ and b ≡ b′ (mod n), then a + b ≡ a′ + b′ and ab ≡ a′b′ (mod n).

**Proof.** Write a′ = a + jn and b′ = b + kn. Then a′ + b′ = (a + b) + (j + k)n, and a′b′ = ab + (ak + bj + jkn)n. ∎

So you may reduce modulo n at any point in a calculation. To compute 3¹⁰⁰ mod 7, reduce powers as you go: 3³ = 27 ≡ 6 ≡ −1, so 3⁶ ≡ 1 and 3¹⁰⁰ = (3⁶)¹⁶ · 3⁴ ≡ 3⁴ = 81 ≡ 4 (mod 7).

Division is different: 2 · 3 ≡ 2 · 8 (mod 10) but 3 ≢ 8. You may cancel a only if it has an inverse.

## Repeated squaring

Computing xᵉ by multiplying by x again and again takes about e multiplications. **Repeated squaring** halves the exponent instead. For e ≥ 1 let h = ⌊e/2⌋. If e is even, then e = 2h and xᵉ = (xʰ)². If e is odd, then e = 2h + 1 and xᵉ = x · (xʰ)². Start from x⁰ = 1 and reduce modulo n after every multiplication. For 3¹³ mod 7 the exponents halve as 13, 6, 3, 1, 0. Working back up:

\`\`\`text
3¹  = 3 · (3⁰)² = 3 · 1² = 3
3³  = 3 · (3¹)² = 3 · 3² = 27 ≡ 6   (mod 7)
3⁶  =     (3³)² ≡ 6²     = 36 ≡ 1   (mod 7)
3¹³ = 3 · (3⁶)² ≡ 3 · 1² = 3        (mod 7)
\`\`\`

Let M(e) be the number of multiplications. Then M(0) = 0, and for e ≥ 1, M(e) = M(⌊e/2⌋) + 1 if e is even and M(⌊e/2⌋) + 2 if e is odd.

**Claim.** If e ≥ 1 has L binary digits, then L ≤ M(e) ≤ 2L, so M(e) = Θ(log₂ e).

**Proof.** Replacing e by ⌊e/2⌋ removes its last binary digit, so exactly L halvings reach 0, where M(0) = 0. Each halving adds 1 or 2, which gives L ≤ M(e) ≤ 2L. Having L digits means \`2^(L − 1)\` ≤ e < \`2^L\`, so L − 1 ≤ log₂ e < L. Hence log₂ e < L ≤ M(e) ≤ 2L ≤ 2 log₂ e + 2. For e ≥ 2 we have log₂ e ≥ 1, so M(e) ≤ 4 log₂ e. The witnesses are 1 and 4 with n₀ = 2. ∎

For e = 13 = 1101 in binary, M(13) = 2 + 1 + 2 + 2 = 7, between 4 and 8. This argument handles the floor directly, which Lesson 11's proof of the Master theorem does not. Python's \`pow(a, e, n)\` is built on the same idea.

## Modular inverses

An integer x is an **inverse of a modulo n** if ax ≡ 1 (mod n).

**Theorem.** a has an inverse modulo n if and only if gcd(a, n) = 1.

**Proof.** (⇐) By Bézout, ax + ny = 1 for some integers x, y, so ax ≡ 1 (mod n). (⇒) If ax ≡ 1, then ax − 1 = ny for some integer y. Any common divisor of a and n divides ax − ny = 1, so gcd(a, n) = 1. ∎

The proof is an algorithm: run extended Euclid on (a, n) and reduce x modulo n. Python also accepts \`pow(a, -1, n)\`.

## Fermat's little theorem

**Theorem.** If p is prime and p ∤ a, then \`a^(p − 1)\` ≡ 1 (mod p).

**Proof.** Consider the map x ↦ ax mod p on S = {1, 2, …, p − 1}. Its values lie in S: if p ∣ ax then, by Euclid's lemma, p ∣ a or p ∣ x, and neither holds. It is injective: ax ≡ ay gives p ∣ a(x − y), so p ∣ (x − y), so x = y. An injection from a finite set to itself is a bijection (Lesson 6), so a · 1, a · 2, …, a · (p − 1) are the elements of S in some order. Multiplying them all:

\`\`\`text
a^(p − 1) · (p − 1)!  ≡  (p − 1)!   (mod p).
\`\`\`

Each factor of (p − 1)! is coprime to p, so (p − 1)! has an inverse modulo p; multiplying both sides by it gives \`a^(p − 1)\` ≡ 1. ∎

## Toy RSA

**Key generation.** Choose distinct primes p and q. Let n = pq and φ = (p − 1)(q − 1). Choose e with gcd(e, φ) = 1, and let d be the inverse of e modulo φ. The **public key** is (n, e); the **private key** is d.

**Encryption and decryption.** A message is an integer m with 0 ≤ m < n. Encrypt with c = mᵉ mod n; decrypt with cᵈ mod n.

**Theorem (correctness).** For every m with 0 ≤ m < n, (mᵉ)ᵈ ≡ m (mod n), so decryption returns m.

**Proof.** ed ≡ 1 (mod φ), so ed = 1 + kφ = 1 + k(p − 1)(q − 1) for some integer k ≥ 0. First work modulo p. If p ∣ m, both \`m^(ed)\` and m are ≡ 0. Otherwise Fermat gives \`m^(p − 1)\` ≡ 1, so

\`\`\`text
m^(ed) = m · (m^(p − 1))^(k(q − 1)) ≡ m · 1 = m   (mod p).
\`\`\`

By the same argument \`m^(ed)\` ≡ m (mod q). So p and q both divide x = \`m^(ed)\` − m. Write x = pt. Then q ∣ pt and q ∤ p (distinct primes), so q ∣ t by Euclid's lemma, and pq ∣ x. Hence \`m^(ed)\` ≡ m (mod n). Since 0 ≤ m < n, reducing modulo n returns exactly m. ∎

Finding the private exponent from (n, e) is known to be as hard as factoring n. Security rests on two beliefs: that factoring n is infeasible when its primes have hundreds of digits, and that there is no easier way to undo the encryption. These numbers are toys: real RSA uses 2048-bit or larger keys with randomised padding, via a vetted library.

## Worked example

Take p = 61, q = 53 and e = 17.

1. n = 61 · 53 = 3233 and φ = 60 · 52 = 3120.
2. gcd(17, 3120) = 1, so e is valid. Extended Euclid:

\`\`\`text
3120 = 183 · 17 + 9
  17 = 1 · 9 + 8
   9 = 1 · 8 + 1
1 = 9 − 8 = 9 − (17 − 9) = 2 · 9 − 17 = 2 · (3120 − 183 · 17) − 17 = 2 · 3120 − 367 · 17
\`\`\`

3. So 17 · (−367) ≡ 1 (mod 3120), and the private exponent is −367 + 3120 = 2753. Check: 17 · 2753 = 46801 = 15 · 3120 + 1.
4. Encrypt m = 65: c = 65¹⁷ mod 3233 = 2790. Decrypt: 2790²⁷⁵³ mod 3233 = 65.

## In code

Because n = 3233 is tiny, you can check the correctness theorem exhaustively for *every* message.

\`\`\`python
from math import gcd

p, q, e = 61, 53, 17
n, phi = p * q, (p - 1) * (q - 1)
d = pow(e, -1, phi)
print(n, phi, gcd(e, phi), d, e * d % phi)
c = pow(65, e, n)
print(c, pow(c, d, n))
print(all(pow(pow(m, e, n), d, n) == m for m in range(n)))
print(pow(3, 100, 7), pow(7, -1, 26), [a for a in range(1, 15) if gcd(a, 15) == 1])
\`\`\`

\`\`\`text
3233 3120 1 2753 1
2790 65
True
4 15 [1, 2, 4, 7, 8, 11, 13, 14]
\`\`\`

## Common mistakes

- **Dividing modulo n.** Cancel a factor only if it is coprime to n.
- **Inverting e modulo n.** The private exponent is the inverse of e modulo φ = (p − 1)(q − 1), not modulo n.
- **Messages too large.** RSA recovers m mod n, so need 0 ≤ m < n.
- **Forgetting the p ∣ m case.** Fermat's theorem needs p ∤ a; the RSA proof handles p ∣ m separately.

## Practice problems

1. Compute 3¹⁰⁰ mod 7 by hand.
2. Find the inverse of 7 modulo 26.
3. Does 6 have an inverse modulo 15? Justify.
4. Toy RSA with p = 5, q = 11, e = 3: find n, φ and the private exponent, then encrypt m = 9 and check decryption.

## Solutions

1. 3⁶ ≡ 1 (mod 7) by Fermat (or by direct computation), and 100 = 6 · 16 + 4, so 3¹⁰⁰ ≡ 3⁴ = 81 = 11 · 7 + 4 ≡ 4.
2. 26 = 3 · 7 + 5, 7 = 1 · 5 + 2, 5 = 2 · 2 + 1. Back-substituting: 1 = 5 − 2 · 2 = 5 − 2(7 − 5) = 3 · 5 − 2 · 7 = 3(26 − 3 · 7) − 2 · 7 = 3 · 26 − 11 · 7. So the inverse is −11 ≡ 15. Check: 7 · 15 = 105 = 4 · 26 + 1.
3. No: gcd(6, 15) = 3 ≠ 1. Indeed 6x mod 15 is always a multiple of 3, never 1.
4. n = 55 and φ = 4 · 10 = 40. The inverse of 3 modulo 40 is 27, since 3 · 27 = 81 = 2 · 40 + 1. Encrypt: 9³ = 729 = 13 · 55 + 14, so c = 14. Decrypt: 14²⁷ mod 55 = 9.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "How many 5-card hands from a standard 52-card deck contain exactly 2 hearts?",
            options: [
              "C(13, 2) · C(39, 3) = 712,842",
              "C(13, 2) · C(50, 3) = 1,528,800",
              "C(39, 3) = 9,139",
              "C(13, 2) + C(39, 3) = 9,217",
            ],
            answer: 0,
            feedback: [
              "Correct: choose the 2 hearts from 13 and the other 3 cards from the 39 non-hearts, then multiply.",
              "The other three cards must not be hearts, so choose them from 39, not from the 50 remaining cards.",
              "This chooses the non-hearts but forgets to choose which 2 hearts appear.",
              "The two choices are made in sequence, so the product rule multiplies them.",
            ],
            explain: "Exactly 2 hearts: C(13, 2) = 78 ways for the hearts and C(39, 3) = 9139 for the rest, so 78 · 9139 = 712,842.",
          },
          {
            type: "fill",
            prompt: "How many integers from 1 to 600 are divisible by 4 or by 6? ____ (Give a whole number.)",
            accept: ["200"],
            explain: "Multiples of 4: 150. Multiples of 6: 100. Both means multiples of lcm(4, 6) = 12: 50. So 150 + 100 − 50 = 200.",
          },
          {
            type: "multi",
            prompt: "Select every true statement (n ≥ 1 and 0 ≤ k ≤ n).",
            options: [
              "C(n, k) = C(n, n − k)",
              "C(n, 0) + C(n, 1) + … + C(n, n) = 2ⁿ",
              "C(n, k) = P(n, k) · k!",
              "C(10, 3) = 120",
              "The coefficient of x⁴ in (1 + x)⁶ is 20",
            ],
            answers: [0, 1, 3],
            feedback: [
              "True: choosing k to take is the same as choosing n − k to leave.",
              "True: set x = y = 1 in the binomial theorem; both sides count all subsets.",
              "False: each k-subset gives k! orderings, so C(n, k) = P(n, k)/k!.",
              "True: 10 · 9 · 8/6 = 120.",
              "False: the coefficient is C(6, 4) = 15; 20 is C(6, 3).",
            ],
            explain: "Use the bijection between k-subsets and their complements, the binomial theorem at x = y = 1, and C(n, k) = P(n, k)/k!.",
          },
          {
            type: "scenario",
            scenario: "A cache stores 10,000 keys in 4,096 buckets. You know nothing about the hash function.",
            prompt: "What is the largest k for which you can guarantee that some bucket holds at least k keys?",
            options: ["4", "1", "3", "2"],
            answer: 2,
            feedback: [
              "Spreading the keys as evenly as possible gives at most 3 per bucket, so 4 is not guaranteed.",
              "Some bucket certainly holds more than one key, since 10,000 > 4,096.",
              "Correct: ⌈10000/4096⌉ = ⌈2.44…⌉ = 3. If every bucket held at most 2, there would be at most 8,192 keys.",
              "2 is guaranteed, but 3 is guaranteed as well, and the question asks for the largest.",
            ],
            explain: "Generalised pigeonhole: with N keys in b buckets, some bucket holds at least ⌈N/b⌉ = ⌈10000/4096⌉ = 3 keys, and an even spread shows 4 cannot be guaranteed.",
          },
          {
            type: "fill",
            prompt: "Use Euclid's algorithm: gcd(391, 299) = ____ (Give a whole number.)",
            accept: ["23"],
            explain: "391 = 1 · 299 + 92; 299 = 3 · 92 + 23; 92 = 4 · 23 + 0. So the gcd is 23.",
          },
          {
            type: "single",
            prompt: "What is the inverse of 5 modulo 12?",
            options: ["7", "11", "It has no inverse", "5"],
            answer: 3,
            feedback: [
              "7 is the additive inverse: 5 + 7 ≡ 0. The multiplicative inverse needs 5x ≡ 1.",
              "5 · 11 = 55 ≡ 7 (mod 12), not 1.",
              "gcd(5, 12) = 1, so an inverse exists.",
              "Correct: 5 · 5 = 25 = 2 · 12 + 1.",
            ],
            explain: "Since gcd(5, 12) = 1 an inverse exists; checking 5x mod 12 gives 5 · 5 = 25 ≡ 1.",
          },
          {
            type: "order",
            prompt: "Put the steps of toy RSA key generation and use in order.",
            items: [
              "Choose distinct primes p and q",
              "Compute n = pq and φ = (p − 1)(q − 1)",
              "Choose e with gcd(e, φ) = 1",
              "Compute the private exponent as the inverse of e modulo φ",
              "Publish (n, e) and encrypt messages 0 ≤ m < n as mᵉ mod n",
            ],
            explain: "The primes determine n and φ; e must be invertible modulo φ; its inverse is the private exponent; only then can the public key be used.",
          },
          {
            type: "debug",
            prompt: "This key generator produces keys that fail to decrypt. Click the faulty line.",
            language: "python",
            code: `def keygen(p, q, e):
    n = p * q
    phi = (p - 1) * (q - 1)
    d = pow(e, -1, n)
    return n, d`,
            answerLine: 4,
            fix: "    d = pow(e, -1, phi)",
            explain: "The correctness proof needs ed ≡ 1 (mod φ), so the inverse must be taken modulo phi, not modulo n.",
          },
        ],
      },
    },
    {
      id: "graph-theory",
      title: "Graph theory",
      summary: "Degrees and the handshake lemma, trees and Euler trails, bipartite graphs, colouring and Euler's formula for planar graphs.",
      lessons: [
        {
          id: "graphs-and-handshake-lemma",
          title: "Graphs, degrees and the handshake lemma",
          objectives: [
            "Use the vocabulary of graphs: vertices, edges, degree, walk, path, cycle, component",
            "Prove the handshake lemma by double counting and apply its corollary",
            "Rule out impossible degree sequences with the handshake lemma and adjacency arguments",
          ],
          keyTerms: [
            {
              term: "Degree",
              definition: "The number of edges incident to a vertex.",
            },
            {
              term: "Handshake lemma",
              definition: "The degrees of a graph sum to twice the number of edges.",
            },
            {
              term: "Connected component",
              definition: "An equivalence class of the relation 'joined by a walk'.",
            },
            {
              term: "Adjacency matrix",
              definition: "The n × n matrix with entry 1 where two vertices are adjacent and 0 elsewhere.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Degrees from an edge list",
            language: "python",
            code: `edges = [(1, 2), (2, 3), (3, 1), (3, 4), (4, 5)]
deg = {}
for u, v in edges:
    deg[u] = deg.get(u, 0) + 1
    deg[v] = deg.get(v, 0) + 1
odd = [v for v in sorted(deg) if deg[v] % 2 == 1]
print(sum(deg.values()), odd)`,
            prompt: "Predict the exact output.",
            accept: ["10 [3, 5]"],
            explain: "Degrees: 1 → 2, 2 → 2, 3 → 3, 4 → 2, 5 → 1. The sum is 10 = 2 · 5 edges, and the odd-degree vertices are 3 and 5: an even number of them, as the handshake lemma's corollary requires.",
          },
          check: [
            {
              type: "single",
              prompt: "A graph has 12 edges. What is the sum of the degrees of its vertices?",
              options: ["24", "12", "6", "144"],
              answer: 0,
              feedback: [
                "Correct: each edge contributes 1 to the degree of each of its two endpoints, so the sum is 2 · 12.",
                "Each edge is counted at both ends, not once.",
                "That halves the edge count instead of doubling it.",
                "Degrees add; they do not multiply edges by edges.",
              ],
              explain: "The handshake lemma: Σ deg(v) = 2|E| = 24.",
            },
            {
              type: "scenario",
              scenario: "A design calls for 9 servers, each linked directly to exactly 5 of the others.",
              prompt: "What can you conclude?",
              options: [
                "It exists as a subgraph of K₉",
                "No such network exists",
                "It exists with 45 links",
                "It exists with 22 links and one spare port",
              ],
              answer: 1,
              feedback: [
                "Being inside K₉ does not help: no graph at all has an odd degree sum.",
                "Correct: the degree sum would be 9 · 5 = 45, which is odd, but it must equal twice the number of links.",
                "45 is the degree sum, not the number of edges, and an odd degree sum is impossible.",
                "Every server needs exactly 5 links; a spare port would change a degree.",
              ],
              explain: "Nine vertices of odd degree would be an odd number of odd-degree vertices, which the handshake lemma forbids.",
            },
          ],
          takeaways: [
            "Σ deg(v) = 2|E|, proved by counting vertex–edge incidences two ways.",
            "Every graph has an even number of odd-degree vertices.",
            "An even degree sum is necessary but not sufficient for a degree sequence to occur.",
          ],
          body: `**Builds on:** Lesson 5 (sets, subsets), Lesson 7 (equivalence relations), Lesson 12 (C(n, k), double counting), Lesson 13 (pigeonhole principle).

Networks, dependency trees, road maps, social graphs and state machines are all graphs. [Algorithms and Data Structures](#/course/algorithms-data-structures) shows how to store graphs and search them with BFS, DFS and Dijkstra's algorithm. This module proves things *about* graphs, starting with the most useful counting fact in the subject.

## Definitions

A **(simple) graph** G = (V, E) is a finite set V of **vertices** and a set E of **edges**, each edge a 2-element subset {u, v} of V, written uv. So there are no loops (an edge from a vertex to itself) and no repeated edges. If uv ∈ E, then u and v are **adjacent** and the edge is **incident** to both.

- The **degree** deg(v) is the number of edges incident to v.
- A **walk** is a sequence of vertices v₀, v₁, …, vₖ with each vᵢvᵢ₊₁ an edge; its **length** is k. A **path** is a walk with no repeated vertex. A **cycle** is a walk of length at least 3 that returns to its start and repeats no other vertex.
- G is **connected** if every two vertices are joined by a walk. "u and v are joined by a walk" is an equivalence relation on V (reverse a walk for symmetry, join two walks for transitivity), and its classes are the **connected components**.

Standard examples: the **complete graph** Kₙ (all C(n, 2) possible edges), the **cycle** Cₙ, and the **path** Pₙ on n vertices. A simple graph on n vertices has at most C(n, 2) = n(n − 1)/2 edges.

## The handshake lemma

**Theorem.** In every graph, Σᵥ deg(v) = 2|E|.

**Proof (double counting).** Count the pairs (v, e) where v is a vertex and e an edge incident to v. Grouping by vertex, vertex v appears in deg(v) pairs, so the total is Σᵥ deg(v). Grouping by edge, each edge has exactly two endpoints, so the total is 2|E|. ∎

**Corollary.** Every graph has an even number of vertices of odd degree.

**Proof.** Split the degree sum into the odd-degree and even-degree vertices. The total 2|E| and the even part are even, so the odd part is even. A sum of odd numbers is even only when it has an even number of terms. ∎

A sequence of non-negative integers that is the degree sequence of some simple graph is called **graphical**. An even sum is necessary but not sufficient: (3, 3, 3, 1) has sum 10, yet each of the three vertices of degree 3 would have to be adjacent to all three other vertices, giving the last vertex degree 3, not 1.

## Worked example

**(i)** Can 7 people each shake hands with exactly 3 of the others?

Model people as vertices and handshakes as edges. The degree sum would be 7 · 3 = 21, which is odd, but the handshake lemma says it equals 2|E|. So it is impossible.

**(ii)** Prove that every graph with n ≥ 2 vertices has two vertices of the same degree.

1. Each degree lies in {0, 1, …, n − 1}: n possible values for n vertices, so pigeonhole alone does not finish the proof.
2. The values 0 and n − 1 cannot both occur: a vertex of degree n − 1 is adjacent to every other vertex, so no vertex has degree 0.
3. So the n degrees take at most n − 1 distinct values, and by the pigeonhole principle two vertices share a degree. ∎

## In code

An adjacency list (a dict of sets) is the natural Python representation. With only 4 vertices there are 2⁶ = 64 graphs, so the handshake lemma can be checked on all of them. The **adjacency matrix** A has aᵢⱼ = 1 when ij is an edge; NumPy makes a useful fact visible (skip it if you have not met matrix multiplication). By the definition of the matrix product, entry (i, j) of A² is the sum of aᵢₖaₖⱼ over all k. Each term is 1 exactly when i, k, j is a walk, so the entry counts walks of length 2 from i to j. A walk i, k, i exists for each neighbour k of i, so the diagonal holds the degrees.

In the same way, entry (i, i) of A³ counts closed walks of length 3 from i. With no loops, such a walk visits three different vertices, so it goes round a triangle. Each triangle gives 6 of them (3 starts, 2 directions), so the trace of A³, the sum of its diagonal, is 6 times the number of triangles.

\`\`\`python
from itertools import combinations
import numpy as np

V = range(4)
pairs = list(combinations(V, 2))
ok = True
for mask in range(2 ** len(pairs)):
    E = [pairs[i] for i in range(len(pairs)) if mask >> i & 1]
    deg = [sum(v in e for e in E) for v in V]
    ok &= sum(deg) == 2 * len(E) and sum(d % 2 for d in deg) % 2 == 0
print("all 64 graphs on 4 vertices satisfy the lemma:", ok)

edges = [(0, 1), (0, 2), (1, 2), (2, 3), (3, 4), (2, 4)]
A = np.zeros((5, 5), dtype=int)
for u, v in edges:
    A[u, v] = A[v, u] = 1
print(A)
print("degrees:", np.diag(A @ A), "triangles:", np.trace(A @ A @ A) // 6)
\`\`\`

\`\`\`text
all 64 graphs on 4 vertices satisfy the lemma: True
[[0 1 1 0 0]
 [1 0 1 0 0]
 [1 1 0 1 1]
 [0 0 1 0 1]
 [0 0 1 1 0]]
degrees: [2 2 4 2 2] triangles: 2
\`\`\`

## Common mistakes

- **Counting each edge once in the degree sum.** Each edge adds 1 to the degree of *both* endpoints.
- **Taking an even degree sum as proof that a graph exists.** (3, 3, 3, 1) has an even sum but no simple graph.
- **Confusing walks and paths.** A walk may repeat vertices; a path may not.
- **Forgetting the simple-graph assumptions.** The bound C(n, 2) on the number of edges needs no loops and no repeated edges.

## Practice problems

1. How many edges does K₆ have, and what is the degree of each vertex?
2. A graph has degree sequence (4, 3, 3, 2, 2). How many edges does it have?
3. Is there a simple graph with degree sequence (3, 3, 3, 3, 3)? With (4, 4, 4, 4, 4)?
4. A graph has 10 edges, 3 vertices of degree 4, and every other vertex has degree 2. How many vertices does it have?

## Solutions

1. C(6, 2) = 15 edges; each vertex is adjacent to the 5 others, so has degree 5. Check: 6 · 5 = 30 = 2 · 15.
2. The degree sum is 14, so |E| = 14/2 = 7.
3. (3, 3, 3, 3, 3): the sum 15 is odd, so no. (4, 4, 4, 4, 4): yes, K₅ is 4-regular.
4. Let k be the number of vertices of degree 2. Then 3 · 4 + 2k = 2 · 10 = 20, so k = 4, and there are 3 + 4 = 7 vertices.`,
        },
        {
          id: "trees-and-euler-trails",
          title: "Trees and Euler trails",
          objectives: [
            "Prove that every tree with n vertices has n − 1 edges",
            "State and prove Euler's theorem on Euler circuits and trails",
            "Find an Euler trail or explain why none exists",
          ],
          keyTerms: [
            {
              term: "Tree",
              definition: "A connected graph with no cycles.",
            },
            {
              term: "Leaf",
              definition: "A vertex of degree 1.",
            },
            {
              term: "Euler circuit",
              definition: "A closed walk using every edge exactly once.",
            },
            {
              term: "Spanning tree",
              definition: "A tree that contains every vertex of a connected graph and only edges of that graph.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Trees and Euler walks",
            prompt: `Vertices are \`0, 1, …, n - 1\` and \`edges\` is a list of pairs (repeated edges are allowed for the Euler part). Write:

- \`connected(n, edges)\`: \`True\` when every vertex can be reached from vertex 0 (for n ≥ 1);
- \`is_tree(n, edges)\`: \`True\` when the graph is connected and has exactly n − 1 edges;
- \`euler_kind(n, edges)\`: for a connected graph with at least one edge, return \`"circuit"\` if every degree is even, \`"trail"\` if exactly two degrees are odd, and \`"none"\` otherwise.`,
            starter: `def connected(n, edges):
    return True

def is_tree(n, edges):
    return len(edges) == n - 1

def euler_kind(n, edges):
    return "circuit"
`,
            solution: `def connected(n, edges):
    adj = {v: [] for v in range(n)}
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen, stack = {0}, [0]
    while stack:
        u = stack.pop()
        for w in adj[u]:
            if w not in seen:
                seen.add(w)
                stack.append(w)
    return len(seen) == n

def is_tree(n, edges):
    return len(edges) == n - 1 and connected(n, edges)

def euler_kind(n, edges):
    deg = [0] * n
    for u, v in edges:
        deg[u] += 1
        deg[v] += 1
    odd = sum(d % 2 for d in deg)
    return {0: "circuit", 2: "trail"}.get(odd, "none")
`,
            tests: [
              {
                name: "a path is a tree",
                check: "is_tree(4, [(0, 1), (1, 2), (2, 3)])",
              },
              {
                name: "triangle plus isolated vertex is not a tree",
                check: "not is_tree(4, [(0, 1), (1, 2), (2, 0)])",
              },
              {
                name: "a cycle has an Euler circuit",
                check: "euler_kind(5, [(i, (i + 1) % 5) for i in range(5)]) == 'circuit'",
              },
              {
                name: "three triangles in a row have a trail",
                check: "euler_kind(5, [(0, 1), (0, 2), (1, 2), (1, 3), (2, 3), (2, 4), (3, 4)]) == 'trail'",
              },
              {
                name: "Königsberg has none",
                check: "euler_kind(4, [(0, 1), (0, 1), (0, 2), (0, 2), (0, 3), (1, 3), (2, 3)]) == 'none'",
              },
              {
                name: "disconnected graph detected",
                check: "not connected(4, [(0, 1), (2, 3)])",
              },
              {
                name: "edge order and direction do not matter",
                check: "connected(4, [(2, 3), (1, 2), (1, 0)])",
              },
            ],
            hints: [
              "Build an adjacency list and run a depth-first search from vertex 0 with a stack.",
              "For euler_kind, count the vertices whose degree is odd.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "How many edges does a tree with 30 vertices have? ____ (Give a whole number.)",
              accept: ["29"],
              explain: "A tree with n vertices has n − 1 edges, so 29.",
            },
            {
              type: "single",
              prompt: "A connected graph has degree sequence (3, 3, 2, 2, 2). What can you say about Euler walks?",
              options: [
                "It has neither",
                "It has both an Euler circuit and a separate trail",
                "It has an Euler trail but no Euler circuit",
                "It has an Euler circuit",
              ],
              answer: 2,
              feedback: [
                "Exactly two odd vertices is precisely the condition for an Euler trail.",
                "A circuit would need all degrees even, so this cannot happen here.",
                "Correct: exactly two vertices have odd degree, so an Euler trail runs between them, and no circuit exists.",
                "A circuit needs every degree even, but two degrees are 3.",
              ],
              explain: "Euler's theorem: zero odd vertices gives a circuit, exactly two gives a trail between them, and any other number gives neither.",
            },
          ],
          takeaways: [
            "Every tree with at least 2 vertices has a leaf, so induction shows a tree has n − 1 edges.",
            "A connected graph has an Euler circuit exactly when all degrees are even, and an Euler trail exactly when 0 or 2 are odd.",
            "Hierholzer's algorithm turns the proof into a linear-time procedure.",
          ],
          body: `**Builds on:** Lesson 16 (graphs, degree, walks, paths, cycles, connectivity, the handshake lemma), Lesson 8 (induction), Lesson 9 (strong induction).

Trees model file systems, parse trees and network backbones. This lesson proves the key counting fact about trees, then answers the oldest question in graph theory: when can you traverse every edge exactly once?

## Trees

A **tree** is a connected graph with no cycles. A **leaf** is a vertex of degree 1. A graph with no cycles, connected or not, is a **forest**; its components are trees.

**Lemma.** Every tree with at least 2 vertices has at least two leaves.

**Proof.** Take a path P = v₀v₁…vₖ of maximum length in the tree; k ≥ 1 because the tree is connected and has an edge. Suppose v₀ had a neighbour w other than v₁. If w lies on P, say w = vᵢ with i ≥ 2, then v₀v₁…vᵢv₀ is a cycle, which a tree cannot contain. If w is not on P, then wv₀v₁…vₖ is a longer path, contradicting maximality. So deg(v₀) = 1, and by the same argument deg(vₖ) = 1. ∎

**Theorem.** A tree with n vertices has exactly n − 1 edges.

**Proof.** Induction on n. Base case n = 1: one vertex, no edges. Step: let T be a tree with k + 1 ≥ 2 vertices. By the lemma T has a leaf v. Removing v and its single edge leaves a graph T′ with k vertices. T′ has no cycles (deleting cannot create one) and is connected: a path in T between two vertices of T′ cannot pass through v, because an internal vertex of a path has degree at least 2. So T′ is a tree, and by the IH it has k − 1 edges. Hence T has (k − 1) + 1 = k edges. ∎

Similarly, a forest with n vertices and c components has n − c edges, and a tree has exactly one path between any two vertices. Every connected graph contains a **spanning tree**: while a cycle remains, delete one of its edges, which keeps the graph connected.

## Euler trails and circuits

An **Euler trail** is a walk using every edge exactly once; an **Euler circuit** is one that ends where it started. In 1736 Euler showed, by a degree argument, that the seven bridges of Königsberg admit no such walk.

**Theorem (Euler).** Let G be a connected graph with at least one edge.

1. G has an Euler circuit if and only if every vertex has even degree.
2. G has an Euler trail that is not a circuit if and only if exactly two vertices have odd degree, and then the trail starts at one and ends at the other.

**Proof of necessity.** Walk along the circuit. Each time it passes through a vertex it uses one edge in and one edge out, and the start vertex's first and last edges pair up as well. So every degree is even. For a trail from u to w ≠ u, add a temporary edge wu to make a circuit: then every degree is even, so in G only u and w are odd.

**Proof of sufficiency for circuits.** Strong induction on the number of edges m. Start at any vertex s and walk, never reusing an edge, until you are stuck. You can only get stuck at s: whenever you enter any other vertex you have used an odd number of its edges, and its degree is even, so an unused edge remains. This gives a closed trail C. Delete the edges of C. Every vertex loses an even number of edges, so all degrees stay even. Each component of what remains that has edges has fewer than m edges, so by the strong IH it has an Euler circuit; it also shares a vertex with C, because G was connected. Splice each such circuit into C at a shared vertex. The result uses every edge once. ∎ (Part 2: add an edge, possibly parallel, between the two odd vertices, apply part 1, and delete that edge from the circuit.)

This is **Hierholzer's algorithm**, which runs in linear time.

## Worked example

Let G have vertices 1 to 5 and edges 12, 13, 23, 24, 34, 35, 45: three triangles in a row. Does G have an Euler trail?

1. *Degrees.* deg(1) = 2, deg(2) = 3, deg(3) = 4, deg(4) = 3, deg(5) = 2. Check: 2 + 3 + 4 + 3 + 2 = 14 = 2 · 7.
2. *Apply the theorem.* G is connected with exactly two odd vertices, 2 and 4: an Euler trail runs from 2 to 4, and there is no Euler circuit.
3. *Find one.* 2 → 1 → 3 → 2 → 4 → 3 → 5 → 4 uses all 7 edges once each.

## In code

Hierholzer's algorithm with a stack; the check confirms each edge is used once.

\`\`\`python
from collections import defaultdict

def euler_walk(edges, start):
    adj = defaultdict(list)
    for i, (u, v) in enumerate(edges):
        adj[u].append((v, i))
        adj[v].append((u, i))
    used, stack, walk = set(), [start], []
    while stack:
        v = stack[-1]
        while adj[v] and adj[v][-1][1] in used:
            adj[v].pop()
        if adj[v]:
            w, i = adj[v].pop()
            used.add(i)
            stack.append(w)
        else:
            walk.append(stack.pop())
    return walk[::-1]

G = [(1, 2), (1, 3), (2, 3), (2, 4), (3, 4), (3, 5), (4, 5)]
walk = euler_walk(G, 2)
steps = {frozenset(p) for p in zip(walk, walk[1:])}
print(walk, len(walk) - 1 == len(G) and steps == {frozenset(e) for e in G})

konigsberg = ["AB", "AB", "AC", "AC", "AD", "BD", "CD"]
deg = {x: sum(e.count(x) for e in konigsberg) for x in "ABCD"}
print(deg, "odd vertices:", sum(d % 2 for d in deg.values()))
\`\`\`

\`\`\`text
[2, 4, 5, 3, 2, 1, 3, 4] True
{'A': 5, 'B': 3, 'C': 3, 'D': 3} odd vertices: 4
\`\`\`

Königsberg has four odd vertices, so no Euler trail exists (it is a multigraph, and the proof carries over).

## Common mistakes

- **Forgetting connectivity.** Two disjoint triangles have all degrees even but no Euler circuit.
- **Assuming n − 1 edges makes a tree.** It must also be connected (or acyclic): a triangle plus an isolated vertex has 4 vertices and 3 edges.
- **Confusing Euler with Hamilton.** A Hamiltonian path visits every *vertex* once, a much harder problem: it is NP-complete, and no simple degree condition is known that is both necessary and sufficient.

## Practice problems

1. How many edges does a tree with 20 vertices have? What is the sum of its degrees?
2. For which n ≥ 3 does Kₙ have an Euler circuit?
3. A connected graph has degree sequence (4, 4, 3, 3, 2, 2). Does it have an Euler circuit, an Euler trail, or neither?

## Solutions

1. 19 edges; by the handshake lemma the degree sum is 2 · 19 = 38.
2. Each degree is n − 1, even exactly when n is odd, and Kₙ is connected: odd n.
3. Exactly two vertices have odd degree, so it has an Euler trail (between those two vertices) but no Euler circuit.`,
        },
        {
          id: "bipartite-colouring-planarity",
          title: "Bipartite graphs, colouring and planarity",
          objectives: [
            "Prove that a graph is bipartite exactly when it has no odd cycle",
            "Bound the chromatic number with greedy colouring and cliques",
            "Prove Euler's formula V − E + F = 2 and use it to show K₅ and K₃,₃ are not planar",
          ],
          keyTerms: [
            {
              term: "Bipartite graph",
              definition: "A graph whose vertices split into two sets with every edge between the sets.",
            },
            {
              term: "Chromatic number",
              definition: "χ(G), the least number of colours in a proper colouring.",
            },
            {
              term: "Planar graph",
              definition: "A graph that can be drawn in the plane without crossing edges.",
            },
            {
              term: "Euler's formula",
              definition: "V − E + F = 2 for a connected planar graph drawn in the plane.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Bipartite or not?",
            prompt: "Classify each graph.",
            categories: ["Bipartite", "Not bipartite"],
            items: [
              {
                text: "The cycle C₈",
                category: "Bipartite",
              },
              {
                text: "The cycle C₇",
                category: "Not bipartite",
              },
              {
                text: "K₃,₃",
                category: "Bipartite",
              },
              {
                text: "K₄",
                category: "Not bipartite",
              },
              {
                text: "Any tree",
                category: "Bipartite",
              },
              {
                text: "The cube graph: vertices are 3-bit strings, edges join strings differing in one bit",
                category: "Bipartite",
              },
              {
                text: "The Petersen graph, which contains 5-cycles",
                category: "Not bipartite",
              },
              {
                text: "A graph with no triangle but containing a 5-cycle",
                category: "Not bipartite",
              },
            ],
            explain: "A graph is bipartite exactly when it has no odd cycle. Even cycles, trees and K₃,₃ have none. The cube is bipartite by parity of the number of 1s. C₇, K₄ (triangles) and any graph with a 5-cycle are not.",
          },
          check: [
            {
              type: "single",
              prompt: "A connected planar graph is drawn with 8 vertices and 12 edges. How many faces does the drawing have, counting the outer face?",
              options: ["4", "22", "18", "6"],
              answer: 3,
              feedback: [
                "That is E − V, forgetting the 2 in Euler's formula.",
                "That adds everything; rearrange V − E + F = 2 for F.",
                "That uses V + E − 2; the vertex count enters with a minus sign.",
                "Correct: F = 2 − V + E = 2 − 8 + 12 = 6 (the cube graph is an example).",
              ],
              explain: "Euler's formula V − E + F = 2 gives F = 2 − 8 + 12 = 6.",
            },
            {
              type: "single",
              prompt: "Which graph is bipartite?",
              options: ["C₈", "C₉", "K₄", "The Petersen graph"],
              answer: 0,
              feedback: [
                "Correct: an even cycle alternates two colours all the way round.",
                "C₉ is an odd cycle, so it cannot be 2-coloured.",
                "K₄ contains triangles, which are odd cycles.",
                "The Petersen graph contains 5-cycles, which are odd.",
              ],
              explain: "Bipartite means no odd cycle; C₈ is an even cycle and the others contain odd cycles.",
            },
          ],
          takeaways: [
            "Bipartite ⇔ no odd cycle; colouring by parity of distance from a root proves it and BFS computes it.",
            "Greedy colouring uses at most Δ + 1 colours; a clique gives a lower bound.",
            "V − E + F = 2 for connected planar graphs, so simple planar graphs with V ≥ 3 have E ≤ 3V − 6; K₅ and K₃,₃ are not planar.",
          ],
          body: `**Builds on:** Lesson 16 (walks, cycles, degrees, the handshake lemma), Lesson 17 (trees have n − 1 edges, spanning trees), Lesson 9 (strong induction), Lesson 8 (induction).

Exam timetables, radio frequencies and circuit layouts are graph problems. This lesson proves when two colours suffice, bounds greedy colouring, and proves Euler's formula for planar graphs.

## Bipartite graphs

G is **bipartite** if V splits into sets X and Y with every edge joining X to Y. Even cycles and the complete bipartite graph Kₘ,ₙ (each of m vertices joined to each of n others) are bipartite; a triangle is not.

**Lemma.** A closed walk of odd length contains a cycle of odd length.

**Proof.** Strong induction on the length L. If the walk repeats no vertex except its start, it is a cycle of length L (L ≥ 3 in a simple graph). Otherwise some vertex x repeats, and the walk splits at x into two shorter closed walks whose lengths add to L. One of them has odd length, and by the IH it contains an odd cycle. ∎

**Theorem.** A graph is bipartite if and only if it has no cycle of odd length.

**Proof.** (⇒) Walking along a cycle switches between X and Y at every edge, so returning to the start takes an even number of steps. (⇐) It suffices to treat each connected component, so let G be connected and fix a vertex r. Let dist(v) be the length of a shortest walk from r to v, put v in X if dist(v) is even and in Y if it is odd. Suppose some edge uv had both ends on the same side. For adjacent vertices, dist values differ by at most 1, so same parity means dist(u) = dist(v) = k. A shortest walk from r to u, the edge uv, and a shortest walk from v back to r form a closed walk of length 2k + 1, which is odd. By the lemma, G has an odd cycle, a contradiction. ∎

Breadth-first search computes these distances (see [Algorithms and Data Structures](#/course/algorithms-data-structures)), so the proof is an algorithm: colour by BFS distance parity, then check every edge.

## Colouring

A **proper k-colouring** assigns one of k colours to each vertex so that adjacent vertices get different colours. The **chromatic number** χ(G) is the least such k. A graph with an edge is bipartite exactly when χ(G) = 2; C₅ needs 3 colours and Kₙ needs n.

**Greedy colouring.** Take the vertices in any order and give each the smallest colour not used by its already-coloured neighbours. If Δ is the maximum degree, each vertex has at most Δ neighbours, which block at most Δ colours, so one of the colours 1, …, Δ + 1 is free. Hence χ(G) ≤ Δ + 1. Greedy can waste colours; computing χ(G) exactly is NP-hard.

## Planar graphs and Euler's formula

A graph is **planar** if it can be drawn with no edges crossing. A planar drawing divides the plane into **faces**, including the unbounded outer face.

**Theorem (Euler's formula).** For a connected planar graph drawn with V vertices, E edges and F faces, V − E + F = 2.

**Proof.** Induction on E for a fixed V. Base case: the smallest connected graph on V vertices is a tree, with E = V − 1 (Lesson 17) and one face (no cycle, so nothing is enclosed), so V − (V − 1) + 1 = 2. Step: if a connected graph is not a tree, it has a cycle. Remove one edge e of that cycle. The graph stays connected, and the two faces on either side of e merge into one, because the cycle separates the plane into an inside and an outside. So E and F each drop by 1, V − E + F is unchanged, and by the IH it equals 2. ∎

The step uses the **Jordan curve theorem** (a simple closed curve separates the plane into inside and outside), assumed here without proof.

**Corollary.** A simple planar graph with V ≥ 3 vertices has E ≤ 3V − 6.

**Proof.** First let G be connected. Walk once round the boundary of each face and call the number of steps the **length** of the face. An edge with different faces on its two sides is walked once for each; an edge with the same face on both sides, such as any edge of a tree, is walked twice for that face. So every edge is counted exactly twice, and the lengths add up to 2E.

Each length is at least 3. Length 1 would need a loop. Length 2 would need two parallel edges, or a single edge walked out and back, and then G would be just that edge with V = 2. A simple connected graph with V ≥ 3 has none of these. So 3F ≤ 2E. Substituting F = 2 − V + E gives 3(2 − V + E) ≤ 2E, that is E ≤ 3V − 6.

If G is not connected, some face touches two components. Draw an edge across it between them: nothing crosses and the graph stays simple. Repeat until the graph is connected. The result has the same V and more edges, and it satisfies the bound, so G does too. ∎

**K₅ is not planar:** V = 5, E = 10, but 3V − 6 = 9. For **K₃,₃**, every step of a walk switches sides, so a closed walk has even length. Each face length is therefore even and at least 3, so at least 4. If K₃,₃ were planar, 4F ≤ 2E with F = 2 − V + E would give E ≤ 2V − 4 = 8, but E = 9. The **four colour theorem** (χ ≤ 4 for planar graphs) needed a computer-assisted proof and is not proved here.

## Worked example

An exam office has six exams A to F. Pairs sharing a student: AB, AC, BC, BD, CE, DE, DF, EF. How many time slots are needed?

1. *Lower bound.* Triangle ABC gives χ ≥ 3.
2. *Greedy in order A–F.* A, B, C get 1, 2, 3; D (next to B) gets 1; E (next to C and D) gets 2; F (next to D and E) gets 3.
3. *Check.* Every conflict pair differs, so χ = 3.

## In code

\`\`\`python
from collections import deque

def two_colour(n, edges):
    adj = {v: [] for v in range(n)}
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    side = {}
    for r in range(n):
        if r in side:
            continue
        side[r] = 0
        queue = deque([r])
        while queue:
            u = queue.popleft()
            for w in adj[u]:
                if w not in side:
                    side[w] = 1 - side[u]
                    queue.append(w)
    ok = all(side[u] != side[v] for u, v in edges)
    return [side[v] for v in range(n)] if ok else None

cycle = lambda k: [(i, (i + 1) % k) for i in range(k)]
print(two_colour(6, cycle(6)), two_colour(5, cycle(5)))

exams = {"A": "BC", "B": "ACD", "C": "ABE", "D": "BEF", "E": "CDF", "F": "DE"}
colour = {}
for x in "ABCDEF":
    colour[x] = min(c for c in range(1, 7) if all(colour.get(y) != c for y in exams[x]))
print(colour)
for name, V, E, F in [("cube", 8, 12, 6), ("K4", 4, 6, 4), ("tree", 7, 6, 1)]:
    print(name, V - E + F)
\`\`\`

\`\`\`text
[0, 1, 0, 1, 0, 1] None
{'A': 1, 'B': 2, 'C': 3, 'D': 1, 'E': 2, 'F': 3}
cube 2
K4 2
tree 2
\`\`\`

## Common mistakes

- **Treating "no triangle" as bipartite.** C₅ has no triangle but is not bipartite; any odd cycle blocks two-colouring.
- **Applying E ≤ 3V − 6 backwards.** A graph with E ≤ 3V − 6 need not be planar (K₃,₃ has 9 ≤ 12). The inequality only rules graphs out.

## Practice problems

1. A connected planar graph has 10 vertices and 15 edges. How many faces does any planar drawing have?
2. Prove that K₆ is not planar.
3. Prove that every tree is bipartite, and that every tree with at least 2 vertices has χ = 2.

## Solutions

1. F = 2 − V + E = 2 − 10 + 15 = 7.
2. K₆ has V = 6 and E = C(6, 2) = 15, but a simple planar graph with V ≥ 3 vertices has E ≤ 3V − 6 = 3 · 6 − 6 = 12, and 15 > 12.
3. A tree has no cycles, so no odd cycle, so it is bipartite. With at least 2 vertices it has an edge, so χ = 2.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "A graph has degree sequence (5, 4, 4, 3, 3, 3, 2). How many edges does it have? ____ (Give a whole number.)",
            accept: ["12"],
            explain: "The degree sum is 24, and by the handshake lemma |E| = 24/2 = 12.",
          },
          {
            type: "multi",
            prompt: "Select every graph that has an Euler circuit.",
            options: ["K₄", "C₁₀", "K₂,₄", "The path P₅", "K₃,₃", "K₅"],
            answers: [1, 2, 5],
            feedback: [
              "No: every vertex of K₄ has degree 3.",
              "Has one: every vertex of a cycle has degree 2.",
              "Has one: the degrees are 4 (on the side of size 2) and 2 (on the side of size 4).",
              "No: the two ends of a path have degree 1.",
              "No: every vertex of K₃,₃ has degree 3.",
              "Has one: K₅ is connected and every degree is 4.",
            ],
            explain: "A connected graph has an Euler circuit exactly when every vertex has even degree.",
          },
          {
            type: "scenario",
            scenario: "Five courses need exam slots. Every pair among A, B, C and D shares a student. E shares a student with A only.",
            prompt: "What is the minimum number of exam slots?",
            options: ["5", "2", "4", "3"],
            answer: 2,
            feedback: [
              "Five slots work but are not needed: E conflicts only with A.",
              "Two slots would need a bipartite conflict graph, but there are triangles.",
              "Correct: A, B, C, D form K₄, which needs 4 colours, and E can reuse B's slot.",
              "A, B, C and D are pairwise in conflict, so they need four different slots.",
            ],
            explain: "The conflict graph contains K₄, so χ ≥ 4, and a colouring with 4 colours exists, so χ = 4.",
          },
          {
            type: "single",
            prompt: "A connected planar graph is drawn with 12 vertices and 8 faces. How many edges does it have?",
            options: ["22", "20", "2", "18"],
            answer: 3,
            feedback: [
              "That is V + F + 2: the sign of the 2 is wrong.",
              "That is V + F, forgetting the 2.",
              "2 is the value of V − E + F, not the number of edges.",
              "Correct: V − E + F = 2 gives E = V + F − 2 = 18.",
            ],
            explain: "Rearrange Euler's formula: E = V + F − 2 = 12 + 8 − 2 = 18.",
          },
          {
            type: "single",
            prompt: "Which inequality, valid for every simple planar graph with no triangles and V ≥ 3, rules out K₃,₃?",
            options: ["E ≤ 2V − 4", "E ≤ 3V − 6", "E ≤ V − 1", "E ≥ 2V − 4"],
            answer: 0,
            feedback: [
              "Correct: with no triangles each face's boundary walk has length at least 4, so 4F ≤ 2E, giving E ≤ 2V − 4 = 8 < 9.",
              "This holds for K₃,₃ (9 ≤ 12), so it cannot rule it out.",
              "This fails for many planar graphs with no triangles, such as C₄, where E = 4 > 3.",
              "This is a lower bound and points the wrong way.",
            ],
            explain: "Connected triangle-free planar graphs with V ≥ 3 satisfy 4F ≤ 2E; with Euler's formula this gives E ≤ 2V − 4. K₃,₃ has V = 6 and E = 9 > 8.",
          },
          {
            type: "order",
            prompt: "Order the steps of the proof that a connected graph with no odd cycle is bipartite.",
            items: [
              "Fix a root vertex r",
              "Colour each vertex by the parity of its distance from r",
              "Suppose an edge uv joins two vertices of the same colour",
              "Then dist(u) = dist(v) = k, since adjacent distances differ by at most 1",
              "Shortest walks to u and v plus the edge uv form a closed walk of odd length 2k + 1",
              "That closed walk contains an odd cycle, a contradiction",
            ],
            explain: "Colour by distance parity, assume a bad edge, build an odd closed walk, and extract an odd cycle from it.",
          },
          {
            type: "fill",
            prompt: "A tree has 4 vertices of degree 3, 2 vertices of degree 2, and every other vertex is a leaf. How many leaves does it have? ____ (Give a whole number.)",
            accept: ["6", "six"],
            explain: "With L leaves there are 6 + L vertices and 5 + L edges. The handshake lemma gives 12 + 4 + L = 2(5 + L), so L = 6.",
          },
          {
            type: "short",
            prompt: "Prove that every graph has an even number of vertices of odd degree.",
            modelAnswer: "By the handshake lemma, the sum of all degrees is 2|E|, which is even. Split the sum into the even-degree vertices and the odd-degree vertices. The sum over even-degree vertices is even, so the sum over odd-degree vertices is even too. A sum of odd numbers is even only when there is an even number of terms, so the number of odd-degree vertices is even.",
            keyPoints: [
              "Uses the handshake lemma: the degree sum equals 2|E|",
              "Separates even-degree and odd-degree vertices",
              "Notes that the odd part must be even",
              "Concludes from the parity of a sum of odd numbers",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Verify and analyse a toy cryptosystem and an exam-scheduling graph",
    brief: `You are the mathematician on a small team. One colleague has built a toy RSA prototype and another has drafted an exam timetable. Both want proof, not just "it seemed to work". Your job is to verify each system with code **and** justify it with mathematics, then write a short report.

**Part A: toy RSA.** Use the primes p = 101 and q = 113 and the public exponent e = 17.

- Generate the key pair with your own extended Euclidean algorithm (no \`pow(e, -1, phi)\` for this step), and check the result against \`pow\`.
- Verify by exhaustive search that decryption recovers every message 0 ≤ m < n.
- Count the valid public exponents: the integers in {1, …, φ} coprime to φ. Compute the count twice, by brute force and by inclusion–exclusion over the prime factors of φ.
- Analyse fast modular exponentiation: write its recurrence for the number of multiplications, solve it for every e ≥ 1 (not only powers of 2), and state the Θ bound with witnesses. Give the exact count for e = 17 and for your private exponent.
- Write the correctness proof of RSA in your own words, citing Fermat's little theorem and Euclid's lemma at the steps where they are used.
- Explain in a short paragraph why this toy RSA is insecure in practice: consider the size of n and the missing randomised padding.

**Part B: exam scheduling.** Eight exams, numbered 1 to 8, conflict (share a student) in these pairs: 12, 13, 23, 24, 35, 45, 46, 56, 57, 67, 68, 78.

- Represent the conflict graph and verify the handshake lemma on it.
- Find a lower bound for the number of time slots from a subgraph, and an upper bound from a greedy colouring; prove that the two meet.
- Decide whether an invigilator could walk along every conflict edge exactly once, using Euler's theorem.
- Check the necessary planarity condition E ≤ 3V − 6, give a planar drawing (a text sketch is fine), and confirm V − E + F = 2 for your drawing.

Submit one Python file (standard library only) with clear printed output, plus a report of 1–2 pages containing every proof.`,
    requirements: [
      "Implements the extended Euclidean algorithm and uses it to compute n = 11413, φ = 11200 and the private exponent 3953, checked against pow(e, -1, phi)",
      "Verifies decryption of every message 0 ≤ m < 11413 and prints the result",
      "Counts the integers in {1, …, 11200} coprime to 11200 by brute force and by inclusion–exclusion, obtaining 3840 both ways",
      "States and solves the recurrence for the number of multiplications in repeated squaring, concluding Θ(log e)",
      "Proves RSA correctness for every 0 ≤ m < n, including messages divisible by p or q",
      "Verifies the handshake lemma on the conflict graph and identifies its odd-degree vertices",
      "Proves that the minimum number of exam slots is 3 with a matching lower bound and colouring",
      "Applies Euler's theorem to the invigilator question and Euler's formula to a planar drawing",
      "Explains why this toy RSA is insecure in practice: a small n can be factored, and there is no randomised padding",
    ],
    milestones: [
      {
        id: "rsa-keys",
        title: "Keys and exhaustive verification",
        description: "Write egcd, generate the toy RSA keys and test every message.",
        checks: [
          "egcd(17, 11200) returns gcd 1 with coefficients that satisfy 17x + 11200y = 1",
          "The private exponent printed is 3953 and 17 · 3953 mod 11200 is 1",
          "Message 1234 encrypts to 5059 and decrypts back to 1234",
          "The exhaustive round-trip check over all 11413 messages prints True",
        ],
      },
      {
        id: "counting-and-complexity",
        title: "Counting exponents and analysing exponentiation",
        description: "Count valid public exponents two ways and analyse repeated squaring.",
        checks: [
          "11200 factorises as 2⁶ · 5² · 7",
          "Brute force and inclusion–exclusion both give 3840 integers coprime to 11200",
          "The report gives M(e) = M(⌊e/2⌋) + Θ(1) (or an equivalent count) and concludes Θ(log e)",
          "The report counts the multiplications for exponents 17 and 3953 (7 and 20 with Lesson 15's method, which starts from x⁰ = 1)",
        ],
      },
      {
        id: "rsa-proof",
        title: "RSA correctness proof",
        description: "Write the proof that decryption inverts encryption for every message.",
        checks: [
          "The proof writes ed = 1 + k(p − 1)(q − 1) and works modulo p and modulo q separately",
          "The case p ∣ m is handled separately from the Fermat case",
          "Euclid's lemma is used to combine the two congruences into one modulo n",
        ],
      },
      {
        id: "scheduling-graph",
        title: "Scheduling graph analysis",
        description: "Analyse the conflict graph: degrees, colouring, Euler walks and planarity.",
        checks: [
          "Degrees are printed and sum to 24 = 2 · 12",
          "A triangle such as 1, 2, 3 is identified as a lower bound of 3 slots",
          "A proper 3-colouring is printed and checked edge by edge",
          "The four odd-degree vertices 2, 3, 4 and 7 are used to rule out an Euler trail",
          "The planar drawing has 6 faces and V − E + F = 8 − 12 + 6 = 2",
        ],
      },
    ],
    testCases: [
      {
        name: "Private exponent",
        steps: "Run keygen(101, 113, 17).",
        expected: "It returns n = 11413 and private exponent 3953; 17 · 3953 = 67201 = 6 · 11200 + 1.",
      },
      {
        name: "Round trip",
        steps: "Encrypt 1234 with (n, e) = (11413, 17), then decrypt with 3953.",
        expected: "The ciphertext is 5059 and decryption returns 1234.",
      },
      {
        name: "Exhaustive correctness",
        steps: "Check decrypt(encrypt(m)) == m for every 0 ≤ m < 11413.",
        expected: "All 11413 checks pass, including m = 0, multiples of 101 and multiples of 113.",
      },
      {
        name: "Coprime count",
        steps: "Count x in 1..11200 with gcd(x, 11200) = 1 by brute force and by inclusion–exclusion over the primes 2, 5, 7.",
        expected: "Both give 3840, which equals 11200 · (1/2) · (4/5) · (6/7).",
      },
      {
        name: "Exam slots",
        steps: "Run greedy colouring on exams 1 to 8 in numerical order and check every conflict edge.",
        expected: "Colours 1, 2, 3, 1, 2, 3, 1, 2 for exams 1 to 8; every edge joins different colours; 3 slots, optimal because of the triangle 1, 2, 3.",
      },
      {
        name: "Euler walk",
        steps: "Compute the degrees of the conflict graph and count the odd ones.",
        expected: "Degrees 2, 3, 3, 3, 4, 4, 3, 2; four odd vertices, so no Euler trail exists.",
      },
    ],
    rubric: [
      {
        criterion: "Mathematical correctness",
        levels: {
          excellent: "Every number is correct and every claim is either proved or checked exhaustively, with the difference made explicit.",
          proficient: "Numbers are correct and the main proofs are present, with minor gaps in justification.",
          developing: "Some numbers are wrong or claims rest only on a few examples.",
        },
      },
      {
        criterion: "Quality of proofs",
        levels: {
          excellent: "The RSA, colouring and Euler arguments state their hypotheses, cite the right theorems (Fermat, Euclid's lemma, handshake lemma, Euler) and cover every case, including p ∣ m.",
          proficient: "The proofs are correct in outline but skip a case or a citation.",
          developing: "The proofs are missing, circular, or argue from examples.",
        },
      },
      {
        criterion: "Code as verification",
        levels: {
          excellent: "The code is short, standard-library only, independent of the formulas it checks, and prints clearly labelled results.",
          proficient: "The code works and checks the main results, but some checks reuse the formula being tested.",
          developing: "The code is incomplete, prints unlabelled output, or relies on functions that hide the mathematics.",
        },
      },
      {
        criterion: "Analysis and communication",
        levels: {
          excellent: "The report explains the complexity of repeated squaring with a recurrence and a bound, and explains why toy RSA is insecure in practice.",
          proficient: "The report states the complexity and limitations with brief justification.",
          developing: "The report lists results without analysis.",
        },
      },
    ],
    estimatedMinutes: 360,
    stretch: [
      "Prove that the number of integers in {1, …, n} coprime to n is n · Π(1 − 1/p) over the primes p dividing n, using inclusion–exclusion.",
      "Implement Hierholzer's algorithm and find an Euler trail after adding the fewest possible extra conflict edges.",
      "Find the fewest exams whose removal leaves a bipartite conflict graph, prove that fewer will not do, and explain what that means for the timetable.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which statement is logically equivalent to \"If the input is valid, then the parser does not crash\"?",
        options: [
          "The input is valid and the parser crashes",
          "If the parser crashes, then the input is not valid",
          "If the parser does not crash, then the input is valid",
          "If the input is not valid, then the parser crashes",
        ],
        answer: 1,
        feedback: [
          "This is the negation p ∧ ¬q, true exactly when the original is false.",
          "Correct: this is the contrapositive ¬q → ¬p, which is equivalent to p → q.",
          "This is the converse q → p, which can fail while the original holds.",
          "This is the inverse ¬p → ¬q, equivalent to the converse, not to the original.",
        ],
        explain: "Only the contrapositive is equivalent to a conditional.",
      },
      {
        type: "fill",
        prompt: "In how many of the 8 rows of its truth table is (p ∨ q) → r true? ____ (Give a whole number.)",
        accept: ["5", "five"],
        explain: "The conditional is false only when p ∨ q is true and r is false. p ∨ q is true in 6 of the 8 rows, and r is false in half of those, giving 3 false rows and 8 − 3 = 5 true rows.",
      },
      {
        type: "scenario",
        scenario: "Let H(s, r) mean \"server s can handle request r\". A requirements document says: \"There is a server that can handle every request.\"",
        prompt: "Which formula expresses the requirement?",
        options: ["∀s ∀r H(s, r)", "∃s ∃r H(s, r)", "∃s ∀r H(s, r)", "∀r ∃s H(s, r)"],
        answer: 2,
        feedback: [
          "This says every server handles every request, which is stronger than required.",
          "This only says some server handles some request.",
          "Correct: one server s is fixed first, and it must handle all requests.",
          "This lets a different server handle each request, a weaker statement.",
        ],
        explain: "\"There is a server that can handle every request\" commits to one s before quantifying over r: ∃s ∀r.",
      },
      {
        type: "fill",
        prompt: "On ℝ, let f(x) = 2x + 1 and g(x) = x². What is (g ∘ f)(2)? ____ (Give a whole number.)",
        accept: ["25"],
        explain: "g ∘ f applies f first: f(2) = 5, then g(5) = 25.",
      },
      {
        type: "multi",
        prompt: "Consider the relation \"a divides b\" on the positive integers. Which properties does it have?",
        options: ["Antisymmetric", "Transitive", "Total: each pair is comparable", "Reflexive", "Symmetric"],
        answers: [0, 1, 3],
        feedback: [
          "Has it: if a ∣ b and b ∣ a for positive integers then a = b.",
          "Has it: b = aj and c = bk give c = a(jk).",
          "Lacks it: 2 and 3 are not comparable, so it is a partial order, not a total order.",
          "Has it: a = a · 1.",
          "Lacks it: 2 divides 4 but 4 does not divide 2.",
        ],
        explain: "Divisibility on the positive integers is reflexive, antisymmetric and transitive: a partial order.",
      },
      {
        type: "fill",
        prompt: "T(1) = 1 and T(n) = 3T(n/3) + n for n a power of 3, so T(n) = n log₃ n + n. What is T(81)? ____ (Give a whole number.)",
        accept: ["405"],
        explain: "log₃ 81 = 4, so T(81) = 81 · 4 + 81 = 405.",
      },
      {
        type: "single",
        prompt: "What does the Master theorem give for T(n) = 16T(n/4) + n²?",
        options: ["Θ(n² log n)", "Θ(n²)", "Θ(n⁴)", "Θ(n log n)"],
        answer: 0,
        feedback: [
          "Correct: log₄ 16 = 2 = d, so every level costs about n² and there are log₄ n levels.",
          "That is case 1, which needs d > log₄ 16, but they are equal.",
          "n⁴ would come from 16 subproblems of size n/2, not n/4.",
          "That is the merge-sort answer for 2T(n/2) + n.",
        ],
        explain: "a = 16, b = 4, d = 2 and log₄ 16 = 2 = d: case 2, Θ(n² log n).",
      },
      {
        type: "order",
        prompt: "Put the parts of a strong-induction proof that every n ≥ 8 is 3a + 5b (a, b ≥ 0) in order.",
        items: [
          "Check the base cases 8 = 3 + 5, 9 = 3 · 3 and 10 = 5 · 2",
          "Let k ≥ 10 and assume every value from 8 to k is representable",
          "Note that k − 2 ≥ 8, so k − 2 = 3a + 5b by the hypothesis",
          "Write k + 1 = 3(a + 1) + 5b",
          "Conclude that every n ≥ 8 is representable",
        ],
        explain: "Prove three consecutive base cases, assume all earlier values, reach back three places, and conclude.",
      },
      {
        type: "code",
        prompt: "Complete the function so that it returns the inverse of a modulo n as an integer between 0 and n − 1.",
        language: "python",
        code: `def modinv(a, n):
    g, x, y = egcd(a, n)   # a*x + n*y == g
    if g != 1:
        return None
    return x ____ n`,
        accept: ["%"],
        explain: "a·x ≡ 1 (mod n) already, but x may be negative or larger than n. Reducing with x % n gives the representative in 0 to n − 1.",
      },
      {
        type: "single",
        prompt: "How many 7-bit strings contain at least one 0 and at least one 1?",
        options: ["7", "126", "128", "127"],
        answer: 1,
        feedback: [
          "7 counts strings with exactly one 1, a much smaller set.",
          "Correct: 2⁷ = 128 strings minus the all-zeros and all-ones strings.",
          "128 counts every string, including 0000000 and 1111111.",
          "127 removes only one of the two excluded strings.",
        ],
        explain: "Complement rule: 2⁷ − 2 = 126.",
      },
      {
        type: "fill",
        prompt: "Use Fermat's little theorem: 2¹⁰⁰ mod 11 = ____ (Give the remainder between 0 and 10.)",
        accept: ["1"],
        explain: "11 is prime and 11 ∤ 2, so 2¹⁰ ≡ 1 (mod 11), and 2¹⁰⁰ = (2¹⁰)¹⁰ ≡ 1.",
      },
      {
        type: "scenario",
        scenario: "A toy RSA key uses p = 7, q = 11 and public exponent e = 7.",
        prompt: "What is the private exponent, taken between 0 and φ?",
        options: ["17", "53", "43", "11"],
        answer: 2,
        feedback: [
          "7 · 17 = 119 ≡ −1 (mod 60): a sign slip in back-substitution.",
          "53 is the additive inverse: 7 + 53 ≡ 0 (mod 60), but you need 7x ≡ 1.",
          "Correct: φ = 6 · 10 = 60, and 7 · 43 = 301 = 5 · 60 + 1.",
          "This inverts 7 modulo 76 = pq − 1, which is not φ; φ = (p − 1)(q − 1) = 60.",
        ],
        explain: "φ = 60 and gcd(7, 60) = 1. Extended Euclid gives 1 = 43 · 7 − 5 · 60, so the private exponent is 43.",
      },
      {
        type: "single",
        prompt: "A connected graph has 40 vertices and 39 edges. Which statement must be true?",
        options: ["It contains a cycle", "It has an Euler circuit", "It is bipartite and complete", "It is a tree"],
        answer: 3,
        feedback: [
          "A cycle would leave a spanning tree with fewer than n − 1 edges, which is impossible.",
          "A tree with at least one edge has leaves of degree 1, so not every degree is even.",
          "A complete bipartite graph on 40 vertices with only 39 edges would have to be K₁,₃₉, which is possible but not forced.",
          "Correct: if it had a cycle, deleting cycle edges would give a spanning tree with fewer than 39 edges, contradicting the n − 1 count.",
        ],
        explain: "Every connected graph has a spanning tree with n − 1 = 39 edges. Here that tree uses all the edges, so the graph is itself a tree.",
      },
      {
        type: "multi",
        prompt: "Select every planar graph.",
        options: ["Any tree", "K₂,₁₀", "K₄", "K₅", "K₃,₃", "C₁₀"],
        answers: [0, 1, 2, 5],
        feedback: [
          "Planar: a tree can always be drawn without crossings, with a single face.",
          "Planar: place the two hub vertices on either side of a line of the ten others.",
          "Planar: draw a triangle with the fourth vertex inside, joined to all three corners.",
          "Not planar: E = 10 > 3V − 6 = 9.",
          "Not planar: it has no triangles, and E = 9 > 2V − 4 = 8.",
          "Planar: a cycle is drawn as a polygon.",
        ],
        explain: "Use E ≤ 3V − 6 (or E ≤ 2V − 4 without triangles) to rule graphs out, and an explicit drawing to rule them in.",
      },
      {
        type: "short",
        prompt: "Prove by induction on n that the complete graph Kₙ has n(n − 1)/2 edges for every n ≥ 1.",
        modelAnswer: "Base case n = 1: K₁ has no edges, and 1 · 0/2 = 0. Inductive step: assume Kₖ has k(k − 1)/2 edges. Kₖ₊₁ is Kₖ together with one new vertex joined to each of the k old vertices, adding k edges. So Kₖ₊₁ has k(k − 1)/2 + k = k(k + 1)/2 = (k + 1)k/2 edges, which is the formula for n = k + 1. By induction the formula holds for all n ≥ 1.",
        keyPoints: [
          "Checks the base case n = 1 (or n = 2)",
          "Builds Kₖ₊₁ from Kₖ by adding one vertex joined to all k others",
          "Uses the inductive hypothesis to count k(k − 1)/2 + k edges",
          "Simplifies to (k + 1)k/2 and concludes for all n",
        ],
      },
    ],
  },
};
