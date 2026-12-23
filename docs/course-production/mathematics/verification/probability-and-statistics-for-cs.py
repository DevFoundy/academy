"""Verification for content/courses/probability-and-statistics-for-cs.js.

Recomputes every numeric answer in the course independently (exact Fractions, brute-force
enumeration, SymPy identities, scipy.stats distribution values) and asserts that the course
states it at the stated rounding. The course file is loaded through Node so that every check
compares against the text learners actually see.

Run from the worktree root with a Python that has NumPy, SciPy and SymPy, e.g.
  <venv>/bin/python docs/course-production/mathematics/verification/probability-and-statistics-for-cs.py
The last line printed is "N checks passed".
"""
import json
import math
import random
import re
import subprocess
from collections import Counter
from fractions import Fraction as F
from itertools import permutations, product
from math import comb, exp, factorial, log, prod, sqrt

import numpy as np
import sympy as sp
from scipy import stats

COURSE_FILE = "./content/courses/probability-and-statistics-for-cs.js"
_js = subprocess.run(
    ["node", "--input-type=module", "-e", f"import c from '{COURSE_FILE}'; console.log(JSON.stringify(c))"],
    capture_output=True, text=True, check=True,
)
COURSE = json.loads(_js.stdout)
LESSONS = {l["id"]: l for m in COURSE["modules"] for l in m["lessons"]}
MODULES = {m["id"]: m for m in COURSE["modules"]}

N = 0


def ok(label, cond):
    global N
    assert cond, f"FAILED: {label}"
    N += 1


def close(a, b, tol):
    return abs(float(a) - float(b)) <= tol


def body(lid):
    return LESSONS[lid]["body"]


def B(lid, text, label=None):
    """The lesson body states `text` verbatim."""
    ok(label or f"{lid}: body states {text!r}", text in body(lid))


def all_questions():
    for m in COURSE["modules"]:
        for l in m["lessons"]:
            for q in l["check"]:
                yield f"check {l['id']}", q
        for q in m["assessment"]["questions"]:
            yield f"assessment {m['id']}", q
    for q in COURSE["final"]["questions"]:
        yield "final", q


def Q(prompt_part):
    hits = [(w, q) for w, q in all_questions() if prompt_part in q["prompt"] or prompt_part in q.get("scenario", "")]
    assert len(hits) == 1, f"question lookup {prompt_part!r} matched {len(hits)}"
    return hits[0][1]


def parse_num(s):
    s = s.strip().replace(",", "").replace("−", "-")
    if s.endswith("%"):
        return float(s[:-1]) / 100
    s = re.sub(r"\s*(ms|s)$", "", s)
    if "/" in s:
        a, b = s.split("/")
        return float(F(int(a), int(b)))
    return float(s)


def FILL(label, prompt_part, value, dp):
    """Every accepted answer parses to `value` within the stated rounding, and the rounded value is accepted."""
    q = Q(prompt_part)
    assert q["type"] == "fill", label
    tol = 0.5 * 10 ** (-dp) + 1e-12
    for a in q["accept"]:
        ok(f"{label}: accept {a!r} ≈ {float(value):.6g}", close(parse_num(a), value, tol))
    rounded = f"{round(float(value), dp):.{dp}f}"
    ok(f"{label}: accept list contains {rounded}", any(close(parse_num(a), float(rounded), 1e-12) for a in q["accept"]))


def KEY(label, prompt_part, text):
    q = Q(prompt_part)
    ok(f"{label}: keyed option contains {text!r}", text in q["options"][q["answer"]])
    return q


def MULTI(label, prompt_part, truths):
    q = Q(prompt_part)
    ok(f"{label}: multi answers match independent truth table", sorted(q["answers"]) == [i for i, t in enumerate(truths) if t])


def rnd(x, dp):
    return f"{round(float(x), dp):.{dp}f}"


# =============================================================== Module 1
L = "sample-spaces-events-axioms"
two = list(product(range(1, 7), repeat=2))
P2 = lambda ev: F(sum(1 for o in two if ev(o)), 36)
ok("L1 |Ω| two dice = 36", len(two) == 36)
ok("L1 sum 7 = 1/6", P2(lambda o: sum(o) == 7) == F(1, 6)); B(L, "P = 6/36 = 1/6")
ok("L1 at least one six = 11/36", P2(lambda o: 6 in o) == F(11, 36)); B(L, "1 − 25/36 = 11/36 ≈ 0.306"); ok("L1 11/36 ≈ 0.306", rnd(F(11, 36), 3) == "0.306")
ok("L1 sum 7 or double = 1/3", P2(lambda o: sum(o) == 7 or o[0] == o[1]) == F(1, 3)); B(L, "6/36 + 6/36 − 0 = 12/36 = 1/3")
ok("L1 11/36 ≈ 0.3056", rnd(F(11, 36), 4) == "0.3056"); B(L, "11/36 ≈ 0.3056")
ok("L1 practice 1 sum ≥ 10 = 1/6", P2(lambda o: sum(o) >= 10) == F(1, 6))
ok("L1 practice 2 union 0.8, neither 0.2", close(0.6 + 0.5 - 0.3, 0.8, 1e-12) and close(1 - 0.8, 0.2, 1e-12)); B(L, "0.6 + 0.5 − 0.3 = 0.8")
three = list(product("HT", repeat=3))
ok("L1 practice 4 ≥2 heads = 1/2", F(sum(1 for o in three if o.count("H") >= 2), 8) == F(1, 2))
ok("L1 mistakes: 1/6 + 1/6 = 12/36 double counts", F(1, 6) + F(1, 6) == F(12, 36) and F(12, 36) - F(11, 36) == F(1, 36))
# exercise and checks
for k, v in [(10, F(1, 6)), (7, F(7, 12)), (12, F(1, 36)), (2, 1), (13, 0)]:
    ok(f"L1 exercise p_sum_at_least({k})", P2(lambda o: sum(o) >= k) == v)
KEY("L1 check at least one 1", "at least one die shows a 1", "11/36"); ok("L1 at least one 1 = 11/36", P2(lambda o: 1 in o) == F(11, 36))
FILL("L1 check exactly one head", "P(exactly one head)", F(sum(1 for o in three if o.count("H") == 1), 8), 3)

L = "counting-based-probability"
ok("L2 C(52,5)", comb(52, 5) == 2598960); B(L, "C(52, 5) = 2,598,960")
ok("L2 C(20,3)", comb(20, 3) == 1140); ok("L2 C(16,3)", comb(16, 3) == 560)
# brute force the chip batch
chips = [1] * 4 + [0] * 16
subsets = [s for s in __import__("itertools").combinations(range(20), 3)]
nf = Counter(sum(chips[i] for i in s) for s in subsets)
ok("L2 P(no faulty) = 28/57 (enumeration)", F(nf[0], len(subsets)) == F(28, 57)); B(L, "560 / 1,140 = 28/57 ≈ 0.491"); ok("L2 28/57 ≈ 0.491", rnd(F(28, 57), 3) == "0.491")
ok("L2 P(≥1 faulty) = 29/57 ≈ 0.509", 1 - F(28, 57) == F(29, 57) and rnd(F(29, 57), 3) == "0.509"); B(L, "29/57 ≈ 0.509")
ok("L2 ordered check 3360/6840", 16 * 15 * 14 == 3360 and 20 * 19 * 18 == 6840 and F(3360, 6840) == F(28, 57))
ok("L2 practice 3 exactly one faulty = 8/19 ≈ 0.421", F(nf[1], len(subsets)) == F(8, 19) and rnd(F(8, 19), 3) == "0.421"); B(L, "480 / 1,140 = 8/19 ≈ 0.421")
ok("L2 C(16,2) = 120", comb(16, 2) == 120)
q = KEY("L2 check exactly 2 faulty", "Which expression gives P(exactly 2 faulty)", "C(4, 2) × C(16, 1) / C(20, 3)")
ok("L2 exactly 2 faulty = 8/95 ≈ 0.084", F(nf[2], len(subsets)) == F(96, 1140) == F(8, 95) and rnd(F(8, 95), 3) == "0.084")


def p_coll(n, m):
    return 1 - prod(F(m - i, m) for i in range(n))


ok("L2 birthday 23 ≈ 0.507", rnd(p_coll(23, 365), 3) == "0.507"); B(L, "the collision probability is about 0.507")
ok("L2 C(23,2) = 253", comb(23, 2) == 253)
ok("L2 40 keys 1000 buckets 0.5464", rnd(p_coll(40, 1000), 4) == "0.5464"); B(L, "is 0.5464")
thr = next(n for n in range(1, 5000) if p_coll(n, 10**6) >= F(1, 2))
ok("L2 practice 4 threshold 1,178", thr == 1178); B(L, "The answer is **1,178**")
ok("L2 practice 4 values 0.49960 / 0.50019", rnd(p_coll(1177, 10**6), 5) == "0.49960" and rnd(p_coll(1178, 10**6), 5) == "0.50019")
ok("L2 rule of thumb √(2 log 2) ≈ 1.177", rnd(sqrt(2 * log(2)), 3) == "1.177")
thr32 = 1.1774 * 2**16
ok("L2 32-bit hash ~77,000 keys", 76000 < sqrt(2 * log(2) * 2**32) < 78000 and 76000 < thr32 < 78000)
ok("L2 practice 1 PIN distinct 0.504", F(10 * 9 * 8 * 7, 10**4) == F(504, 1000)); B(L, "P = 5,040 / 10,000 = 0.504")
ok("L2 practice 2 all hearts 33/66640", F(comb(13, 5), comb(52, 5)) == F(33, 66640) and rnd(F(33, 66640), 6) == "0.000495"); B(L, "33/66,640 ≈ 0.000495")
for n_, m_, v in [(23, 365, 0.5072972343), (40, 1000, 0.5463719707)]:
    ok(f"L2 exercise constant p_collision({n_},{m_})", close(p_coll(n_, m_), v, 1e-9))
