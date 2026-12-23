"""
Verification for content/courses/calculus-for-machine-learning.js.

Recomputes every worked example, practice answer, question key, accepted answer,
exercise and project number in the course independently (SymPy for exact
derivatives, limits and integrals; NumPy and central differences for numeric
values and gradient formulas). Where a value is stored in the course file
(question keys, accept lists, exercise solutions and tests), the course is
loaded through Node and the stored value is compared with the recomputation.

Run from the repository root:
    python docs/course-production/mathematics/verification/calculus-for-machine-learning.py
The last line printed is "N checks passed".
"""
import json
import math
import os
import pathlib
import subprocess
import sys

import numpy as np
import sympy as sp

ROOT = pathlib.Path(__file__).resolve().parents[4]
COURSE_FILE = ROOT / "content" / "courses" / "calculus-for-machine-learning.js"

N = 0


def check(label, cond):
    """Assert one fact about the course; label names where it lives."""
    global N
    assert cond, f"FAILED: {label}"
    N += 1


def same(a, b):
    """Exact symbolic equality."""
    return sp.simplify(sp.sympify(a) - sp.sympify(b)) == 0


def close(a, b, tol=1e-9):
    return abs(float(a) - float(b)) <= tol * max(1.0, abs(float(b)))


def cdiff(f, x, h=1e-6):
    return (f(x + h) - f(x - h)) / (2 * h)


def num_grad(f, w, h=1e-6):
    w = np.array(w, dtype=float)
    g = np.zeros_like(w)
    for i in np.ndindex(w.shape):
        e = np.zeros_like(w)
        e[i] = h
        g[i] = (f(w + e) - f(w - e)) / (2 * h)
    return g


# ---------------------------------------------------------------- load course
_js = (
    "const c = (await import(process.argv[1])).default;"
    "process.stdout.write(JSON.stringify(c));"
)
COURSE = json.loads(
    subprocess.run(
        ["node", "--input-type=module", "-e", _js, COURSE_FILE.as_uri()],
        check=True, capture_output=True, text=True,
    ).stdout
)
LESSONS = {l["id"]: l for m in COURSE["modules"] for l in m["lessons"]}
ALLQ = []
for m in COURSE["modules"]:
    for l in m["lessons"]:
        ALLQ += [(f"check {l['id']}", q) for q in l["check"]]
    ALLQ += [(f"assessment {m['id']}", q) for q in m["assessment"]["questions"]]
ALLQ += [("final", q) for q in COURSE.get("final", {}).get("questions", [])]


def Q(fragment):
    """The unique question whose prompt (or scenario) contains fragment."""
    hits = [q for _, q in ALLQ if fragment in q["prompt"] or fragment in q.get("scenario", "")]
    assert len(hits) == 1, f"question lookup '{fragment}' found {len(hits)}"
    return hits[0]


def key(q):
    return q["options"][q["answer"]]


def keys(q):
    return sorted(q["answers"])


def accepts_number(q, value, tol=1e-9):
    """Every accept entry parses to value, and at least one exists."""
    vals = []
    for a in q["accept"]:
        t = a.replace("−", "-").replace(" ", "")
        try:
            vals.append(float(sp.Rational(t)) if "/" in t else float(t))
        except Exception:
            vals.append(None)
    numeric = [v for v in vals if v is not None]
    return numeric and all(abs(v - value) <= tol for v in numeric)


def run_exercise(lesson_id):
    """Run an exercise solution and its tests with the stdlib only; the starter must fail."""
    ex = LESSONS[lesson_id]["exercise"]
    assert ex["type"] == "code" and ex["language"] == "python"
    for src, should_pass in [(ex["solution"], True), (ex["starter"], False)]:
        env = {}
        try:
            exec(src, env)
            results = [bool(eval(t["check"], env)) for t in ex["tests"]]
        except Exception:
            results = [False]
        check(f"{lesson_id} exercise {'solution passes' if should_pass else 'starter fails'}",
              all(results) == should_pass)
    return ex


def run_print(code):
    """Run a snippet and return what it prints."""
    import contextlib
    import io
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(code, {})
    return buf.getvalue().rstrip("\n")


x, h, y, z, w, t, a, b = sp.symbols("x h y z w t a b", real=True)
sig = lambda s: 1 / (1 + sp.exp(-s))
sigf = lambda s: 1 / (1 + math.exp(-s))

# ============================================================== MODULE 1
# ---- Lesson 1: functions-in-ml
Lw = (2 * w - 6) ** 2
Lf = sp.lambdify(w, Lw)
check("L1 worked L(1)=16", Lf(1) == 16)
check("L1 worked L(2)=4, rate -12", Lf(2) == 4 and (Lf(2) - Lf(1)) / 1 == -12)
check("L1 worked L(1.5)=9, rate -14", Lf(1.5) == 9 and (Lf(1.5) - Lf(1)) / 0.5 == -14)
check("L1 worked L(1.1)=14.44, rate -15.6", close(Lf(1.1), 14.44) and close((Lf(1.1) - 16) / 0.1, -15.6))
check("L1 worked L(1.01)=15.8404, rate -15.96", close(Lf(1.01), 15.8404) and close((Lf(1.01) - 16) / 0.01, -15.96))
check("L1 worked limit is -16", sp.diff(Lw, w).subs(w, 1) == -16)
check("L1 worked best weight w=3", sp.solve(sp.Eq(Lw, 0), w) == [3])
check("L1 sigma(0)=0.5", sig(sp.Integer(0)) == sp.Rational(1, 2))
check("L1 practice 1 ReLU values", max(0, -3) == 0 and max(0, 2.5) == 2.5)
check("L1 practice 2 [1,3] rate 4", (9 - 1) / 2 == 4)
check("L1 practice 2 [1,1.1] rate 2.1", close((1.1 ** 2 - 1) / 0.1, 2.1))
check("L1 practice 3 (3w-6)^2 zero at w=2", sp.solve(sp.Eq((3 * w - 6) ** 2, 0), w) == [2])
check("L1 match: log 1 = 0 and exp positive", sp.log(1) == 0 and sp.exp(-50) > 0)
q = Q("over the interval [2, 4]")
check("L1 check avg rate of x^2 on [2,4] = 6", key(q) == "6" and (16 - 4) / (4 - 2) == 6)
q = Q("At w = 1 you measure the average rate of change over [1, 1.1]")
check("L1 check scenario rate is negative so increasing w lowers L", close((Lf(1.1) - Lf(1)) / 0.1, -15.6) and key(q).startswith("Increasing w"))

# ---- Lesson 2: limits-and-continuity
f2 = (x ** 2 - 4) / (x - 2)
for xv, fv in [(1.9, 3.9), (1.99, 3.99), (2.01, 4.01), (2.1, 4.1)]:
    check(f"L2 table f({xv})={fv}", close(float(f2.subs(x, xv)), fv, 1e-9))
check("L2 hole limit 4", sp.limit(f2, x, 2) == 4)
check("L2 eps-delta 3x+1: |f-7| = 3|x-2|", same(sp.Abs(3 * x + 1 - 7) - 3 * sp.Abs(x - 2), 0))
check("L2 |x|/x one-sided limits", sp.limit(sp.Abs(x) / x, x, 0, "+") == 1 and sp.limit(sp.Abs(x) / x, x, 0, "-") == -1)
check("L2 sigmoid limits at +-inf", sp.limit(sig(x), x, sp.oo) == 1 and sp.limit(sig(x), x, -sp.oo) == 0)
check("L2 worked ((3+h)^2-9)/h -> 6", sp.limit(((3 + h) ** 2 - 9) / h, h, 0) == 6 and same(sp.expand((3 + h) ** 2 - 9), 6 * h + h ** 2))
check("L2 sin(x)/x -> 1", sp.limit(sp.sin(x) / x, x, 0) == 1)
check("L2 practice 1 -> 6", sp.limit((x ** 2 - 9) / (x - 3), x, 3) == 6)
check("L2 practice 2 -> 4", sp.limit((x ** 2 + 2 * x - 3) / (x - 1), x, 1) == 4 and same(x ** 2 + 2 * x - 3, (x - 1) * (x + 3)))
check("L2 practice 3 delta=eps/5", same(sp.Abs(5 * x - 2 - 3) - 5 * sp.Abs(x - 1), 0) and 5 * 1 - 2 == 3)
check("L2 practice 4 limit 2 != 3", sp.limit((x ** 2 - 1) / (x - 1), x, 1) == 2)
ex = LESSONS["limits-and-continuity"]["exercise"]
check("L2 predict output", run_print(ex["code"]) == ex["accept"][0])
q = Q("lim_{x→4} (x² − 16)/(x − 4)")
check("L2 check fill = 8", accepts_number(q, float(sp.limit((x ** 2 - 16) / (x - 4), x, 4))))
q = Q("Which of these functions are continuous at z = 0?")
H = sp.Heaviside(z, 1)  # 0 for z < 0, 1 for z >= 0
g = sp.Abs(z) / z
cont = [
    sp.limit(sig(z), z, 0) == sig(0),
    sp.limit(sp.Max(0, z), z, 0, "+") == 0 and sp.limit(sp.Max(0, z), z, 0, "-") == 0,
    sp.limit(H, z, 0, "-") == sp.limit(H, z, 0, "+"),
    sp.limit(g, z, 0, "-") == sp.limit(g, z, 0, "+"),
    sp.limit(z ** 2, z, 0) == 0,
]
check("L2 check continuity multi", keys(q) == [i for i, c in enumerate(cont) if c])

# ---- Lesson 3: derivative-as-a-limit
check("L3 quotient x^2 = 2x+h", same(((x + h) ** 2 - x ** 2) / h, 2 * x + h))
check("L3 quotient x^3 = 3x^2+3xh+h^2", same(((x + h) ** 3 - x ** 3) / h, 3 * x ** 2 + 3 * x * h + h ** 2))
check("L3 quotient 1/x", same((1 / (x + h) - 1 / x) / h, -1 / (x * (x + h))) and same(sp.diff(1 / x, x), -1 / x ** 2))
f3 = x ** 2 - 3 * x
check("L3 worked f(2)=-2", f3.subs(x, 2) == -2)
check("L3 worked f(2+h)", same(f3.subs(x, 2 + h), -2 + h + h ** 2))
check("L3 worked quotient 1+h, f'(2)=1", same((f3.subs(x, 2 + h) - f3.subs(x, 2)) / h, 1 + h) and sp.diff(f3, x).subs(x, 2) == 1)
check("L3 worked tangent x-4 at 2.1 vs f(2.1)", close(2.1 - 4, -1.9) and close(float(f3.subs(x, 2.1)), -1.89) and close(abs(-1.9 - (-1.89)), 0.01))
check("L3 central diff of x^3 = 3x^2 + h^2", same(((x + h) ** 3 - (x - h) ** 3) / (2 * h), 3 * x ** 2 + h ** 2))
check("L3 forward error of x^3 = 3xh + h^2", same(((x + h) ** 3 - x ** 3) / h - 3 * x ** 2, 3 * x * h + h ** 2))
check("L3 practice 1 (5x+2)' = 5", same(((5 * (x + h) + 2) - (5 * x + 2)) / h, 5))
check("L3 practice 2 2x^2 at 3: 12, tangent 12x-18", same((2 * (3 + h) ** 2 - 18) / h, 12 + 2 * h) and same(18 + 12 * (x - 3), 12 * x - 18))
check("L3 practice 3 central identity expansion", same((x + h) ** 3 - (x - h) ** 3, 6 * x ** 2 * h + 2 * h ** 3))
check("L3 practice 4 sqrt(4.1) tangent 2.025 vs 2.0248", close(2 + 0.25 * 0.1, 2.025) and round(math.sqrt(4.1), 4) == 2.0248 and round(2.025 - math.sqrt(4.1), 4) == 0.0002)
run_exercise("derivative-as-a-limit")
q = Q("before taking the limit, after simplifying")
check("L3 check quotient key 2x + h", key(q) == "2x + h")
q = Q("The tangent line to f(x) = x² − 3x at x = 2 is y = x − c")
check("L3 check tangent c = 4", accepts_number(q, 4))
# forward error table claims (lesson code): minimum central error near h=1e-6, forward near 1e-8
fe = {k: abs(((1 + 10.0 ** -k) ** 3 - 1) / 10.0 ** -k - 3) for k in [1, 2, 4, 6, 8, 10, 12]}
ce = {k: abs(((1 + 10.0 ** -k) ** 3 - (1 - 10.0 ** -k) ** 3) / (2 * 10.0 ** -k) - 3) for k in [1, 2, 4, 6, 8, 10, 12]}
check("L3 table: forward error smallest at 1e-8", min(fe, key=fe.get) == 8)
check("L3 table: central error smallest at 1e-6", min(ce, key=ce.get) == 6)

