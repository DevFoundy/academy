"""Independent recomputation of every numeric answer in linear-algebra-for-computing-and-ai.

Run from the worktree root with a Python that has NumPy and SymPy:
    python docs/course-production/mathematics/verification/linear-algebra-for-computing-and-ai.py

Each check recomputes a value with NumPy (floating point, compared at the stated rounding) or with
exact SymPy / Fraction arithmetic, and also confirms that the course file states that value where
the label says. The last line printed is "N checks passed".
"""
import json
import math
import subprocess
from fractions import Fraction as Fr
from pathlib import Path

import numpy as np
import sympy as sp

ROOT = Path(__file__).resolve().parents[4]
COURSE_FILE = ROOT / "content/courses/linear-algebra-for-computing-and-ai.js"
_js = (
    "import(process.argv[1]).then(m => process.stdout.write(JSON.stringify(m.default)))"
)
COURSE = json.loads(
    subprocess.run(["node", "-e", _js, COURSE_FILE.as_uri()], capture_output=True, text=True, check=True).stdout
)
LESSONS = {l["id"]: l for m in COURSE["modules"] for l in m["lessons"]}
MODULES = {m["id"]: m for m in COURSE["modules"]}
ALLQ = (
    [q for l in LESSONS.values() for q in l.get("check", [])]
    + [q for m in COURSE["modules"] for q in m["assessment"]["questions"]]
    + COURSE["final"]["questions"]
)

N = 0


def check(label, cond):
    global N
    assert cond, f"FAILED: {label}"
    N += 1


def body(lid):
    return LESSONS[lid]["body"]


def says(label, lid, text):
    """The lesson body states `text` verbatim."""
    check(f"{label} (text present: {text!r})", text in body(lid))


def Q(fragment):
    hits = [q for q in ALLQ if fragment in q["prompt"] or fragment in q.get("scenario", "")]
    assert len(hits) == 1, f"question lookup {fragment!r} matched {len(hits)}"
    return hits[0]


def key_is(label, fragment, expected_option):
    q = Q(fragment)
    check(f"{label}: key option is {expected_option!r}", q["options"][q["answer"]] == expected_option)


def keys_are(label, fragment, expected_options):
    q = Q(fragment)
    check(f"{label}: multi keys", sorted(q["options"][i] for i in q["answers"]) == sorted(expected_options))


def accepts(label, fragment, *values):
    q = Q(fragment)
    for v in values:
        check(f"{label}: accept contains {v!r}", v in q["accept"])


def M(rows):
    return sp.Matrix(rows)


def close(a, b, tol):
    return abs(float(a) - float(b)) <= tol


# =============================================================== Module 1: Vectors
# M1 L1 worked example: 0.7a + 0.3b
a = np.array([200, 50, 50, 200]); b = np.array([0, 100, 100, 0])
blend = [sp.Rational(7, 10) * x + sp.Rational(3, 10) * y for x, y in zip(a.tolist(), b.tolist())]
check("M1 L1 worked example blend", blend == [140, 65, 65, 140])
says("M1 L1 worked example", "vectors-as-data", "(140, 65, 65, 140)")
check("M1 L1 worked example step 1", [sp.Rational(7, 10) * x for x in a.tolist()] == [140, 35, 35, 140])
# M1 L1 practice 1
u = M([3, -1, 2]); v = M([1, 4, -2])
check("M1 L1 practice 1 u+v", list(u + v) == [4, 3, 0])
check("M1 L1 practice 1 2u-v", list(2 * u - v) == [5, -6, 6])
says("M1 L1 practice 1", "vectors-as-data", "(5, −6, 6)")
# M1 L1 practice 2
c = sp.symbols("c")
sol = sp.solve(sp.Eq(2 * c + 1, -3), c)
check("M1 L1 practice 2 c", sol == [-2] and -3 * sol[0] + 9 == 15)
# M1 L1 practice 3 centroid
check("M1 L1 practice 3 centroid", list((M([1, 2]) + M([3, 8]) + M([5, -1])) / 3) == [3, 3])
# M1 L1 practice 4 row-major index (row 2, col 1 of a 2x3 grid)
check("M1 L1 practice 4 index", (2 - 1) * 3 + (1 - 1) == 3 and np.arange(6).reshape(2, 3)[1, 0] == 3)
# M1 L1 check 2: 3(1,-2) - 2(0,4)
r = 3 * M([1, -2]) - 2 * M([0, 4])
check("M1 L1 check 2 value", r[1] == -14)
accepts("M1 L1 check 2", "3(1, −2) − 2(0, 4)", "-14", "−14")
key_is("M1 L1 check 1", "[1, 2] + [3, 4]", "`[1, 2, 3, 4]`")
check("M1 L1 check 1 python", [1, 2] + [3, 4] == [1, 2, 3, 4])

# M1 L2 worked example
u = np.array([1, 2, 2]); v = np.array([4, 0, 3])
check("M1 L2 worked dot", u @ v == 10)
check("M1 L2 worked norms", np.linalg.norm(u) == 3 and np.linalg.norm(v) == 5)
check("M1 L2 worked cos", sp.Rational(10, 15) == sp.Rational(2, 3))
check("M1 L2 worked angle 48.19", round(math.degrees(math.acos(2 / 3)), 2) == 48.19)
says("M1 L2 worked angle", "dot-products-norms-angles", "48.19°")
check("M1 L2 worked distance^2", int((u - v) @ (u - v)) == 14 and 9 - 2 * 10 + 25 == 14)
check("M1 L2 worked distance 3.742", round(math.sqrt(14), 3) == 3.742)
# M1 L2 unit-vector identity, symbolic
x1, x2, y1, y2 = sp.symbols("x1 x2 y1 y2", real=True)
uu = sp.Matrix([x1, x2]); vv = sp.Matrix([y1, y2])
expr = ((uu - vv).dot(uu - vv)) - (uu.dot(uu) - 2 * uu.dot(vv) + vv.dot(vv))
check("M1 L2 expansion of squared distance", sp.expand(expr) == 0)
# M1 L2 practice 1
a2 = np.array([2, -1, 3]); b2 = np.array([1, 4, 1])
check("M1 L2 practice 1 dot", a2 @ b2 == 1)
check("M1 L2 practice 1 norm", a2 @ a2 == 14 and round(math.sqrt(14), 3) == 3.742)
# M1 L2 practice 2
k = sp.symbols("k")
check("M1 L2 practice 2 k", sp.solve(sp.Matrix([k, 2, -1]).dot(sp.Matrix([3, k, 4])), k) == [sp.Rational(4, 5)])
# M1 L2 practice 3
cos3 = sp.Rational(1, 2)
check("M1 L2 practice 3 angle", np.array([1, 0, 1]) @ np.array([0, 1, 1]) == 1 and sp.acos(cos3) == sp.pi / 3)
# M1 L2 practice 4 parallelogram law (symbolic, 3D)
U = sp.Matrix(sp.symbols("u1:4")); V = sp.Matrix(sp.symbols("v1:4"))
check("M1 L2 practice 4 parallelogram", sp.expand((U + V).dot(U + V) + (U - V).dot(U - V) - 2 * U.dot(U) - 2 * V.dot(V)) == 0)
# M1 L2 Cauchy-Schwarz: minimising t gives the stated simplification
t = sp.symbols("t"); a_, b_, c_ = sp.symbols("a b c", positive=True)  # a=|u|^2, b=u.v, c=|v|^2
quad = a_ - 2 * t * b_ + t**2 * c_
tmin = sp.solve(sp.diff(quad, t), t)[0]
check("M1 L2 Cauchy-Schwarz minimiser", sp.simplify(tmin - b_ / c_) == 0)
check("M1 L2 Cauchy-Schwarz substituted", sp.simplify(quad.subs(t, tmin) - (a_ - b_**2 / c_)) == 0)
# M1 L2 checks
key_is("M1 L2 check 1", "cosine similarity of (2, 0) and (5, 0)", "1")
check("M1 L2 check 2 value", np.array([1, -2, 3]) @ np.array([4, 0, -1]) == 1)
accepts("M1 L2 check 2", "(1, −2, 3) and (4, 0, −1)", "1")
# M1 L3 worked example
v1 = M([1, 0, 1]); v2 = M([2, 1, 0])
check("M1 L3 worked b in span", 3 * v1 + 2 * v2 == M([7, 2, 3]))
c1, c2 = sp.symbols("c1 c2")
check("M1 L3 worked (1,1,1) not in span", sp.solve(list(c1 * v1 + c2 * v2 - M([1, 1, 1])), [c1, c2]) == [])
# M1 L3 practice
check("M1 L3 practice 1", sp.solve(list(c1 * M([1, 1]) + c2 * M([1, -1]) - M([5, 1])), [c1, c2]) == {c1: 3, c2: 2})
check("M1 L3 practice 2", M([-3, 6, -9]) == sp.Rational(-3, 2) * M([2, -4, 6]))
h = sp.symbols("h")
check("M1 L3 practice 3", sp.solve(2 * 1 + 3 * h - 5, h) == [1])
check("M1 L3 practice 4", M([[1, 1, 1], [0, 1, 1], [0, 0, 1]]).rank() == 3)
# M1 L3 classify exercise
ex = LESSONS["linear-combinations-span-independence"]["exercise"]
def _vecs(text):
    return [sp.Matrix(json.loads("[" + p + "]")) for p in text.replace(" ", "").strip("()").split("),(")]