ok("L2 exercise p_collision(11,10) = 1", p_coll(11, 10) == 1)
q = KEY("L2 check 30 tokens", "30 session tokens", "About 0.36")
ok("L2 30 keys 1000 buckets ≈ 0.356", rnd(p_coll(30, 1000), 3) == "0.356")
ok("L2 C(30,2)/1000 = 0.435 distractor", F(comb(30, 2), 1000) == F(435, 1000))
ok("L2 30 people 365 ≈ 0.71 distractor", rnd(p_coll(30, 365), 2) == "0.71")
ok("L2 e^(−435/1000) estimate 0.353", rnd(1 - exp(-435 / 1000), 3) == "0.353")
FILL("L2 check 3-digit code", "3-digit code", F(10 * 9 * 8, 1000), 2)

L = "conditional-probability-independence"
ok("L3 P(slow|miss) = 0.2", F(60, 300) == F(1, 5)); ok("L3 P(slow|hit) = 0.02", F(14, 700) == F(1, 50))
ok("L3 P(miss|slow) ≈ 0.811", rnd(F(60, 74), 3) == "0.811"); B(L, "60/74 ≈ 0.811")
ok("L3 table totals", 14 + 686 == 700 and 60 + 240 == 300 and 14 + 60 == 74 and 686 + 240 == 926)
ok("L3 two aces 1/221", F(4, 52) * F(3, 51) == F(1, 221) and rnd(F(1, 221), 5) == "0.00452"); B(L, "1/221 ≈ 0.00452")
die = range(1, 7)
Pd = lambda ev: F(sum(1 for x in die if ev(x)), 6)
ok("L3 at most 4 & even independent", Pd(lambda x: x <= 4 and x % 2 == 0) == Pd(lambda x: x <= 4) * Pd(lambda x: x % 2 == 0) == F(1, 3))
c2 = list(product("HT", repeat=2))
Pc = lambda ev: F(sum(1 for o in c2 if ev(o)), 4)
A_, B_, C_ = (lambda o: o[0] == "H"), (lambda o: o[1] == "H"), (lambda o: o[0] == o[1])
ok("L3 coins pairwise independent", all(Pc(lambda o, x=x, y=y: x(o) and y(o)) == Pc(x) * Pc(y) for x, y in [(A_, B_), (A_, C_), (B_, C_)]))
ok("L3 coins not mutually independent", Pc(lambda o: A_(o) and B_(o) and C_(o)) == F(1, 4) != Pc(A_) * Pc(B_) * Pc(C_))
ok("L3 series 0.9801 parallel 0.9999", close(0.99**2, 0.9801, 1e-12) and close(1 - 0.01**2, 0.9999, 1e-12))
T_, E_ = (lambda o: o[0] == 3), (lambda o: sum(o) == 8)
ok("L3 P(E|T) = 1/6", P2(lambda o: T_(o) and E_(o)) / P2(T_) == F(1, 6))
ok("L3 P(T|E) = 1/5", P2(lambda o: T_(o) and E_(o)) / P2(E_) == F(1, 5))
ok("L3 dependence 6/216 vs 5/216", P2(lambda o: T_(o) and E_(o)) == F(6, 216) and P2(T_) * P2(E_) == F(5, 216))
ok("L3 practice 2 independent", P2(lambda o: o[0] % 2 == 0 and sum(o) == 7) == F(1, 12) == P2(lambda o: o[0] % 2 == 0) * P2(lambda o: sum(o) == 7))
ok("L3 practice 3 0.999875", close(1 - 0.05**3, 0.999875, 1e-12)); B(L, "1 − 0.000125 = 0.999875")
ok("L3 practice 4 total probability 0.074", close(0.02 * 0.7 + 0.2 * 0.3, 0.074, 1e-12)); B(L, "0.014 + 0.06 = 0.074")
# classify exercise: recompute each pair
ex = LESSONS[L]["exercise"]
cards = [(r, s) for r in range(13) for s in range(4)]


def two_aces_indep():
    draws = [(a, b) for a in cards for b in cards if a != b]
    pa = F(sum(1 for a, b in draws if a[0] == 0), len(draws))
    pb = F(sum(1 for a, b in draws if b[0] == 0), len(draws))
    pab = F(sum(1 for a, b in draws if a[0] == 0 and b[0] == 0), len(draws))
    return pab == pa * pb


truth = {
    "Two dice: the first die is even; the sum is 7": P2(lambda o: o[0] % 2 == 0 and sum(o) == 7) == P2(lambda o: o[0] % 2 == 0) * P2(lambda o: sum(o) == 7),
    "Two dice: the first die is even; the sum is 8": P2(lambda o: o[0] % 2 == 0 and sum(o) == 8) == P2(lambda o: o[0] % 2 == 0) * P2(lambda o: sum(o) == 8),
    "One die: the roll is at most 4; the roll is even": Pd(lambda x: x <= 4 and x % 2 == 0) == Pd(lambda x: x <= 4) * Pd(lambda x: x % 2 == 0),
    "One die: the roll is even; the roll is odd": Pd(lambda x: x % 2 == 0 and x % 2 == 1) == Pd(lambda x: x % 2 == 0) * Pd(lambda x: x % 2 == 1),
    "Two coins: the first coin is heads; the two coins match": Pc(lambda o: A_(o) and C_(o)) == Pc(A_) * Pc(C_),
    "Two cards without replacement: the first is an ace; the second is an ace": two_aces_indep(),
    "Two dice: the first die shows 1; the sum is 7": P2(lambda o: o[0] == 1 and sum(o) == 7) == P2(lambda o: o[0] == 1) * P2(lambda o: sum(o) == 7),
}
for it in ex["items"]:
    ok(f"L3 classify {it['text']!r}", (it["category"] == "Independent") == truth[it["text"]])
ok("L3 classify explain numbers", F(1, 2) * F(5, 36) == F(5, 72) and F(1, 13) ** 2 == F(1, 169))
KEY("L3 check P(miss|slow)", "what is P(miss ∣ slow)", "60/74")
FILL("L3 check independent product", "Events E and F are independent with P(E) = 0.3", F(3, 10) * F(1, 2), 2)

L = "bayes-theorem-naive-bayes"
post = F(99, 100) * F(1, 1000) / (F(99, 100) * F(1, 1000) + F(2, 100) * F(999, 1000))
ok("L4 intrusion posterior ≈ 0.047", rnd(post, 3) == "0.047"); B(L, "0.00099 / 0.02097 ≈ 0.047")
ok("L4 denominators 0.00099 and 0.02097", close(0.99 * 0.001, 0.00099, 1e-15) and close(0.99 * 0.001 + 0.02 * 0.999, 0.02097, 1e-12))
spam = ["win cash now", "free cash offer", "win a free prize now"]
ham = ["meeting at noon", "free lunch at noon", "project meeting notes now", "lunch with the project team"]
cs_, ch_ = Counter(w for m in spam for w in m.split()), Counter(w for m in ham for w in m.split())
V = set(cs_) | set(ch_)
ok("L4 counts 11 16 16", sum(cs_.values()) == 11 and sum(ch_.values()) == 16 and len(V) == 16); B(L, "|V| = 16")


def nb(msg):
    s, h = F(3, 7), F(4, 7)
    for w in msg.split():
        if w in V:
            s *= F(cs_[w] + 1, 27)
            h *= F(ch_[w] + 1, 32)
    return s / (s + h)


ok("L4 spam score 1/1701", F(3, 7) * F(1, 9) ** 3 == F(1, 1701)); B(L, "3/7 × (1/9)³ = 1/1,701")
ok("L4 ham score 1/14336", F(4, 7) * F(2 * 1 * 2, 32**3) == F(1, 14336)); B(L, "= 1/14,336")
ok("L4 free cash now 2048/2291 ≈ 0.894", nb("free cash now") == F(2048, 2291) and rnd(F(2048, 2291), 3) == "0.894"); B(L, "2,048/2,291 ≈ 0.894")
ok("L4 win 8/11", nb("win") == F(8, 11) and rnd(F(8, 11), 3) == "0.727"); B(L, "8/11 ≈ 0.727")
ok("L4 free lunch 128/371", nb("free lunch") == F(128, 371))
ok("L4 hello = prior 3/7", nb("hello") == F(3, 7))
ok("L4 win spam 1/21 ham 1/56", F(3, 7) * F(3, 27) == F(1, 21) and F(4, 7) * F(1, 32) == F(1, 56))
ok("L4 underflow demo", (1e-5) ** 80 == 0.0 and rnd(80 * log(1e-5), 4) == "-921.0340")
ok("L4 practice 1 10/11", F(3, 10) * F(4, 10) / (F(3, 10) * F(4, 10) + F(2, 100) * F(6, 10)) == F(10, 11) and rnd(F(10, 11), 3) == "0.909"); B(L, "0.12/0.132 = 10/11 ≈ 0.909")
tot = F(1, 100) * F(1, 2) + F(2, 100) * F(3, 10) + F(5, 100) * F(1, 5)
ok("L4 practice 2 total 0.021", tot == F(21, 1000)); B(L, "0.005 + 0.006 + 0.010 = 0.021")
ok("L4 practice 3 10/21 ≈ 0.476", F(5, 100) * F(1, 5) / tot == F(10, 21) and rnd(F(10, 21), 3) == "0.476"); B(L, "0.010/0.021 = 10/21 ≈ 0.476")
q = KEY("L4 check scanner", "malware scanner flags 98%", "About 1 in 3")
ok("L4 scanner posterior ≈ 0.330", rnd(0.98 * 0.005 / (0.98 * 0.005 + 0.01 * 0.995), 3) == "0.330")
FILL("L4 check GPU fail", "40% of batch jobs run on GPU", F(5, 100) * F(4, 10) + F(2, 100) * F(6, 10), 3)
# Module 1 assessment
FILL("M1 A1 sum 4", "P(the sum is 4)", P2(lambda o: sum(o) == 4), 3)
KEY("M1 A2 intersection", "P(E ∪ F) = 0.7. What is P(E ∩ F)?", "0.2"); ok("M1 A2 0.5+0.4−0.7", close(0.5 + 0.4 - 0.7, 0.2, 1e-12))
KEY("M1 A3 fraud", "A fraud model flags 90%", "About 0.15"); ok("M1 A3 ≈ 0.154", rnd(0.009 / (0.009 + 0.05 * 0.99), 3) == "0.154")
MULTI("M1 A4 independence", "Which pairs of events are independent?", [
    P2(lambda o: o[0] == 6 and o[1] == 6) == P2(lambda o: o[0] == 6) * P2(lambda o: o[1] == 6),
    truth["Two dice: the first die is even; the sum is 7"],
    truth["Two dice: the first die is even; the sum is 8"],
    P2(lambda o: sum(o) == 2 and sum(o) == 12) == P2(lambda o: sum(o) == 2) * P2(lambda o: sum(o) == 12),
    truth["Two dice: the first die shows 1; the sum is 7"],
])
KEY("M1 A6 100 keys", "100 keys are hashed uniformly into 10,000 buckets", "About 0.39")
ok("M1 A6 exact 0.391 and estimate 0.390", rnd(p_coll(100, 10000), 3) == "0.391" and rnd(1 - exp(-4950 / 10000), 3) == "0.390")
ok("M1 A6 feedback rule of thumb 1.18 × 100 ≈ 118 (exact threshold 119)", round(1.18 * 100) == 118 and next(n for n in range(1, 500) if p_coll(n, 10000) >= F(1, 2)) == 119)