# ---- Module 1 assessment
q = Q("average rate of change of f(x) = x³ over [1, 3]")
check("A1 avg rate x^3 [1,3] = 13", key(q) == "13" and (27 - 1) / 2 == 13)
q = Q("lim_{h→0} ((2 + h)³ − 8)/h")
check("A1 fill limit 12", accepts_number(q, float(sp.limit(((2 + h) ** 3 - 8) / h, h, 0))))
check("A1 fill expansion 12h+6h^2+h^3", same((2 + h) ** 3 - 8, 12 * h + 6 * h ** 2 + h ** 3))
q = Q("For f(x) = (x² − 9)/(x − 3) with f(3) undefined")
check("A1 multi keys", keys(q) == [0, 2, 4] and sp.limit((x ** 2 - 9) / (x - 3), x, 3) == 6)
q = Q("A learner estimates f′(1) for f(x) = x³ with the forward difference and h = 0.1")
check("A1 scenario forward estimate 3.31", close((1.1 ** 3 - 1) / 0.1, 3.31))
check("A1 scenario central error h^2 at 1e-5", abs(((1 + 1e-5) ** 3 - (1 - 1e-5) ** 3) / 2e-5 - 3) < 1e-8)
check("A1 scenario forward h=1 error 4", close((2 ** 3 - 1) / 1 - 3, 4))
check("A1 scenario averaged forward error 0.475", close(((1.1 ** 3 - 1) / 0.1 - 3 + (1.2 ** 3 - 1) / 0.2 - 3) / 2, 0.475))
q = Q("Put the steps for computing f′(a) from the definition in order.")
check("A1 order has 4 steps", len(q["items"]) == 4)
q = Q("This function should return the tangent line y = slope·x + intercept to f at a.")
fixed = q["code"].split("\n")
fixed[q["answerLine"] - 1] = q["fix"]
env = {}
exec("\n".join(fixed), env)
s_, c_ = env["tangent_at"](lambda v: v * v - 3 * v, lambda v: 2 * v - 3, 2)
check("A1 debug fix gives y = x - 4", close(s_, 1) and close(c_, -4))
env = {}
exec(q["code"], env)
check("A1 debug original is wrong", not close(env["tangent_at"](lambda v: v * v - 3 * v, lambda v: 2 * v - 3, 2)[1], -4))

# ============================================================== MODULE 2
# ---- Lesson 4: derivative-rules
n_ = sp.symbols("n", positive=True, integer=True)
for n in range(1, 9):
    check(f"L4 power rule n={n} via expansion", sp.limit(sp.expand(((x + h) ** n - x ** n) / h), h, 0) == n * x ** (n - 1))
check("L4 binomial n=4 quotient", same(sp.expand(((x + h) ** 4 - x ** 4) / h), 4 * x ** 3 + 6 * x ** 2 * h + 4 * x * h ** 2 + h ** 3))
check("L4 sqrt derivative", same(sp.diff(sp.sqrt(x), x), 1 / (2 * sp.sqrt(x))))
fg, gg = sp.Function("f")(x), sp.Function("g")(x)
check("L4 product rule identity", same(sp.diff(fg * gg, x), sp.diff(fg, x) * gg + fg * sp.diff(gg, x)))
check("L4 product split identity", same(fg.subs(x, x + h) * gg.subs(x, x + h) - fg * gg,
      fg.subs(x, x + h) * (gg.subs(x, x + h) - gg) + gg * (fg.subs(x, x + h) - fg)))
check("L4 quotient rule identity", same(sp.diff(fg / gg, x), (sp.diff(fg, x) * gg - fg * sp.diff(gg, x)) / gg ** 2))
check("L4 x*x counterexample: f'g' = 1 != 2x", same(sp.diff(x * x, x), 2 * x))
p4 = 3 * x ** 4 - 2 * x ** 3 + 5 * x - 7
check("L4 worked p'", same(sp.diff(p4, x), 12 * x ** 3 - 6 * x ** 2 + 5) and sp.diff(p4, x).subs(x, 2) == 77)
q4 = (x ** 2 + 1) * (x ** 3 - x)
check("L4 worked q' = 5x^4 - 1", same(sp.diff(q4, x), 5 * x ** 4 - 1) and same(sp.expand(q4), x ** 5 - x))
check("L4 worked product-rule expansion", same(2 * x * (x ** 3 - x) + (x ** 2 + 1) * (3 * x ** 2 - 1), 5 * x ** 4 - 1))
for xv, dv in [(-1.0, -13), (0.5, 5), (2.0, 77)]:
    check(f"L4 table p'({xv})", close(sp.diff(p4, x).subs(x, xv), dv) and close(cdiff(sp.lambdify(x, p4), xv, 1e-5), dv, 1e-6))
check("L4 practice 1", same(sp.diff(4 * x ** 5 - 3 * x ** 2 + 2, x), 20 * x ** 4 - 6 * x))
check("L4 practice 2", same(sp.diff(x ** 2 * (3 * x + 1), x), 9 * x ** 2 + 2 * x))
d3 = sp.diff(x / (x ** 2 + 1), x)
check("L4 practice 3", same(d3, (1 - x ** 2) / (x ** 2 + 1) ** 2) and set(sp.solve(d3, x)) == {-1, 1})
for n in range(1, 6):
    check(f"L4 practice 4 x^-{n}", same(sp.diff(x ** (-n), x), -n * x ** (-n - 1)))
run_exercise("derivative-rules")
q = Q("What is the derivative of x²·(3x + 1)?")
check("L4 check key 9x^2+2x", key(q) == "9x² + 2x" and same(sp.diff(x ** 2 * (3 * x + 1), x), 9 * x ** 2 + 2 * x))
check("L4 check distractor 3x^2+2x is wrong", not same(sp.diff(x ** 2 * (3 * x + 1), x), 3 * x ** 2 + 2 * x))
q = Q("what is p′(1)?")
check("L4 check p'(1) = 11", accepts_number(q, float(sp.diff(p4, x).subs(x, 1))))

# ---- Lesson 5: chain-rule
check("L5 (3x+1)^5", same(sp.diff((3 * x + 1) ** 5, x), 15 * (3 * x + 1) ** 4))
check("L5 (x^2+1)^3", same(sp.diff((x ** 2 + 1) ** 3, x), 6 * x * (x ** 2 + 1) ** 2))
check("L5 sqrt(x^2+9)", same(sp.diff(sp.sqrt(x ** 2 + 9), x), x / sp.sqrt(x ** 2 + 9)))
check("L5 1/g", same(sp.diff(1 / gg, x), -sp.diff(gg, x) / gg ** 2))
check("L5 three-link chain product", same(sp.diff(sp.sin(sp.cos(x ** 2)), x), sp.cos(sp.cos(x ** 2)) * (-sp.sin(x ** 2)) * 2 * x))
xs_, ys_ = [1, 2, 3], [2, 4, 6]
Lmse = sum((w * xi - yi) ** 2 for xi, yi in zip(xs_, ys_)) / 3
gmse = sp.Rational(2, 3) * sum((w * xi - yi) * xi for xi, yi in zip(xs_, ys_))
check("L5 MSE derivative formula", same(sp.diff(Lmse, w), gmse))
check("L5 worked residuals and sum -28", [0 * xi - yi for xi, yi in zip(xs_, ys_)] == [-2, -4, -6] and sum((0 - yi) * xi for xi, yi in zip(xs_, ys_)) == -28)
check("L5 worked L'(0) = -56/3", sp.diff(Lmse, w).subs(w, 0) == sp.Rational(-56, 3))
check("L5 worked step 1.8667", round(0 - 0.1 * (-56 / 3), 4) == 1.8667)
check("L5 practice 1", same(sp.diff((5 * x - 2) ** 4, x), 20 * (5 * x - 2) ** 3))
check("L5 practice 2 = 4/5", sp.diff(sp.sqrt(x ** 2 + 9), x).subs(x, 4) == sp.Rational(4, 5))
check("L5 practice 3 = -16", sp.diff((w * 2 - 6) ** 2, w).subs(w, 1) == -16)
check("L5 practice 4", same(sp.diff(((2 * x + 1) ** 2 + 1) ** 3, x), 12 * (2 * x + 1) * ((2 * x + 1) ** 2 + 1) ** 2))
ex = LESSONS["chain-rule"]["exercise"]
check("L5 predict output", run_print(ex["code"]) == ex["accept"][0])
q = Q("What is the derivative of (4x − 1)⁵?")
check("L5 check key", key(q) == "20(4x − 1)⁴" and same(sp.diff((4 * x - 1) ** 5, x), 20 * (4 * x - 1) ** 4))
q = Q("A colleague writes the gradient as (2/n) Σᵢ (w·xᵢ − yᵢ)")
check("L5 scenario key: missing x_i", key(q).startswith("The factor xᵢ"))
# the wrong gradient leads to a different stationary point on noisy data
xs2, ys2 = [1, 2, 3], [2, 5, 5]
w_wrong = sp.solve(sum(w * xi - yi for xi, yi in zip(xs2, ys2)), w)[0]
w_right = sp.solve(sum((w * xi - yi) * xi for xi, yi in zip(xs2, ys2)), w)[0]
check("L5 scenario: missing x_i settles at a different weight", w_wrong != w_right)