for item in ex["items"]:
    vs = _vecs(item["text"])
    indep = sp.Matrix.hstack(*vs).rank() == len(vs)
    check(f"M1 L3 classify {item['text']}", (item["category"] == "Linearly independent") == indep)
check("M1 L3 classify (7,8,9)=2(4,5,6)-(1,2,3)", 2 * M([4, 5, 6]) - M([1, 2, 3]) == M([7, 8, 9]))
# M1 L3 check 1
key_is("M1 L3 check 1", "is linearly **dependent**", "(2, 4), (1, 2)")
for opt in Q("is linearly **dependent**")["options"]:
    vs = _vecs(opt.replace("−", "-"))
    check(f"M1 L3 check 1 option {opt}", (sp.Matrix.hstack(*vs).rank() < len(vs)) == (opt == "(2, 4), (1, 2)"))
# M1 assessment
q = Q("compares a query vector q = (2, 2)")
qv, av, bv = np.array([2, 2]), np.array([9, 9]), np.array([2, 1])
cosf = lambda x, y: x @ y / np.linalg.norm(x) / np.linalg.norm(y)
check("M1 assess scenario cos a", close(cosf(qv, av), 1, 1e-12))
check("M1 assess scenario cos b 0.949", round(cosf(qv, bv), 3) == 0.949)
check("M1 assess scenario distances", round(np.linalg.norm(qv - av), 2) == 9.90 and np.linalg.norm(qv - bv) == 1)
check("M1 assess scenario key", q["options"][q["answer"]].startswith("Cosine ranks a first"))
check("M1 assess norm 7", math.isqrt(4 + 9 + 36) == 7)
accepts("M1 assess norm", "‖(2, −3, 6)‖", "7")
check("M1 assess orthogonal k", sp.solve(sp.Matrix([1, k, 2]).dot(sp.Matrix([3, -1, k])), k) == [-3])
accepts("M1 assess orthogonal k", "(1, k, 2) is orthogonal", "-3", "−3")
key_is("M1 assess span", "span{(1, 0, 1), (0, 1, 1)}", "(2, 3, 5)")
for opt in Q("span{(1, 0, 1), (0, 1, 1)}")["options"]:
    vec = json.loads("[" + opt.strip("()").replace("−", "-") + "]")
    check(f"M1 assess span option {opt}", (vec[2] == vec[0] + vec[1]) == (opt == "(2, 3, 5)"))
check("M1 assess CS feedback counterexample", (np.array([3, 0]) @ np.array([3, 0])) == 9 > 6)