# =============================================================== Module 2
L = "random-variables-pmfs-cdfs"
pm = Counter(max(o) for o in two)
ok("L5 max PMF (2k−1)/36", all(F(pm[k], 36) == F(2 * k - 1, 36) for k in range(1, 7)))
ok("L5 max CDF k²/36", all(F(sum(pm[j] for j in range(1, k + 1)), 36) == F(k * k, 36) for k in range(1, 7)))
ok("L5 P(2 < M ≤ 5) = 7/12", F(25 - 4, 36) == F(7, 12)); B(L, "25/36 − 4/36 = 21/36 = 7/12")
ok("L5 odd numerators sum to 36", sum(2 * k - 1 for k in range(1, 7)) == 36)
ok("L5 three flips F(1) = 1/2", F(1, 8) + F(3, 8) == F(1, 2))
ok("L5 practice 2 c = 1/10, P(X≥3) = 7/10", F(1, 10) * 10 == 1 and F(3 + 4, 10) == F(7, 10))
ok("L5 practice 3 PMF from CDF", [round(x, 10) for x in np.diff([0, 0.2, 0.5, 0.9, 1.0])] == [0.2, 0.3, 0.4, 0.1])
pmin = Counter(min(o) for o in two)
ok("L5 practice 4 P(N≥k) = (7−k)²/36", all(F(sum(pmin[j] for j in range(k, 7)), 36) == F((7 - k) ** 2, 36) for k in range(1, 7)))
ok("L5 practice 4 P(N=1) = 11/36", F(pmin[1], 36) == F(11, 36))
ok("L5 exercise F_min(2) = 20/36", F(pmin[1] + pmin[2], 36) == F(20, 36))
KEY("L5 check F(2.5)", "What is F(2.5) = P(X ≤ 2.5)?", "7/8"); ok("L5 F(2.5) = 7/8", F(1 + 3 + 3, 8) == F(7, 8))
FILL("L5 check F(5) − F(2)", "F(2) = 0.35 and F(5) = 0.8", F(8, 10) - F(35, 100), 2)

L = "expectation-linearity-indicators"
ok("L6 die mean 3.5", sum(F(x, 6) for x in die) == F(7, 2))
ok("L6 E[X²] = 91/6", sum(F(x * x, 6) for x in die) == F(91, 6) and rnd(F(91, 6), 2) == "15.17"); B(L, "91/6 ≈ 15.17")
ok("L6 expected colliding pairs 4.95", F(comb(100, 2), 1000) == F(495, 100)); B(L, "4,950/1,000 = 4.95")


def eq_comp(n):
    return sum(F(2, j - i + 1) for i in range(1, n + 1) for j in range(i + 1, n + 1))


def H(n):
    return sum(F(1, k) for k in range(1, n + 1))


ok("L6 quicksort n=4 = 29/6", eq_comp(4) == F(29, 6) and F(3) + F(4, 3) + F(1, 2) == F(29, 6)); B(L, "29/6 ≈ 4.83")
for n in range(1, 60):
    assert eq_comp(n) == 2 * (n + 1) * H(n) - 4 * n
ok("L6 closed form 2(n+1)Hₙ − 4n for n < 60", True)
ok("L6 expected comparisons n=10,100", rnd(eq_comp(10), 6) == "24.437302" and rnd(eq_comp(100), 3) == "647.850")


def qs_brute(n):
    """Exact expectation by enumerating every pivot choice (uniform pivots)."""
    from functools import lru_cache

    @lru_cache(None)
    def E(m):
        if m <= 1:
            return F(0)
        return m - 1 + sum(E(k) + E(m - 1 - k) for k in range(m)) / m
    return E(n)


ok("L6 quicksort indicator sum equals recursion for n ≤ 30", all(qs_brute(n) == eq_comp(n) for n in range(0, 31)))
ok("L6 practice 1 10 dice = 35", 10 * F(7, 2) == 35)
ok("L6 practice 2 empty buckets ≈ 3.487", rnd(10 * 0.9**10, 3) == "3.487"); B(L, "10 × 0.9¹⁰ ≈ 3.487")
for n in range(1, 7):
    assert F(sum(sum(1 for i, x in enumerate(p) if i == x) for p in permutations(range(n))), math.factorial(n)) == 1
ok("L6 practice 3 fixed points = 1 (enumeration n ≤ 6)", True)
ok("L6 practice 4 n=3 = 8/3", eq_comp(3) == F(8, 3) and 2 * 4 * F(11, 6) - 12 == F(8, 3))
for n, v in [(1, 0), (2, 1), (3, F(8, 3)), (4, F(29, 6)), (10, F(30791, 1260))]:
    ok(f"L6 exercise expected_comparisons({n})", eq_comp(n) == v)
KEY("L6 check 200 keys", "hashes 200 keys uniformly into a table with 10,000 buckets", "About 1.99")
ok("L6 200 keys = 1.99, ordered 3.98, P ≈ 0.863", F(comb(200, 2), 10000) == F(199, 100) and F(200 * 199, 10000) == F(398, 100) and rnd(1 - exp(-1.99), 2) == "0.86")
KEY("L6 check independence", "Which identity requires X and Y to be independent?", "E[XY] = E[X] E[Y]")
FILL("L6 check E[X²]", "E[X²] = ____", F(91, 6), 2)

L = "variance-standard-deviation"
mean, m2 = F(7, 2), F(91, 6)
ok("L7 die variance 35/12 ≈ 2.917, SD ≈ 1.708", m2 - mean**2 == F(35, 12) and rnd(F(35, 12), 3) == "2.917" and rnd(sqrt(35 / 12), 3) == "1.708"); B(L, "35/12 ≈ 2.917")
s2 = [a + b for a, b in two]
ok("L7 sum of two dice variance 35/6", sum(F(x * x, 36) for x in s2) - sum(F(x, 36) for x in s2) ** 2 == F(35, 6))
ok("L7 Y = 7 − X gives Var 0 and Cov −35/12", all(x + (7 - x) == 7 for x in die) and sum(F(x * (7 - x), 6) for x in die) - F(7, 2) * F(7, 2) == F(-35, 12))
ok("L7 SDs 3 and 4 give 5", sqrt(9 + 16) == 5)
ok("L7 worked: Var(I) = 0.0475, Var = 0.95, SD ≈ 0.975", close(0.05 * 0.95, 0.0475, 1e-15) and close(20 * 0.0475, 0.95, 1e-12) and rnd(sqrt(0.95), 3) == "0.975"); B(L, "√0.95 ≈ 0.975")
x_ = sp.symbols("x1:4"); p_ = sp.symbols("p1:4")
# symbolic check of Var(X) = E[X²] − E[X]² for a general 3-point distribution
EX = sum(a * b for a, b in zip(x_, p_)); EX2 = sum(a**2 * b for a, b in zip(x_, p_))
lhs = sum(b * (a - EX) ** 2 for a, b in zip(x_, p_))
ok("L7 SymPy: E[(X−μ)²] = E[X²] − μ² when Σp = 1", sp.simplify((lhs - (EX2 - EX**2)).subs(p_[2], 1 - p_[0] - p_[1])) == 0)
a_, b_ = sp.symbols("a b")
lhs2 = sum(pp * (a_ * xx + b_ - (a_ * EX + b_)) ** 2 for xx, pp in zip(x_, p_))
ok("L7 SymPy: Var(aX + b) = a² Var(X)", sp.simplify(lhs2 - a_**2 * lhs) == 0)
y_ = sp.symbols("y1:3"); q_ = sp.symbols("q1:3")
EY = sum(a * b for a, b in zip(y_, q_))
EXY = sum(xx * yy * pp * qq for xx, pp in zip(x_, p_) for yy, qq in zip(y_, q_))
ok("L7 SymPy: E[XY] = E[X]E[Y] under a product joint PMF", sp.expand(EXY - EX * EY) == 0)
ok("L7 practice 1 Bernoulli(0.3) var 0.21", close(0.3 - 0.09, 0.21, 1e-12))
ok("L7 practice 2 Var(3X−2) = 36, SD 6", 9 * 4 == 36 and sqrt(36) == 6)
ex = LESSONS[L]["exercise"]
out = subprocess.run(["python3", "-I", "-c", ex["code"]], capture_output=True, text=True).stdout.strip()
ok("L7 predict exercise output matches accept", out == ex["accept"][0] == "7/2 91/6 35/12")
KEY("L7 check SD of total", "standard deviations of 3 ms and 4 ms", "5 ms")
FILL("L7 check Var(2X+5)", "Var(2X + 5)", 4 * 3, 0)
KEY("L7 check three dice", "variance of the total of three independent fair dice", "35/4"); ok("L7 3 × 35/12 = 35/4", 3 * F(35, 12) == F(35, 4))

