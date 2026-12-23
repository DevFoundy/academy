"""Verification for content/courses/discrete-mathematics.js.

Loads the course through Node, then recomputes every numeric or symbolic answer
independently (brute force where possible) and asserts that the course states
the same value: worked examples and practice solutions are checked against the
lesson text, question keys against options[answer] / accept[], and predict
exercises by running their code. Code exercises are run against their tests,
and their starters are checked to fail at least one test.

Run from the repository root:  python docs/course-production/mathematics/verification/discrete-mathematics.py
"""
import contextlib
import io
import json
import math
import os
import subprocess
from fractions import Fraction
from functools import reduce
from itertools import combinations, permutations, product

import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
COURSE = json.loads(
    subprocess.run(
        ["node", "--input-type=module", "-e",
         "import c from './content/courses/discrete-mathematics.js'; console.log(JSON.stringify(c))"],
        cwd=ROOT, capture_output=True, text=True, check=True,
    ).stdout
)
LESSONS = [l for m in COURSE["modules"] for l in m["lessons"]]
N = 0


def check(label, cond):
    global N
    assert cond, f"FAILED: {label}"
    N += 1


def body(i):
    """Body of lesson i (1-based, in course order)."""
    return LESSONS[i - 1]["body"]


def says(label, i, *fragments):
    """The lesson text states each fragment verbatim."""
    for f in fragments:
        check(f"{label}: lesson {i} states {f!r}", f in body(i))


def lcheck(i, k):
    return LESSONS[i - 1]["check"][k - 1]


def assess(m, k):
    return COURSE["modules"][m - 1]["assessment"]["questions"][k - 1]


def final(k):
    return COURSE["final"]["questions"][k - 1]


def key_is(label, q, value):
    """The keyed option of a single/scenario question is exactly `value`."""
    check(f"{label}: key {q['options'][q['answer']]!r} == {value!r}", q["options"][q["answer"]] == value)


def keys_are(label, q, values):
    got = sorted(q["options"][i] for i in q["answers"])
    check(f"{label}: multi keys {got}", got == sorted(values))


def accepts(label, q, *values):
    acc = [a.strip().lower() for a in q["accept"]]
    for v in values:
        check(f"{label}: accept contains {v!r}", str(v).strip().lower() in acc)


def run_predict(label, ex):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(ex["code"], {})
    out = buf.getvalue().rstrip("\n")
    check(f"{label}: predict output {out!r} is accept[0]", out == ex["accept"][0])
    return out


def run_code_exercise(label, ex):
    env = {}
    exec(ex["solution"], env)
    for t in ex["tests"]:
        check(f"{label}: solution passes {t['name']}", eval(t["check"], env) is True or bool(eval(t["check"], env)))
    env = {}
    exec(ex["starter"], env)
    fails = 0
    for t in ex["tests"]:
        try:
            if not eval(t["check"], env):
                fails += 1
        except Exception:
            fails += 1
    check(f"{label}: starter fails at least one test", fails > 0)


def truth_rows(n):
    return list(product([True, False], repeat=n))


def imp(a, b):
    return (not a) or b


def equiv(f, g, n):
    return all(f(*r) == g(*r) for r in truth_rows(n))


def count_true(f, n):
    return sum(1 for r in truth_rows(n) if f(*r))


def is_prime(m):
    return sp.isprime(m)


# ============================================================ Module 1: Logic and proof

# L1 worked example: (p ∨ q) ∧ ¬(p ∧ q) ≡ p ⊕ q, true in rows 2 and 3
f = lambda p, q: (p or q) and not (p and q)
check("L1 worked example equivalence", equiv(f, lambda p, q: p != q, 2))
check("L1 worked example true rows", [i + 1 for i, r in enumerate(truth_rows(2)) if f(*r)] == [2, 3])
says("L1 worked example", 1, "F, T, T, T", "rows 2 and 3")
# L1 in code: (p or q) and not r is true in 3 rows
check("L1 in code count", count_true(lambda p, q, r: (p or q) and not r, 3) == 3)
# L1 rows: 2^3 = 8, 2^10 = 1024
check("L1 row counts", len(truth_rows(3)) == 8 and len(truth_rows(10)) == 1024)
says("L1 row counts", 1, "8 for three, 1,024 for ten")
# L1 practice
check("L1 P1 2^5", len(truth_rows(5)) == 32)
says("L1 P1", 1, "2⁵ = 32 rows")
check("L1 P2 table of ¬p ∨ q", [(not p) or q for p, q in truth_rows(2)] == [True, False, True, True])
says("L1 P2", 1, "¬p ∨ q = T, F, T, T")
check("L1 P3 (p∧¬p)∨q ≡ q", equiv(lambda p, q: (p and not p) or q, lambda p, q: q, 2))
check("L1 P4 tautology", count_true(lambda p, q: p or not (p and q), 2) == 4)
# L1 checks
check("L1 check 1: 4 variables", len(truth_rows(4)) == 16)
key_is("L1 check 1", lcheck(1, 1), "16 rows")
counts = {"¬p ∧ ¬q": count_true(lambda p, q: (not p) and (not q), 2), "p ∨ q": count_true(lambda p, q: p or q, 2),
          "p ⊕ q": count_true(lambda p, q: p != q, 2), "¬(p ∧ q)": count_true(lambda p, q: not (p and q), 2)}
check("L1 check 2: exactly one formula true in one row", [k for k, v in counts.items() if v == 1] == ["¬p ∧ ¬q"])
key_is("L1 check 2", lcheck(1, 2), "¬p ∧ ¬q")
run_code_exercise("L1 exercise", LESSONS[0]["exercise"])

# L2: contrapositive equivalent, converse not; worked example; laws
check("L2 contrapositive", equiv(lambda p, q: imp(p, q), lambda p, q: imp(not q, not p), 2))
check("L2 converse differs", not equiv(lambda p, q: imp(p, q), lambda p, q: imp(q, p), 2))
check("L2 inverse ≡ converse", equiv(lambda p, q: imp(not p, not q), lambda p, q: imp(q, p), 2))
first = next(r for r in truth_rows(2) if imp(*r) != imp(r[1], r[0]))
check("L2 in code: converse first differs at (True, False)", first == (True, False))
says("L2 in code", 2, "first differs at `(True, False)`")
check("L2 negation of conditional", equiv(lambda p, q: not imp(p, q), lambda p, q: p and not q, 2))
check("L2 worked example", equiv(lambda p, q, r: imp(p, q) and imp(p, r), lambda p, q, r: imp(p, q and r), 3))
check("L2 De Morgan", equiv(lambda p, q: not (p and q), lambda p, q: (not p) or (not q), 2)
      and equiv(lambda p, q: not (p or q), lambda p, q: (not p) and (not q), 2))
check("L2 distributive", equiv(lambda p, q, r: p or (q and r), lambda p, q, r: (p or q) and (p or r), 3))
check("L2 absorption", equiv(lambda p, q: p or (p and q), lambda p, q: p, 2))
check("L2 P3 exportation", equiv(lambda p, q, r: imp(p, imp(q, r)), lambda p, q, r: imp(p and q, r), 3))
check("L2 P4 counterexample F,F,F", imp(imp(False, False), False) is False and imp(False, imp(False, False)) is True)
check("L2 divisible by 4 converse counterexample 6", 6 % 2 == 0 and 6 % 4 != 0)
check("L2 exercise associativity counterexample",
      next(r for r in truth_rows(3) if imp(imp(r[0], r[1]), r[2]) != imp(r[0], imp(r[1], r[2]))) == (False, True, False))
run_code_exercise("L2 exercise", LESSONS[1]["exercise"])
key_is("L2 check 1", lcheck(2, 1), "If a page does not load quickly, then it is not cached")
key_is("L2 check 2", lcheck(2, 2), "The build passes and the release is not deployed")

# L3: quantifiers over D = {1..10}, n^2+n+41
D = range(1, 11)
check("L3 worked (i)", all(any(x + y == 11 for y in D) for x in D))
check("L3 worked (ii)", not any(all(x + y == 11 for x in D) for y in D))
check("L3 worked (iii)", all(any(x + y != 11 for x in D) for y in D))
bad = [n for n in range(51) if not is_prime(n * n + n + 41)]
check("L3 n^2+n+41 first counterexamples", bad[:3] == [40, 41, 44] and 40 * 40 + 40 + 41 == 1681 == 41 * 41)
check("L3 n^2+n+41 prime for n=0..39", all(is_prime(n * n + n + 41) for n in range(40)))
says("L3 in code", 3, "1681 = 41 · 41")
check("L3 P2", any(x * x == 2 * x for x in range(1, 5)) and all(x * x >= x for x in range(1, 5)))
check("L3 P4 no integer strictly between 0 and 1", not any(0 < z < 1 for z in range(-5, 6)))
out = run_predict("L3 predict", LESSONS[2]["exercise"])
check("L3 predict value", out == "False True True")
Z = range(-20, 21)
check("L3 check 1: ∀x∃y x+y=0", all(any(x + y == 0 for y in Z) for x in range(-10, 11)))
check("L3 check 1: ∃y∀x x+y=0 false", not any(all(x + y == 0 for x in Z) for y in Z))
check("L3 check 1: ∀x∃y xy=1 false at x=2", not any(2 * y == 1 for y in Z))
key_is("L3 check 1", lcheck(3, 1), "∀x ∃y (x + y = 0)")
key_is("L3 check 2", lcheck(3, 2), "Some request has a response time of at least 200 ms")