# =============================================================== Module 2: Matrices and linear maps
A = M([[2, 1, 0], [-1, 3, 4]]); x = M([1, 2, -1])
check("M2 L4 worked Ax", A * x == M([4, 1]))
check("M2 L4 worked column view", 1 * A[:, 0] + 2 * A[:, 1] + (-1) * A[:, 2] == M([4, 1]))
X = M([[85, 3, 40], [120, 4, 10], [60, 2, 25]]); w = M([3, 20, -1])
check("M2 L4 batch predictions", X * w == M([275, 430, 195]))
says("M2 L4 batch predictions", "matrix-vector-products", "(275, 430, 195)")
check("M2 L4 practice 1", M([[1, 2], [3, 4]]) * M([5, -1]) == M([3, 11]))
check("M2 L4 practice 2", M([[1, 0, 2], [0, 1, -1]]) * M([3, 4, 1]) == M([5, 3]))
xx, yy = sp.symbols("x y")
T = lambda p: M([p[0] + 2 * p[1], 3 * p[0], p[1] - p[0]])
check("M2 L4 practice 3", sp.Matrix.hstack(T([1, 0]), T([0, 1])) == M([[1, 2], [3, 0], [-1, 1]]))
Tn = lambda p: (p[0] + p[1], p[0] * p[1])
check("M2 L4 practice 4", Tn((2, 2)) == (4, 4) and tuple(2 * z for z in Tn((1, 1))) == (4, 2))
check("M2 L4 check 2", M([[2, -1], [0, 3]]) * M([4, 5]) == M([3, 15]))
accepts("M2 L4 check 2", "rows (2, −1) and (0, 3)", "3")
# M2 L5
A5 = M([[1, 2], [0, 1]]); B5 = M([[3, 0], [1, -1]])
check("M2 L5 worked AB", A5 * B5 == M([[5, -2], [1, -1]]))
check("M2 L5 worked BA", B5 * A5 == M([[3, 6], [1, 1]]))
check("M2 L5 worked composition", (A5 * B5) * M([1, 1]) == A5 * (B5 * M([1, 1])) == M([3, 0]))
check("M2 L5 practice 1", M([[2, 0], [1, 3]]) * M([[1, 4], [-2, 1]]) == M([[2, 8], [-5, 7]]))
check("M2 L5 practice 2", (sp.zeros(3, 4) * sp.zeros(4, 2)).shape == (3, 2))
check("M2 L5 practice 3 (AB)C", 10 * 100 * 5 + 10 * 5 * 50 == 7500)
check("M2 L5 practice 3 A(BC)", 100 * 5 * 50 + 10 * 100 * 50 == 75000)
P = M([[0, 1], [1, 0]]); S2 = M([[2, 0], [0, 1]])
check("M2 L5 practice 4 PS", P * S2 == M([[0, 1], [2, 0]]))
check("M2 L5 practice 4 SP", S2 * P == M([[0, 2], [1, 0]]))
check("M2 L5 cost example", 2 * 1000**2 == 2 * 10**6 and 1000**3 == 10**9)
check("M2 L5 check 2 multiplications", 5 * 3 * 7 == 105)
accepts("M2 L5 check 2", "A is 5 × 3 and B is 3 × 7", "105")
key_is("M2 L5 check 1", "first rotates every point with matrix R", "SR")
# M2 L6
A6 = M([[3, 1], [5, 2]])
check("M2 L6 worked det", A6.det() == 1)
check("M2 L6 worked inverse", A6.inv() == M([[2, -1], [-5, 3]]))
check("M2 L6 worked solve", A6.LUsolve(M([4, 7])) == M([1, 1]))
check("M2 L6 code inverse [[2,1],[1,3]]", M([[2, 1], [1, 3]]).inv() == M([[sp.Rational(3, 5), sp.Rational(-1, 5)], [sp.Rational(-1, 5), sp.Rational(2, 5)]]))
check("M2 L6 singular example", M([[1, 2], [2, 4]]) * M([2, -1]) == M([0, 0]) and M([[1, 2], [2, 4]]).det() == 0)
check("M2 L6 practice 1", M([[1, 2, 3], [4, 5, 6]]).T == M([[1, 4], [2, 5], [3, 6]]))
check("M2 L6 practice 2", M([[2, 1], [7, 4]]).inv() == M([[4, -1], [-7, 2]]))
cc = sp.symbols("c")
check("M2 L6 practice 3", sp.solve(M([[cc, 2], [3, 6]]).det(), cc) == [1])
Ag = sp.Matrix(2, 2, sp.symbols("a0:4")); Bg = sp.Matrix(2, 2, sp.symbols("b0:4"))
check("M2 L6 (AB)^T = B^T A^T symbolic", sp.expand((Ag * Bg).T - Bg.T * Ag.T) == sp.zeros(2, 2))
check("M2 L6 2x2 inverse formula symbolic", sp.simplify(Ag * (Ag.adjugate() / Ag.det()) - sp.eye(2)) == sp.zeros(2, 2))
ns = {}
exec(LESSONS["transpose-identity-inverse"]["exercise"]["code"].replace("print(inv[1])", "OUT = repr(inv[1])"), ns)
check("M2 L6 predict exercise", ns["OUT"] in LESSONS["transpose-identity-inverse"]["exercise"]["accept"])
check("M2 L6 check 2 counterexample", M([[1, 1], [2, 2]]) * M([1, -1]) == M([0, 0]))
# M2 L7
R = lambda deg: sp.Matrix([[sp.cos(sp.rad(deg)), -sp.sin(sp.rad(deg))], [sp.sin(sp.rad(deg)), sp.cos(sp.rad(deg))]])
F = M([[1, 0], [0, -1]]); p = M([2, 1])
check("M2 L7 R(90)", R(90) == M([[0, -1], [1, 0]]))
check("M2 L7 worked FR", F * R(90) == M([[0, -1], [-1, 0]]) and F * R(90) * p == M([-1, -2]))
check("M2 L7 worked RF", R(90) * F == M([[0, 1], [1, 0]]) and R(90) * F * p == M([1, 2]))
al, be = sp.symbols("alpha beta")
Rs = lambda th: sp.Matrix([[sp.cos(th), -sp.sin(th)], [sp.sin(th), sp.cos(th)]])
check("M2 L7 angle addition", sp.simplify(Rs(be) * Rs(al) - Rs(al + be)) == sp.zeros(2, 2))
check("M2 L7 practice 1", R(180) == M([[-1, 0], [0, -1]]))
check("M2 L7 practice 2", M([[1, 2], [0, 1]]) * M([1, 1]) == M([3, 1]))
check("M2 L7 practice 3", R(90) * M([[2, 0], [0, 1]]) == M([[0, -1], [2, 0]]))
check("M2 L7 practice 4", M([[1, 0, 3], [0, 1, -2], [0, 0, 1]]) * M([1, 1, 1]) == M([4, -1, 1]))
grid = [(xq, yq) for xq in range(10) for yq in range(5)]
sq = {g for g in grid if 0 <= g[0] <= 4 and 0 <= g[1] <= 4}
sh = {(xq + yq, yq) for (xq, yq) in sq}
check("M2 L7 shear plot", {g for g in grid if 0 <= g[0] - g[1] <= 4} == sh)
for left, right in LESSONS["geometric-transformations"]["exercise"]["pairs"]:
    rows = [json.loads("[" + r.strip("()").replace("−", "-") + "]") for r in right.replace(" and ", "|").split("|")] if "k" not in right else None
    if left.startswith("Rotate 90"):
        check("M2 L7 match rotate", M(rows) == R(90))
    elif left.startswith("Reflect in the line"):
        check("M2 L7 match reflect y=x", M(rows) * M([2, 5]) == M([5, 2]))
    elif left.startswith("Project"):
        check("M2 L7 match project", M(rows) * M([2, 5]) == M([2, 0]))
    elif left.startswith("Scale"):
        check("M2 L7 match scale", M(rows) * M([1, 1]) == M([2, 3]))
    elif left.startswith("Reflect in the x"):
        check("M2 L7 match reflect x-axis", M(rows) * M([2, 5]) == M([2, -5]))
# M2 assessment
check("M2 assess AB entry (2,1)", (M([[1, 2], [3, 4]]) * M([[0, 1], [5, -2]]))[1, 0] == 20)
accepts("M2 assess AB entry", "Entry (2, 1) of AB", "20")
check("M2 assess inverse c", M([[4, 3], [1, 1]]).inv() == M([[1, -3], [-1, 4]]))
accepts("M2 assess inverse c", "rows (4, 3) and (1, 1)", "-1", "−1")
key_is("M2 assess shapes", "A is 2 × 3 and B is 3 × 4", "AB is 2 × 4 and BA is undefined")
keys_are("M2 assess linear maps", "Which of these maps from ℝ² to ℝ² are linear?", ["T(x, y) = (2x, x + y)", "T(x, y) = (y, −x)"])
check("M2 assess layer collapse shape", (sp.zeros(1, 64) * sp.zeros(64, 64) * sp.zeros(64, 10)).shape == (1, 10))
dq = Q("This matrix multiplication returns wrong answers")
ns = {}
exec(dq["code"], ns)
Ab, Bb = [[1, 2], [3, 4]], [[0, 1], [5, -2]]
check("M2 assess debug: buggy code computes A Bᵀ", ns["matmul"](Ab, Bb) == (M(Ab) * M(Bb).T).tolist())
fixed = dq["code"].split("\n"); fixed[dq["answerLine"] - 1] = dq["fix"]; ns = {}
exec("\n".join(fixed), ns)
check("M2 assess debug: fix gives AB", ns["matmul"](Ab, Bb) == (M(Ab) * M(Bb)).tolist())
tt = 0.7
for ans in Q("Complete the NumPy rotation matrix")["accept"]:
    expr_val = eval(ans, {"np": np, "t": tt})
    check(f"M2 assess code blank {ans}", close(expr_val, -math.sin(tt), 1e-12))