L = "bernoulli-binomial-geometric-poisson"
ok("L8 P(no failures) 0.95²⁰ ≈ 0.358", rnd(0.95**20, 3) == "0.358"); B(L, "0.95²⁰ ≈ 0.358")
pgeo = sp.symbols("p", positive=True); k_ = sp.symbols("k", integer=True, positive=True)
ok("L8 SymPy: Σ (1−p)^k = 1/p", sp.simplify(sp.summation((1 - sp.Rational(1, 5)) ** k_, (k_, 0, sp.oo)) - 5) == 0)
ok("L8 geometric mean/var (scipy)", close(stats.geom.mean(0.2), 5, 1e-12) and close(stats.geom.var(0.2), 0.8 / 0.04, 1e-9))
ok("L8 Poisson mean = var = λ (scipy)", close(stats.poisson.mean(4), 4, 1e-12) and close(stats.poisson.var(4), 4, 1e-12))
ok("L8 P(X>8) ≈ 0.0214", rnd(stats.poisson.sf(8, 4), 4) == "0.0214"); B(L, "P(X > 8) ≈ 0.0214")
ok("L8 Σ₀⁸ ≈ 0.97864", rnd(stats.poisson.cdf(8, 4), 5) == "0.97864"); B(L, "Σₖ₌₀⁸ ≈ 0.97864")
ok("L8 P(X=9) ≈ 0.01323", rnd(stats.poisson.pmf(9, 4), 5) == "0.01323"); B(L, "P(X = 9) ≈ 0.01323")
ok("L8 P(X≤9) ≈ 0.99187", rnd(stats.poisson.cdf(9, 4), 5) == "0.99187"); B(L, "P(X ≤ 9) ≈ 0.99187")
ok("L8 P(X>9) ≈ 0.0081", rnd(stats.poisson.sf(9, 4), 4) == "0.0081"); B(L, "P(X > 9) ≈ 0.0081")


def cap(lam, eps):
    c = 0
    while stats.poisson.sf(c, lam) > eps:
        c += 1
    return c


ok("L8 capacity 9", cap(4, 0.01) == 9); B(L, "c = 9 requests per second")
ok("L8 binomial→Poisson table", [round(stats.binom.pmf(2, n, 3 / n), 4) for n in (10, 100, 1000)] == [0.2335, 0.2252, 0.2242] and round(stats.poisson.pmf(2, 3), 4) == 0.224)
ok("L8 practice 1 Binomial(10,0.2) P(3) ≈ 0.2013", rnd(stats.binom.pmf(3, 10, 0.2), 4) == "0.2013" and comb(10, 3) == 120 and close(0.8**7, 0.2097152, 1e-12)); B(L, "≈ 0.2013")
ok("L8 practice 2 mean 5, 0.8¹⁰ ≈ 0.1074", rnd(0.8**10, 4) == "0.1074"); B(L, "0.8¹⁰ ≈ 0.1074")
ok("L8 practice 3 e^−4 ≈ 0.0183", rnd(exp(-4), 4) == "0.0183"); B(L, "e^(−4) ≈ 0.0183")
ok("L8 practice 4 capacity 8 (0.0511 / 0.0214)", cap(4, 0.05) == 8 and rnd(stats.poisson.sf(7, 4), 4) == "0.0511"); B(L, "P(X > 7) ≈ 0.0511")
for args, v in [((4, 0.01), 9), ((4, 0.05), 8), ((10, 0.001), 21), ((2, 0.01), 6)]:
    ok(f"L8 exercise capacity{args}", cap(*args) == v)
ok("L8 exercise pmf constants", close(stats.poisson.pmf(0, 2), 0.1353352832366127, 1e-15) and close(stats.poisson.pmf(3, 4), 0.19536681481316454, 1e-15))
KEY("L8 check deploy attempts", "succeeds on each attempt with probability 0.25", "1/0.25"); ok("L8 1/0.25 = 4", 1 / 0.25 == 4)
KEY("L8 check 500 errors", "HTTP 500 errors", "Poisson")
FILL("L8 check Poisson(2) P(0)", "X ~ Poisson(2). P(X = 0)", exp(-2), 4)
# Module 2 assessment
KEY("M2 A1 P(M ≤ 3)", "What is P(M ≤ 3)?", "1/4"); ok("M2 A1 9/36", F(sum(pm[k] for k in (1, 2, 3)), 36) == F(1, 4))
FILL("M2 A2 empty buckets", "Twenty keys are hashed uniformly into 10 buckets", 10 * 0.9**20, 2)
ok("M2 A2 3dp accept 1.216", rnd(10 * 0.9**20, 3) == "1.216")
KEY("M2 A3 quicksort n=5", "Randomised quicksort is run on 5 distinct values", "7.4"); ok("M2 A3 = 37/5", eq_comp(5) == F(37, 5) and qs_brute(5) == F(37, 5))
MULTI("M2 A4 always true", "Which statements hold for any random variables X and Y, with no independence assumed?", [True, True, False, True, False])
FILL("M2 A5 Binomial cdf", "X ~ Binomial(10, 0.2). P(X ≤ 2)", stats.binom.cdf(2, 10, 0.2), 3)
ok("M2 A5 explain terms", rnd(0.8**10, 4) == "0.1074" and rnd(10 * 0.2 * 0.8**9, 4) == "0.2684" and rnd(45 * 0.04 * 0.8**8, 4) == "0.3020")
q = Q("Order these random variables from smallest to largest variance.")
vars_ = {"Bernoulli(0.5)": stats.bernoulli.var(0.5), "Binomial(10, 0.5)": stats.binom.var(10, 0.5), "Geometric(0.4)": stats.geom.var(0.4), "Poisson(4)": stats.poisson.var(4)}
ok("M2 A6 order by variance", q["items"] == sorted(vars_, key=vars_.get) and close(vars_["Geometric(0.4)"], 3.75, 1e-12))
KEY("M2 A7 memoryless", "It has already failed 5 times", "0.8³"); ok("M2 A7 0.8³, 0.8⁸, 0.8⁵", rnd(0.8**3, 3) == "0.512" and rnd(0.8**8, 3) == "0.168" and rnd(0.8**5, 3) == "0.328")

# =============================================================== Module 3
L = "densities-uniform-exponential"
ok("L9 backoff P(>75) = 0.25", F(25, 100) == F(1, 4))
xs_ = sp.symbols("x", nonnegative=True)
ok("L9 SymPy: triangle total area 1", sp.integrate(xs_ / 2, (xs_, 0, 2)) == 1)
ok("L9 SymPy: triangle F(x) = x²/4", sp.simplify(sp.integrate(xs_ / 2, (xs_, 0, sp.Symbol("t"))) - sp.Symbol("t") ** 2 / 4) == 0)
ok("L9 median √2 ≈ 1.414", rnd(sqrt(2), 3) == "1.414")
lam_, t_ = sp.symbols("lambda t", positive=True)
ok("L9 SymPy: exponential tail e^(−λt)", sp.simplify(sp.integrate(lam_ * sp.exp(-lam_ * xs_), (xs_, t_, sp.oo)) - sp.exp(-lam_ * t_)) == 0)
ok("L9 SymPy: exponential mean 1/λ", sp.simplify(sp.integrate(xs_ * lam_ * sp.exp(-lam_ * xs_), (xs_, 0, sp.oo)) - 1 / lam_) == 0)
ok("L9 SymPy: uniform variance (b−a)²/12", sp.simplify(sp.integrate((xs_ - sp.Rational(1, 2)) ** 2, (xs_, 0, 1)) - sp.Rational(1, 12)) == 0)
ok("L9 gap > 0.5 s at 4/s = e^−2 ≈ 0.135", rnd(exp(-2), 3) == "0.135"); B(L, "e^(−2) ≈ 0.135")
ok("L9 worked P(X>3) ≈ 0.2231", rnd(exp(-1.5), 4) == "0.2231"); B(L, "e^(−1.5) ≈ 0.2231")
ok("L9 worked interval 0.6065 − 0.2231 = 0.3834", rnd(exp(-0.5), 4) == "0.6065" and rnd(exp(-0.5) - exp(-1.5), 4) == "0.3834"); B(L, "0.6065 − 0.2231 = 0.3834")
ok("L9 exact 0.383400 (scipy)", rnd(stats.expon.cdf(3, scale=2) - stats.expon.cdf(1, scale=2), 6) == "0.383400")
ok("L9 practice 1 0.3", F(30, 100) == F(3, 10))
ok("L9 practice 2 0.4375", 1 - F(9, 4) / 4 == F(7, 16) and float(F(7, 16)) == 0.4375)
ok("L9 practice 3 e^−2 ≈ 0.1353", rnd(exp(-2), 4) == "0.1353")
mid = lambda f, a, b, n: sum(f(a + (i + 0.5) * (b - a) / n) for i in range(n)) * (b - a) / n
ok("L9 practice 4 Riemann 0.864665", rnd(mid(lambda x: 2 * exp(-2 * x), 0, 1, 1000), 6) == rnd(1 - exp(-2), 6) == "0.864665")
ok("L9 exercise constants", close(1 - exp(-2), 0.8646647167633873, 1e-15) and close(exp(-0.5) - exp(-1.5), 0.38340049956420363, 1e-15))
KEY("L9 check density f = 2", "Is f(x) = 2 for 0 ≤ x ≤ 0.5", "Yes; the total area is 1")
FILL("L9 check mean 10 s", "Request gaps are exponential with mean 10 seconds", stats.expon.sf(20, scale=10), 4)
KEY("L9 check idle 30 s", "The server has been idle for 30 seconds", "e^(−1) ≈ 0.368"); ok("L9 e^−1 ≈ 0.368, e^−4 ≈ 0.018, e^−3 ≈ 0.050", rnd(exp(-1), 3) == "0.368" and rnd(exp(-4), 3) == "0.018" and rnd(exp(-3), 3) == "0.050")