# ---- Lesson 6: exp-log-sigmoid-relu
check("L6 (e^h-1)/h -> 1", sp.limit((sp.exp(h) - 1) / h, h, 0) == 1)
check("L6 exp derivative", same(sp.diff(sp.exp(x), x), sp.exp(x)) and same(sp.diff(sp.exp(a * x), x), a * sp.exp(a * x)))
xp = sp.symbols("xp", positive=True)
check("L6 log derivative", same(sp.diff(sp.log(xp), xp), 1 / xp))
check("L6 log(g) derivative", same(sp.diff(sp.log(gg), x), sp.diff(gg, x) / gg))
s_ = sig(z)
check("L6 sigma' raw form", same(sp.diff(s_, z), sp.exp(-z) / (1 + sp.exp(-z)) ** 2))
check("L6 sigma' = s(1-s)", same(sp.diff(s_, z), s_ * (1 - s_)))
check("L6 1 - sigma identity", same(sp.exp(-z) / (1 + sp.exp(-z)), 1 - s_))
zz = np.linspace(-20, 20, 4001)
sv = 1 / (1 + np.exp(-zz))
check("L6 max sigma' is 1/4 at 0", abs((sv * (1 - sv)).max() - 0.25) < 1e-12 and zz[np.argmax(sv * (1 - sv))] == 0)
check("L6 sigma'(5) ~ 0.0066", round(sigf(5) * (1 - sigf(5)), 4) == 0.0066)
check("L6 (1/4)^10 ~ 1e-6", 0.25 ** 10 < 1e-6 * 1.0 and 0.25 ** 10 > 0.9e-6)
check("L6 tanh'", same(sp.diff(sp.tanh(z), z), 1 - sp.tanh(z) ** 2))
check("L6 softplus' = sigma", same(sp.diff(sp.log(1 + sp.exp(z)), z), s_))
check("L6 worked d log sigma = 1 - sigma", same(sp.diff(sp.log(s_), z), 1 - s_))
check("L6 worked values 0.5 and 0.0474", 1 - sigf(0) == 0.5 and round(1 - sigf(3), 4) == 0.0474 and round(sigf(3), 4) == 0.9526)
check("L6 practice 1", same(sp.diff(sp.exp(3 * x), x), 3 * sp.exp(3 * x)) and same(sp.diff(sp.exp(-x ** 2), x), -2 * x * sp.exp(-x ** 2)))
check("L6 practice 2", same(sp.diff(sp.log(x ** 2 + 1), x), 2 * x / (x ** 2 + 1)))
check("L6 practice 3 sigma'(0) = 1/4", same(sp.diff(s_, z).subs(z, 0), sp.Rational(1, 4)))
check("L6 practice 3 sigma'(2) = 0.1050", round(sigf(2) * (1 - sigf(2)), 4) == 0.1050 and round(sigf(2), 6) == 0.880797)
check("L6 practice 4 softplus form", same(sp.exp(z) / (1 + sp.exp(z)), 1 / (sp.exp(-z) + 1)))
check("L6 ReLU one-sided derivatives", sp.limit((sp.Max(0, h) - 0) / h, h, 0, "+") == 1 and sp.limit((sp.Max(0, h) - 0) / h, h, 0, "-") == 0)
run_exercise("exp-log-sigmoid-relu")
q = Q("What is σ′(0) for the sigmoid")
check("L6 check sigma'(0) fill", accepts_number(q, 0.25))
q = Q("A 12-layer network uses sigmoid activations")
check("L6 scenario (1/4)^12 ~ 6e-8", round(0.25 ** 12 / 1e-8) == 6 and key(q).startswith("The chain rule"))
q = Q("What is the derivative of log(x² + 1)?")
check("L6 check log key", key(q) == "2x/(x² + 1)")

# ---- Lesson 7: optimisation-and-convexity
f7 = x ** 3 - 3 * x
check("L7 worked critical points", set(sp.solve(sp.diff(f7, x), x)) == {-1, 1} and same(sp.diff(f7, x), 3 * (x - 1) * (x + 1)))
check("L7 worked f''(1)=6, f(1)=-2", sp.diff(f7, x, 2).subs(x, 1) == 6 and f7.subs(x, 1) == -2)
check("L7 worked f''(-1)=-6, f(-1)=2", sp.diff(f7, x, 2).subs(x, -1) == -6 and f7.subs(x, -1) == 2)
check("L7 worked no global min", sp.limit(f7, x, -sp.oo) == -sp.oo)
check("L7 x^3, x^4, -x^4 inconclusive at 0", all(sp.diff(e, x).subs(x, 0) == 0 and sp.diff(e, x, 2).subs(x, 0) == 0 for e in [x ** 3, x ** 4, -x ** 4]))
L7 = sum((w * xi - yi) ** 2 for xi, yi in zip(xs_, ys_)) / 3
check("L7 L'' = (2/n) sum x^2", same(sp.diff(L7, w, 2), sp.Rational(2, 3) * 14))
check("L7 w* = 2 for clean data", sp.solve(sp.diff(L7, w), w) == [2])
L7b = sum((w * xi - yi) ** 2 for xi, yi in zip(xs2, ys2)) / 3
check("L7 w* = 27/14 for noisy data", sp.solve(sp.diff(L7b, w), w) == [sp.Rational(27, 14)] and round(27 / 14, 3) == 1.929)
X7 = np.array([1.0, 2.0, 3.0]); Y7 = np.array([2.0, 5.0, 5.0])
check("L7 numpy w* 1.9286", round(float(X7 @ Y7 / (X7 @ X7)), 4) == 1.9286)
f8 = x ** 4 - 2 * x ** 2
check("L7 x^4-2x^2 critical points", set(sp.solve(sp.diff(f8, x), x)) == {-1, 0, 1})
check("L7 x^4-2x^2 f'' values", sp.diff(f8, x, 2).subs(x, 1) == 8 and sp.diff(f8, x, 2).subs(x, 0) == -4 and f8.subs(x, 1) == -1)
check("L7 chord from -1 to 1 below bump", f8.subs(x, 0) > -1)
check("L7 practice 1 min at 2, value -5", sp.solve(sp.diff(2 * x ** 2 - 8 * x + 3, x), x) == [2] and (2 * x ** 2 - 8 * x + 3).subs(x, 2) == -5)
check("L7 practice 3 w* = 13/5", sp.Rational(1 * 3 + 2 * 5, 1 + 4) == sp.Rational(13, 5))
check("L7 practice 4 softplus'' = s(1-s)", same(sp.diff(sp.log(1 + sp.exp(z)), z, 2), s_ * (1 - s_)))
# classify exercise: convexity by second derivative on a grid (ReLU checked by chord inequality)
ex = LESSONS["optimisation-and-convexity"]["exercise"]
grid = np.linspace(-3, 3, 601)
fns = {
    "f(x) = x²": lambda v: v ** 2, "f(x) = exp(x)": np.exp, "f(z) = ReLU(z) = max(0, z)": lambda v: np.maximum(0, v),
    "f(x) = −log x, for x > 0": None, "f(z) = log(1 + exp(z))": lambda v: np.log1p(np.exp(v)),
    "f(x) = x³": lambda v: v ** 3, "f(z) = σ(z), the sigmoid": lambda v: 1 / (1 + np.exp(-v)), "f(x) = x⁴ − 2x²": lambda v: v ** 4 - 2 * v ** 2,
}


def convex_on(fn, pts):
    rng = np.random.default_rng(0)
    for _ in range(2000):
        u, v = rng.choice(pts, 2)
        tt = rng.random()
        if fn(tt * u + (1 - tt) * v) > tt * fn(u) + (1 - tt) * fn(v) + 1e-9:
            return False
    return True


for item in ex["items"]:
    fn = fns[item["text"]]
    pts = np.linspace(0.05, 5, 500) if fn is None else grid
    fn = (lambda v: -np.log(v)) if fn is None else fn
    check(f"L7 classify {item['text']}", convex_on(fn, pts) == (item["category"] == "Convex"))
q = Q("At a critical point of f(x) = x³ − 3x, f″ = −6")
check("L7 check local max", key(q) == "A local maximum")
q = Q("for xs = [1, 2] and ys = [3, 5]")
check("L7 check fill 2.6", accepts_number(q, 2.6))

# ---- Module 2 assessment
q = Q("What is the derivative of (x² + 3)⁴?")
check("A2 chain key", key(q) == "8x(x² + 3)³" and same(sp.diff((x ** 2 + 3) ** 4, x), 8 * x * (x ** 2 + 3) ** 3))
q = Q("given σ(z) = 0.8 at some z")
check("A2 sigma' = 0.16", accepts_number(q, 0.8 * 0.2))
q = Q("Which statements about f(x) = x⁴ − 2x² are true?")
truth = [same(sp.diff(f8, x), 4 * x ** 3 - 4 * x), sp.diff(f8, x, 2).subs(x, 0) < 0, False,
         set(sp.solve(sp.diff(f8, x), x)) - {0} == {-1, 1} and sp.diff(f8, x, 2).subs(x, 1) > 0, sp.diff(f8, x, 2).subs(x, 0) == 0]
check("A2 multi keys", keys(q) == [i for i, tv in enumerate(truth) if tv])
q = Q("A learner checks the product rule on f(x) = x · x")
check("A2 scenario central diff at 3 = 6", close(cdiff(lambda v: v * v, 3.0), 6, 1e-6))
q = Q("This code should compute the derivative of the sigmoid.")
fixed = q["code"].split("\n"); fixed[q["answerLine"] - 1] = q["fix"]
env = {}; exec("\n".join(fixed), env)
check("A2 debug fixed sigma'(0) = 0.25", close(env["sigmoid_prime"](0), 0.25))
env = {}; exec(q["code"], env)
check("A2 debug buggy sigma'(0) = 0.75", close(env["sigmoid_prime"](0), 0.75))
q = Q("Complete the derivative of the squared error (w·x − y)² with respect to w.")
env = {}; exec(q["code"].replace("____", q["accept"][0]), env)
check("A2 code blank gives correct gradient", close(env["grad"](1.5, 2.0, 6.0), cdiff(lambda v: (v * 2.0 - 6.0) ** 2, 1.5), 1e-6))