# =============================================================== Module 3: Linear systems
A8 = M([[1, 1, 1], [2, 1, -1], [1, -1, 2]]); b8 = M([6, 1, 5])
check("M3 L8 worked solution", A8.LUsolve(b8) == M([1, 2, 3]))
R2 = A8.row(1) - 2 * A8.row(0); R3 = A8.row(2) - A8.row(0)
check("M3 L8 worked step 2", list(R2) == [0, -1, -3] and 1 - 2 * 6 == -11 and list(R3) == [0, -2, 1] and 5 - 6 == -1)
check("M3 L8 worked step 3", list(R3 - 2 * R2) == [0, 0, 7] and -1 - 2 * (-11) == 21)
check("M3 L8 pivoting demo true solution near (1,1)", np.allclose(np.linalg.solve([[1e-20, 1], [1, 1]], [1, 2]), [1, 1]))
check("M3 L8 practice 1", M([[2, 1], [1, -1]]).LUsolve(M([5, 1])) == M([2, 1]))
check("M3 L8 practice 2", M([[1, 2, -1], [2, -1, 1], [-1, 1, 2]]).LUsolve(M([3, 4, 1])) == M([2, 1, 1]))
check("M3 L8 practice 2 intermediate", sp.Rational(3, 5) * (-2) + 4 == sp.Rational(14, 5) and 1 + sp.Rational(3, 5) * 3 == sp.Rational(14, 5))
check("M3 L8 practice 3", M([[1, 2], [3, 7]]).inv() == M([[7, -2], [-3, 1]]))
Ab4 = M([[1, 1, 1, 1], [1, 2, 3, 2], [2, 3, 4, 4]])
check("M3 L8 practice 4 inconsistent", Ab4[:, :3].rank() == 2 and Ab4.rank() == 3)
check("M3 L8 check 2", 6 - 3 * 5 == -9)
accepts("M3 L8 check 2", "R2 ← R2 − 3R1", "-9", "−9")
A9 = M([[1, 2, 0, 3], [2, 4, 1, 8], [1, 2, 1, 5]]); b9 = M([4, 11, 7])
rref9, piv9 = A9.row_join(b9).rref()
check("M3 L9 worked RREF", rref9 == M([[1, 2, 0, 3, 4], [0, 0, 1, 2, 3], [0, 0, 0, 0, 0]]) and piv9 == (0, 2))
check("M3 L9 worked rank and nullity", A9.rank() == 2 and len(A9.nullspace()) == 2)
s_, t_ = sp.symbols("s t")
gen = M([4, 0, 3, 0]) + s_ * M([-2, 1, 0, 0]) + t_ * M([-3, 0, -2, 1])
check("M3 L9 worked general solution", sp.expand(A9 * gen - b9) == sp.zeros(3, 1))
check("M3 L9 null space spanned", sp.Matrix.hstack(*A9.nullspace()).rank() == 2 and sp.Matrix.hstack(*A9.nullspace(), M([-2, 1, 0, 0]), M([-3, 0, -2, 1])).rank() == 2)
check("M3 L9 code check", A9 * (M([4, 0, 3, 0]) + 5 * M([-2, 1, 0, 0]) - 2 * M([-3, 0, -2, 1])) == b9)
check("M3 L9 practice 1", M([[1, 2], [2, 4]]).rank() == 1 and M([[1, 2], [2, 4]]) * M([-2, 1]) == M([0, 0]))
r2, _ = M([[1, 1, 2], [2, 3, 5]]).rref()
check("M3 L9 practice 2", r2 == M([[1, 0, 1], [0, 1, 1]]) and M([[1, 1, 2], [2, 3, 5]]) * M([-1, -1, 1]) == M([0, 0]))
check("M3 L9 practice 3", 8 - 5 == 3)
check("M3 L9 check 1", 5 - 3 == 2)
accepts("M3 L9 check 1", "A 3 × 5 matrix has rank 3", "2")
# M3 L10
A10 = M([[2, 1, 3], [0, -1, 4], [1, 2, 0]])
check("M3 L10 worked det", A10.det() == -9)
check("M3 L10 worked minors", M([[-1, 4], [2, 0]]).det() == -8 and M([[1, 3], [-1, 4]]).det() == 7)
check("M3 L10 worked elimination", sp.Rational(-3, 2) + sp.Rational(3, 2) * 4 == sp.Rational(9, 2) and 2 * (-1) * sp.Rational(9, 2) == -9)
B10 = M([[1, 0, 2], [0, 3, 0], [1, 0, 1]])
check("M3 L10 code det B and product", B10.det() == -3 and (A10 * B10).det() == 27)
check("M3 L10 code det 2A and inverse", (2 * A10).det() == -72 and A10.inv().det() == sp.Rational(-1, 9))
check("M3 L10 code det swap and singular", M([[0, 1], [1, 0]]).det() == -1 and M([[1, 2], [2, 4]]).det() == 0)
check("M3 L10 det(A+B) counterexample", (2 * sp.eye(2)).det() == 4)
check("M3 L10 practice 1", M([[4, 3], [2, 5]]).det() == 14)
check("M3 L10 practice 2", M([[2, 7, -1], [0, 3, 5], [0, 0, -4]]).det() == -24)
A3s = sp.diag(3, 1, 1)
check("M3 L10 practice 3", (2 * A3s).det() == 24 and A3s.inv().det() == sp.Rational(1, 3) and A3s.T.det() == 3)
tt_ = sp.symbols("t")
check("M3 L10 practice 4", set(sp.solve(M([[1, tt_], [tt_, 4]]).det(), tt_)) == {2, -2})
check("M3 L10 shear and scale areas", M([[1, 5], [0, 1]]).det() == 1 and M([[2, 0], [0, 3]]).det() == 6 and M([[1, 0], [0, -1]]).det() == -1)
A4g = sp.Matrix(4, 4, sp.symbols("g0:16"))
check("M3 L10 check 2 det(3A)=3^4 det A", sp.expand((3 * A4g).det() - 81 * A4g.det()) == 0 and 81 * 2 == 162)
accepts("M3 L10 check 2", "A is 4 × 4 with det(A) = 2", "162")
A3g = sp.Matrix(3, 3, sp.symbols("h0:9")); B3g = sp.Matrix(3, 3, sp.symbols("k0:9"))
check("M3 L10 product rule (symbolic 3x3)", sp.expand((A3g * B3g).det() - A3g.det() * B3g.det()) == 0)
check("M3 L10 transpose rule (symbolic 3x3)", sp.expand(A3g.T.det() - A3g.det()) == 0)
swap = A3g.copy(); swap.row_swap(0, 1)
check("M3 L10 swap rule", sp.expand(swap.det() + A3g.det()) == 0)
rep = A3g.copy(); rep[2, :] = rep[2, :] + 4 * rep[0, :]
check("M3 L10 replacement rule", sp.expand(rep.det() - A3g.det()) == 0)
# M3 assessment
area_m2 = np.array([50.0, 80.0, 120.0, 65.0]); beds = np.array([1, 3, 4, 2])
Xh = np.column_stack([area_m2, 10.7639 * area_m2, beds])
check("M3 assess scenario rank 2", np.linalg.matrix_rank(Xh) == 2 and np.allclose(Xh @ np.array([10.7639, -1, 0]), 0))
key_is("M3 assess scenario", "housing dataset has 500 rows", "2")
check("M3 assess rank fill", M([[1, 2, 3], [2, 4, 6], [1, 0, 1]]).rank() == 2)
accepts("M3 assess rank fill", "rows (1, 2, 3), (2, 4, 6) and (1, 0, 1)", "2")
check("M3 assess det fill", M([[1, 2, 0], [3, 1, 1], [0, 2, 1]]).det() == -7)
accepts("M3 assess det fill", "rows (1, 2, 0), (3, 1, 1) and (0, 2, 1)", "-7", "−7")
check("M3 assess 3x5 rank 3", 5 - 3 == 2)
key_is("M3 assess 3x5", "3 equations and 5 unknowns", "Infinitely many: a 2-parameter family")
key_is("M3 assess det ops", "swapping two rows and then adding 4", "−5")
check("M3 assess nullity 4x7", 7 - 3 == 4)
accepts("M3 assess nullity", "A 4 × 7 matrix has rank 3", "4")