L = "normal-distribution"
Z = stats.norm
ok("L10 68–95–99.7", rnd(Z.cdf(1) - Z.cdf(-1), 3) == "0.683" and rnd(Z.cdf(2) - Z.cdf(-2), 3) == "0.954" and rnd(Z.cdf(3) - Z.cdf(-3), 3) == "0.997")
ok("L10 quantiles 1.645 and 1.960", rnd(Z.ppf(0.95), 3) == "1.645" and rnd(Z.ppf(0.975), 3) == "1.960" and str(Z.ppf(0.975)).startswith("1.95996"))
ok("L10 worked total N(200, 20²)", 120 + 80 == 200 and 16**2 + 12**2 == 400)
ok("L10 worked P(T>240) ≈ 0.02275", rnd(Z.sf(2), 5) == "0.02275"); B(L, "1 − 0.97725 = 0.02275")
ok("L10 worked 95th percentile ≈ 232.9", rnd(Z.ppf(0.95, 200, 20), 1) == "232.9"); B(L, "≈ 232.9 ms")
ok("L10 practice 1 ≈ 0.0228", rnd(Z.sf(260, 200, 30), 4) == "0.0228")
ok("L10 practice 2 99th ≈ 269.8, z ≈ 2.3263", rnd(Z.ppf(0.99, 200, 30), 1) == "269.8" and rnd(Z.ppf(0.99), 4) == "2.3263"); B(L, "≈ 269.8 ms")
ok("L10 practice 3 ≈ 0.8186", rnd(Z.cdf(2) - Z.cdf(-1), 4) == "0.8186" and rnd(Z.cdf(-1), 5) == "0.15866"); B(L, "= 0.8186")
ok("L10 Riemann ±1 ≈ 0.682689", rnd(mid(lambda x: exp(-x * x / 2) / sqrt(2 * math.pi), -1, 1, 10000), 6) == "0.682689")
ex = LESSONS[L]["exercise"]
zvals = {"P(Z ≤ 0)": Z.cdf(0), "P(−1 ≤ Z ≤ 1)": Z.cdf(1) - Z.cdf(-1), "P(−2 ≤ Z ≤ 2)": Z.cdf(2) - Z.cdf(-2), "P(Z > 1.96)": Z.sf(1.96), "P(Z ≤ 1.645)": Z.cdf(1.645), "P(Z > 3)": Z.sf(3)}
for left, right in ex["pairs"]:
    ok(f"L10 match {left} = {right}", rnd(zvals[left], 4) == right)
KEY("L10 check N(50,100)", "X ~ N(50, 100). What is P(X > 70)?", "About 0.023")
ok("L10 distractors 0.421 0.159 0.977", rnd(Z.sf(0.2), 3) == "0.421" and rnd(Z.sf(1), 3) == "0.159" and rnd(Z.cdf(2), 3) == "0.977")
FILL("L10 check z-score", "The z-score of a 245 ms request", F(245 - 200, 30), 1)
MULTI("L10 check normal facts", "Which statements about X ~ N(μ, σ²) are true?", [abs((Z.cdf(1.96) - Z.cdf(-1.96)) - 0.95) < 0.001, True, False, False, True])
ok("L10 density at 0 ≈ 0.4", rnd(Z.pdf(0), 1) == "0.4")

L = "joint-distributions-covariance-correlation"
J = {(0, 0): F(40, 100), (0, 1): F(15, 100), (0, 2): F(5, 100), (1, 0): F(10, 100), (1, 1): F(15, 100), (1, 2): F(15, 100)}
EJ = lambda g: sum(g(x, y) * p for (x, y), p in J.items())
mx, my = EJ(lambda x, y: x), EJ(lambda x, y: y)
cov = EJ(lambda x, y: x * y) - mx * my
vx, vy = EJ(lambda x, y: x * x) - mx**2, EJ(lambda x, y: y * y) - my**2
ok("L11 table sums to 1", sum(J.values()) == 1)
ok("L11 marginals", mx == F(2, 5) and [sum(p for (x, y), p in J.items() if y == k) for k in range(3)] == [F(1, 2), F(3, 10), F(1, 5)])
ok("L11 P(Y=2|X=1) = 0.375, P(Y=2|X=0) ≈ 0.083", J[(1, 2)] / F(2, 5) == F(3, 8) and rnd(J[(0, 2)] / F(3, 5), 3) == "0.083")
ok("L11 dependence cell 0.10 vs 0.20", J[(1, 0)] == F(1, 10) and F(2, 5) * F(1, 2) == F(1, 5))
ok("L11 E[Y] = 0.7, E[XY] = 0.45", my == F(7, 10) and EJ(lambda x, y: x * y) == F(45, 100))
ok("L11 Cov = 0.17", cov == F(17, 100)); B(L, "0.45 − 0.28 = 0.17")
ok("L11 Var(X) 0.24, E[Y²] 1.10, Var(Y) 0.61", vx == F(24, 100) and EJ(lambda x, y: y * y) == F(110, 100) and vy == F(61, 100))
rho = float(cov) / sqrt(float(vx * vy))
ok("L11 ρ ≈ 0.444, √0.1464 ≈ 0.3826", rnd(rho, 3) == "0.444" and rnd(sqrt(0.1464), 4) == "0.3826"); B(L, "≈ 0.17/0.3826 ≈ 0.444")
ok("L11 Var(X+Y) = 1.19", EJ(lambda x, y: (x + y) ** 2) - (mx + my) ** 2 == F(119, 100) == vx + vy + 2 * cov); B(L, "0.85 + 2 × 0.17 = 1.19")
U = {x: F(1, 3) for x in (-1, 0, 1)}
ok("L11 Y = X² zero covariance", sum(x * x**2 * p for x, p in U.items()) - sum(x * p for x, p in U.items()) * sum(x**2 * p for x, p in U.items()) == 0)
ok("L11 Y = X² dependent: 1/3 vs 1/9", F(1, 3) != F(1, 3) * F(1, 3))
ok("L11 ρ for Y = X + noise is 1/√2", rnd(1 / sqrt(2), 3) == "0.707")
ok("L11 practice 1 0.75", J[(1, 2)] / F(20, 100) == F(3, 4))
ok("L11 practice 2 Var(X−Y) = 0.51", EJ(lambda x, y: (x - y) ** 2) - (mx - my) ** 2 == F(51, 100))
ok("L11 practice 3 Var 6, ρ −0.25", 4 + 4 - 2 == 6 and F(-1, 4) == F(-1, 2 * 2))
ok("L11 exercise correlation 0.4443", close(rho, 0.4443, 1e-3) and close(float(cov), 0.17, 1e-12))
KEY("L11 check Var(X+Y)", "Var(X) = 5, Var(Y) = 3 and Cov(X, Y) = 2", "12")
KEY("L11 check zero correlation", "request size and latency have correlation close to 0", "non-linear")
FILL("L11 check ρ", "Cov(X, Y) = 6, SD(X) = 3 and SD(Y) = 4", F(6, 12), 1)
# Module 3 assessment
FILL("M3 A1 uniform", "X ~ Uniform(2, 10). P(X > 8)", stats.uniform.sf(8, loc=2, scale=8), 2)
KEY("M3 A2 exponential mean 0.25", "exponential with mean 0.25 seconds", "e^(−4)"); ok("M3 A2 distractors e^−0.25 ≈ 0.779, 1−e^−4 ≈ 0.982 (e^−1 uses rate 1)", rnd(exp(-0.25), 3) == "0.779" and rnd(1 - exp(-4), 3) == "0.982")
KEY("M3 A3 SLA", "N(180, 25²) ms", "About 221 ms"); ok("M3 A3 221.1, 229, 205, 238", rnd(Z.ppf(0.95, 180, 25), 1) == "221.1" and round(180 + 1.96 * 25) == 229 and 180 + 25 == 205 and round(Z.ppf(0.99, 180, 25)) == 238)
MULTI("M3 A4 density facts", "X is a continuous random variable with density f", [True, False, True, True, False])
FILL("M3 A5 covariance", "E[XY] = 3.5, E[X] = 1.5 and E[Y] = 2", F(7, 2) - F(3, 2) * 2, 1)
q = Q("Order these standard normal probabilities from smallest to largest.")
zv = {"P(Z > 3)": Z.sf(3), "P(Z > 1.96)": Z.sf(1.96), "P(−1 ≤ Z ≤ 1)": Z.cdf(1) - Z.cdf(-1), "P(Z ≤ 1.645)": Z.cdf(1.645)}
ok("M3 A6 order", q["items"] == sorted(zv, key=zv.get))
KEY("M3 A7 triangle", "X has density f(x) = x/2 on [0, 2]. What is P(X ≤ 1)?", "1/4"); ok("M3 A7 SymPy area", sp.integrate(xs_ / 2, (xs_, 0, 1)) == sp.Rational(1, 4))

# =============================================================== Module 4
L = "law-of-large-numbers-monte-carlo"
n_ = sp.symbols("n", positive=True); s_ = sp.symbols("sigma", positive=True)
ok("L12 SymPy: Var(mean) = σ²/n", sp.simplify(n_ * s_**2 / n_**2 - s_**2 / n_) == 0)
ok("L12 π SE factor 1.642", rnd(4 * sqrt(math.pi / 4 * (1 - math.pi / 4)), 3) == "1.642"); B(L, "≈ 1.642/√n")
ok("L12 π SE at 10,000 ≈ 0.016", rnd(1.642 / 100, 3) == "0.016")
ok("L12 worked n ≥ 10,000", math.ceil(0.25 / 0.005**2) == 10000 and math.ceil(0.25 / 0.0025**2) == 40000)
ok("L12 practice 1 SE 2", 10 / sqrt(25) == 2)
ok("L12 practice 2 n = 26,968", math.ceil(16 * (math.pi / 4) * (1 - math.pi / 4) / 0.01**2) == 26968 and rnd(16 * (math.pi / 4) * (1 - math.pi / 4) / 0.0001, 1) == "26967.7"); B(L, "n = 26,968 points")
ok("L12 practice 3 SE 0.005", close(sqrt(0.1 * 0.9 / 3600), 0.005, 1e-12))
ok("L12 practice 4 SEs 0.016 and 0.008", rnd(sqrt(0.25 / 1000), 3) == "0.016" and rnd(sqrt(0.25 / 4000), 3) == "0.008")
ok("L12 exercise tolerance ≈ 5 SE", 0.06 / (1.642 / sqrt(20000)) > 5)
ok("L12 exercise SE(0.5, 10000) = 0.005", sqrt(0.25 / 10000) == 0.005)
KEY("L12 check halve SE", "By what factor must you multiply the number of runs to halve it?", "4")
FILL("L12 check SE 30/√100", "standard error of the mean of 100 independent measurements", 30 / sqrt(100), 0)
KEY("L12 check next 100 flips", "60 heads in its first 100 flips", "About 50 heads"); ok("L12 P(exactly 50) ≈ 0.08", rnd(stats.binom.pmf(50, 100, 0.5), 2) == "0.08")