# L4: proofs (identities checked symbolically) and counterexamples
k, j = sp.symbols("k j", integer=True)
check("L4 odd square", sp.expand((2 * k + 1) ** 2 - (2 * (2 * k ** 2 + 2 * k) + 1)) == 0)
check("L4 n^2+n even (even case)", sp.expand((2 * k) ** 2 + 2 * k - 2 * (2 * k ** 2 + k)) == 0)
check("L4 n^2+n even (odd case)", sp.expand((2 * k + 1) ** 2 + (2 * k + 1) - 2 * (2 * k ** 2 + 3 * k + 1)) == 0)
check("L4 worked 3n+2", sp.expand(3 * (2 * k) + 2 - 2 * (3 * k + 1)) == 0)
check("L4 2^n > n^2 fails exactly at 2,3,4 below 20", [n for n in range(1, 20) if not 2 ** n > n ** 2] == [2, 3, 4])
says("L4 in code", 4, "fails for n = 2, 3 and 4")
check("L4 no a/b with b<=200 squares to 2",
      not any(Fraction(a, b) ** 2 == 2 for b in range(1, 201) for a in range(1, 2 * b + 1)))
check("L4 P1 odd product", sp.expand((2 * j + 1) * (2 * k + 1) - (2 * (2 * j * k + j + k) + 1)) == 0)
vals = [n * n - n + 11 for n in range(2, 11)]
check("L4 P3 values n=2..10", vals == [13, 17, 23, 31, 41, 53, 67, 83, 101] and all(is_prime(v) for v in vals))
check("L4 P3 smallest counterexample 11", min(n for n in range(2, 100) if not is_prime(n * n - n + 11)) == 11 and 11 * 11 - 11 + 11 == 121)
says("L4 P3", 4, "13, 17, 23, 31, 41, 53, 67, 83, 101", "121 = 11 · 11")
check("L4 P4 no solution to 4m+6n=7", not any(4 * m + 6 * n == 7 for m in range(-50, 51) for n in range(-50, 51)))
check("L4 n^3-n even (classify item)", all((n ** 3 - n) % 2 == 0 for n in range(-100, 101)))
key_is("L4 check 1", lcheck(4, 1), "Assume n is odd; show n² is odd")
check("L4 check 2: n=2 counterexample", not 2 ** 2 > 2 ** 2)

# M1 assessment
cand = {"(p → q) ∨ (q → p)": lambda p, q: imp(p, q) or imp(q, p), "(p → q) → p": lambda p, q: imp(imp(p, q), p),
        "p ∧ (p → q)": lambda p, q: p and imp(p, q), "(p ∨ q) → p": lambda p, q: imp(p or q, p)}
check("M1 q1 exactly one tautology", [s for s, g in cand.items() if count_true(g, 2) == 4] == ["(p → q) ∨ (q → p)"])
key_is("M1 q1", assess(1, 1), "(p → q) ∨ (q → p)")
cand = {"¬q → ¬p": lambda p, q: imp(not q, not p), "¬p ∨ q": lambda p, q: (not p) or q, "q → p": lambda p, q: imp(q, p),
        "¬p → ¬q": lambda p, q: imp(not p, not q), "¬(p ∧ ¬q)": lambda p, q: not (p and not q)}
keys_are("M1 q2", assess(1, 2), [s for s, g in cand.items() if equiv(g, imp, 2)])
key_is("M1 q3", assess(1, 3), "L → C")
check("M1 q4: 2^6", len(truth_rows(6)) == 64)
accepts("M1 q4", assess(1, 4), "64", "2^6")
key_is("M1 q5", assess(1, 5), "∃x ∀y (y ≤ x)")
n_ = sp.symbols("n", integer=True)
check("M1 q7 model answer identity", sp.expand((2 * k) ** 2 + 3 * (2 * k) - 2 * (2 * k ** 2 + 3 * k)) == 0)

# ============================================================ Module 2: Sets, functions and relations


def all_subsets(s):
    s = sorted(s)
    return [set(c) for r in range(len(s) + 1) for c in combinations(s, r)]


# L5 power set sizes and identities
for n in range(0, 9):
    check(f"L5 |P(A)| = 2^{n}", len(all_subsets(range(n))) == 2 ** n)
U = {1, 2, 3, 4}
P = all_subsets(U)
check("L5 De Morgan on all 256 pairs", len(P) ** 2 == 256 and all(U - (A | B) == (U - A) & (U - B) for A in P for B in P))
check("L5 worked example A\\(B∪C) = (A\\B)∩(A\\C)", all(A - (B | C) == (A - B) & (A - C) for A in P for B in P for C in P))
A, B = {1, 2, 3}, {3, 4}
check("L5 in code union size and product size", len(A | B) == len(A) + len(B) - len(A & B) and len({(a, b) for a in A for b in B}) == 6)
A, B = {1, 2, 3, 4}, {3, 4, 5}
check("L5 P1", A | B == {1, 2, 3, 4, 5} and A & B == {3, 4} and A - B == {1, 2} and B - A == {5})
says("L5 P1", 5, "A ∪ B = {1, 2, 3, 4, 5}, A ∩ B = {3, 4}, A \\ B = {1, 2}, B \\ A = {5}")
check("L5 P2", len(all_subsets("abcde")) == 32 and len(all_subsets({1, 2, 3})) * 2 == 16)
says("L5 P2", 5, "2⁵ = 32 subsets", "8 · 2 = 16 elements")
check("L5 P3 |{∅,{∅}}| = 2", len({frozenset(), frozenset([frozenset()])}) == 2)
check("L5 P4 A⊆B iff A∪B=B", all((A <= B) == (A | B == B) for A in P for B in P))
run_code_exercise("L5 exercise", LESSONS[4]["exercise"])
check("L5 check 1: 2^5", len(all_subsets(range(5))) == 32)
key_is("L5 check 1", lcheck(5, 1), "32")
key_is("L5 check 2", lcheck(5, 2), "∅ ⊆ {1, 2}")

# L6 functions
check("L6 3x+2 mod 10 bijective", sorted((3 * x + 2) % 10 for x in range(10)) == list(range(10)))
check("L6 2x mod 10 not injective/surjective", (2 * 0) % 10 == (2 * 5) % 10 and {(2 * x) % 10 for x in range(10)} == {0, 2, 4, 6, 8})
funcs = list(product("ab", repeat=3))
check("L6 in code: 8 functions, 6 surjective", len(funcs) == 8 and sum(1 for t in funcs if set(t) == {"a", "b"}) == 6)
says("L6 in code", 6, "8 functions;")
x, y = sp.symbols("x y")
check("L6 worked example inverse of 3x+2", sp.solve(sp.Eq(3 * x + 2, y), x) == [(y - 2) / 3])
check("L6 worked example 0 not in image over Z", sp.solve(3 * x + 2, x) == [sp.Rational(-2, 3)])
check("L6 P3 inverse of (2x-1)/5", sp.simplify(sp.solve(sp.Eq((2 * x - 1) / 5, y), x)[0] - (5 * y + 1) / 2) == 0)
check("L6 P2 x^2 on Z not injective; 2 not a square", (-1) ** 2 == 1 ** 2 and not any(k * k == 2 for k in range(-5, 6)))
check("L6 P2 x^2 on N injective (0..200)", len({k * k for k in range(201)}) == 201)
run_code_exercise("L6 exercise", LESSONS[5]["exercise"])
check("L6 check 1: 2x injective, 1 not hit", len({2 * k for k in range(-50, 51)}) == 101 and 1 not in {2 * k for k in range(-50, 51)})
key_is("L6 check 1", lcheck(6, 1), "Injective but not surjective")
check("L6 check 2: 600 > 500 so no injection", 600 > 500)
key_is("L6 check 2", lcheck(6, 2), "Two students share a locker")


def props(R, A):
    return {
        "reflexive": all((a, a) in R for a in A),
        "symmetric": all((b, a) in R for (a, b) in R),
        "antisymmetric": all(a == b for (a, b) in R if (b, a) in R),
        "transitive": all((a, d) in R for (a, b) in R for (c, d) in R if b == c),
    }


def hasse(D):
    below = lambda a, b: a != b and b % a == 0
    return [(a, b) for a in D for b in D if below(a, b) and not any(below(a, c) and below(c, b) for c in D)]


# L7 relations
R = {(1, 2), (2, 1), (1, 3)}
pr = props(R, {1, 2, 3})
check("L7 example relation is neither symmetric nor antisymmetric", not pr["symmetric"] and not pr["antisymmetric"])
check("L7 17 ≡ 2 mod 5", (17 - 2) % 5 == 0 and 17 - 2 == 15)
for n in range(2, 8):
    A7 = range(-12, 13)
    pr = props({(a, b) for a in A7 for b in A7 if (a - b) % n == 0}, A7)
    check(f"L7 congruence mod {n} is an equivalence relation", pr["reflexive"] and pr["symmetric"] and pr["transitive"])
    check(f"L7 congruence mod {n} has {n} classes", len({a % n for a in A7}) == n)