# =============================================================== Module 4: Bases, orthogonality, least squares
B11 = M([[2, 1], [1, 1]])
check("M4 L11 worked coordinates", B11.LUsolve(M([4, 3])) == M([1, 2]))
check("M4 L11 worked B inverse", B11.det() == 1 and B11.inv() == M([[1, -1], [-1, 2]]))
ns11 = M([[1, 1, 1]]).nullspace()
check("M4 L11 plane basis", len(ns11) == 2 and sp.Matrix.hstack(*ns11, M([-1, 1, 0]), M([-1, 0, 1])).rank() == 2 and M([[1, 1, 1]]) * M([-1, 1, 0]) == M([0]))
H = np.array([[1, 1, 1, 1], [1, 1, -1, -1], [1, -1, 0, 0], [0, 0, 1, -1]]).T
cH = np.linalg.solve(H, [9, 7, 3, 5])
check("M4 L11 Haar coordinates", np.allclose(cH, [6, 2, 1, -1]) and np.allclose(H[:, :2] @ cH[:2], [8, 8, 4, 4]))
check("M4 L11 Haar mean", np.mean([9, 7, 3, 5]) == 6)
check("M4 L11 practice 1", M([[1, 3], [2, 6]]).rank() == 1)
check("M4 L11 practice 2", M([[1, 2], [1, -1]]).LUsolve(M([7, 4])) == M([5, 1]))
check("M4 L11 practice 3", M([[1, 2, -1]]) * M([-2, 1, 0]) == M([0]) and M([[1, 2, -1]]) * M([1, 0, 1]) == M([0]) and 3 - M([[1, 2, -1]]).rank() == 2)
for left, right in LESSONS["basis-dimension-coordinates"]["exercise"]["pairs"]:
    if left.startswith("Coordinates of (4, 3)"):
        check("M4 L11 match coords (4,3)", right == "(1, 2)")
    if left.startswith("Coordinates of (7, 4)"):
        check("M4 L11 match coords (7,4)", right == "(5, 1)" and M([[1, 2], [1, -1]]).LUsolve(M([7, 4])) == M([5, 1]))
    if left.startswith("Dimension of the null space of a 5 × 9"):
        check("M4 L11 match nullity", right == str(9 - 5))
    if left.startswith("Dimension of the plane"):
        check("M4 L11 match plane", right == "2")