# ============================================================== MODULE 3
xx, yy, bb = sp.symbols("xx yy bb", real=True)
# ---- Lesson 8: partial-derivatives
f8_ = x ** 2 * y + 3 * y ** 2
check("L8 df/dx = 2xy", same(sp.diff(f8_, x), 2 * x * y))
check("L8 df/dy = x^2 + 6y", same(sp.diff(f8_, y), x ** 2 + 6 * y))
check("L8 second partials", same(sp.diff(f8_, x, 2), 2 * y) and sp.diff(f8_, y, 2) == 6)
check("L8 mixed partials equal 2x", same(sp.diff(f8_, x, y), 2 * x) and same(sp.diff(f8_, y, x), 2 * x))
L8 = (w * xx + bb - yy) ** 2
check("L8 dL/dw = 2 r x", same(sp.diff(L8, w), 2 * (w * xx + bb - yy) * xx))
check("L8 dL/db = 2 r", same(sp.diff(L8, bb), 2 * (w * xx + bb - yy)))
vals = {w: 1, bb: 1, xx: 2, yy: 5}
check("L8 worked residual -2, loss 4", (w * xx + bb - yy).subs(vals) == -2 and L8.subs(vals) == 4)
check("L8 worked dL/dw = -8, dL/db = -4", sp.diff(L8, w).subs(vals) == -8 and sp.diff(L8, bb).subs(vals) == -4)
check("L8 worked L(1.001,1) = 3.992004", close((1.001 * 2 + 1 - 5) ** 2, 3.992004) and close(4 - (1.001 * 2 + 1 - 5) ** 2, 0.007996, 1e-6))
W = sp.symbols("w1:4", real=True); Xv = sp.symbols("x1:4", real=True)
dot = sum(wi * xi for wi, xi in zip(W, Xv))
check("L8 d(w.x)/dw_j = x_j", all(same(sp.diff(dot, W[j]), Xv[j]) for j in range(3)))
check("L8 d||w||^2/dw_j = 2 w_j", all(same(sp.diff(sum(wi ** 2 for wi in W), W[j]), 2 * W[j]) for j in range(3)))
check("L8 practice 1", same(sp.diff(3 * x ** 2 * y - y ** 3, x), 6 * x * y) and same(sp.diff(3 * x ** 2 * y - y ** 3, y), 3 * x ** 2 - 3 * y ** 2))
v2 = {w: 2, bb: -1, xx: 3, yy: 4}
check("L8 practice 2: 6 and 2", sp.diff(L8, w).subs(v2) == 6 and sp.diff(L8, bb).subs(v2) == 2)
E = sp.exp(x * y)
check("L8 practice 3 mixed partials of exp(xy)", same(sp.diff(E, x, y), sp.diff(E, y, x)) and same(sp.diff(E, x, y), E + x * y * E))
check("L8 practice 4", all(same(sp.diff(dot ** 2, W[j]), 2 * dot * Xv[j]) for j in range(3)))
q = Q("what is ∂f/∂y at (1, 2)?")
check("L8 check 13", key(q) == "13" and sp.diff(f8_, y).subs({x: 1, y: 2}) == 13)
check("L8 check distractor 7 = x^2 + 3y", (x ** 2 + 3 * y).subs({x: 1, y: 2}) == 7)
q = Q("what is ∂L/∂w of L = (w·x + b − y)² at (w, b) = (1, 1)?")
check("L8 check fill -8", accepts_number(q, -8))

# ---- Lesson 9: gradients-and-directional-derivatives
f9 = x ** 2 + 3 * y ** 2
g9 = sp.Matrix([sp.diff(f9, x), sp.diff(f9, y)])
check("L9 grad at (1,1) = (2,6)", list(g9.subs({x: 1, y: 1})) == [2, 6])
u = sp.Matrix([sp.Rational(3, 5), sp.Rational(4, 5)])
check("L9 worked D_u = 6", (g9.subs({x: 1, y: 1}).T * u)[0] == 6)
check("L9 worked ||grad|| = sqrt40 ~ 6.325", round(math.sqrt(40), 3) == 6.325)
check("L9 worked descent direction", np.allclose(np.round(-np.array([2, 6]) / math.sqrt(40), 3), [-0.316, -0.949]))
check("L9 worked contour direction rate 0", (sp.Matrix([2, 6]).T * sp.Matrix([6, -2]))[0] == 0)
# directional derivative equals limit definition at a random point and direction
rng = np.random.default_rng(1)
for k in range(3):
    p0 = rng.normal(size=2); uu = rng.normal(size=2); uu /= np.linalg.norm(uu)
    fn = lambda v: v[0] ** 2 + 3 * v[1] ** 2
    lim = (fn(p0 + 1e-6 * uu) - fn(p0 - 1e-6 * uu)) / 2e-6
    check(f"L9 D_u f = grad . u (random {k})", close(lim, np.array([2 * p0[0], 6 * p0[1]]) @ uu, 1e-6))
# Cauchy-Schwarz: max over unit directions equals ||grad|| at angle of grad
angs = np.linspace(0, 2 * np.pi, 3601)
rates = 2 * np.cos(angs) + 6 * np.sin(angs)
check("L9 max directional derivative = ||grad||", close(rates.max(), math.sqrt(40), 1e-5))
check("L9 table: max near 72 deg", abs(math.degrees(angs[rates.argmax()]) - math.degrees(math.atan2(6, 2))) < 0.2 and round(math.degrees(math.atan2(6, 2))) == 72)
check("L9 practice 1 grad (4, 2)", [sp.diff(x ** 2 * y + y, v).subs({x: 1, y: 2}) for v in (x, y)] == [4, 2])
check("L9 practice 2 = 4 sqrt 2 ~ 5.657", same(sp.Rational(8) / sp.sqrt(2), 4 * sp.sqrt(2)) and round(8 / math.sqrt(2), 3) == 5.657)
check("L9 practice 3 grad (4,-6), norm sqrt52 ~ 7.211", list(g9.subs({x: 2, y: -1})) == [4, -6] and round(math.sqrt(52), 3) == 7.211)
check("L9 practice 3 unit descent", np.allclose(np.round(np.array([-4, 6]) / math.sqrt(52), 3), [-0.555, 0.832]))
Lp4 = (dot - yy) ** 2
check("L9 practice 4 gradient 2(w.x - y)x", all(same(sp.diff(Lp4, W[j]), 2 * (dot - yy) * Xv[j]) for j in range(3)))
run_exercise("gradients-and-directional-derivatives")
q = Q("in the direction of (1, 1)?")
check("L9 check key 8/sqrt2", key(q).startswith("8/√2") and round(8 / math.sqrt(2), 3) == 5.657)
q = Q("Which statements about the gradient ∇f at a point where ∇f ≠ 0 are true?")
# counterexample for 'points at the minimum': f = x^2 + 3y^2 at (1,1): gradient (2,6) not parallel to (1,1)
check("L9 multi: gradient not toward minimum", abs(2 * 1 - 6 * 1) > 0 and keys(q) == [0, 1, 2])

# ---- Lesson 10: multivariable-chain-rule
tt = sp.symbols("tt", real=True)
check("L10 total derivative of xy, y=x^2 is 3x^2", same(sp.diff(x * x ** 2, x), 3 * x ** 2) and same(x ** 2 + x * 2 * x, 3 * x ** 2))
s01 = sigf(0.1)
d10 = 2 * (s01 - 1) * s01 * (1 - s01)
check("L10 worked z = 0.1", close(0.5 * 1 + (-0.25) * 2 + 0.1, 0.1))
check("L10 worked a = 0.524979", round(s01, 6) == 0.524979)
check("L10 worked dL/da = -0.950042", round(2 * (s01 - 1), 6) == -0.950042)
check("L10 worked da/dz = 0.249376", round(s01 * (1 - s01), 6) == 0.249376)
check("L10 worked delta = -0.236918", round(d10, 6) == -0.236918)
check("L10 worked dw2 = -0.473835", round(2 * d10, 6) == -0.473835)


def neuron_loss(p):
    return (sigf(p[0] * 1 + p[1] * 2 + p[2]) - 1) ** 2


check("L10 neuron gradient vs central differences", np.allclose(num_grad(neuron_loss, [0.5, -0.25, 0.1]), [d10, 2 * d10, d10], atol=1e-8))
Ws = sp.symbols("W1 W2 B", real=True)
zs = Ws[0] * xx + Ws[1] * yy + Ws[2]
Lsym = (sig(zs) - t) ** 2
check("L10 symbolic neuron dL/dw1", same(sp.diff(Lsym, Ws[0]), 2 * (sig(zs) - t) * sig(zs) * (1 - sig(zs)) * xx))
check("L10 practice 1 15t^4", same(sp.diff((tt ** 2) ** 2 * 3 * tt, tt), 15 * tt ** 4) and same(2 * tt ** 2 * 3 * tt * 2 * tt + (tt ** 2) ** 2 * 3, 15 * tt ** 4))
check("L10 practice 2 total 1 + 18x", same(sp.diff(x + (3 * x) ** 2, x), 1 + 18 * x))
zuv = (x + y) * (x * y)
check("L10 practice 3", same(sp.diff(zuv, x), 2 * x * y + y ** 2) and same(x * y + (x + y) * y, 2 * x * y + y ** 2))
check("L10 practice 4 delta for y=0 is 0.261834", round(2 * s01 * s01 * (1 - s01), 6) == 0.261834)
run_exercise("multivariable-chain-rule")
check("L10 exercise L value 0.225645", round((s01 - 1) ** 2, 6) == 0.225645)
q = Q("A colleague reports df/dx = y = x²")
check("L10 scenario key", key(q).startswith("The partial ∂f/∂x; the total derivative is 3x²"))
q = Q("Let u = x + y, v = x·y and z = u·v. What is ∂z/∂x?")
check("L10 check key 2xy + y^2", key(q) == "2xy + y²" and same(sp.diff(zuv, y), x ** 2 + 2 * x * y))