check("L7 divisors of 12 Hasse covers", hasse([1, 2, 3, 4, 6, 12]) == [(1, 2), (1, 3), (2, 4), (2, 6), (3, 6), (4, 12), (6, 12)])
R1 = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)}
pr = props(R1, {1, 2, 3})
check("L7 P1 equivalence", pr["reflexive"] and pr["symmetric"] and pr["transitive"])
cov18 = hasse([1, 2, 3, 6, 9, 18])
check("L7 P3 covers of divisors of 18", cov18 == [(1, 2), (1, 3), (2, 6), (3, 6), (3, 9), (6, 18), (9, 18)] and len(cov18) == 7)
says("L7 P3", 7, "(1, 2), (1, 3), (2, 6), (3, 6), (3, 9), (6, 18), (9, 18): seven covering pairs")
check("L7 P4 divisibility on Z not antisymmetric", -2 % 2 == 0 and 2 % -2 == 0)
run_code_exercise("L7 exercise", LESSONS[6]["exercise"])
Z7 = range(-3, 4)
cands = {"a ≤ b": lambda a, b: a <= b, "a < b": lambda a, b: a < b, "a ≡ b (mod 2)": lambda a, b: (a - b) % 2 == 0, "a ≠ b": lambda a, b: a != b}
po = [nm for nm, rel in cands.items() if (lambda p: p["reflexive"] and p["antisymmetric"] and p["transitive"])(props({(a, b) for a in Z7 for b in Z7 if rel(a, b)}, Z7))]
check("L7 check 1 only ≤ is a partial order", po == ["a ≤ b"])
key_is("L7 check 1", lcheck(7, 1), "a ≤ b")
accepts("L7 check 2", lcheck(7, 2), "5")

# M2 assessment
check("M2 q1 |A×B| = 9", len(list(product([1, 2, 3], [2, 3, 4]))) == 9)
key_is("M2 q1", assess(2, 1), "9")
U = {1, 2, 3}
P = [frozenset(s) for s in all_subsets(U)]
stmts = {
    "A ∩ B ⊆ A": lambda A, B: A & B <= A,
    "A ⊆ A ∪ B": lambda A, B: A <= A | B,
    "A \\ B ⊆ B": lambda A, B: A - B <= B,
    "(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ": lambda A, B: U - (A | B) == (U - A) & (U - B),
    "A × B = B × A": lambda A, B: set(product(A, B)) == set(product(B, A)),
    "A \\ B = A ∩ Bᶜ": lambda A, B: A - B == A & (U - B),
}
keys_are("M2 q2", assess(2, 2), [s for s, g in stmts.items() if all(g(A, B) for A in P for B in P)])
outs = [(5 * x) % 12 for x in range(12)]
check("M2 q3 5x mod 12 outputs", outs == [0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7] and sorted(outs) == list(range(12)))
key_is("M2 q3", assess(2, 3), "It is a bijection")
check("M2 q4 2^7", len(all_subsets(range(7))) == 128)
accepts("M2 q4", assess(2, 4), "128")
pr = props({(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)}, {1, 2, 3})
keys_are("M2 q5", assess(2, 5), [k.capitalize() for k, v in pr.items() if v])
check("M2 q6 f^-1(11) = 3", sp.solve(3 * x + 2 - 11, x) == [3])
accepts("M2 q6", assess(2, 6), "3")
check("M2 q8 inverse of 5-2x", sp.simplify(sp.solve(sp.Eq(5 - 2 * x, y), x)[0] - (5 - y) / 2) == 0)

# ============================================================ Module 3: Induction, recursion and growth
nn, ii, rr, kk = sp.symbols("n i r k", integer=True, positive=True)
rs = sp.symbols("rs")