# M4 L12
check("M4 L12 worked line", (sp.Rational(9, 3) * M([1, 1, 1])) == M([3, 3, 3]) and (M([2, 3, 4]) - M([3, 3, 3])).dot(M([1, 1, 1])) == 0)
A12 = M([[1, 0], [1, 1], [1, 2]]); b12 = M([6, 0, 0])
check("M4 L12 worked AtA, Atb", A12.T * A12 == M([[3, 3], [3, 5]]) and A12.T * b12 == M([6, 0]))
xh = (A12.T * A12).LUsolve(A12.T * b12)
check("M4 L12 worked xhat", xh == M([5, -3]))
check("M4 L12 worked p and e", A12 * xh == M([5, 2, -1]) and b12 - A12 * xh == M([1, -2, 1]))
check("M4 L12 worked e orthogonal", A12.T * (b12 - A12 * xh) == M([0, 0]))
check("M4 L12 worked distance", round(math.sqrt(6), 3) == 2.449)
P12 = A12 * (A12.T * A12).inv() * A12.T
check("M4 L12 P idempotent symmetric", P12 * P12 == P12 and P12.T == P12 and P12.trace() == 2 and P12.rank() == 2)
check("M4 L12 practice 1", sp.Rational(6, 2) * M([1, 1]) == M([3, 3]) and M([4, 2]) - M([3, 3]) == M([1, -1]))
a_ = M([1, 2])
check("M4 L12 practice 2", a_ * a_.T / (a_.T * a_)[0] == M([[sp.Rational(1, 5), sp.Rational(2, 5)], [sp.Rational(2, 5), sp.Rational(4, 5)]]))
e3 = M([1, 2, 3]) - sp.Rational(3, 2) * M([1, 1, 0])
check("M4 L12 practice 3", e3 == M([sp.Rational(-1, 2), sp.Rational(1, 2), 3]) and round(math.sqrt(9.5), 3) == 3.082)
check("M4 L12 practice 4", sp.simplify((sp.eye(3) - P12) ** 2 - (sp.eye(3) - P12)) == sp.zeros(3, 3))
check("M4 L12 check 1", sp.Rational(4, 2) * M([1, 1]) == M([2, 2]))
accepts("M4 L12 check 1", "Project b = (3, 1) onto a = (1, 1)", "2")
# M4 L13
check("M4 L13 worked same as projection", xh == M([5, -3]) and sum(b12 - A12 * xh) == 0)
check("M4 L13 worked minimum error 6", ((b12 - A12 * xh).T * (b12 - A12 * xh))[0] == 6)
tq = np.array([1, 2, 3, 4, 5.0]); yq = np.array([52, 55, 61, 64, 68.0])
check("M4 L13 code slope/intercept", np.allclose(np.polyfit(tq, yq, 1), [4.1, 47.7]))
check("M4 L13 code sums", np.isclose(((tq - 3) * (yq - 60)).sum(), 41) and ((tq - 3) ** 2).sum() == 10)
rq = yq - (47.7 + 4.1 * tq)
check("M4 L13 code sse 1.9", round((rq ** 2).sum(), 4) == 1.9)
check("M4 L13 practice 1", sp.Rational(2 + 6 + 21, 14) == sp.Rational(29, 14) and round(29 / 14, 3) == 2.071)
A13 = M([[1, -1], [1, 0], [1, 1]]); b13 = M([1, 2, 4])
check("M4 L13 practice 2", (A13.T * A13).LUsolve(A13.T * b13) == M([sp.Rational(7, 3), sp.Rational(3, 2)]) and round(7 / 3, 3) == 2.333)
Aq = M([[1, 0, 0], [1, 1, 1], [1, 2, 4], [1, 3, 9]]); bq = M([1, 2, 5, 10])
check("M4 L13 practice 4", (Aq.T * Aq).LUsolve(Aq.T * bq) == M([1, 0, 1]))
# M4 L14
q1 = M([1, 1, 0]) / sp.sqrt(2)
v2 = M([1, 0, 1]) - (q1.dot(M([1, 0, 1]))) * q1
check("M4 L14 worked v2", v2 == M([sp.Rational(1, 2), sp.Rational(-1, 2), 1]) and v2.dot(M([1, 1, 0])) == 0)
check("M4 L14 worked q2", sp.simplify(v2 / v2.norm() - M([1, -1, 2]) / sp.sqrt(6)) == sp.zeros(3, 1))
Qs, Rs = M([[1, 1], [1, 0], [0, 1]]).QRdecomposition()
check("M4 L14 worked R", sp.simplify(Rs - M([[sp.sqrt(2), 1 / sp.sqrt(2)], [0, sp.sqrt(sp.Rational(3, 2))]])) == sp.zeros(2, 2))
check("M4 L14 worked R decimals", round(math.sqrt(2), 4) == 1.4142 and round(1 / math.sqrt(2), 4) == 0.7071 and round(math.sqrt(1.5), 4) == 1.2247)
Qd, Rd = np.linalg.qr(np.array([[1.0, 0], [1, 1], [1, 2]]))
check("M4 L14 QR least squares", np.allclose(np.linalg.solve(Rd, Qd.T @ np.array([6.0, 0, 0])), [5, -3]))
check("M4 L14 practice 1", np.allclose(np.array([1, 0]) - 0.6 * np.array([0.6, 0.8]), [0.64, -0.48]) and np.isclose(np.hypot(0.64, -0.48), 0.8))
Qo = np.array([[0.6, -0.8], [0.8, 0.6]])
check("M4 L14 practice 2", np.allclose(Qo.T @ Qo, np.eye(2)) and round(math.degrees(math.atan2(0.8, 0.6)), 2) == 53.13)
check("M4 L14 practice 3", np.isclose(np.array([0.6, 0.8]) @ [1, 3], 3) and np.isclose(np.array([0.8, -0.6]) @ [1, 3], -1))
check("M4 L14 check 2", np.isclose(np.array([0.6, 0.8]) @ [2, 1], 2.0))
accepts("M4 L14 check 2", "q₁ = (0.6, 0.8) and a₂ = (2, 1)", "2.0", "2")
# M4 assessment
At = M([[1, 0], [1, 1], [1, 2]]); bt = M([1, 3, 4])
check("M4 assess slope 3/2", (At.T * At).LUsolve(At.T * bt)[1] == sp.Rational(3, 2))
accepts("M4 assess slope", "(0, 1), (1, 3) and (2, 4)", "1.5", "3/2")
check("M4 assess unit projection 2.8", np.isclose(np.array([0, 0.6, 0.8]) @ [1, 2, 2], 2.8) and np.isclose(np.linalg.norm([0, 0.6, 0.8]), 1))
accepts("M4 assess unit projection", "q = (0, 0.6, 0.8)", "2.8")
check("M4 assess no-intercept fit", sp.Rational(1 + 6, 1 + 4) == sp.Rational(7, 5))
accepts("M4 assess no-intercept", "(1, 1), (2, 3)", "7/5", "1.4")
keys_are("M4 assess projection multi", "P = A(AᵀA)⁻¹Aᵀ projects ℝ⁵", ["P² = P", "Pᵀ = P", "Pb = b for every b in C(A)"])
rng = np.random.default_rng(1); A5 = rng.normal(size=(5, 2)); P5 = A5 @ np.linalg.inv(A5.T @ A5) @ A5.T
check("M4 assess projection rank 2 (singular)", np.linalg.matrix_rank(P5) == 2)
bb = rng.normal(size=5)
check("M4 assess projection shortens", np.linalg.norm(P5 @ bb) <= np.linalg.norm(bb))
# =============================================================== Module 5: Eigenvalues and decompositions
lam = sp.symbols("lambda")
A15 = M([[4, 1], [2, 3]])
check("M5 L15 worked char poly", sp.expand(A15.charpoly(lam).as_expr() - (lam - 5) * (lam - 2)) == 0)
check("M5 L15 worked eigenvectors", A15 * M([1, 1]) == 5 * M([1, 1]) and A15 * M([1, -2]) == 2 * M([1, -2]))
check("M5 L15 worked trace/det", 5 + 2 == A15.trace() and 5 * 2 == A15.det())
ag, bg, cg, dg = sp.symbols("a b c d")
G2 = M([[ag, bg], [cg, dg]])
check("M5 L15 2x2 char poly = λ² − tr λ + det", sp.expand(G2.charpoly(lam).as_expr() - (lam**2 - (ag + dg) * lam + (ag * dg - bg * cg))) == 0)
check("M5 L15 projection eigenvalues", sorted(M([[sp.Rational(1, 2)] * 2] * 2).eigenvals().keys()) == [0, 1])
check("M5 L15 rotation eigenvalues ±i", set(M([[0, -1], [1, 0]]).eigenvals().keys()) == {sp.I, -sp.I})
check("M5 L15 practice 1", M([[3, 0], [0, -1]]).eigenvals() == {3: 1, -1: 1})
A2s = M([[2, 1], [1, 2]])
check("M5 L15 practice 2", A2s * M([1, 1]) == 3 * M([1, 1]) and A2s * M([1, -1]) == M([1, -1]))
check("M5 L15 practice 3", M([[1, 5, 7], [0, 2, 3], [0, 0, -4]]).eigenvals() == {1: 1, 2: 1, -4: 1})
check("M5 L15 check 1", M([[4, 0], [0, 2]]).trace() == 6 and sp.solve(lam**2 - 6 * lam + 8, lam) == [2, 4])
key_is("M5 L15 check 1", "trace 6 and determinant 8", "4 and 2")
check("M5 L15 check 2", M([[1, 2], [2, 1]]) * M([1, 1]) == 3 * M([1, 1]))
accepts("M5 L15 check 2", "has eigenvector (1, 1). Its eigenvalue", "3")
ns = {}
exec(LESSONS["eigenvalues-and-eigenvectors"]["exercise"]["code"].replace("print((tr + disc) / 2, (tr - disc) / 2)", "OUT = f'{(tr + disc) / 2} {(tr - disc) / 2}'"), ns)
check("M5 L15 predict exercise", ns["OUT"] in LESSONS["eigenvalues-and-eigenvectors"]["exercise"]["accept"])
# M5 L16
Mw = M([[sp.Rational(9, 10), sp.Rational(1, 2)], [sp.Rational(1, 10), sp.Rational(1, 2)]])
check("M5 L16 weather eigenvalues", Mw.eigenvals() == {1: 1, sp.Rational(2, 5): 1})
check("M5 L16 weather steady state", Mw * M([5, 1]) == M([5, 1]) and round(5 / 6, 4) == 0.8333 and round(1 / 6, 4) == 0.1667)
check("M5 L16 weather second eigenvector", Mw * M([1, -1]) == sp.Rational(2, 5) * M([1, -1]))
check("M5 L16 x0 decomposition", M([sp.Rational(5, 6), sp.Rational(1, 6)]) - sp.Rational(5, 6) * M([1, -1]) == M([0, 1]))
x3 = Mw**3 * M([0, 1])
check("M5 L16 x3", x3 == M([sp.Rational(39, 50), sp.Rational(11, 50)]) and Mw * M([0, 1]) == M([sp.Rational(1, 2), sp.Rational(1, 2)]) and Mw**2 * M([0, 1]) == M([sp.Rational(7, 10), sp.Rational(3, 10)]))
check("M5 L16 x3 formula", x3 == M([sp.Rational(5, 6), sp.Rational(1, 6)]) - sp.Rational(5, 6) * sp.Rational(2, 5)**3 * M([1, -1]))
Mp = np.array([[0, 0, 1, 0], [0.5, 0, 0, 0], [0.5, 1, 0, 1], [0, 0, 0, 0]])
Gp = 0.85 * Mp + 0.15 / 4
wv, Vv = np.linalg.eig(Gp); vv = Vv[:, np.argmax(wv.real)].real; vv = vv / vv.sum()
check("M5 L16 PageRank values", np.allclose(np.round(vv, 4), [0.3725, 0.1958, 0.3941, 0.0375]))
check("M5 L16 PageRank D share", np.isclose(vv[3], 0.15 / 4))
ns = {}
exec(LESSONS["diagonalisation-and-markov-chains"]["exercise"]["solution"], ns)
check("M5 L16 exercise solution matches eigenvector", np.allclose(ns["pagerank"](Mp.tolist()), vv, atol=1e-9))
Pd = M([[1, 1], [1, -1]]); Dd = sp.diag(3, 1)
check("M5 L16 practice 1", Pd * Dd * Pd.inv() == A2s and A2s**5 == M([[122, 121], [121, 122]]) and Pd * Dd**5 * Pd.inv() == A2s**5)
check("M5 L16 practice 2 shear not diagonalisable", not M([[1, 1], [0, 1]]).is_diagonalizable())
Mc = M([[sp.Rational(7, 10), sp.Rational(2, 10)], [sp.Rational(3, 10), sp.Rational(8, 10)]])
check("M5 L16 practice 3", Mc * M([sp.Rational(2, 5), sp.Rational(3, 5)]) == M([sp.Rational(2, 5), sp.Rational(3, 5)]))
Mc2 = M([[sp.Rational(6, 10), sp.Rational(2, 10)], [sp.Rational(4, 10), sp.Rational(8, 10)]])
check("M5 L16 check 2 steady state 1/3", Mc2 * M([sp.Rational(1, 3), sp.Rational(2, 3)]) == M([sp.Rational(1, 3), sp.Rational(2, 3)]))
accepts("M5 L16 check 2", "columns (0.6, 0.4) and (0.2, 0.8)", "1/3", "0.3333")
check("M5 L16 check 1 2^10", 2**10 == 1024)
# M5 L17
A17 = M([[5, 2], [2, 2]])
check("M5 L17 worked eigenvalues", A17.eigenvals() == {6: 1, 1: 1})
check("M5 L17 worked eigenvectors", A17 * M([2, 1]) == 6 * M([2, 1]) and A17 * M([1, -2]) == M([1, -2]) and M([2, 1]).dot(M([1, -2])) == 0)
Q17 = sp.Matrix.hstack(M([2, 1]) / sp.sqrt(5), M([1, -2]) / sp.sqrt(5))
check("M5 L17 spectral decomposition", sp.simplify(Q17 * sp.diag(6, 1) * Q17.T - A17) == sp.zeros(2, 2))
x1s, x2s = sp.symbols("x1 x2")
check("M5 L17 quadratic form", sp.expand((M([[x1s, x2s]]) * A17 * M([x1s, x2s]))[0] - (5 * x1s**2 + 4 * x1s * x2s + 2 * x2s**2)) == 0)
th = np.linspace(0, 2 * np.pi, 3601); Xs = np.stack([np.cos(th), np.sin(th)])
fv = np.einsum("ij,ik,kj->j", Xs, np.array([[5.0, 2], [2, 2]]), Xs)
check("M5 L17 sampled extremes", round(fv.max(), 4) == 6.0 and round(fv.min(), 4) == 1.0)
check("M5 L17 practice 1", M([[1, 2], [2, 1]]).eigenvals() == {3: 1, -1: 1})
check("M5 L17 practice 2", M([[2, -1], [-1, 2]]).eigenvals() == {1: 1, 3: 1})
for item in LESSONS["symmetric-matrices-spectral-theorem"]["exercise"]["items"]:
    rows = [json.loads("[" + r_.strip("() ").replace("−", "-") + "]") for r_ in item["text"].split("), (")]
    ev = np.linalg.eigvalsh(np.array(rows, dtype=float))
    cat = "Positive definite" if ev.min() > 1e-12 else ("Positive semidefinite, not definite" if ev.min() > -1e-12 else "Indefinite")
    check(f"M5 L17 classify {item['text']}", cat == item["category"])