# ---- Lesson 11: jacobians-and-hessians
F11 = sp.Matrix([x ** 2 * y, x + 3 * y])
J11 = F11.jacobian([x, y])
check("L11 Jacobian", J11 == sp.Matrix([[2 * x * y, x ** 2], [1, 3]]) and J11.subs({x: 1, y: 2}) == sp.Matrix([[4, 1], [1, 3]]))
F11n = lambda v: np.array([v[0] ** 2 * v[1], v[0] + 3 * v[1]])
check("L11 worked linear approx", np.allclose(F11n([1.01, 2]) - F11n([1, 2]), [0.0402, 0.01]) and np.allclose(np.array([[4, 1], [1, 3]]) @ [0.01, 0], [0.04, 0.01]))
H11 = sp.hessian(x ** 2 * y + y ** 3, (x, y))
check("L11 Hessian", H11 == sp.Matrix([[2 * y, 2 * x], [2 * x, 6 * y]]))
ev = H11.subs({x: 1, y: 1}).eigenvals()
check("L11 eigenvalues 4 +- 2 sqrt2", set(ev) == {4 + 2 * sp.sqrt(2), 4 - 2 * sp.sqrt(2)} and round(4 + 2 * math.sqrt(2), 2) == 6.83 and round(4 - 2 * math.sqrt(2), 2) == 1.17)
check("L11 char poly l^2 - 8l + 8", same(H11.subs({x: 1, y: 1}).charpoly().as_expr().subs(sp.Symbol("lambda"), z), z ** 2 - 8 * z + 8))
A3 = sp.Matrix(3, 4, sp.symbols("a0:12")); X4 = sp.Matrix(sp.symbols("q0:4")); B3 = sp.Matrix(sp.symbols("c0:3"))
check("L11 linear layer Jacobian = A", (A3 * X4 + B3).jacobian(list(X4)) == A3)
Z3 = sp.symbols("z1:4", real=True)
S = sum(sp.exp(zi) for zi in Z3)
P = sp.Matrix([sp.exp(zi) / S for zi in Z3])
Jsm = P.jacobian(list(Z3))
check("L11 softmax Jacobian = diag(p) - p p^T", sp.simplify(Jsm - (sp.diag(*P) - P * P.T)) == sp.zeros(3, 3))
check("L11 elementwise sigmoid Jacobian diagonal", sp.simplify(sp.Matrix([sig(zi) for zi in Z3]).jacobian(list(Z3)) - sp.diag(*[sig(zi) * (1 - sig(zi)) for zi in Z3])) == sp.zeros(3, 3))
zz3 = np.array([2.0, 1.0, 0.1]); pp = np.exp(zz3) / np.exp(zz3).sum()
Jn = np.column_stack([(np.exp(zz3 + 1e-6 * e) / np.exp(zz3 + 1e-6 * e).sum() - np.exp(zz3 - 1e-6 * e) / np.exp(zz3 - 1e-6 * e).sum()) / 2e-6 for e in np.eye(3)])
check("L11 softmax numeric Jacobian", np.allclose(np.diag(pp) - np.outer(pp, pp), Jn, atol=1e-9))
check("L11 softmax Jacobian columns sum to 0", np.allclose((np.diag(pp) - np.outer(pp, pp)).sum(axis=0), 0))
Asym = sp.Matrix([[2, 1], [1, 3]]); bvec = sp.Matrix([1, -1]); xv2 = sp.Matrix([x, y])
quad = (xv2.T * Asym * xv2 / 2 - bvec.T * xv2)[0]
check("L11 quadratic gradient Ax - b, Hessian A", sp.simplify(sp.Matrix([sp.diff(quad, v) for v in (x, y)]) - (Asym * xv2 - bvec)) == sp.zeros(2, 1) and sp.hessian(quad, (x, y)) == Asym)
# chain rule as matrix product: random composition
gq = sp.Matrix([sp.sin(x * y), x ** 2 + y, sp.exp(x) * y])
fq = sp.Matrix([x + y ** 2, x * y])
comp = gq.subs({x: fq[0], y: fq[1]}, simultaneous=True)
check("L11 chain rule J_{g o f} = J_g(f) J_f", sp.simplify(comp.jacobian([x, y]) - gq.jacobian([x, y]).subs({x: fq[0], y: fq[1]}, simultaneous=True) * fq.jacobian([x, y])) == sp.zeros(3, 2))
check("L11 practice 1 Jacobian 3x2", sp.Matrix([x * y, x - y, y ** 2]).jacobian([x, y]) == sp.Matrix([[y, x], [1, -1], [0, 2 * y]]))
H3 = sp.hessian(x ** 2 + x * y + 2 * y ** 2, (x, y))
check("L11 practice 3 Hessian and eigenvalues 3 +- sqrt2", H3 == sp.Matrix([[2, 1], [1, 4]]) and set(H3.eigenvals()) == {3 + sp.sqrt(2), 3 - sp.sqrt(2)} and round(3 + math.sqrt(2), 2) == 4.41 and round(3 - math.sqrt(2), 2) == 1.59)
A22 = sp.Matrix([[1, 2], [3, -1]])
uvec = A22 * xv2
gnorm = (uvec.T * uvec)[0]
check("L11 practice 4 grad ||Ax||^2 = 2 A^T A x", sp.simplify(sp.Matrix([sp.diff(gnorm, v) for v in (x, y)]) - 2 * A22.T * A22 * xv2) == sp.zeros(2, 1))
q = Q("f maps ℝ⁵ to ℝ² and g maps ℝ² to ℝ³")
check("L11 check shape 3x5", key(q) == "3 × 5" and (np.zeros((3, 2)) @ np.zeros((2, 5))).shape == (3, 5))
q = Q("Softmax gives p = (0.5, 0.3, 0.2)")
check("L11 check fill -0.15", accepts_number(q, -0.5 * 0.3))
q = Q("the Hessian has eigenvalues 3 and −2")
check("L11 check saddle", key(q) == "A saddle point")

# ---- Module 3 assessment
q = Q("what is ∂L/∂b at (w, b) = (2, −1)?")
check("A3 dL/db = 2", key(q) == "2" and sp.diff(L8, bb).subs(v2) == 2 and sp.diff(L8, w).subs(v2) == 6)
q = Q("what is the steepest rate of increase ‖∇f‖?")
check("A3 fill sqrt52 to 2dp", accepts_number(q, math.sqrt(52), tol=0.005))
q = Q("f: ℝ³ → ℝ² is f(x) = Wx")
Wm = np.array([[1.0, -2.0, 0.5], [0.3, 0.7, -1.0]])
gfun = lambda u_: u_[0] ** 2 + math.sin(u_[1])
xr = np.array([0.2, -0.4, 1.1])
gradL = num_grad(lambda v: gfun(Wm @ v), xr)
ug = Wm @ xr
check("A3 multi grad = W^T grad g", np.allclose(gradL, Wm.T @ np.array([2 * ug[0], math.cos(ug[1])]), atol=1e-7) and keys(q) == [0, 1, 2])
q = Q("adds h to both w and b at once")
Lwb = lambda v: (v[0] * 3 + v[1] - 4) ** 2
est = (Lwb([2 + 1e-6, -1 + 1e-6]) - Lwb([2 - 1e-6, -1 - 1e-6])) / 2e-6
check("A3 scenario estimates dL/dw + dL/db = 8", close(est, 6 + 2, 1e-6) and key(q).startswith("∂L/∂w + ∂L/∂b"))
q = Q("Complete the softmax Jacobian entry")
env = {}; exec(q["code"].replace("____", q["accept"][0]), env)
check("A3 code softmax Jacobian", np.allclose(np.array(env["softmax_jacobian"](list(pp))), np.diag(pp) - np.outer(pp, pp)))
q = Q("This numerical gradient should perturb one coordinate at a time.")
fixed = q["code"].split("\n"); fixed[q["answerLine"] - 1] = q["fix"]
env = {}; exec("\n".join(fixed), env)
check("A3 debug fixed gradient correct", np.allclose(env["numerical_gradient"](lambda p_: p_[0] ** 2 + 3 * p_[1] ** 2, [1.0, 1.0]), [2, 6], atol=1e-6))
env = {}; exec(q["code"], env)
check("A3 debug original wrong", not np.allclose(env["numerical_gradient"](lambda p_: p_[0] ** 2 + 3 * p_[1] ** 2, [1.0, 1.0]), [2, 6], atol=1e-3))

# ============================================================== MODULE 4
# ---- Lesson 12: gradient-descent-and-step-size
lam, eta, ws, e0 = sp.symbols("lam eta ws e0", real=True)
Lq = lam / 2 * (w - ws) ** 2
step = w - eta * sp.diff(Lq, w)
check("L12 error recursion e_{k+1} = (1 - eta lam) e_k", same(step - ws, (1 - eta * lam) * (w - ws)))
check("L12 linear-approx descent", same(sp.series((lam / 2 * ((w - eta * lam * (w - ws)) - ws) ** 2), eta, 0, 2).removeO(), Lq - eta * (lam * (w - ws)) ** 2))
# regimes for lambda = 10
for et, expect in [(0.05, "mono"), (0.1, "one"), (0.15, "osc"), (0.2, "bounce"), (0.21, "div")]:
    r_ = 1 - et * 10
    kind = "one" if abs(r_) < 1e-12 else "mono" if 0 < r_ < 1 else "osc" if -1 < r_ < 0 else "bounce" if abs(r_ + 1) < 1e-12 else "div"
    check(f"L12 regime eta={et}", kind == expect)
lam_ai = sp.Rational(2, 3) * 14
check("L12 intro-to-ai curvature 28/3 and limit 3/14", lam_ai == sp.Rational(28, 3) and 2 / lam_ai == sp.Rational(3, 14) and round(float(2 / lam_ai), 3) == 0.214)
check("L12 eta=0.1 factor 1/15, w1 = 1.867", 1 - sp.Rational(1, 10) * lam_ai == sp.Rational(1, 15) and round(2 - 2 / 15, 3) == 1.867)
r25 = 1 - sp.Rational(1, 4) * lam_ai
check("L12 eta=0.25 factor -4/3", r25 == sp.Rational(-4, 3))
wtr = [round(2 + (-2) * float(r25) ** k, 3) for k in (1, 2, 3)]
check("L12 eta=0.25 iterates 4.667, -1.556, 6.741", wtr == [4.667, -1.556, 6.741])
# and these match the intro-to-ai code itself
wv = 0.0
seq = []
for _ in range(3):
    gv = sum(2 * (wv * xi - yi) * xi for xi, yi in zip(xs_, ys_)) / 3
    wv = wv - 0.25 * gv
    seq.append(round(wv, 3))
check("L12 intro-to-ai eta=0.25 run", seq == [4.667, -1.556, 6.741])
A12 = np.diag([1.0, 10.0])
check("L12 worked factors 0.85, -0.5", np.allclose(np.diag(np.eye(2) - 0.15 * A12), [0.85, -0.5]))
check("L12 worked after 10 steps (0.197, 0.001)", round(0.85 ** 10, 3) == 0.197 and round(0.5 ** 10, 3) == 0.001)
wq = np.array([1.0, 1.0])
for _ in range(10):
    wq = wq - 0.15 * A12 @ wq
check("L12 worked iterate after 10 steps", np.allclose(wq, [0.85 ** 10, 0.5 ** 10]))
check("L12 worked eta=0.21 diverges", abs(1 - 0.21 * 10) > 1)
check("L12 worked best step 2/11, factor 9/11", sp.Rational(2, 11) * 1 == 1 - sp.Rational(9, 11) and 1 - sp.Rational(2, 11) * 10 == -sp.Rational(9, 11) and sp.Rational(10 - 1, 10 + 1) == sp.Rational(9, 11))
Am = sp.Matrix([[3, 1], [1, 3]])
check("L12 practice 3 eigenvalues 2, 4; limit 0.5; best 1/3", set(Am.eigenvals()) == {2, 4} and sp.Rational(2, 4) == sp.Rational(1, 2) and sp.Rational(2, 6) == sp.Rational(1, 3) and sp.Rational(2 - 1, 2 + 1) == sp.Rational(1, 3))
check("L12 practice 3 eigenvectors", Am * sp.Matrix([1, -1]) == 2 * sp.Matrix([1, -1]) and Am * sp.Matrix([1, 1]) == 4 * sp.Matrix([1, 1]))
check("L12 practice 1 lambda 10, limit 0.2", sp.diff(5 * (w - 2) ** 2, w, 2) == 10)
wv = 0.0
for _ in range(3):
    wv = wv - 0.15 * 10 * (wv - 2)
check("L12 practice 2 w3 = 2.25", close(wv, 2.25))
check("L12 practice 4 eta=0.2 factor -13/15", 1 - sp.Rational(1, 5) * lam_ai == sp.Rational(-13, 15))
run_exercise("gradient-descent-and-step-size")
q = Q("Gradient descent runs on L(w) = 4(w − 1)²")
check("L12 check limit 0.25", key(q) == "Any η below 0.25" and 2 / sp.diff(4 * (w - 1) ** 2, w, 2) == sp.Rational(1, 4))
q = Q("the parameter's error goes 1, −0.5, 0.25")
check("L12 scenario factor -0.5 means 1/lam < eta < 2/lam", key(q) == "η is between 1/λ and 2/λ" and 1 < 1.5 < 2)