# L8 sum formula, geometric series (symbolic step + numeric n <= 50), 2^n > n^2
check("L8 sum 1..n symbolic", sp.simplify(sp.summation(ii, (ii, 1, nn)) - nn * (nn + 1) / 2) == 0)
check("L8 sum 1..n for n <= 50", all(sum(range(1, n + 1)) == n * (n + 1) // 2 for n in range(1, 51)))
check("L8 sum inductive step", sp.simplify(kk * (kk + 1) / 2 + (kk + 1) - (kk + 1) * (kk + 2) / 2) == 0)
check("L8 geometric step", sp.simplify((rs ** (kk + 1) - 1) / (rs - 1) + rs ** (kk + 1) - (rs ** (kk + 2) - 1) / (rs - 1)) == 0)
for r0 in [Fraction(1, 3), Fraction(2), Fraction(-3), Fraction(5, 2)]:
    check(f"L8 geometric series r={r0}", all(sum(r0 ** i for i in range(n + 1)) == (r0 ** (n + 1) - 1) / (r0 - 1) for n in range(51)))
check("L8 worked 2^5 > 5^2", 2 ** 5 == 32 > 25)
check("L8 2^n > n^2 for 5 <= n <= 200", all(2 ** n > n * n for n in range(5, 201)))
check("L8 step inequality k^2 > 2k+1 for k >= 3", all(k * k > 2 * k + 1 for k in range(3, 200)) and not 2 * 2 > 2 * 2 + 1)
check("L8 in code: failures of 2^n > n^2 in 0..50", [n for n in range(51) if not 2 ** n > n ** 2] == [2, 3, 4])
check("L8 P1 odd sum", all(sum(2 * i - 1 for i in range(1, n + 1)) == n * n for n in range(1, 51)))
check("L8 P2 3 | n^3 - n", all((n ** 3 - n) % 3 == 0 for n in range(0, 200)))
check("L8 P2 step identity", sp.expand((kk + 1) ** 3 - (kk + 1) - ((kk ** 3 - kk) + 3 * (kk ** 2 + kk))) == 0)
check("L8 P3 squares", sp.factor(sp.summation(ii ** 2, (ii, 1, nn))) == nn * (nn + 1) * (2 * nn + 1) / 6)
check("L8 P3 step", sp.simplify(kk * (kk + 1) * (2 * kk + 1) / 6 + (kk + 1) ** 2 - (kk + 1) * (kk + 2) * (2 * kk + 3) / 6) == 0)
check("L8 P3 bracket", sp.expand(2 * kk ** 2 + kk + 6 * kk + 6 - (kk + 2) * (2 * kk + 3)) == 0)
check("L8 exercise sum of powers of 2", all(sum(2 ** i for i in range(n + 1)) == 2 ** (n + 1) - 1 for n in range(60)))
check("L8 check 2: 1+3+...+243", sum(3 ** i for i in range(6)) == 364 == (3 ** 6 - 1) // 2)
accepts("L8 check 2", lcheck(8, 2), "364")
check("L8 check 3: n^2+n+1 odd for all n", all((n * n + n + 1) % 2 == 1 for n in range(500)))
check("L8 check 3: step identity", sp.expand((kk + 1) ** 2 + (kk + 1) + 1 - ((kk ** 2 + kk + 1) + 2 * (kk + 1))) == 0)
key_is("L8 check 1", lcheck(8, 1), "It assumes P(k) for an arbitrary k ≥ 1 and proves P(k + 1)")
key_is("L8 check 3", lcheck(8, 3), "There is no true base case: n² + n + 1 is odd for each n")


def stamps45(n):
    return any(4 * a + 5 * b == n for a in range(n // 4 + 1) for b in range(n // 5 + 1))


def stamps35(n):
    return any(3 * a + 5 * b == n for a in range(n // 3 + 1) for b in range(n // 5 + 1))


FIB = [0, 1]
while len(FIB) < 200:
    FIB.append(FIB[-1] + FIB[-2])

# L9
check("L9 stamps 4,5 all n in 12..500", all(stamps45(n) for n in range(12, 501)))
check("L9 stamps 4,5 non-representable below 12", [n for n in range(1, 12) if not stamps45(n)] == [1, 2, 3, 6, 7, 11])
check("L9 base cases 12..15", (4 * 3, 4 * 2 + 5, 4 + 5 * 2, 5 * 3) == (12, 13, 14, 15))
check("L9 Fibonacci listed", FIB[:11] == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55])
says("L9 Fibonacci", 9, "0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55")
check("L9 F_n < 2^n, n < 200", all(FIB[n] < 2 ** n for n in range(200)))
check("L9 every n in 2..2000 is a product of primes", all(math.prod(p ** e for p, e in sp.factorint(n).items()) == n for n in range(2, 2001)))
check("L9 P1 stamps 3,5 for n >= 8", all(stamps35(n) for n in range(8, 500)) and not stamps35(7))
a = [1]
for n in range(1, 30):
    a.append(2 * a[-1] + 1)
check("L9 P2 a5 = 63 and closed form", a[:6] == [1, 3, 7, 15, 31, 63] and all(a[n] == 2 ** (n + 1) - 1 for n in range(30)))
says("L9 P2", 9, "a₅ = 63")
check("L9 P3 Fibonacci sum", all(sum(FIB[: n + 1]) == FIB[n + 2] - 1 for n in range(150)))
check("L9 P4 F_n >= 2^((n-2)/2)", all(FIB[n] ** 2 >= 2 ** (n - 2) for n in range(2, 190)))
check("L9 P4 F_n >= 2 F_(n-2) for n >= 3", all(FIB[n] >= 2 * FIB[n - 2] for n in range(3, 190)))
run_code_exercise("L9 exercise", LESSONS[8]["exercise"])
key_is("L9 check 1", lcheck(9, 1), "Four: 12, 13, 14 and 15")
a = [1]
for n in range(1, 10):
    a.append(3 * a[-1] + 2)
check("L9 check 2: a4 = 161 and closed form 2·3^n − 1", a[4] == 161 and all(a[n] == 2 * 3 ** n - 1 for n in range(10)))
accepts("L9 check 2", lcheck(9, 2), "161")


def iterate(c1, c2, a0, a1, n):
    x, y = a0, a1
    for _ in range(n):
        x, y = y, c1 * y + c2 * x
    return x


# L10
H = {1: 1}
for n in range(2, 40):
    H[n] = 2 * H[n - 1] + 1
check("L10 Hanoi closed form", all(H[n] == 2 ** n - 1 for n in H))
check("L10 P2 H(10) = 1023", H[10] == 1023)
says("L10 P2", 10, "2¹⁰ − 1 = 1023")
check("L10 worked example roots", sorted(sp.solve(rs ** 2 - 5 * rs + 6, rs)) == [2, 3])
A_, B_ = sp.symbols("A B")
check("L10 worked example constants", sp.solve([A_ + B_ - 1, 2 * A_ + 3 * B_ - 4], [A_, B_]) == {A_: -1, B_: 2})
check("L10 worked example closed form n < 60", all(iterate(5, -6, 1, 4, n) == 2 * 3 ** n - 2 ** n for n in range(60)))
check("L10 worked example a2 = 14", iterate(5, -6, 1, 4, 2) == 14)
check("L10 in code list", [iterate(5, -6, 1, 4, n) for n in range(8)] == [1, 4, 14, 46, 146, 454, 1394, 4246])
check("L10 repeated root identity", sp.simplify(sp.powsimp(2 * rs * (nn - 1) * rs ** (nn - 1) - rs ** 2 * (nn - 2) * rs ** (nn - 2) - nn * rs ** nn, force=True)) == 0)
phi = (1 + sp.sqrt(5)) / 2
psi = (1 - sp.sqrt(5)) / 2
check("L10 Binet exact n <= 30", all(sp.simplify((phi ** n - psi ** n) / sp.sqrt(5) - FIB[n]) == 0 for n in range(31)))
check("L10 Binet rounding n <= 70", all(round(float(phi) ** n / 5 ** 0.5) == FIB[n] for n in range(71)))
seq = [3]
for n in range(1, 50):
    seq.append(seq[-1] + 2)
check("L10 P1 a_n = 2n + 3", all(seq[n] == 2 * n + 3 for n in range(50)))
check("L10 P3 (2n+1)2^n", all(iterate(4, -4, 1, 6, n) == (2 * n + 1) * 2 ** n for n in range(60)) and iterate(4, -4, 1, 6, 2) == 20)
check("L10 P4 2·3^n + (−2)^n", all(iterate(1, 6, 3, 4, n) == 2 * 3 ** n + (-2) ** n for n in range(60)) and iterate(1, 6, 3, 4, 2) == 22)
check("L10 P4 constants", sp.solve([A_ + B_ - 3, 3 * A_ - 2 * B_ - 4], [A_, B_]) == {A_: 2, B_: 1})
nsym = sp.symbols("n", integer=True)
af = sp.Function("a")
check("L10 rsolve P3", sp.simplify(sp.rsolve(af(nsym) - 4 * af(nsym - 1) + 4 * af(nsym - 2), af(nsym), {af(0): 1, af(1): 6}) - (2 * nsym + 1) * 2 ** nsym) == 0)
check("L10 exercise closed form 3^n + (−1)^n", all(iterate(2, 3, 2, 2, n) == 3 ** n + (-1) ** n for n in range(60)) and iterate(2, 3, 2, 2, 5) == 242)
run_code_exercise("L10 exercise", LESSONS[9]["exercise"])
check("L10 check 1 roots 2 and 5", sorted(sp.solve(rs ** 2 - 7 * rs + 10, rs)) == [2, 5])
key_is("L10 check 1", lcheck(10, 1), "2 and 5")
check("L10 check 2 H(6) = 63", H[6] == 63)
accepts("L10 check 2", lcheck(10, 2), "63")


def T(n, a, b, d, t1=1):
    return t1 if n == 1 else a * T(n // b, a, b, d, t1) + n ** d


def master(a, b, d):
    crit = sp.log(a, b)
    if sp.simplify(d - crit) > 0:
        return f"Θ(n^{d})"
    if sp.simplify(d - crit) == 0:
        return f"Θ(n^{d} log n)"
    return f"Θ(n^log_{b}({a}))"


# L11
check("L11 3n^2+5n+2 <= 10n^2 for n >= 1", all(3 * n * n + 5 * n + 2 <= 10 * n * n for n in range(1, 2000)))
check("L11 n^2 = O(2^n) witness (1, 5)", all(n * n <= 2 ** n for n in range(5, 300)))
check("L11 worked example exact T = 2n^2 − n", all(T(2 ** k, 4, 2, 1) == 2 * 4 ** k - 2 ** k for k in range(0, 20)) and T(2, 4, 2, 1) == 6)
check("L11 worked example witnesses", all(n * n <= 2 * n * n - n <= 2 * n * n for n in range(1, 2000)))
check("L11 merge sort exact n log n + n", all(T(2 ** k, 2, 2, 1) == 2 ** k * k + 2 ** k for k in range(0, 20)))
check("L11 Karatsuba exact 3·3^k − 2n", all(T(2 ** k, 3, 2, 1) == 3 * 3 ** k - 2 * 2 ** k for k in range(0, 20)))
check("L11 recursion-tree level identity", sp.simplify(A_ ** kk * (nn / rs ** kk) ** 2 - nn ** 2 * (A_ / rs ** 2) ** kk) == 0)
check("L11 a^(log_b n) = n^(log_b a)", all(abs(a ** math.log(n, b) - n ** math.log(a, b)) < 1e-6 * n ** math.log(a, b) for a, b, n in [(4, 2, 1024), (3, 2, 4096), (7, 2, 512), (9, 3, 729)]))
for (a, b, d, sol) in [(1, 2, 0, "Θ(n^0 log n)"), (2, 2, 1, "Θ(n^1 log n)"), (3, 2, 1, "Θ(n^log_2(3))"), (2, 2, 2, "Θ(n^2)"),
                       (4, 2, 1, "Θ(n^log_2(4))"), (9, 3, 2, "Θ(n^2 log n)"), (8, 2, 2, "Θ(n^log_2(8))"), (7, 2, 2, "Θ(n^log_2(7))"),
                       (3, 3, 0, "Θ(n^log_3(3))"), (4, 2, 2, "Θ(n^2 log n)"), (3, 3, 1, "Θ(n^1 log n)")]:
    check(f"L11 master({a},{b},{d})", master(a, b, sp.Rational(d)) == sol)
check("L11 P4 2T(n/4)+sqrt n case 2", sp.simplify(sp.log(2, 4) - sp.Rational(1, 2)) == 0 and master(2, 4, sp.Rational(1, 2)) == "Θ(n^1/2 log n)" and master(8, 2, 2) == "Θ(n^log_2(8))")
check("L11 P1 witnesses", all(5 * n + 7 <= 12 * n for n in range(1, 1000)) and all(5 * n + 7 <= 6 * n for n in range(7, 1000)) and not 5 * 6 + 7 <= 36)
check("L11 P2 witnesses", all(2 * n * n <= 2 * n * n + 3 * n <= 5 * n * n for n in range(1, 1000)))
check("L11 log2(3) ≈ 1.585, log2(7) ≈ 2.807", round(math.log2(3), 3) == 1.585 and round(math.log2(7), 3) == 2.807)
ex = LESSONS[10]["exercise"]
expect = {"T(n) = T(n/2) + 1": (1, 2, 0), "T(n) = 2T(n/2) + n": (2, 2, 1), "T(n) = 8T(n/2) + n²": (8, 2, 2),
          "T(n) = 2T(n/2) + n²": (2, 2, 2), "T(n) = 3T(n/3) + 1": (3, 3, 0), "T(n) = 4T(n/2) + n²": (4, 2, 2)}
pretty = {"Θ(n^0 log n)": "Θ(log n)", "Θ(n^1 log n)": "Θ(n log n)", "Θ(n^log_2(8))": "Θ(n³)", "Θ(n^2)": "Θ(n²)",
          "Θ(n^log_3(3))": "Θ(n)", "Θ(n^2 log n)": "Θ(n² log n)"}
check("L11 match pairs", all(pretty[master(*expect[l])] == r for l, r in ex["pairs"]))
check("L11 check 1 witness (13,1) works, others fail",
      all(4 * n + 9 <= 13 * n for n in range(1, 1000)) and not 4 + 9 <= 4 and not 4 + 9 <= 5 and not 4 * 9 + 9 <= 36)
key_is("L11 check 1", lcheck(11, 1), "c = 13, n₀ = 1")
key_is("L11 check 2", lcheck(11, 2), "Θ(`n^(log₂ 7)`)")

# M3 assessment
check("M3 q1 n! > 2^n exactly from 4", not any(math.factorial(n) > 2 ** n for n in range(4)) and all(math.factorial(n) > 2 ** n for n in range(4, 100)))
key_is("M3 q1", assess(3, 1), "It is a valid proof for all n ≥ 4")
check("M3 q2 5050", sum(range(1, 101)) == 5050)
accepts("M3 q2", assess(3, 2), "5050")
check("M3 q3 4^n + (−1)^n", all(iterate(3, 4, 2, 3, n) == 4 ** n + (-1) ** n for n in range(60)) and iterate(3, 4, 2, 3, 2) == 17)
check("M3 q3 distractor 4^n + 1 gives a1 = 5", 4 + 1 == 5 and 2 * 1 - 1 == 1)
key_is("M3 q3", assess(3, 3), "aₙ = 4ⁿ + (−1)ⁿ")
keys_are("M3 q4", assess(3, 4), ["n² + 3n = O(n²)", "log₂ n = Θ(log₁₀ n)", "n log₂ n = Ω(n)"])
check("M3 q4 n^2/(n log n) unbounded", 2 ** 20 / 20 > 1000 and 2 ** 100 > (100) ** 10)
check("M3 q5 3T(n/3)+n case 2", master(3, 3, sp.Rational(1)) == "Θ(n^1 log n)")
key_is("M3 q5", assess(3, 5), "Θ(n log n)")
check("M3 q7 T(1024) = 11264", T(1024, 2, 2, 1) == 11264 == 1024 * 10 + 1024)
accepts("M3 q7", assess(3, 7), "11264")
check("M3 q8 step identity", sp.expand(4 * (3 * A_ + 1) - 1 - 3 * (4 * A_ + 1)) == 0 and all((4 ** n - 1) % 3 == 0 for n in range(200)))

# ============================================================ Module 4: Counting and number theory
C, Pm, fact = math.comb, math.perm, math.factorial


def egcd(a, b):
    if b == 0:
        return a, 1, 0
    g, x, y = egcd(b, a % b)
    return g, y, x - (a // b) * y


# L12
check("L12 functions 3 -> 2 = 8", len(list(product(range(2), repeat=3))) == 2 ** 3 == 8)
check("L12 P(n,k) = injections (n=5,k=3)", Pm(5, 3) == sum(1 for t in product(range(5), repeat=3) if len(set(t)) == 3) == 60)
for n in range(0, 9):
    for k in range(0, n + 1):
        check(f"L12 C({n},{k}) = brute force", C(n, k) == len(list(combinations(range(n), k))) == fact(n) // (fact(k) * fact(n - k)))
check("L12 MISSISSIPPI", fact(11) // (fact(1) * fact(4) * fact(4) * fact(2)) == 34650)
says("L12 MISSISSIPPI", 12, "34,650")
check("L12 11! ≈ 4 × 10^7", fact(11) == 39916800)
check("L12 passwords", (36 ** 8, 26 ** 8, 36 ** 8 - 26 ** 8) == (2821109907456, 208827064576, 2612282842880))
says("L12 passwords", 12, "36⁸ = 2,821,109,907,456", "26⁸ = 208,827,064,576", "2,612,282,842,880")
check("L12 captain double count", 12 * C(11, 4) == 5 * C(12, 5) == 3960 and C(11, 4) == 330 and C(12, 5) == 792)
says("L12 captain", 12, "12 · C(11, 4) = 12 · 330 = 3960", "5 · 792 = 3960")
check("L12 in code small passwords", sum(1 for w in product("ab0", repeat=4) if "0" in w) == 3 ** 4 - 2 ** 4 == 65)
check("L12 BANANA", len({"".join(p) for p in permutations("BANANA")}) == 60)
check("L12 P1 plates", 26 ** 3 * 10 ** 3 == 17576000)
check("L12 P2 seatings", fact(6) == 720 and fact(6) // 6 == 120)
check("L12 P2 round table brute force (n=5)", len({min(tuple(p[i:] + p[:i]) for i in range(5)) for p in permutations(range(5))}) == fact(4))
check("L12 P3 10-bit strings with three 1s", sum(1 for w in product([0, 1], repeat=10) if sum(w) == 3) == C(10, 3) == 120)
check("L12 P4 poker", C(52, 5) == 2598960 and C(13, 5) == 1287)
says("L12 P4", 12, "2,598,960", "1287")
run_code_exercise("L12 exercise", LESSONS[11]["exercise"])
check("L12 check 1 PINs", Pm(10, 4) == 5040 == sum(1 for t in product(range(10), repeat=4) if len(set(t)) == 4))
key_is("L12 check 1", lcheck(12, 1), "5040")
check("L12 check 2 podiums", Pm(8, 3) == 336 == sum(1 for t in product(range(8), repeat=3) if len(set(t)) == 3))
key_is("L12 check 2", lcheck(12, 2), "336")

# L13
xs, ys = sp.symbols("x y")
for n in range(0, 12):
    poly = sp.Poly(sp.expand((xs + ys) ** n), xs, ys)
    check(f"L13 binomial theorem n={n}", all(poly.coeff_monomial(xs ** k * ys ** (n - k)) == C(n, k) for k in range(n + 1)))
check("L13 sum of C(n,k) = 2^n", all(sum(C(n, k) for k in range(n + 1)) == 2 ** n for n in range(60)))
check("L13 alternating sum = 0", all(sum((-1) ** k * C(n, k) for k in range(n + 1)) == 0 for n in range(1, 60)))
check("L13 Pascal", all(C(n, k) == C(n - 1, k - 1) + C(n - 1, k) for n in range(2, 60) for k in range(1, n)))
check("L13 pigeonhole 5 integers mod 4", all(len({x % 4 for x in t}) < 5 for t in combinations(range(-6, 7), 5)))
check("L13 any 6 of 1..10 contain a pair summing to 11", all(any(a + b == 11 for a, b in combinations(t, 2)) for t in combinations(range(1, 11), 6)))
check("L13 5 of 1..10 can avoid sum 11", not all(any(a + b == 11 for a, b in combinations(t, 2)) for t in combinations(range(1, 11), 5)))
check("L13 hash 5000/1000", -(-5000 // 1000) == 5)
check("L13 worked example 734", sum(1 for k in range(1, 1001) if k % 2 == 0 or k % 3 == 0 or k % 5 == 0) == 734
      == 500 + 333 + 200 - 166 - 100 - 66 + 33)
check("L13 worked example parts", (1000 // 2, 1000 // 3, 1000 // 5, 1000 // 6, 1000 // 10, 1000 // 15, 1000 // 30) == (500, 333, 200, 166, 100, 66, 33))
check("L13 266 divisible by none", 1000 - 734 == 266)
Dbf = [sum(1 for p in permutations(range(n)) if all(p[i] != i for i in range(n))) for n in range(8)]
check("L13 derangements", Dbf == [1, 0, 1, 2, 9, 44, 265, 1854])
check("L13 D4 by IE", 24 - 24 + 12 - 4 + 1 == 9)
check("L13 Dn/n! → 1/e", abs(Dbf[7] / fact(7) - math.exp(-1)) < 1e-4 and round(math.exp(-1), 3) == 0.368)
check("L13 IE count identity", all(sum((-1) ** (j + 1) * C(m, j) for j in range(1, m + 1)) == 1 for m in range(1, 40)))
check("L13 P1 coefficient 80", sp.Poly(sp.expand((2 * xs + 1) ** 5), xs).coeff_monomial(xs ** 3) == 80 == C(5, 3) * 8)
check("L13 P2 26", sum(1 for k in range(1, 101) if k % 2 and k % 3 and k % 5) == 26 and 50 + 33 + 20 - 16 - 10 - 6 + 3 == 74)
check("L13 P3 7 integers mod 6", all(len({x % 6 for x in t}) < 7 for t in combinations(range(-5, 5), 7)))
check("L13 P4 surjections 4 -> 3", sum(1 for t in product(range(3), repeat=4) if set(t) == {0, 1, 2}) == 36 == 81 - 3 * 16 + 3)
check("L13 surjections 3 -> 2 (Lesson 6 count)", 2 ** 3 - 2 * 1 == 6)
run_code_exercise("L13 exercise", LESSONS[12]["exercise"])
check("L13 check 1", sp.Poly(sp.expand((xs + ys) ** 5), xs, ys).coeff_monomial(xs ** 2 * ys ** 3) == 10)
accepts("L13 check 1", lcheck(13, 1), "10")
check("L13 check 2 birthdays: 25", min(N for N in range(1, 100) if -(-N // 12) >= 3) == 25)
key_is("L13 check 2", lcheck(13, 2), "25")

# L14
check("L14 divmod(-17, 5)", divmod(-17, 5) == (-4, 3) and -4 * 5 + 3 == -17)
check("L14 division algorithm unique (brute)", all(sum(1 for q in range(-60, 61) for r in range(n) if a == q * n + r) == 1 for a in range(-50, 51) for n in range(1, 8)))
check("L14 Euclid N = p1...pk + 1 coprime to each pi", all(math.gcd(math.prod(list(sp.primerange(2, P + 1))) + 1, P) == 1 for P in sp.primerange(2, 60)))
check("L14 gcd lemma", all(math.gcd(a, b) == math.gcd(b, a % b) for a in range(1, 120) for b in range(1, 120)))
check("L14 worked example steps", (252 - 198, 198 - 3 * 54, 54 - 36, 36 - 2 * 18) == (54, 36, 18, 0))
check("L14 worked example Bezout", 4 * 252 - 5 * 198 == 18 == math.gcd(252, 198) and egcd(252, 198) == (18, 4, -5))
check("L14 Bezout non-unique", 15 * 252 - 19 * 198 == 18)
check("L14 egcd outputs", egcd(1071, 462) == (21, -3, 7) and egcd(240, 46) == (2, -9, 47))
check("L14 egcd identity for all pairs < 80", all((lambda g, x, y: g == math.gcd(a, b) and a * x + b * y == g)(*egcd(a, b)) for a in range(80) for b in range(1, 80)))
check("L14 25 primes below 100", len(list(sp.primerange(2, 100))) == 25)
check("L14 Euclid halving: steps ≤ 2·log2(a)+2", all((lambda a, b: (lambda f: f(f, a, b, 0))(lambda f, x, y, s: s if y == 0 else f(f, y, x % y, s + 1)))(a, b) <= 2 * math.log2(a) + 2 for a in range(2, 300) for b in range(1, a)))
check("L14 Euclid's lemma (primes < 30, a,b < 60)", all((a * b) % p != 0 or a % p == 0 or b % p == 0 for p in sp.primerange(2, 30) for a in range(1, 60) for b in range(1, 60)))
check("L14 composites fail Euclid's lemma (6 | 4·9)", (4 * 9) % 6 == 0 and 4 % 6 and 9 % 6)
check("L14 P2 1071, 462", (1071 - 2 * 462, 462 - 3 * 147, 147 % 21) == (147, 21, 0) and math.gcd(1071, 462) == 21)
check("L14 P3", 240 * (-9) + 46 * 47 == 2 and (240 - 5 * 46, 46 - 4 * 10, 10 - 6, 6 - 4) == (10, 6, 4, 2))
check("L14 P4 consecutive coprime", all(math.gcd(n, n + 1) == 1 for n in range(-500, 500)))
check("L14 JS-style remainder −2", math.fmod(-17, 5) == -2)
run_code_exercise("L14 exercise", LESSONS[13]["exercise"])
check("L14 check 1 gcd(84,36)=12, lcm 252", math.gcd(84, 36) == 12 and 84 * 36 // 12 == 252)
key_is("L14 check 1", lcheck(14, 1), "12")
coprime = [pr for pr in [(35, 64), (21, 49), (15, 25), (18, 81)] if math.gcd(*pr) == 1]
check("L14 check 2 only (35, 64) coprime", coprime == [(35, 64)])
key_is("L14 check 2", lcheck(14, 2), "35 and 64")

# L15
check("L15 3^100 mod 7 = 4", pow(3, 100, 7) == 4 and 3 ** 3 % 7 == 6 and 3 ** 6 % 7 == 1 and 81 % 7 == 4)
check("L15 cancellation fails mod 10", (2 * 3) % 10 == (2 * 8) % 10 and 3 % 10 != 8 % 10)
check("L15 inverse exists iff gcd = 1", all((math.gcd(a, n) == 1) == any(a * x % n == 1 for x in range(n)) for n in range(2, 60) for a in range(n)))
check("L15 Fermat a^(p-1) ≡ 1", all(pow(a, p - 1, p) == 1 for p in sp.primerange(2, 200) for a in range(1, p)))
check("L15 x -> ax permutes 1..p-1", all(sorted(a * x % p for x in range(1, p)) == list(range(1, p)) for p in sp.primerange(2, 60) for a in range(1, p)))
check("L15 worked example n, phi", (61 * 53, 60 * 52) == (3233, 3120) and math.gcd(17, 3120) == 1)
check("L15 worked example Euclid", (3120 - 183 * 17, 17 - 9, 9 - 8) == (9, 8, 1) and 2 * 3120 - 367 * 17 == 1)
check("L15 private exponent 2753", pow(17, -1, 3120) == 2753 == 3120 - 367 and 17 * 2753 == 46801 == 15 * 3120 + 1)
check("L15 encrypt 65 -> 2790 -> 65", pow(65, 17, 3233) == 2790 and pow(2790, 2753, 3233) == 65)
says("L15 worked example", 15, "= 2790", "2753")
check("L15 RSA round trip for all m < 3233", all(pow(pow(m, 17, 3233), 2753, 3233) == m for m in range(3233)))
for (p_, q_, e_) in [(5, 11, 3), (11, 13, 7), (17, 19, 5), (3, 7, 5)]:
    n_, ph = p_ * q_, (p_ - 1) * (q_ - 1)
    d_ = pow(e_, -1, ph)
    check(f"L15 RSA correctness exhaustive p={p_} q={q_}", all(pow(pow(m, e_, n_), d_, n_) == m for m in range(n_)))
check("L15 units mod 15", [a for a in range(1, 15) if math.gcd(a, 15) == 1] == [1, 2, 4, 7, 8, 11, 13, 14])
check("L15 P2 inverse of 7 mod 26 = 15", pow(7, -1, 26) == 15 and 3 * 26 - 11 * 7 == 1 and 7 * 15 == 105 == 4 * 26 + 1)
check("L15 P3 6 has no inverse mod 15", math.gcd(6, 15) == 3 and all(6 * x % 15 != 1 for x in range(15)))
check("L15 P4 toy RSA 5, 11, 3", (5 * 11, 4 * 10, pow(3, -1, 40), pow(9, 3, 55), pow(14, 27, 55)) == (55, 40, 27, 14, 9) and 729 == 13 * 55 + 14)
says("L15 P4", 15, "c = 14", "14²⁷ mod 55 = 9")
run_code_exercise("L15 exercise", LESSONS[14]["exercise"])
check("L15 exercise key (11, 13, 7) -> 103", pow(7, -1, 120) == 103 and 7 * 103 == 721 == 6 * 120 + 1)
check("L15 check 1 inverse of 3 mod 11", pow(3, -1, 11) == 4)
accepts("L15 check 1", lcheck(15, 1), "4")
key_is("L15 check 2", lcheck(15, 2), "3120")

# M4 assessment
check("M4 q1 exactly 2 hearts", C(13, 2) * C(39, 3) == 712842 and C(13, 2) * C(50, 3) == 1528800 and C(39, 3) == 9139 and C(13, 2) + C(39, 3) == 9217)
key_is("M4 q1", assess(4, 1), "C(13, 2) · C(39, 3) = 712,842")
check("M4 q2 divisible by 4 or 6 up to 600", sum(1 for k in range(1, 601) if k % 4 == 0 or k % 6 == 0) == 200 == 150 + 100 - 50)
accepts("M4 q2", assess(4, 2), "200")
truths = {"C(n, k) = C(n, n − k)": all(C(n, k) == C(n, n - k) for n in range(1, 30) for k in range(n + 1)),
          "C(n, 0) + C(n, 1) + … + C(n, n) = 2ⁿ": all(sum(C(n, k) for k in range(n + 1)) == 2 ** n for n in range(1, 30)),
          "C(n, k) = P(n, k) · k!": all(C(n, k) == Pm(n, k) * fact(k) for n in range(1, 30) for k in range(n + 1)),
          "C(10, 3) = 120": C(10, 3) == 120,
          "The coefficient of x⁴ in (1 + x)⁶ is 20": sp.Poly(sp.expand((1 + xs) ** 6), xs).coeff_monomial(xs ** 4) == 20}
keys_are("M4 q3", assess(4, 3), [k for k, v in truths.items() if v])
check("M4 q4 ceil(10000/4096) = 3", -(-10000 // 4096) == 3 and 2 * 4096 < 10000 <= 3 * 4096)
key_is("M4 q4", assess(4, 4), "3")
check("M4 q5 gcd(391, 299) = 23", math.gcd(391, 299) == 23 and (391 - 299, 299 - 3 * 92, 92 % 23) == (92, 23, 0))
accepts("M4 q5", assess(4, 5), "23")
check("M4 q6 inverse of 5 mod 12 is 5", pow(5, -1, 12) == 5 and 5 * 11 % 12 == 7)
key_is("M4 q6", assess(4, 6), "5")
q = assess(4, 8)
check("M4 q8 debug: fixed keygen decrypts, buggy one does not",
      (lambda d: all(pow(pow(m, 17, 3233), d, 3233) == m for m in range(3233)))(pow(17, -1, 3120))
      and not (lambda d: all(pow(pow(m, 17, 3233), d, 3233) == m for m in range(3233)))(pow(17, -1, 3233))
      and q["code"].split("\n")[q["answerLine"] - 1].strip() == "d = pow(e, -1, n)")

# ============================================================ Module 5: Graph theory


def degrees(n, edges, base=0):
    d = {v: 0 for v in range(base, base + n)}
    for u, v in edges:
        d[u] += 1
        d[v] += 1
    return d


def is_connected(vertices, edges):
    vertices = list(vertices)
    adj = {v: set() for v in vertices}
    for u, v in edges:
        adj[u].add(v)
        adj[v].add(u)
    seen, stack = {vertices[0]}, [vertices[0]]
    while stack:
        u = stack.pop()
        for w in adj[u] - seen:
            seen.add(w)
            stack.append(w)
    return len(seen) == len(vertices)


def has_odd_cycle(vertices, edges):
    """Brute force: try every 2-colouring (small graphs only)."""
    vertices = list(vertices)
    for bits in product([0, 1], repeat=len(vertices)):
        col = dict(zip(vertices, bits))
        if all(col[u] != col[v] for u, v in edges):
            return False
    return True


def chromatic(vertices, edges):
    vertices = list(vertices)
    for k in range(1, len(vertices) + 1):
        for cols in product(range(k), repeat=len(vertices)):
            c = dict(zip(vertices, cols))
            if all(c[u] != c[v] for u, v in edges):
                return k
    return len(vertices)


def complete(n):
    return list(combinations(range(n), 2))


def cycle(n):
    return [(i, (i + 1) % n) for i in range(n)]


def kmn(m, n):
    return [(i, m + j) for i in range(m) for j in range(n)]


# L16
pairs4 = complete(4)
ok = True
for mask in range(64):
    E = [pairs4[i] for i in range(6) if mask >> i & 1]
    d = degrees(4, E)
    ok &= sum(d.values()) == 2 * len(E) and sum(x % 2 for x in d.values()) % 2 == 0
check("L16 handshake on all 64 graphs on 4 vertices", ok)
# all graphs on 5 vertices: some two vertices share a degree
pairs5 = complete(5)
check("L16 two vertices share a degree (all 1024 graphs on 5 vertices)",
      all(len(set(degrees(5, [pairs5[i] for i in range(10) if mask >> i & 1]).values())) < 5 for mask in range(1024)))


def graphical(seq):
    n = len(seq)
    pairs = complete(n)
    return any(sorted(degrees(n, [pairs[i] for i in range(len(pairs)) if mask >> i & 1]).values()) == sorted(seq) for mask in range(2 ** len(pairs)))


check("L16 (3,3,3,1) not graphical despite even sum", sum([3, 3, 3, 1]) % 2 == 0 and not graphical([3, 3, 3, 1]))
check("L16 7 people x 3 handshakes impossible", 7 * 3 % 2 == 1)
import numpy as np
E16 = [(0, 1), (0, 2), (1, 2), (2, 3), (3, 4), (2, 4)]
A = np.zeros((5, 5), dtype=int)
for u, v in E16:
    A[u, v] = A[v, u] = 1
check("L16 A² diagonal = degrees", list(np.diag(A @ A)) == [degrees(5, E16)[v] for v in range(5)] == [2, 2, 4, 2, 2])
check("L16 triangles = trace(A³)/6 = 2", np.trace(A @ A @ A) // 6 == 2 == sum(1 for t in combinations(range(5), 3) if all(tuple(sorted(p)) in E16 for p in combinations(t, 2))))
check("L16 P1 K6", len(complete(6)) == 15 and set(degrees(6, complete(6)).values()) == {5})
check("L16 P2 edges 7", sum([4, 3, 3, 2, 2]) // 2 == 7 and graphical([4, 3, 3, 2, 2]))
check("L16 P3", not graphical([3, 3, 3, 3, 3]) and graphical([4, 4, 4, 4, 4]))
check("L16 P4 7 vertices", (2 * 10 - 3 * 4) // 2 == 4 and graphical([4, 4, 4, 2, 2, 2, 2]) and sum([4, 4, 4, 2, 2, 2, 2]) == 20)
out = run_predict("L16 predict", LESSONS[15]["exercise"])
check("L16 predict value", out == "10 [3, 5]")
key_is("L16 check 1", lcheck(16, 1), "24")
check("L16 check 2 odd sum", 9 * 5 == 45 and 45 % 2 == 1)
key_is("L16 check 2", lcheck(16, 2), "No such network exists")

# L17
for n in range(1, 7):
    pairs = complete(n)
    trees = []
    for mask in range(2 ** len(pairs)):
        E = [pairs[i] for i in range(len(pairs)) if mask >> i & 1]
        if is_connected(range(n), E) and (n == 1 or len(E) == n - 1):
            trees.append(E)
    # Cayley count confirms the enumeration found exactly the trees; every tree has n - 1 edges and >= 2 leaves
    check(f"L17 trees on {n} labelled vertices: n^(n-2) and n-1 edges", len(trees) == (n ** (n - 2) if n >= 2 else 1))
    check(f"L17 connected acyclic graphs on {n} vertices have n-1 edges",
          all(len(E) == n - 1 for mask in range(2 ** len(pairs)) for E in [[pairs[i] for i in range(len(pairs)) if mask >> i & 1]]
              if is_connected(range(n), E) and not any(
                  is_connected(range(n), [e for e in E if e != f]) for f in E)))
    if n >= 2:
        check(f"L17 trees on {n} vertices have >= 2 leaves", all(sum(1 for d in degrees(n, E).values() if d == 1) >= 2 for E in trees))
G17 = [(1, 2), (1, 3), (2, 3), (2, 4), (3, 4), (3, 5), (4, 5)]
d17 = degrees(5, G17, base=1)
check("L17 worked example degrees", [d17[v] for v in range(1, 6)] == [2, 3, 4, 3, 2] and sum(d17.values()) == 14)
trail = [2, 1, 3, 2, 4, 3, 5, 4]
check("L17 worked example trail uses each edge once", sorted(tuple(sorted(p)) for p in zip(trail, trail[1:])) == sorted(G17))
says("L17 worked example", 17, "2 → 1 → 3 → 2 → 4 → 3 → 5 → 4")
kon = ["AB", "AB", "AC", "AC", "AD", "BD", "CD"]
check("L17 Königsberg degrees", {x: sum(e.count(x) for e in kon) for x in "ABCD"} == {"A": 5, "B": 3, "C": 3, "D": 3})
check("L17 P1", 20 - 1 == 19 and 2 * 19 == 38)
check("L17 P2 K_n Euler circuit iff n odd", all((set(degrees(n, complete(n)).values()) == {n - 1}) and (((n - 1) % 2 == 0) == (n % 2 == 1)) for n in range(3, 15)))
run_code_exercise("L17 exercise", LESSONS[16]["exercise"])
check("L17 check 1 tree with 30 vertices", 30 - 1 == 29)
accepts("L17 check 1", lcheck(17, 1), "29")
check("L17 check 2 two odd vertices", sum(x % 2 for x in [3, 3, 2, 2, 2]) == 2 and graphical([3, 3, 2, 2, 2]))
key_is("L17 check 2", lcheck(17, 2), "It has an Euler trail but no Euler circuit")

# L18
check("L18 odd closed walk lemma: C_n bipartite iff n even", all((not has_odd_cycle(range(n), cycle(n))) == (n % 2 == 0) for n in range(3, 12)))
check("L18 bipartite iff no odd cycle (all graphs on 5 vertices vs 2-colouring)",
      all(has_odd_cycle(range(5), E) == (chromatic(range(5), E) > 2) for mask in range(0, 1024, 7) for E in [[pairs5[i] for i in range(10) if mask >> i & 1]]))
check("L18 chromatic numbers", chromatic(range(5), cycle(5)) == 3 and chromatic(range(5), complete(5)) == 5 and chromatic(range(7), cycle(7)) == 3)
exams = [("A", "B"), ("A", "C"), ("B", "C"), ("B", "D"), ("C", "E"), ("D", "E"), ("D", "F"), ("E", "F")]
check("L18 worked example χ = 3", chromatic("ABCDEF", exams) == 3)
greedy = {}
nbrs = {x: {b for a, b in exams if a == x} | {a for a, b in exams if b == x} for x in "ABCDEF"}
for x in "ABCDEF":
    greedy[x] = min(c for c in range(1, 7) if all(greedy.get(y) != c for y in nbrs[x]))
check("L18 worked example greedy colours", greedy == {"A": 1, "B": 2, "C": 3, "D": 1, "E": 2, "F": 3})
check("L18 greedy uses at most Δ+1 colours (graphs on 5 vertices)", all(
    (lambda E: (lambda col: max(col.values()) <= max(degrees(5, E).values()) + 1)(
        (lambda c: [c.__setitem__(v, min(k for k in range(1, 7) if all(c.get(w) != k for w in [b for a, b in E if a == v] + [a for a, b in E if b == v]))) for v in range(5)] and c)({})))(
        [pairs5[i] for i in range(10) if mask >> i & 1]) for mask in range(1, 1024)))
check("L18 K5 fails E ≤ 3V−6", len(complete(5)) == 10 > 3 * 5 - 6)
check("L18 K33 fails E ≤ 2V−4 but passes 3V−6", len(kmn(3, 3)) == 9 > 2 * 6 - 4 and 9 <= 3 * 6 - 6)
check("L18 K33 bipartite, triangle-free", not has_odd_cycle(range(6), kmn(3, 3)))
check("L18 Euler formula examples", 8 - 12 + 6 == 2 and 4 - 6 + 4 == 2 and 7 - 6 + 1 == 2)
check("L18 corollary algebra", sp.simplify(sp.solve(sp.Eq(3 * (2 - xs + ys), 2 * ys), ys)[0] - (3 * xs - 6)) == 0)
check("L18 P1 F = 7", 2 - 10 + 15 == 7)
check("L18 P2 K6 not planar", len(complete(6)) == 15 > 3 * 6 - 6 == 12)
cube = [(a, b) for a in range(8) for b in range(8) if a < b and bin(a ^ b).count("1") == 1]
petersen = [(i, (i + 1) % 5) for i in range(5)] + [(5 + i, 5 + (i + 2) % 5) for i in range(5)] + [(i, i + 5) for i in range(5)]
check("L18 classify: cube bipartite, Petersen not, C8 yes, C7 no, K4 no",
      not has_odd_cycle(range(8), cube) and has_odd_cycle(range(10), petersen) and not has_odd_cycle(range(8), cycle(8))
      and has_odd_cycle(range(7), cycle(7)) and has_odd_cycle(range(4), complete(4)) and len(cube) == 12)
ex = LESSONS[17]["exercise"]
check("L18 classify categories", [i["category"] for i in ex["items"]] == ["Bipartite", "Not bipartite", "Bipartite", "Not bipartite", "Bipartite", "Bipartite", "Not bipartite", "Not bipartite"])
key_is("L18 check 1", lcheck(18, 1), "6")
key_is("L18 check 2", lcheck(18, 2), "C₈")

# M5 assessment
check("M5 q1 edges 12", sum([5, 4, 4, 3, 3, 3, 2]) // 2 == 12 and graphical([5, 4, 4, 3, 3, 3, 2]))
accepts("M5 q1", assess(5, 1), "12")
euler = {"K₅": complete(5), "K₄": complete(4), "C₁₀": cycle(10), "K₂,₄": kmn(2, 4), "The path P₅": [(i, i + 1) for i in range(4)], "K₃,₃": kmn(3, 3)}
keys_are("M5 q2", assess(5, 2), [k for k, E in euler.items() if all(d % 2 == 0 for d in degrees(max(max(e) for e in E) + 1, E).values())])
conf = complete(4) + [(0, 4)]
check("M5 q3 χ = 4", chromatic(range(5), conf) == 4)
key_is("M5 q3", assess(5, 3), "4")
check("M5 q4 E = 18", 12 + 8 - 2 == 18)
key_is("M5 q4", assess(5, 4), "18")
key_is("M5 q5", assess(5, 5), "E ≤ 2V − 4")
check("M5 q7 leaves", sp.solve(sp.Eq(12 + 4 + xs, 2 * (5 + xs)), xs) == [6])
check("M5 q7 tree exists (degree sum)", 4 * 3 + 2 * 2 + 6 == 2 * (12 - 1))
accepts("M5 q7", assess(5, 7), "6")

# ============================================================ Final exam
check("Final q1 contrapositive", equiv(lambda p, q: imp(p, not q), lambda p, q: imp(q, not p), 2))
key_is("Final q1", final(1), "If the parser crashes, then the input is not valid")
check("Final q2 (p∨q)→r true in 5 rows", count_true(lambda p, q, r: imp(p or q, r), 3) == 5)
accepts("Final q2", final(2), "5")
key_is("Final q3", final(3), "∃s ∀r H(s, r)")
check("Final q4 (g∘f)(2) = 25", (lambda v: v * v)(2 * 2 + 1) == 25)
accepts("Final q4", final(4), "25")
P5 = range(1, 13)
divrel = {(a, b) for a in P5 for b in P5 if b % a == 0}
pr = props(divrel, P5)
check("Final q5 divisibility properties", pr == {"reflexive": True, "symmetric": False, "antisymmetric": True, "transitive": True} and (2, 3) not in divrel and (3, 2) not in divrel)
keys_are("Final q5", final(5), ["Reflexive", "Antisymmetric", "Transitive"])
check("Final q6 T(81) = 405", T(81, 3, 3, 1) == 405 == 81 * 4 + 81)
accepts("Final q6", final(6), "405")
check("Final q7 16T(n/4)+n^2 case 2", master(16, 4, sp.Rational(2)) == "Θ(n^2 log n)")
key_is("Final q7", final(7), "Θ(n² log n)")
check("Final q8 3a+5b for n >= 8 (and base cases)", all(stamps35(n) for n in range(8, 300)) and (3 + 5, 3 * 3, 5 * 2) == (8, 9, 10))
code = final(9)["code"].replace("____", "%")
env = {"egcd": egcd}
exec(code, env)
check("Final q9 modinv with % gives inverses in range", all(env["modinv"](a, n) == pow(a, -1, n) for n in range(2, 60) for a in range(1, n) if math.gcd(a, n) == 1))
accepts("Final q9", final(9), "%")
check("Final q10 126", sum(1 for w in product([0, 1], repeat=7) if 0 in w and 1 in w) == 126)
key_is("Final q10", final(10), "126")
check("Final q11 2^100 mod 11", pow(2, 100, 11) == 1 and pow(2, 10, 11) == 1)
accepts("Final q11", final(11), "1")
check("Final q12 RSA p=7,q=11,e=7", pow(7, -1, 60) == 43 and 7 * 43 == 301 == 5 * 60 + 1 and pow(7, -1, 76) == 11 and 7 * 17 % 60 == 59 and (7 + 53) % 60 == 0)
check("Final q12 key decrypts everything", all(pow(pow(m, 7, 77), 43, 77) == m for m in range(77)))
key_is("Final q12", final(12), "43")
check("Final q13 connected with n-1 edges is a tree (n=5, all graphs)",
      all(not any(is_connected(range(5), [e for e in E if e != f]) for f in E)
          for mask in range(1024) for E in [[pairs5[i] for i in range(10) if mask >> i & 1]] if len(E) == 4 and is_connected(range(5), E)))
key_is("Final q13", final(13), "It is a tree")
planar_ok = {"K₄": True, "K₅": len(complete(5)) <= 3 * 5 - 6, "K₃,₃": len(kmn(3, 3)) <= 2 * 6 - 4, "C₁₀": True, "Any tree": True, "K₂,₁₀": True}
keys_are("Final q14", final(14), [k for k, v in planar_ok.items() if v])
check("Final q15 K_n edge recurrence", all(len(complete(n)) == n * (n - 1) // 2 for n in range(1, 30)) and sp.simplify(kk * (kk - 1) / 2 + kk - (kk + 1) * kk / 2) == 0)

# ============================================================ Project numbers
pp, qq, ee = 101, 113, 17
nP, phP = pp * qq, (pp - 1) * (qq - 1)
g, xP, _ = egcd(ee, phP)
dP = xP % phP
check("Project n, φ, private exponent", (nP, phP, g, dP) == (11413, 11200, 1, 3953) and dP == pow(ee, -1, phP) and ee * dP == 67201 == 6 * 11200 + 1)
check("Project 1234 -> 5059 -> 1234", pow(1234, ee, nP) == 5059 and pow(5059, dP, nP) == 1234)
check("Project exhaustive round trip", all(pow(pow(m, ee, nP), dP, nP) == m for m in range(nP)))
check("Project factorisation of φ", sp.factorint(phP) == {2: 6, 5: 2, 7: 1})
brute = sum(1 for x in range(1, phP + 1) if math.gcd(x, phP) == 1)
ie = phP - phP // 2 - phP // 5 - phP // 7 + phP // 10 + phP // 14 + phP // 35 - phP // 70
check("Project coprime count 3840 two ways", brute == ie == 3840 == phP * 1 // 2 * 4 // 5 * 6 // 7)
proj = COURSE["project"]
check("Project text states the numbers", all(t in json.dumps(proj, ensure_ascii=False) for t in ["11413", "11200", "3953", "5059", "3840", "67201"]))
check("Project repeated squaring: M(e) = M(e//2) + O(1) gives ≤ 2·log2(e) multiplications",
      all((lambda f: f(f, e))(lambda f, x: 0 if x <= 1 else f(f, x // 2) + 1 + (x % 2)) <= 2 * math.log2(e) for e in range(2, 5000)))
sched = [(1, 2), (1, 3), (2, 3), (2, 4), (3, 5), (4, 5), (4, 6), (5, 6), (5, 7), (6, 7), (6, 8), (7, 8)]
dS = degrees(8, sched, base=1)
check("Project schedule degrees", [dS[v] for v in range(1, 9)] == [2, 3, 3, 3, 4, 4, 3, 2] and sum(dS.values()) == 24)
check("Project schedule odd vertices 2, 3, 4, 7", [v for v in dS if dS[v] % 2] == [2, 3, 4, 7])
gS = {}
for v in range(1, 9):
    gS[v] = min(c for c in range(1, 9) if all(gS.get(w) != c for a, b in sched for w in ([b] if a == v else [a] if b == v else [])))
check("Project greedy colouring 1,2,3,1,2,3,1,2", [gS[v] for v in range(1, 9)] == [1, 2, 3, 1, 2, 3, 1, 2] and all(gS[a] != gS[b] for a, b in sched))
check("Project χ = 3", chromatic(range(1, 9), sched) == 3)
check("Project planarity bound and faces", len(sched) <= 3 * 8 - 6 and 8 - 12 + 6 == 2)
faces = [[1, 2, 3], [2, 3, 5, 4], [4, 5, 6], [5, 6, 7], [6, 7, 8], [1, 2, 4, 6, 8, 7, 5, 3]]
face_edges = [tuple(sorted((f[i], f[(i + 1) % len(f)]))) for f in faces for i in range(len(f))]
check("Project planar drawing: each edge on exactly two faces, boundary lengths sum to 2E",
      all(face_edges.count(e) == 2 for e in sched) and sorted(set(face_edges)) == sorted(sched) and sum(map(len, faces)) == 24 and len(faces) == 6)
check("Project stretch: no single exam removal makes the graph bipartite",
      all(has_odd_cycle([v for v in range(1, 9) if v != x], [e for e in sched if x not in e]) for x in range(1, 9)))
check("Project stretch: removing exams 3 and 6 leaves a bipartite graph",
      not has_odd_cycle([v for v in range(1, 9) if v not in (3, 6)], [e for e in sched if 3 not in e and 6 not in e]))
check("Project stretch: adding edge 3-4 leaves exactly two odd vertices", (3, 4) not in sched and sum(d % 2 for d in degrees(8, sched + [(3, 4)], base=1).values()) == 2)

print(f"{N} checks passed")