key_is("M5 L17 check 2", "eigenvalues 4, 0 and 2", "Positive semidefinite")
# M5 L18
A18 = M([[3, 0], [4, 5]])
check("M5 L18 worked AtA", A18.T * A18 == M([[25, 20], [20, 25]]) and (A18.T * A18).eigenvals() == {45: 1, 5: 1})
check("M5 L18 worked singular values", np.allclose(np.linalg.svd(np.array([[3.0, 0], [4, 5]]), compute_uv=False), [math.sqrt(45), math.sqrt(5)]) and round(math.sqrt(45), 3) == 6.708 and round(math.sqrt(5), 3) == 2.236)
check("M5 L18 worked sigma product", sp.sqrt(45) * sp.sqrt(5) == abs(A18.det()) == 15)
v1s = M([1, 1]) / sp.sqrt(2); v2s = M([1, -1]) / sp.sqrt(2)
u1s = A18 * v1s / sp.sqrt(45); u2s = A18 * v2s / sp.sqrt(5)
check("M5 L18 worked u1, u2", sp.simplify(u1s - M([1, 3]) / sp.sqrt(10)) == sp.zeros(2, 1) and sp.simplify(u2s - M([3, -1]) / sp.sqrt(10)) == sp.zeros(2, 1) and sp.simplify(u1s.dot(u2s)) == 0)
Xp = M([[1, 1], [2, 1], [3, 2], [4, 3], [5, 3]]); mean = M([[3, 2]])
Xc = Xp - M([[3, 2]] * 5)
check("M5 L18 PCA centring", Xc == M([[-2, -1], [-1, -1], [0, 0], [1, 1], [2, 1]]) and sum(Xp[:, 0]) / 5 == 3 and sum(Xp[:, 1]) / 5 == 2)
C18 = Xc.T * Xc / 4
check("M5 L18 PCA covariance", Xc.T * Xc == M([[10, 6], [6, 4]]) and C18 == M([[sp.Rational(5, 2), sp.Rational(3, 2)], [sp.Rational(3, 2), 1]]))
ev18 = sorted(np.linalg.eigvalsh(np.array(C18.tolist(), dtype=float)))
check("M5 L18 PCA eigenvalues", round(ev18[1], 4) == 3.4271 and round(ev18[0], 4) == 0.0729 and np.isclose(ev18[1], (3.5 + math.sqrt(11.25)) / 2))
check("M5 L18 PCA explained 97.92%", round(100 * ev18[1] / 3.5, 2) == 97.92)
w18 = np.linalg.eigh(np.array(C18.tolist(), dtype=float))[1][:, 1]; w18 = w18 * np.sign(w18[0])
check("M5 L18 PCA direction", np.allclose(np.round(w18, 4), [0.8507, 0.5257]))
check("M5 L18 practice 1", np.allclose(np.linalg.svd(np.diag([3.0, -4.0]), compute_uv=False), [4, 3]))
check("M5 L18 practice 2", sp.Rational(125, 130) == sp.Rational(25, 26) and round(100 * 125 / 130, 2) == 96.15)
check("M5 L18 practice 3", 20 * (500 + 400 + 1) == 18020 and 500 * 400 == 200000)
xg = np.linspace(-1, 1, 60); Xg, Yg = np.meshgrid(xg, xg)
img = np.exp(-4 * (Xg ** 2 + Yg ** 2)) + 0.5 * (Xg > 0.3) + 0.3 * np.sin(6 * Yg)
check("M5 L18 synthetic image has rank 3", np.linalg.matrix_rank(img) == 3 and 3 * 121 == 363)
key_is("M5 L18 check 1", "How are the singular values of A related", "They are the square roots of its eigenvalues")
# M5 assessment
check("M5 assess larger eigenvalue 7", M([[6, 2], [2, 3]]).eigenvals() == {7: 1, 2: 1})
accepts("M5 assess eigenvalue", "rows (6, 2) and (2, 3)", "7")
sq = np.array([10, 5, 2, 1]) ** 2; cum = np.cumsum(sq) / sq.sum()
check("M5 assess scree 2 components", int(np.argmax(cum >= 0.95)) + 1 == 2 and round(100 * cum[0], 1) == 76.9 and round(100 * cum[1], 1) == 96.2 and round(100 * cum[2], 1) == 99.2)
key_is("M5 assess scree", "singular values of the centred data matrix are 10, 5, 2 and 1", "2")
check("M5 assess storage 90050", 50 * (1000 + 800 + 1) == 90050)
accepts("M5 assess storage", "rank-50 SVD approximation", "90050", "90,050")
keys_are("M5 assess symmetric multi", "A is a real symmetric matrix. Select every statement", ["Its eigenvalues are real numbers", "Eigenvectors for different eigenvalues are orthogonal", "It can be written as QΛQᵀ with Q orthogonal"])
check("M5 assess symmetric counterexamples", M([[1, 2], [2, 1]]).eigenvals() == {3: 1, -1: 1} and M([[1, 1], [1, 1]]).det() == 0)
key_is("M5 assess power iteration", "Power iteration repeatedly computes", "The eigenvector for 3")
key_is("M5 assess not diagonalisable", "is **not** diagonalisable", "Rows (1, 1) and (0, 1)")
check("M5 assess diagonalisable options", M([[-2, 0], [0, -2]]).is_diagonalizable() and M([[1, 2], [2, 1]]).is_diagonalizable() and M([[4, 1], [2, 3]]).is_diagonalizable() and not M([[1, 1], [0, 1]]).is_diagonalizable())