# ---- Lesson 13: mse-gradient-linear-regression
n_s, d_s = 4, 3
Xs = sp.Matrix(n_s, d_s, sp.symbols(f"X0:{n_s * d_s}", real=True))
ysy = sp.Matrix(sp.symbols(f"Y0:{n_s}", real=True))
wsy = sp.Matrix(sp.symbols(f"V0:{d_s}", real=True))
rr = Xs * wsy - ysy
Lmat = (rr.T * rr)[0] / n_s
gsym = sp.Matrix([sp.diff(Lmat, v) for v in wsy])
check("L13 symbolic gradient (2/n) X^T (Xw - y)", sp.simplify(gsym - sp.Rational(2, n_s) * Xs.T * rr) == sp.zeros(d_s, 1))
check("L13 symbolic Hessian (2/n) X^T X", sp.simplify(sp.hessian(Lmat, list(wsy)) - sp.Rational(2, n_s) * Xs.T * Xs) == sp.zeros(d_s, d_s))
rng = np.random.default_rng(13)
for k in range(3):
    Xr = rng.normal(size=(7, 3)); yr = rng.normal(size=7); wr = rng.normal(size=3)
    check(f"L13 random gradient check {k}", np.allclose(num_grad(lambda v: np.sum((Xr @ v - yr) ** 2) / 7, wr), 2 / 7 * Xr.T @ (Xr @ wr - yr), atol=1e-6))
X13 = np.array([[1.0, 1.0], [1.0, 2.0], [1.0, 3.0]]); y13 = np.array([3.0, 5.0, 7.0])
check("L13 worked residuals", np.allclose(X13 @ np.zeros(2) - y13, [-3, -5, -7]))
check("L13 worked X^T r = (-15, -34)", np.allclose(X13.T @ (-y13), [-15, -34]))
check("L13 worked gradient (-10, -22.667)", np.allclose(np.round(2 / 3 * X13.T @ (-y13), 3), [-10, -22.667]))
check("L13 worked normal equations", np.allclose(X13.T @ X13, [[3, 6], [6, 14]]) and np.allclose(X13.T @ y13, [15, 34]) and np.allclose(np.linalg.solve(X13.T @ X13, X13.T @ y13), [1, 2]))
check("L13 practice 1 gradient (-4, -9.333)", np.allclose(X13 @ [1, 1] - y13, [-1, -2, -3]) and np.allclose(np.round(2 / 3 * X13.T @ (X13 @ [1, 1] - y13), 3), [-4, -9.333]))
Hl = sp.Rational(2, 3) * sp.Matrix([[3, 6], [6, 14]])
lmax = max(Hl.eigenvals())
check("L13 practice 3 lambda_max = (17 + sqrt265)/3 ~ 11.0929", same(lmax, (17 + sp.sqrt(265)) / 3) and round(float(lmax), 4) == 11.0929)
check("L13 practice 3 eta < 0.1803", round(2 / float(lmax), 4) == 0.1803)
check("L13 practice 4 doubled range 0.3606", round(4 / float(lmax), 4) == 0.3606)
check("L13 1/(2n) convention gradient", sp.simplify(sp.Matrix([sp.diff((rr.T * rr)[0] / (2 * n_s), v) for v in wsy]) - Xs.T * rr / n_s) == sp.zeros(d_s, 1))
run_exercise("mse-gradient-linear-regression")
q = Q("which expression is the gradient?")
check("L13 check key", key(q) == "(2/n) Xᵀ(Xw − y)")
q = Q("Which statements about L(w) = (1/n)‖Xw − y‖² are true?")
# counterexample for statement 4: noisy data, gradient zero but residuals nonzero
Xn = np.array([[1.0, 1.0], [1.0, 2.0], [1.0, 3.0]]); yn = np.array([2.0, 5.0, 5.0])
wn = np.linalg.lstsq(Xn, yn, rcond=None)[0]
check("L13 multi: zero gradient with nonzero residuals", np.allclose(Xn.T @ (Xn @ wn - yn), 0) and np.abs(Xn @ wn - yn).max() > 0.1 and keys(q) == [0, 1, 2])

# ---- Lesson 14: logistic-regression-cross-entropy
yv = sp.symbols("yv", real=True)
pz = sig(z)
ce_ = -(yv * sp.log(pz) + (1 - yv) * sp.log(1 - pz))
check("L14 dl/dz = p - y (symbolic y)", same(sp.diff(ce_, z), pz - yv))
pp_ = sp.symbols("pp", positive=True)
check("L14 dl/dp", same(sp.diff(-(yv * sp.log(pp_) + (1 - yv) * sp.log(1 - pp_)), pp_), -yv / pp_ + (1 - yv) / (1 - pp_)))
check("L14 algebra -y(1-p) + (1-y)p = p - y", same(-yv * (1 - pp_) + (1 - yv) * pp_, pp_ - yv))
check("L14 -log 0.99 ~ 0.01, -log 0.01 ~ 4.6", round(-math.log(0.99), 2) == 0.01 and round(-math.log(0.01), 1) == 4.6)
check("L14 MSE-on-sigmoid gradient", same(sp.diff((pz - yv) ** 2, z), 2 * (pz - yv) * pz * (1 - pz)))
check("L14 p=0.01: CE -0.99, MSE -0.0196, ratio ~50", close(0.01 - 1, -0.99) and round(2 * (-0.99) * 0.01 * 0.99, 4) == -0.0196 and int(0.99 / 0.019602) == 50)
# Hessian of logistic loss PSD at random data
Xl = rng.normal(size=(6, 3)); yl = (rng.random(6) > 0.5).astype(float); wl = rng.normal(size=3)


def logloss(v):
    pr = 1 / (1 + np.exp(-(Xl @ v)))
    return -np.mean(yl * np.log(pr) + (1 - yl) * np.log(1 - pr))


pl = 1 / (1 + np.exp(-(Xl @ wl)))
check("L14 averaged gradient (1/n) X^T (p - y)", np.allclose(num_grad(logloss, wl), Xl.T @ (pl - yl) / 6, atol=1e-7))
Hlog = (Xl.T * (pl * (1 - pl))) @ Xl / 6
Hnum = np.array([num_grad(lambda v: Xl.T @ (1 / (1 + np.exp(-(Xl @ v))) - yl) @ e / 6, wl) for e in np.eye(3)])
check("L14 Hessian formula and PSD", np.allclose(Hlog, Hnum, atol=1e-6) and np.linalg.eigvalsh(Hlog).min() >= -1e-12)
# softmax + CE
Zs = sp.symbols("s1:4", real=True)
Ssum = sum(sp.exp(zi) for zi in Zs)
for c in range(3):
    lce = -sp.log(sp.exp(Zs[c]) / Ssum)
    check(f"L14 softmax CE gradient p - onehot (class {c + 1})", all(same(sp.diff(lce, Zs[j]), sp.exp(Zs[j]) / Ssum - (1 if j == c else 0)) for j in range(3)))
check("L14 log form -z_c + log sum exp", same(sp.expand_log(-sp.log(sp.exp(Zs[0]) / Ssum), force=True), -Zs[0] + sp.log(Ssum)))
Wm3 = rng.normal(size=(3, 4)); xm = rng.normal(size=4); bm = rng.normal(size=3); cls = 2


def ce_W(flat):
    Wf = flat[:12].reshape(3, 4); bf = flat[12:]
    zf = Wf @ xm + bf
    return -(zf[cls] - np.log(np.exp(zf).sum()))


zf = Wm3 @ xm + bm; pf = np.exp(zf) / np.exp(zf).sum(); yf = np.eye(3)[cls]
gnum = num_grad(ce_W, np.concatenate([Wm3.ravel(), bm]))
check("L14 grad_W = (p - y) x^T and grad_b = p - y", np.allclose(gnum[:12].reshape(3, 4), np.outer(pf - yf, xm), atol=1e-7) and np.allclose(gnum[12:], pf - yf, atol=1e-7))
check("L14 worked z = -0.5", close(0.5 * 1 - 0.5 * 2, -0.5))
p14 = sigf(-0.5)
check("L14 worked p = 0.377541, loss 0.974077", round(p14, 6) == 0.377541 and round(-math.log(p14), 6) == 0.974077)
check("L14 worked gradients", round(p14 - 1, 6) == -0.622459 and round(2 * (p14 - 1), 6) == -1.244919)
sm = np.exp([2.0, 1.0, 0.1]) / np.exp([2.0, 1.0, 0.1]).sum()
check("L14 worked softmax p ~ (0.659, 0.242, 0.099)", np.allclose(np.round(sm, 3), [0.659, 0.242, 0.099]))
check("L14 worked softmax gradient (-0.341, 0.242, 0.099)", np.allclose(np.round(sm - [1, 0, 0], 3), [-0.341, 0.242, 0.099]))
check("L14 practice 1 y=0: loss 0.474077, grad (0.377541, 0.755081)", round(-math.log(1 - p14), 6) == 0.474077 and round(p14, 6) == 0.377541 and round(2 * p14, 6) == 0.755081)
check("L14 practice 2 d/dz -log(1 - sigma) = sigma", same(sp.diff(-sp.log(1 - pz), z), pz))
s123 = np.exp([1.0, 2.0, 3.0]) / np.exp([1.0, 2.0, 3.0]).sum()
check("L14 practice 3 (0.090, -0.755, 0.665)", np.allclose(np.round(s123, 3), [0.090, 0.245, 0.665]) and np.allclose(np.round(s123 - [0, 1, 0], 3), [0.090, -0.755, 0.665]))
check("L14 practice 4 CE -0.1 vs MSE -0.018", close(0.9 - 1, -0.1) and close(2 * (-0.1) * 0.9 * 0.1, -0.018))
run_exercise("logistic-regression-cross-entropy")
q = Q("A logistic regression model gives p = 0.3")
check("L14 check fill -0.7", accepts_number(q, 0.3 - 1))
q = Q("A softmax classifier has probabilities p = (0.7, 0.2, 0.1)")
check("L14 check softmax grad key", key(q) == "(0.7, −0.8, 0.1)" and np.allclose(np.array([0.7, 0.2, 0.1]) - [0, 1, 0], [0.7, -0.8, 0.1]))
q = Q("A team trains a sigmoid classifier with squared error.")
check("L14 scenario CE gradient -0.99 vs ~ -0.02", round(2 * (0.01 - 1) * 0.01 * 0.99, 2) == -0.02 and key(q).startswith("Switch to cross-entropy"))

# ---- Lesson 15: sgd-minibatch-momentum
gi_ = sp.symbols("g0:5", real=True)
check("L15 full gradient is the average of per-example gradients", same(sum(gi_) / 5, sp.Rational(1, 5) * sum(gi_)))
# unbiasedness of mini-batches of size 2 drawn uniformly without replacement
import itertools
gvals = np.array([3.0, -1.0, 4.0, 1.5, -2.0])
batches = list(itertools.combinations(range(5), 2))
check("L15 mini-batch (m=2) average over all batches = full gradient", close(np.mean([gvals[list(bt)].mean() for bt in batches]), gvals.mean()))
# noise ~ 1/sqrt(m): variance of batch mean with replacement scales as 1/m
var1 = gvals.var()
check("L15 variance of mean of m iid draws = var/m", close(np.mean([(np.mean(gvals[list(ix)]) - gvals.mean()) ** 2 for ix in itertools.product(range(5), repeat=4)]), var1 / 4))
bt_ = sp.symbols("beta", positive=True)
NN = sp.Symbol("NN", integer=True, positive=True); jj = sp.Symbol("jj", integer=True, nonnegative=True)
check("L15 geometric partial sum (1 - b^N)/(1 - b) -> 1/(1 - b)", same(sp.summation(bt_ ** jj, (jj, 0, NN - 1)).rewrite(sp.Piecewise).args[1][0] if isinstance(sp.summation(bt_ ** jj, (jj, 0, NN - 1)), sp.Piecewise) else sp.summation(bt_ ** jj, (jj, 0, NN - 1)), (1 - bt_ ** NN) / (1 - bt_)) and close(sum(0.9 ** k for k in range(2000)), 10))
check("L15 beta=0.9 -> 10g, 0.99 -> 100g", close(1 / (1 - 0.9), 10) and close(1 / (1 - 0.99), 100))
wv, vv = 1.0, 0.0
mom = []
for _ in range(4):
    vv = 0.9 * vv + 2 * wv
    wv = wv - 0.1 * vv
    mom.append((round(vv, 4), round(wv, 4)))