L = "markov-chebyshev-bounds"
ok("L13 Markov 50/500 = 0.1", F(50, 500) == F(1, 10))
ok("L13 quicksort Markov ≈ 0.5", rnd(float(eq_comp(100)) / 1296, 2) == "0.50" and rnd(eq_comp(100), 1) == "647.9")
ok("L13 Chebyshev 75% and 8/9 ≈ 89%", 1 - F(1, 4) == F(3, 4) and rnd(1 - 1 / 9, 2) == "0.89")
ok("L13 normal 95.4% and 99.7%", rnd(Z.cdf(2) - Z.cdf(-2), 3) == "0.954" and rnd(Z.cdf(3) - Z.cdf(-3), 3) == "0.997")
ok("L13 SymPy: k = ε√n/σ gives 1/k² = σ²/(nε²)", sp.simplify(1 / (sp.Symbol("e") * sp.sqrt(n_) / s_) ** 2 - s_**2 / (n_ * sp.Symbol("e") ** 2)) == 0)
ok("L13 sample size 1/(4ε²δ) = 2000 at 0.05/0.05", round(1 / (4 * 0.05**2 * 0.05)) == 2000)
ok("L13 worked Markov 0.833", rnd(50 / 60, 3) == "0.833"); B(L, "50/60 ≈ 0.833")
ok("L13 worked exact 0.0284 / 0.0569", rnd(stats.binom.sf(59, 100, 0.5), 4) == "0.0284" and rnd(stats.binom.sf(59, 100, 0.5) + stats.binom.cdf(40, 100, 0.5), 4) == "0.0569"); B(L, "P(X ≥ 60) ≈ 0.0284")
ok("L13 worked symmetry halves 0.25 to 0.125", stats.binom.sf(59, 100, 0.5) == stats.binom.cdf(40, 100, 0.5) or close(stats.binom.sf(59, 100, 0.5), stats.binom.cdf(40, 100, 0.5), 1e-15))
ok("L13 exponential Chebyshev & Markov hold exactly", all(stats.expon.sf(a) <= 1 / a for a in (2, 4, 8)) and all(stats.expon.sf(1 + k) + stats.expon.cdf(1 - k) <= 1 / k**2 for k in (2, 3)))
ok("L13 practice 1 0.2", F(2, 10) == F(1, 5))
ok("L13 practice 2 1/9 ≈ 0.111 vs 0.0027", rnd(1 / 9, 3) == "0.111" and rnd(2 * Z.sf(3), 4) == "0.0027")
ok("L13 practice 3 6,250", round(1 / (4 * 0.02**2 * 0.1)) == 6250)
ok("L13 practice 4 ≈ 0.648", rnd(float(eq_comp(100)) / 1000, 3) == "0.648")
q = LESSONS[L]["exercise"]
ok("L13 order exercise has 5 steps ending in 1/k²", len(q["items"]) == 5 and q["items"][-1].endswith("1/k²"))
KEY("L13 check Markov 200 ms", "Mean response time is 200 ms", "at most 0.2"); ok("L13 200/1000", F(200, 1000) == F(1, 5) and F(200, 1000) ** 2 == F(1, 25))
FILL("L13 check Chebyshev k=4", "lies strictly within 4 standard deviations", 1 - F(1, 16), 4)
KEY("L13 check temperature", "Daily temperatures in °C", "T can be negative")

L = "central-limit-theorem"
ok("L14 cc P(X≥60) ≈ 0.0287 vs exact 0.0284", rnd(Z.sf(1.9), 4) == "0.0287" and rnd(stats.binom.sf(59, 100, 0.5), 4) == "0.0284"); B(L, "1 − Φ(1.9) ≈ 0.0287")
ok("L14 uncorrected 0.0228", rnd(Z.sf(2), 4) == "0.0228")
ok("L14 Poisson hour SD 120", sqrt(4 * 3600) == 120)
ok("L14 worked E 20, SD 2", 100 * 0.2 == 20 and sqrt(100 * 0.04) == 2)
ok("L14 worked CLT 0.0062", rnd(Z.sf(2.5), 4) == "0.0062"); B(L, "1 − Φ(2.5) ≈ 0.0062")
ok("L14 worked exact (gamma) ≈ 0.0094", rnd(stats.gamma.sf(25, a=100, scale=0.2), 4) == "0.0094"); B(L, "about 0.0094")
ok("L14 underestimate by about a third", 0.25 < 1 - Z.sf(2.5) / stats.gamma.sf(25, a=100, scale=0.2) < 0.4)
ok("L14 practice 1 cc 0.057, exact 0.060", rnd(Z.sf((49.5 - 40) / 6), 3) == "0.057" and rnd(stats.binom.sf(49, 400, 0.1), 3) == "0.060" and rnd((49.5 - 40) / 6, 3) == "1.583")
ok("L14 practice 2 0.0228", 6 / sqrt(36) == 1 and rnd(Z.sf(2), 4) == "0.0228")
ok("L14 practice 3 z = 2", (14640 - 14400) / 120 == 2 and abs(stats.poisson.sf(14640, 14400) - Z.sf(2)) < 0.002)
for args, v in [((100, 0.5, 60), 0.028443966820490444), ((400, 0.1, 50), 0.06009736360795157)]:
    ok(f"L14 exercise exact tail {args}", close(stats.binom.sf(args[2] - 1, args[0], args[1]), v, 1e-12))
for args, v in [((100, 0.5, 60), 0.028716559816001797), ((400, 0.1, 50), 0.056672754609762906)]:
    n, p, k = args
    ok(f"L14 exercise corrected normal {args}", close(Z.sf(k - 0.5, n * p, sqrt(n * p * (1 - p))), v, 1e-9))
KEY("L14 check what becomes normal", "what becomes approximately normal as n grows?", "sample mean")
FILL("L14 check 144 values", "144 i.i.d. values have mean μ and SD σ = 12", Z.sf(2), 4)
KEY("L14 check heavy tails", "thousands of times larger than typical", "Doubtful")
# Module 4 assessment
KEY("M4 A1 SE", "Latency measurements have SD 20 ms. What is the standard error", "1.00 ms"); ok("M4 A1 20/√400 = 1, √20 ≈ 4.47", 20 / sqrt(400) == 1 and rnd(sqrt(20), 2) == "4.47")
FILL("M4 A2 Chebyshev n", "how many independent runs guarantee", 1 / (4 * 0.05**2 * 0.1), 0)
KEY("M4 A3 best bound", "A non-negative random variable has mean 40 and SD 10", "1/4²"); ok("M4 A3 1/4² = 1/16, 1/2² = 1/4, 40/80, 1 − Φ(2) ≈ 0.0228", rnd(Z.sf(2), 4) == "0.0228" and F(1, 4**2) == F(1, 16) and F(1, 16) == F(625, 10000) and F(40, 80) == F(1, 2))
MULTI("M4 A4 guaranteed", "X₁, X₂, … are i.i.d. with mean μ and finite variance σ². Which statements are guaranteed?", [True, True, False, True, False])
pd = np.ones(6) / 6
dist = np.array([1.0])
for _ in range(100):
    dist = np.convolve(dist, pd)
exact_380 = dist[380 - 100:].sum()
sd100 = sqrt(100 * 35 / 12)
FILL("M4 A5 dice total", "The total of 100 fair dice has mean 350", Z.sf((379.5 - 350) / sd100), 3)
ok("M4 A5 SD ≈ 17.08, exact also ≈ 0.042", rnd(sd100, 2) == "17.08" and rnd(exact_380, 3) == "0.042" and rnd((379.5 - 350) / sd100, 3) == "1.727")
q = Q("order these values for P(X ≥ 60) from largest to smallest")
vals = {"Markov's bound": 50 / 60, "Chebyshev's bound, halved using symmetry": 0.125, "Normal approximation with continuity correction": Z.sf(1.9), "Normal approximation without continuity correction": Z.sf(2)}
ok("M4 A6 order", q["items"] == sorted(vals, key=vals.get, reverse=True))