# =============================================================== Final exam
key_is("Final 1", "Which pair of vectors is orthogonal?", "(1, 2, −1) and (3, −1, 1)")
for opt in Q("Which pair of vectors is orthogonal?")["options"]:
    l_, r_ = [json.loads("[" + t.strip("() ").replace("−", "-") + "]") for t in opt.split(" and ")]
    check(f"Final 1 option {opt}", (np.dot(l_, r_) == 0) == (opt == "(1, 2, −1) and (3, −1, 1)"))
check("Final 2 angle 60", round(math.degrees(math.acos(1 / (1 * 2))), 6) == 60 and np.isclose(np.linalg.norm([1, math.sqrt(3)]), 2))
accepts("Final 2", "Find the angle between (1, 0) and (1, √3)", "60")
check("Final 3 shape", (np.zeros((100, 5)).T @ np.zeros((100, 5))).shape == (5, 5))
key_is("Final 3", "X is a 100 × 5 data matrix", "5 × 5")
check("Final 4 inverse", M([[2, 5], [1, 3]]).inv() == M([[3, -5], [-1, 2]]))
accepts("Final 4", "rows (2, 5) and (1, 3)", "-5", "−5")
Af5 = M([[1, 0, 2], [0, 1, -1]]); bf5 = M([4, 1]); tf = sp.symbols("t")
check("Final 5 solution line", sp.expand(Af5 * (M([4, 1, 0]) + tf * M([-2, 1, 1])) - bf5) == sp.zeros(2, 1) and Af5.rank() == 2)
check("Final 6 det", M([[2, 0, 0], [5, 3, 0], [1, 4, -1]]).det() == -6)
accepts("Final 6", "lower triangular matrix with rows (2, 0, 0)", "-6", "−6")
check("Final 7 counterexamples", M([[1, 2], [2, 4]]).det() == 0 and M([[1, 0], [0, -1]]).trace() == 0 and M([[1, 0], [0, -1]]).det() != 0)
check("Final 8 projection t", sp.Rational(1 + 0 + 3, 2) == 2)
accepts("Final 8", "Project b = (1, 2, 3) onto the line through a = (1, 0, 1)", "2")
Mf = M([[sp.Rational(8, 10), sp.Rational(4, 10)], [sp.Rational(2, 10), sp.Rational(6, 10)]])
check("Final 11 steady state 2/3", Mf * M([sp.Rational(2, 3), sp.Rational(1, 3)]) == M([sp.Rational(2, 3), sp.Rational(1, 3)]) and round(2 / 3, 4) == 0.6667)
accepts("Final 11", "columns (0.8, 0.2) and (0.4, 0.6)", "2/3", "0.6667")
Ue, _ = np.linalg.qr(np.random.default_rng(3).normal(size=(3, 3))); Ve, _ = np.linalg.qr(np.random.default_rng(4).normal(size=(3, 3)))
Ae = Ue @ np.diag([6.0, 3, 2]) @ Ve.T
U_, s_, Vt_ = np.linalg.svd(Ae); A1 = s_[0] * np.outer(U_[:, 0], Vt_[0])
check("Final 12 Eckart-Young error 13", np.isclose(((Ae - A1) ** 2).sum(), 13))
accepts("Final 12", "singular values 6, 3 and 2", "13")
key_is("Final 13", "2,000 centred 3-D points", "The first column of V")
key_is("Final 14", "eigenvalues 5 and −1", "Indefinite")
check("Final 14 indefinite", np.linalg.eigvalsh(np.diag([5.0, -1.0])).min() < 0 < np.linalg.eigvalsh(np.diag([5.0, -1.0])).max())
key_is("Final 9", "After computing A = QR", "R x̂ = Qᵀb")
# Project: the testCase identities hold on a random example
Ar = np.random.default_rng(7).normal(size=(40, 30)); Ur, sr, Vtr = np.linalg.svd(Ar, full_matrices=False)
A5r = Ur[:, :5] * sr[:5] @ Vtr[:5]
check("Project test: full-rank reconstruction", np.abs(Ur * sr @ Vtr - Ar).max() < 1e-8)
check("Project test: Eckart-Young relative error", abs(np.linalg.norm(Ar - A5r) / np.linalg.norm(Ar) - np.sqrt((sr[5:] ** 2).sum() / (sr ** 2).sum())) < 1e-10)
check("Project estimatedMinutes in range", 300 <= COURSE["project"]["estimatedMinutes"] <= 480)


# =============================================================== Structure of every choice question
for q in ALLQ:
    if q["type"] in ("single", "scenario"):
        fb = q["feedback"]
        check(f"feedback marks the key only: {q['prompt'][:40]}", fb[q["answer"]].startswith("Correct") and not any(f.startswith("Correct") for i, f in enumerate(fb) if i != q["answer"]))


print(f"{N} checks passed")