check("L15 worked momentum steps", mom[:3] == [(2.0, 0.8), (3.4, 0.46), (3.98, 0.062)])
check("L15 practice 3 v4 = 3.706, w4 = -0.3086", mom[3] == (3.706, -0.3086))
check("L15 plain GD 0.8, 0.64, 0.512", [round(0.8 ** k, 3) for k in (1, 2, 3)] == [0.8, 0.64, 0.512])
check("L15 practice 1 epoch steps 200", 50000 // 250 == 200)
check("L15 plain limit 2/50 = 0.04 and flat factor 0.961", close(2 / 50, 0.04) and close(1 - 0.039, 0.961))
run_exercise("sgd-minibatch-momentum")
q = Q("With momentum β = 0.9 and a gradient that stays the same")
check("L15 check 10 times", key(q) == "About 10 times")
q = Q("Which statements about mini-batch SGD are true?")
# counterexample: a single SGD step raising the full loss
xs3, ys3 = np.array([1.0, 2.0, 3.0]), np.array([2.0, 5.0, 5.0])
Lfull = lambda v: np.mean((v * xs3 - ys3) ** 2)
w_opt = xs3 @ ys3 / (xs3 @ xs3)
w_after = w_opt - 0.1 * 2 * (w_opt * xs3[1] - ys3[1]) * xs3[1]
check("L15 multi: one SGD step can raise the loss", Lfull(w_after) > Lfull(w_opt) and keys(q) == [0, 1, 2])

# ---- Module 4 assessment
q = Q("½(w₁² + 25w₂²) uses learning rate η")
check("A4 limit 0.08", key(q) == "0 < η < 0.08" and close(2 / 25, 0.08))
q = Q("with curvature λ = 10 and learning rate η = 0.15")
check("A4 fill r = -0.5", accepts_number(q, 1 - 0.15 * 10))
q = Q("Which statements about the gradients in this module are true?")
check("A4 multi keys", keys(q) == [0, 1, 2])
q = Q("adds momentum with β = 0.9, keeps η = 0.1")
check("A4 scenario 1/(1-beta) = 10", close(1 / (1 - 0.9), 10) and key(q).startswith("The effective step"))
q = Q("returns the per-example gradient of logistic regression")
fixed = q["code"].split("\n"); fixed[q["answerLine"] - 1] = q["fix"]
env = {}; exec("\n".join(fixed), env)
gw, gb = env["example_grad"]([0.5, -0.5], 0.0, [1, 2], 1)
check("A4 debug fixed matches worked example", np.allclose(gw, [-0.622459, -1.244919], atol=1e-6) and close(gb, -0.622459, 1e-6))
q = Q("Complete the NumPy MSE gradient")
for acc in q["accept"]:
    env = {"np": np}; exec(q["code"].replace("____", acc), env)
    check(f"A4 code accept '{acc}'", np.allclose(env["mse_grad"](X13, y13, np.zeros(2)), [-10, -68 / 3]))
q = Q("Order the steps of one epoch of mini-batch gradient descent.")
check("A4 order 5 steps starting with shuffle", len(q["items"]) == 5 and q["items"][0].startswith("Shuffle"))

# ============================================================== MODULE 5

# --- L16 computational graphs: f = (a + b) b at (2, 3)
fab = (a + b) * b
check("L16 f(2,3) = 15", fab.subs({a: 2, b: 3}) == 15)
check("L16 abar = 3", sp.diff(fab, a).subs({a: 2, b: 3}) == 3)
check("L16 bbar = 8 = a + 2b", sp.diff(fab, b).subs({a: 2, b: 3}) == 8 and same(sp.diff(fab, b), a + 2 * b))
check("L16 bbar = 5 (direct) + 3 (through c)", 5 + 3 == 8)
q = Q("For f(a, b) = (a + b)·b at (a, b) = (2, 3)")
check("L16 check: key 8", key(q) == "8")

# worked example: sigmoid neuron as a graph
xv, wv, bv, yv = np.array([1.0, 2.0]), np.array([0.5, -0.25]), 0.1, 1.0
zz = wv @ xv + bv
aa = sigf(zz)
rr = aa - yv
check("L16 z = 0.1", close(zz, 0.1))
check("L16 a = 0.524979", round(aa, 6) == 0.524979)
check("L16 r = -0.475021", round(rr, 6) == -0.475021)
check("L16 L = 0.225645", round(rr**2, 6) == 0.225645)
check("L16 rbar = -0.950042", round(2 * rr, 6) == -0.950042)
check("L16 sigma' = 0.249376", round(aa * (1 - aa), 6) == 0.249376)
zbar = 2 * rr * aa * (1 - aa)
check("L16 zbar = -0.236918", round(zbar, 6) == -0.236918)
check("L16 w2bar = -0.473835", round(zbar * 2, 6) == -0.473835)
# cross-check with autodiff-free numerical gradient
ng = num_grad(lambda p: (sigf(p[0] * 1 + p[1] * 2 + p[2]) - 1) ** 2, np.array([0.5, -0.25, 0.1]))
check("L16 neuron grads match central differences", np.allclose(ng, [zbar, 2 * zbar, zbar], atol=1e-8))

# practice
fxy = x * y + y
check("L16 P1 xbar = -2", sp.diff(fxy, x).subs({x: 3, y: -2}) == -2)
check("L16 P1 ybar = 4", sp.diff(fxy, y).subs({x: 3, y: -2}) == 4)
check("L16 P2 g'(2) = 12", sp.diff(x**3, x).subs(x, 2) == 12)
check("L16 P2 route split 4 + 8", 4 + 2 * 2 + 2 * 2 == 12)
q = Q("For f(x, y) = x·y + y at (x, y) = (3, −2)")
check("M5 assessment: ybar key 4", key(q) == "4")
q = Q("one scalar loss and 50 million parameters")
check("L16 scenario: key mentions one pass per parameter", "one pass per parameter" in key(q))

# code block in lesson 16 output
out16 = run_print(LESSONS["computational-graphs-reverse-mode"]["body"].split("```python")[1].split("```")[0])
check("L16 code prints 15.0 3.0 8.0", out16.splitlines()[0] == "15.0 3.0 8.0")
check("L16 code prints neuron grads", out16.splitlines()[1] == "0.225645 -0.236918 -0.473835 -0.236918")
run_exercise("computational-graphs-reverse-mode")

# --- L17 backprop worked example
X1 = np.array([1.0, 2.0])
W1 = np.array([[0.1, -0.2], [0.4, 0.3]])
b1 = np.array([0.0, 0.1])
w2 = np.array([0.5, -0.6])
b2 = 0.2
z1 = W1 @ X1 + b1
check("L17 z1 = (-0.3, 1.1)", np.allclose(z1, [-0.3, 1.1]))
av = 1 / (1 + np.exp(-z1))
check("L17 a = (0.425557, 0.750260)", np.allclose(np.round(av, 6), [0.425557, 0.750260]))
z2 = w2 @ av + b2
check("L17 z2 = -0.037377", round(z2, 6) == -0.037377)
p = sigf(z2)
check("L17 p = 0.490657", round(p, 6) == 0.490657)
check("L17 loss = 0.712010", round(-math.log(p), 6) == 0.712010)
d2 = p - 1
check("L17 delta2 = -0.509343", round(d2, 6) == -0.509343)
check("L17 gw2", np.allclose(np.round(d2 * av, 6), [-0.216755, -0.382140]))
check("L17 delta2 w2", np.allclose(np.round(d2 * w2, 6), [-0.254672, 0.305606]))
check("L17 a(1-a)", np.allclose(np.round(av * (1 - av), 6), [0.244458, 0.187370]))
d1 = d2 * w2 * av * (1 - av)
check("L17 delta1", np.allclose(np.round(d1, 6), [-0.062257, 0.057261]))
check("L17 gW1", np.allclose(np.round(np.outer(d1, X1), 6), [[-0.062257, -0.124513], [0.057261, 0.114523]]))


def nn_loss(flat):
    W = flat[:4].reshape(2, 2)
    bb1 = flat[4:6]
    ww2 = flat[6:8]
    bb2 = flat[8]
    pp = 1 / (1 + np.exp(-(ww2 @ (1 / (1 + np.exp(-(W @ X1 + bb1)))) + bb2)))
    return -np.log(pp)


flat = np.concatenate([W1.ravel(), b1, w2, [b2]])
gnum = num_grad(nn_loss, flat)
gana = np.concatenate([np.outer(d1, X1).ravel(), d1, d2 * av, [d2]])
check("L17 full backprop matches central differences", np.max(np.abs(gnum - gana)) < 1e-8)
# symbolic check of sigma' and of dl/dz = p - y
check("L17 sigma' = sigma(1 - sigma)", same(sp.diff(sig(z), z), sig(z) * (1 - sig(z))))
yy = sp.symbols("yy")
ce = -(yy * sp.log(sig(z)) + (1 - yy) * sp.log(1 - sig(z)))
check("L17 dCE/dz = p - y", same(sp.diff(ce, z), sig(z) - yy))
# practice
check("L17 P2 shape and evaluations", 128 * 784 == 100352 and 2 * 100352 == 200704)
q = Q("δ₂ = −0.5, w₂ = (0.4, −1.0)")
check("L17 fill accepts -0.05", accepts_number(q, -0.5 * 0.4 * 0.5 * 0.5))
q = Q("relative error 4 × 10⁻⁹ for w₂ and b₂")
check("L17 scenario key: missing sigma'", "σ′(z₁)" in key(q))
q = Q("Complete the hidden-layer delta for a sigmoid")
check("M5 code question accepts ai", q["accept"] == ["ai"])
q = Q("reports b.grad = 3 instead of 8")
check("M5 debug: line 6 is the assignment", q["code"].splitlines()[q["answerLine"] - 1].strip() == "p.grad = v.grad * g")
check("M5 debug: fix accumulates", "+=" in q["fix"])

# L17 code blocks
blocks17 = LESSONS["backprop-and-gradient-checking"]["body"].split("```python")[1:]
out = run_print(blocks17[0].split("```")[0]).splitlines()
check("L17 correct gradient check ~1e-11", float(out[0].split("=")[-1]) < 1e-8)
check("L17 buggy gradient check ~0.65", 0.6 < float(out[1].split("=")[-1]) < 0.7)
out = run_print(blocks17[1].split("```")[0]).splitlines()
check("L17 XOR loss at epoch 500 is 0.0408", "loss 0.0408" in out[5])
check("L17 XOR loss at epoch 2000 is 0.0044", "loss 0.0044" in out[7])
check("L17 XOR predictions round to XOR", out[8].replace(" ", "") in ("predictions:[0.0.991.0.]",))
check("L17 early losses near log 2", abs(float(out[1].split()[3]) - math.log(2)) < 0.01)
check("L17 losses from epoch 10 to 100 lie in [0.62, 0.69]", all(0.62 <= float(out[k].split()[3]) <= 0.69 for k in (1, 2, 3)))
run_exercise("backprop-and-gradient-checking")

# --- L18 integrals
check("L18 int_0^1 x^2 = 1/3", sp.integrate(x**2, (x, 0, 1)) == sp.Rational(1, 3))
n = sp.symbols("n", positive=True, integer=True)
i = sp.symbols("i", positive=True, integer=True)
Sn = sp.summation((i / n) ** 2 / n, (i, 1, n))
check("L18 right sum closed form", same(Sn, (n + 1) * (2 * n + 1) / (6 * n**2)))
check("L18 expansion 1/3 + 1/(2n) + 1/(6n^2)", same(Sn, sp.Rational(1, 3) + 1 / (2 * n) + 1 / (6 * n**2)))
check("L18 limit 1/3", sp.limit(Sn, n, sp.oo) == sp.Rational(1, 3))
check("L18 sum of squares formula", same(sp.summation(i**2, (i, 1, n)), n * (n + 1) * (2 * n + 1) / 6))
check("L18 uniform E[X] = 1/2", sp.integrate(x, (x, 0, 1)) == sp.Rational(1, 2))
check("L18 Var = 1/12", sp.Rational(1, 3) - sp.Rational(1, 4) == sp.Rational(1, 12))
lam = sp.symbols("lam", positive=True)
check("L18 exponential mean 1/lambda", same(sp.integrate(x * lam * sp.exp(-lam * x), (x, 0, sp.oo)), 1 / lam))
check("L18 E[X^2] uniform [0,2] = 4/3", sp.integrate(x**2 / 2, (x, 0, 2)) == sp.Rational(4, 3))
mids = [0.25, 0.75, 1.25, 1.75]
vals = [m * m * 0.5 for m in mids]
check("L18 midpoint values", vals == [0.03125, 0.28125, 0.78125, 1.53125])
check("L18 midpoint sum 2.625 -> 1.3125", sum(vals) == 2.625 and sum(vals) * 0.5 == 1.3125)
check("L18 midpoint error < 0.021", abs(1.3125 - 4 / 3) < 0.021)
check("L18 FTC: d/dx int_0^x exp(-t^2) = exp(-x^2)", same(sp.diff(sp.integrate(sp.exp(-t**2), (t, 0, x)), x), sp.exp(-x**2)))
check("L18 P1 int_0^2 (3x^2+1) = 10", sp.integrate(3 * x**2 + 1, (x, 0, 2)) == 10)
check("L18 P2 right sum 0.625", sum(k / 4 for k in range(1, 5)) / 4 == 0.625)
check("L18 antiderivative of 1/x", same(sp.diff(sp.log(x), x), 1 / x))
q = Q("Compute ∫₀¹ x² dx exactly")
check("L18 fill accepts 1/3", accepts_number(q, 1 / 3, 5e-4))
q = Q("X is uniform on [0, 4]")
check("L18 single key 2", key(q) == "2" and sp.integrate(x / 4, (x, 0, 4)) == 2)
q = Q("Compute ∫₁³ 2x dx")
check("M5 fill: 8", accepts_number(q, float(sp.integrate(2 * x, (x, 1, 3)))))
q = Q("Which statements about reverse-mode differentiation are true")
check("M5 multi keys 0,1,2", keys(q) == [0, 1, 2])
q = Q("a network trains more slowly")
check("M5 scenario key: ReLU derivative", "1[z₁ > 0]" in key(q))
blocks18 = LESSONS["integrals-and-expectations"]["body"].split("```python")[1:]
out = run_print(blocks18[0].split("```")[0]).splitlines()
check("L18 left/right errors halve as 1/n, midpoint 1/n^2", "mid err=8.33e-04" in out[0] and "mid err=8.33e-08" in out[2])
check("L18 right error 5.17e-02 at n=10", "right err=5.17e-02" in out[0])
run_exercise("integrals-and-expectations")

# ============================================================== FINAL
q = Q("Which expression defines the derivative f′(a)")
check("final: limit definition key", key(q).startswith("lim_{h→0} (f(a + h) − f(a))/h"))
q = Q("f(x) = 2x² has f′(3)")
check("final: f'(3) = 12", accepts_number(q, float(sp.limit((2 * (3 + h) ** 2 - 18) / h, h, 0))))
q = Q("What is the derivative of σ(3x)")
check("final: sigma(3x)' key", key(q) == "3σ(3x)(1 − σ(3x))" and same(sp.diff(sig(3 * x), x), 3 * sig(3 * x) * (1 - sig(3 * x))))
q = Q("Could another weight give a lower loss")
xs_s = sp.symbols("x1:4", real=True)
Lw = sum((w * xi - 1) ** 2 for xi in xs_s) / 3
check("final: least squares L'' = (2/n) sum x^2 >= 0", same(sp.diff(Lw, w, 2), sp.Rational(2, 3) * sum(xi**2 for xi in xs_s)))
check("final: convexity key", "global minimum" in key(q))
q = Q("ys = [1, 2, 2], find the least-squares weight")
wstar = sp.Rational(1 * 1 + 2 * 2 + 3 * 2, 1 + 4 + 9)
check("final: w* = 11/14", wstar == sp.Rational(11, 14) and accepts_number(q, float(wstar), 5e-4))
check("final: w* is the critical point", sp.diff(sum((w * xi - yi) ** 2 for xi, yi in [(1, 1), (2, 2), (3, 2)]), w).subs(w, wstar) == 0)
q = Q("What is the gradient of f(w) = ‖w‖² + w · x")
w1s, w2s, x1s, x2s = sp.symbols("w1 w2 x1 x2", real=True)
ff = w1s**2 + w2s**2 + w1s * x1s + w2s * x2s
check("final: gradient 2w + x", [sp.diff(ff, v) for v in (w1s, w2s)] == [2 * w1s + x1s, 2 * w2s + x2s] and key(q) == "2w + x")
q = Q("A twice-differentiable loss has Hessian H")
check("final: Hessian multi keys", keys(q) == [0, 1, 2])
Hs = np.array([[1.0, 0.0], [0.0, -2.0]])
check("final: mixed-sign Hessian gives saddle of x^2 - y^2", np.linalg.eigvalsh(Hs).min() < 0 < np.linalg.eigvalsh(Hs).max())
check("final: Schwarz symmetry example", same(sp.diff(x**2 * y**3 + sp.sin(x * y), x, y), sp.diff(x**2 * y**3 + sp.sin(x * y), y, x)))
q = Q("eigenvalues 0.5 and 40")
check("final: eta < 2/40 = 0.05", key(q) == "Any η with 0 < η < 0.05" and close(2 / 40, 0.05))
check("final: 0.06 diverges", abs(1 - 0.06 * 40) > 1 and abs(1 - 0.049 * 40) < 1)
q = Q("gradient of logistic regression with cross-entropy with respect to the weights")
check("final: logistic code accepts xj", q["accept"] == ["xj"])
q = Q("p = (0.1, 0.6, 0.3) and the correct class is the third")
zs = sp.symbols("z1:4", real=True)
sm = [sp.exp(zj) / sum(sp.exp(zk) for zk in zs) for zj in zs]
gsym = [sp.diff(-sp.log(sm[2]), zj) for zj in zs]
check("final: softmax CE gradient = p - y", all(same(g, sm[j] - (1 if j == 2 else 0)) for j, g in enumerate(gsym)))
check("final: softmax key", key(q) == "(0.1, 0.6, −0.7)")
q = Q("gradient of L = (1/n)‖Xw − y‖²")
check("final: debug line 6", q["code"].splitlines()[q["answerLine"] - 1].strip() == "return 2 / n * X @ r" and "X.T" in q["fix"])
Xd = np.array([[1.0, 2.0], [0.5, -1.0], [3.0, 1.0]])
yd = np.array([1.0, 0.0, 2.0])
wd = np.array([0.2, -0.1])
check("final: (2/n) X^T r matches central differences", np.allclose(2 / 3 * Xd.T @ (Xd @ wd - yd), num_grad(lambda v: np.mean((Xd @ v - yd) ** 2), wd), atol=1e-7))
q = Q("Order the steps of reverse-mode differentiation")
check("final: order has 5 steps starting with forward pass", len(q["items"]) == 5 and q["items"][0].startswith("Run the forward pass"))
q = Q("ReLU network gives relative errors around 10⁻⁹")
check("final: ReLU kink scenario key", "kink" in key(q))
relu = lambda s: max(s, 0.0)
check("final: central difference straddling the kink gives 0.55, not 1", close((relu(1e-6 + 1e-5) - relu(1e-6 - 1e-5)) / 2e-5, 0.55))
q = Q("density p(x) = 2x")
check("final: E[X] = 2/3", sp.integrate(x * 2 * x, (x, 0, 1)) == sp.Rational(2, 3) and accepts_number(q, 2 / 3, 5e-4))
check("final: density 2x integrates to 1", sp.integrate(2 * x, (x, 0, 1)) == 1)
fq = COURSE["final"]["questions"]
check("final has 14-15 questions", 14 <= len(fq) <= 15)

# ============================================================== PROJECT
proj = COURSE["project"]
check("project 300-480 minutes", 300 <= proj["estimatedMinutes"] <= 480)
check("project has >= 3 requirements, milestones, tests, rubric", all(len(proj[k]) >= 3 for k in ("requirements", "milestones", "testCases", "rubric")))
check("project: log(exp(x))' = 1", same(sp.diff(sp.log(sp.exp(x)), x), 1))
# OR logistic regression facts
ORX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
ORY = np.array([0, 1, 1, 1], dtype=float)
p0 = np.full(4, 0.5)
check("project: initial loss log 2", close(-np.mean(ORY * np.log(p0) + (1 - ORY) * np.log(1 - p0)), math.log(2)))
check("project: initial gradient (-0.25, -0.25), bias -0.25", np.allclose(ORX.T @ (p0 - ORY) / 4, [-0.25, -0.25]) and close(np.mean(p0 - ORY), -0.25))
wv2, bv2 = np.zeros(2), 0.0
for _ in range(1000):
    pp = 1 / (1 + np.exp(-(ORX @ wv2 + bv2)))
    wv2 -= ORX.T @ (pp - ORY) / 4
    bv2 -= np.mean(pp - ORY)
pp = 1 / (1 + np.exp(-(ORX @ wv2 + bv2)))
lossOR = -np.mean(ORY * np.log(pp) + (1 - ORY) * np.log(1 - pp))
check("project: OR loss < 0.01 after 1000 steps", lossOR < 0.01)
check("project: OR weights symmetric", close(wv2[0], wv2[1], 1e-12))
# planted sigmoid bug s(1 + s) is caught
s0 = sigf(0.1)
good = 2 * (s0 - 1) * s0 * (1 - s0)
bad = 2 * (s0 - 1) * s0 * (1 + s0)
check("project: planted bug relative error > 1e-3", abs(bad - good) / (abs(bad) + abs(good)) > 1e-3)


if __name__ == "__main__":
    print(f"{N} checks passed")