# =============================================================== Module 5
L = "estimators-bias-maximum-likelihood"
X = sp.symbols("X1:6"); mu = sp.Symbol("mu")
nn = len(X); xbar = sum(X) / nn
ok("L15 SymPy lemma Σ(Xᵢ−x̄)² = Σ(Xᵢ−μ)² − n(x̄−μ)²", sp.expand(sum((x - xbar) ** 2 for x in X) - (sum((x - mu) ** 2 for x in X) - nn * (xbar - mu) ** 2)) == 0)
ok("L15 SymPy MSE = Var + bias²", sp.expand((sp.Symbol("v") + sp.Symbol("m") ** 2 - 2 * sp.Symbol("m") * sp.Symbol("th") + sp.Symbol("th") ** 2) - ((sp.Symbol("v") + sp.Symbol("m") ** 2) - 2 * sp.Symbol("th") * sp.Symbol("m") + sp.Symbol("th") ** 2)) == 0)
# exact expectation of divide-by-n and n−1 estimators for 5 die rolls (enumeration by convolution over counts)
vals5 = list(product(range(1, 7), repeat=3))
pv3 = sum(F(sum((x - F(sum(t), 3)) ** 2 for x in t), 3) for t in vals5) / len(vals5)
ok("L15 exact E[pvariance] for n=3 dice = (2/3)(35/12)", pv3 == F(2, 3) * F(35, 12))
ok("L15 n=5 theory 2.333 and 2.917", rnd(F(4, 5) * F(35, 12), 3) == "2.333" and rnd(F(35, 12), 3) == "2.917")
ll = lambda p: 7 * log(p) + 43 * log(1 - p)
ok("L15 log-likelihood values", rnd(ll(0.10), 3) == "-20.649" and rnd(ll(0.14), 3) == "-20.248" and rnd(ll(0.20), 3) == "-20.861"); B(L, "ℓ(0.14) ≈ −20.248")
grid = [i / 1000 for i in range(1, 1000)]
ok("L15 grid MLE 0.14", max(grid, key=ll) == 0.14)
ok("L15 SymPy: Bernoulli log-likelihood stationary at k/n", sp.solve(sp.diff(7 * sp.log(pgeo) + 43 * sp.log(1 - pgeo), pgeo), pgeo) == [sp.Rational(7, 50)])
counts_ = [3, 5, 4, 6, 2]
ok("L15 Poisson MLE = mean = 4 (grid)", max([i / 100 for i in range(1, 1000)], key=lambda l: sum(stats.poisson.logpmf(c, l) for c in counts_)) == 4.0)
ok("L15 np.var vs ddof=1", np.var([2, 4, 4, 4, 5, 5, 7, 9]) == 4.0 and close(np.var([2, 4, 4, 4, 5, 5, 7, 9], ddof=1), 32 / 7, 1e-12))
ok("L15 practice 1 = 8", F(4, 5) * 10 == 8)
ok("L15 practice 2 0.15", F(12, 80) == F(3, 20))
ok("L15 practice 3 2.25", 2 + 0.5**2 == 2.25)
ok("L15 practice 4 λ̂ = 4", sum(counts_) / 5 == 4)
ok("L15 exercise mle_grid values", max([i / 1000 for i in range(1001)], key=lambda p: p**7 * (1 - p) ** 43) == 0.14 and max([i / 1000 for i in range(1001)], key=lambda p: p**3 * (1 - p)) == 0.75 and max([i / 1000 for i in range(1001)], key=lambda p: p**12 * (1 - p) ** 68) == 0.15)
ok("L15 exercise s² of [1,2,3] = 1", np.var([1, 2, 3], ddof=1) == 1)
KEY("L15 check unbiased call", "Which call returns the unbiased sample variance", "statistics.variance(xs)")
FILL("L15 check MSE", "An estimator has bias 0.3 and variance 0.16", 0.16 + 0.09, 2)
KEY("L15 check MLE 18/200", "In 200 requests, 18 timed out", "9/100"); ok("L15 distractors 19/202 ≈ 0.094, 9/91 = 18/182 ≈ 0.099, 1/18 ≈ 0.056; key 9/100 = 18/200", F(9, 91) == F(18, 182) and F(9, 100) == F(18, 200) and rnd(19 / 202, 3) == "0.094" and rnd(18 / 182, 3) == "0.099" and rnd(1 / 18, 3) == "0.056")

L = "confidence-intervals"
lat = [212, 198, 225, 240, 205, 219, 230, 201, 215, 225]
m_, s_lat = np.mean(lat), np.std(lat, ddof=1)
ok("L16 mean 217, SS 1620, s² 180, s ≈ 13.416", m_ == 217 and sum((x - 217) ** 2 for x in lat) == 1620 and close(s_lat**2, 180, 1e-9) and rnd(s_lat, 3) == "13.416")
ok("L16 SE ≈ 4.243", rnd(s_lat / sqrt(10), 3) == "4.243")
ok("L16 t(0.975, 9) = 2.262", rnd(stats.t.ppf(0.975, 9), 3) == "2.262")
ok("L16 t-interval [207.4, 226.6], margin 9.60", rnd(217 - 2.262 * s_lat / sqrt(10), 1) == "207.4" and rnd(217 + 2.262 * s_lat / sqrt(10), 1) == "226.6" and rnd(2.262 * s_lat / sqrt(10), 2) == "9.60"); B(L, "217 ± 9.60")
ok("L16 z-interval [208.7, 225.3]", rnd(217 - 1.96 * s_lat / sqrt(10), 1) == "208.7" and rnd(217 + 1.96 * s_lat / sqrt(10), 1) == "225.3"); B(L, "[208.7, 225.3]")
ok("L16 multipliers 1.645 / 2.576", rnd(Z.ppf(0.95), 3) == "1.645" and rnd(Z.ppf(0.995), 3) == "2.576")
ok("L16 proportion 7/50 interval [0.044, 0.236], margin 0.096", rnd(1.96 * sqrt(0.14 * 0.86 / 50), 3) == "0.096" and rnd(0.14 - 1.96 * sqrt(0.14 * 0.86 / 50), 3) == "0.044" and rnd(0.14 + 1.96 * sqrt(0.14 * 0.86 / 50), 3) == "0.236"); B(L, "[0.044, 0.236]")
rng_ = np.random.default_rng(17)
smp = rng_.exponential(2.0, size=(1000, 40))
mm = smp.mean(axis=1); se_ = smp.std(axis=1, ddof=1) / np.sqrt(40)
cov_count = int(((mm - 1.96 * se_ <= 2) & (2 <= mm + 1.96 * se_)).sum())
ok("L16 coverage simulation 919 of 1000", cov_count == 919); B(L, "Only 919 of 1,000 intervals")
ok("L16 practice 1 [174.12, 185.88]", close(180 - 1.96 * 3, 174.12, 1e-9) and close(180 + 1.96 * 3, 185.88, 1e-9))
ok("L16 practice 2 n = 385", math.ceil((1.96 * 50 / 5) ** 2) == 385)
ok("L16 practice 3 [0.255, 0.345]", rnd(sqrt(0.21 / 400), 5) == "0.02291" and rnd(0.3 - 1.96 * sqrt(0.21 / 400), 3) == "0.255" and rnd(0.3 + 1.96 * sqrt(0.21 / 400), 3) == "0.345")
ok("L16 exercise constants", close(217 - 2.262 * s_lat / sqrt(10), 207.40314676573618, 1e-9) and close(0.14 - 1.96 * sqrt(0.14 * 0.86 / 50), 0.043820101892339286, 1e-12) and close(0.3 - 1.96 * sqrt(0.21 / 400), 0.2550907581894328, 1e-12))
KEY("L16 check interpretation", "A 95% confidence interval for mean latency is [207, 227] ms", "95% of intervals built this way")
FILL("L16 check sample size", "for a 95% margin of error of at most 3 ms", math.ceil((1.96 * 30 / 3) ** 2), 0)
MULTI("L16 check narrower", "which changes make a confidence interval for a mean narrower?", [True, Z.ppf(0.95) < Z.ppf(0.975), True, Z.ppf(0.995) < Z.ppf(0.975), stats.t.ppf(0.975, 9) < Z.ppf(0.975)])

L = "hypothesis-tests-p-values"
ok("L17 exact two-sided 0.0569, one tail 0.02844", rnd(2 * stats.binom.sf(59, 100, 0.5), 4) == "0.0569" and rnd(stats.binom.sf(59, 100, 0.5), 5) == "0.02844"); B(L, "2 × 0.02844 ≈ 0.0569")
ok("L17 uncorrected 0.0455, corrected 0.0574", rnd(2 * Z.sf(2), 4) == "0.0455" and rnd(2 * Z.sf(1.9), 4) == "0.0574")
ok("L17 20 tests ≈ 0.64", rnd(1 - 0.95**20, 2) == "0.64")
ok("L17 practice 1 p ≈ 0.0196", 24 / sqrt(64) == 3 and rnd(2 * Z.sf(7 / 3), 4) == "0.0196"); B(L, "≈ 0.0196")
ok("L17 practice 2 0.401", rnd(1 - 0.95**10, 3) == "0.401")
ok("L17 practice 3 one-sided 0.0284", rnd(stats.binom.sf(59, 100, 0.5), 4) == "0.0284")
KEY("L17 check p-value definition", "Which expression is the p-value of a test?", "P(data at least this extreme ∣ H₀ is true)")
FILL("L17 check 15 metrics", "tests 15 independent metrics at α = 0.05", 1 - 0.95**15, 3)
KEY("L17 check z-test 508", "A sample of 100 requests has mean 508 ms", "p ≈ 0.046; reject H₀"); ok("L17 z = 2 → 0.046, one-sided 0.023, 0.954", rnd(2 * Z.sf(2), 3) == "0.046" and rnd(Z.sf(2), 3) == "0.023" and rnd(Z.cdf(2) - Z.cdf(-2), 3) == "0.954")

L = "ab-tests-permutation-bootstrap"
pp = 62 / 400; se0 = sqrt(pp * (1 - pp) * (2 / 200)); zab = 0.07 / se0
ok("L18 pooled 0.155, SE₀ 0.03619, z 1.934, p 0.053", pp == 0.155 and rnd(se0, 5) == "0.03619" and rnd(zab, 3) == "1.934" and rnd(2 * Z.sf(zab), 3) == "0.053"); B(L, "z = 0.07 / 0.03619 ≈ 1.934")
se1 = sqrt(0.12 * 0.88 / 200 + 0.19 * 0.81 / 200)
ok("L18 unpooled SE 0.03602, margin 0.0706, CI [−0.001, 0.141]", rnd(se1, 5) == "0.03602" and rnd(1.96 * se1, 4) == "0.0706" and rnd(0.07 - 1.96 * se1, 3) == "-0.001" and rnd(0.07 + 1.96 * se1, 3) == "0.141"); B(L, "[−0.001, 0.141]")
hg = stats.hypergeom(400, 62, 200)
p_perm_exact = hg.sf(37) + hg.cdf(24)
ok("L18 exact permutation p ≈ 0.072", rnd(p_perm_exact, 3) == "0.072"); B(L, "with probability about 0.072")
# brute check that the hypergeometric event equals |diff| ≥ 0.07
ok("L18 |2X − 62|/200 ≥ 0.07 ⟺ X ≥ 38 or X ≤ 24", [x for x in range(63) if abs(2 * x - 62) >= 14] == list(range(0, 25)) + list(range(38, 63)))
ok("L18 relative lift ≈ 58%", rnd(0.07 / 0.12, 2) == "0.58")
ok("L18 practice 1 z ≈ 1.88, SE₀ ≈ 0.03194", rnd(sqrt(0.15 * 0.85 * 2 / 250), 5) == "0.03194" and rnd(0.06 / sqrt(0.15 * 0.85 * 2 / 250), 2) == "1.88")
ok("L18 practice 2 0.001", F(1, 1000) == F(0 + 1, 999 + 1))
ok("L18 practice 3 0.072", rnd(p_perm_exact, 3) == "0.072")
ok("L18 exercise tolerance covers exact value", abs(0.0719 - p_perm_exact) < 0.001 and 0.04 > 4.5 * sqrt(p_perm_exact * (1 - p_perm_exact) / 1000))
ok("L18 exercise 'p is never 0' = 1/101 (perfect separation essentially impossible)", 2 / comb(60, 30) < 1e-15)
ok("L18 exercise strict-≥ variant stays within tolerance", abs((p_perm_exact - hg.pmf(24) - hg.pmf(38)) - 0.0719) < 0.04)
KEY("L18 check 1,999 shuffles", "1,999 shuffles finds no shuffled difference", "1/2,000"); ok("L18 1/2000", F(1, 2000) == F(5, 10000))
KEY("L18 check peeking", "stops the experiment on the first day", "well above 5%")
FILL("L18 check z 30/250 vs 45/250", "A had 30 conversions out of 250 users", 0.06 / sqrt(0.15 * 0.85 * 2 / 250), 2)
# Module 5 assessment
KEY("M5 A1 (n−1)σ²", "what is E[Σᵢ (Xᵢ − x̄)²]?", "(n − 1)σ²")
FILL("M5 A2 CI lower end", "The lower end of the 95% confidence interval for the mean", 50 - 1.96 * 8 / sqrt(100), 2)
KEY("M5 A3 p-value misread", "so there is a 99% chance the new cache is faster", "P(data ∣ H₀) as P(H₀ ∣ data)")
MULTI("M5 A4 permutation steps", "Which steps belong to a permutation test comparing groups A and B?", [True, True, True, False, False])
FILL("M5 A5 Poisson MLE", "Hourly error counts 2, 0, 3, 1, 4 and 2", max([i / 100 for i in range(1, 1000)], key=lambda l: sum(stats.poisson.logpmf(c, l) for c in [2, 0, 3, 1, 4, 2])), 0)
pp2 = 96 / 800; z2 = 0.04 / sqrt(pp2 * (1 - pp2) * 2 / 400)
KEY("M5 A7 z-test 40/400 vs 56/400", "A converted 40 of 400 users and B converted 56 of 400", "z ≈ 1.74, p ≈ 0.08")
ok("M5 A7 z 1.74, p 0.082, SE₀ 0.02298, distractor 0.968", rnd(z2, 2) == "1.74" and rnd(2 * Z.sf(z2), 3) == "0.082" and rnd(sqrt(pp2 * (1 - pp2) * 2 / 400), 5) == "0.02298" and rnd(2 * Z.sf(0.04), 2) == "0.97")

# =============================================================== Final
FILL("Final 1 rolls differ", "P(the two rolls are different)", P2(lambda o: o[0] != o[1]), 3)
KEY("Final 2 invoice", "The word \"invoice\" appears", "About 0.33"); ok("Final 2 = 1/3", F(1, 10) * F(1, 5) / (F(1, 10) * F(1, 5) + F(1, 20) * F(4, 5)) == F(1, 3))
KEY("Final 3 series", "three independent services in series", "0.99³"); ok("Final 3 0.99³, parallel 1 − 0.01³ rounds to 1.000", rnd(0.99**3, 3) == "0.970" and close(1 - 0.01**3, 0.999999, 1e-12) and rnd(1 - 0.01**3, 3) == "1.000")
FILL("Final 4 50 keys 500 buckets", "Fifty keys are hashed uniformly into 500 buckets", F(comb(50, 2), 500), 2)
KEY("Final 5 Var(X − Y)", "What is Var(X − Y)?", "8")
MULTI("Final 6 Poisson facts", "X ~ Poisson(λ). Which statements are true?", [close(stats.poisson.mean(3.7), 3.7, 1e-12), close(stats.poisson.var(3.7), 3.7, 1e-12), True, False, close(stats.poisson.std(3.7), 3.7, 1e-9)])
FILL("Final 7 exponential mean 4", "Job run times are exponential with mean 4 minutes", stats.expon.sf(2, scale=4), 4)
KEY("Final 8 normal total", "N(30, 3²) ms and N(50, 4²) ms", "About 0.023")
ok("Final 8 values 0.023, 0.077, 0.345, 0.046", rnd(Z.sf(90, 80, 5), 3) == "0.023" and rnd(Z.sf(10 / 7), 3) == "0.077" and rnd(Z.sf(0.4), 3) == "0.345" and rnd(2 * Z.sf(2), 3) == "0.046")
KEY("Final 9 negative correlation", "the correlation between X and Y is −0.5", "7"); ok("Final 9 4 + 9 − 6 = 7", 4 + 9 + 2 * (-0.5 * 2 * 3) == 7)
KEY("Final 10 CLT 64 values", "64 i.i.d. values have mean μ and SD 16", "About 0.067")
ok("Final 10 values 0.067, 0.4256, 0.134", rnd(Z.sf(1.5), 3) == "0.067" and rnd(Z.sf(3 / 16), 3) == "0.426" and rnd(2 * Z.sf(1.5), 3) == "0.134")
FILL("Final 11 Monte Carlo SE", "uses 10,000 independent runs. Its standard error", sqrt(0.2 * 0.8 / 10000), 3)
FILL("Final 12 Wald margin", "200 of 1,000 sampled users enabled a feature", 1.96 * sqrt(0.2 * 0.8 / 1000), 3)
KEY("Final 13 Bonferroni", "An experiment tracks 12 metrics", "0.05/12"); ok("Final 13 0.05/12, 0.05/6, 1 − 0.95¹² ≈ 0.4596", rnd(0.05 / 12, 4) == "0.0042" and rnd(0.05 / 6, 4) == "0.0083" and rnd(1 - 0.95**12, 4) == "0.4596")

# =============================================================== Project (data generated by the brief's code)
proj = COURSE["project"]
code = re.search(r"```python\n(.*?)```", proj["brief"], re.S).group(1)
ns = {}
exec(code, ns)
ca, cb, arr, cnt = ns["conv_a"], ns["conv_b"], ns["arrivals"], ns["counts"]
ok("Project conversions 107 / 158", sum(ca) == 107 and sum(cb) == 158)
ok("Project arrivals 21,789", len(arr) == 21789)
ok("Project λ̂ = 6.0525", F(sum(cnt), 3600) == F(60525, 10000))
pa_, pb_ = sum(ca) / 1200, sum(cb) / 1200
pool = (sum(ca) + sum(cb)) / 2400
zp = (pb_ - pa_) / sqrt(pool * (1 - pool) * (2 / 1200))
ok("Project difference 51/1200 = 0.0425", F(sum(cb) - sum(ca), 1200) == F(425, 10000))
ok("Project z ≈ 3.32, p ≈ 0.0009", rnd(zp, 2) == "3.32" and rnd(2 * Z.sf(zp), 4) == "0.0009")
seu = sqrt(pa_ * (1 - pa_) / 1200 + pb_ * (1 - pb_) / 1200)
ok("Project CI ≈ [0.017, 0.068]", rnd(pb_ - pa_ - 1.96 * seu, 3) == "0.017" and rnd(pb_ - pa_ + 1.96 * seu, 3) == "0.068")
hgp = stats.hypergeom(2400, 265, 1200)
ok("Project exact permutation p ≈ 0.0011", rnd(hgp.sf(157) + hgp.cdf(107), 4) == "0.0011")
ok("Project permutation event X ≥ 158 or X ≤ 107", [x for x in range(266) if abs(2 * x - 265) >= 51] == list(range(0, 108)) + list(range(158, 266)))
rp = random.Random(7); pooled = ca + cb; obs = abs(pb_ - pa_); c_ = 0
for _ in range(10000):
    rp.shuffle(pooled)
    if abs(sum(pooled[1200:]) / 1200 - sum(pooled[:1200]) / 1200) >= obs - 1e-12:
        c_ += 1
p_sim = (c_ + 1) / 10001
ok("Project reference permutation p within stated range", 0.0005 <= p_sim <= 0.003 and abs(p_sim - (hgp.sf(157) + hgp.cdf(107))) < 0.001)
ok("Project capacity c = 15, tail ≈ 0.00056", cap(60525 / 10000, 0.001) == 15 and rnd(stats.poisson.sf(15, 6.0525), 5) == "0.00056")
ok("Project 3 seconds above 15", sum(1 for x in cnt if x > 15) == 3)
ok("Project variance ≈ 6.38 vs mean 6.05", rnd(np.var(cnt, ddof=1), 2) == "6.38" and rnd(np.mean(cnt), 2) == "6.05")
ok("Project estimatedMinutes 300–480", 300 <= proj["estimatedMinutes"] <= 480)

# =============================================================== Structural checks on assessments
for w, q in all_questions():
    if q["type"] in ("single", "scenario"):
        ok(f"{w}: 4 options with per-option feedback", len(q["options"]) == 4 and len(q["feedback"]) == 4)
for m in COURSE["modules"]:
    ok(f"{m['id']}: assessment has 6–8 questions, passMark 0.7", 6 <= len(m["assessment"]["questions"]) <= 8 and m["assessment"]["passMark"] == 0.7)
ok("final has 14–15 questions", 14 <= len(COURSE["final"]["questions"]) <= 15)

print(f"{N} checks passed")
