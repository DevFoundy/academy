# Probability & Statistics practice: solver vs course

Verdicts: AGREE / DISAGREE / N/A (proof or interpretation, both reasonable) / RESOLVED (solver flagged missing lesson data; solved by me from the lesson and checked against the course).
Lesson data read from probability-and-statistics-for-cs.js (request table l.730, naive Bayes training data l.1001, joint table l.2973, load balancer l.4748, A/B experiment l.4962). Numbers checked with scipy/fractions.

| Lesson | # | Course | Solver | Verdict | Notes |
|---|---|---|---|---|---|
| L1.1 | 1 | 1/6 | 1/6 | AGREE | |
| L1.1 | 2 | 0.8, 0.2 | 0.8, 0.2 | AGREE | |
| L1.1 | 3 | proof via disjoint union + additivity | same | N/A | Both valid. Statement says "axioms and the complement rule" but neither proof needs the complement rule (minor wording mismatch). |
| L1.1 | 4 | 1/2 | 1/2 | AGREE | |
| L1.2 | 1 | 0.504 | 0.504 | AGREE | |
| L1.2 | 2 | 33/66,640 ≈ 0.000495 | same | AGREE | |
| L1.2 | 3 | 8/19 ≈ 0.421 | 8/19 | AGREE | Solver flagged "the chip batch" but statement gives the data; fine. |
| L1.2 | 4 | 1,178 | 1,178 | AGREE | |
| L1.3 | 1 | 1/221 | 1/221 | AGREE | |
| L1.3 | 2 | independent | independent | AGREE | |
| L1.3 | 3 | 0.999875 | 0.999875 | AGREE | |
| L1.3 | 4 | 0.074 both sides | method only | RESOLVED | Table 14/700 hit-slow, 60/300 miss-slow: 74/1000 = 0.02·0.7+0.2·0.3 = 0.074. Course correct. |
| L1.4 | 1 | 10/11 | 10/11 | AGREE | |
| L1.4 | 2 | 0.021 | 0.021 | AGREE | |
| L1.4 | 3 | 10/21 | 10/21 | AGREE | |
| L1.4 | 4 | 8/11 ≈ 0.727 | method only | RESOLVED | Laplace-smoothed: (3/7·3/27)/(3/7·3/27+4/7·1/32) = 8/11. Course correct. |
| L2.1 | 1 | 1/2, 1/2 | same | AGREE | |
| L2.1 | 2 | c=1/10, 7/10 | same | AGREE | |
| L2.1 | 3 | 0.2,0.3,0.4,0.1; 0.5 | same | AGREE | |
| L2.1 | 4 | 11/36 | 11/36 | AGREE | |
| L2.2 | 1 | 35 | 35 | AGREE | |
| L2.2 | 2 | ≈3.487 | ≈3.4868 | AGREE | |
| L2.2 | 3 | 1 | 1 | AGREE | |
| L2.2 | 4 | 8/3 | 8/3 | AGREE | |
| L2.3 | 1 | 0.21 | 0.21 | AGREE | |
| L2.3 | 2 | 36, 6 | 36, 6 | AGREE | |
| L2.3 | 3 | 5 ms | 5 ms | AGREE | |
| L2.3 | 4 | 35/6 vs 0 | same | AGREE | |
| L2.4 | 1 | 0.2013 | 0.2013 | AGREE | |
| L2.4 | 2 | 5; 0.1074 | same | AGREE | |
| L2.4 | 3 | 0.0183 | 0.0183 | AGREE | |
| L2.4 | 4 | c = 8 | c = 8 | AGREE | P(X>7)=0.0511, P(X>8)=0.0214 verified. |
| L3.1 | 1 | 0.3 | 0.3 | AGREE | |
| L3.1 | 2 | 0.4375 | 0.4375 | AGREE | |
| L3.1 | 3 | 0.1353 | 0.1353 | AGREE | |
| L3.1 | 4 | 0.864665 | 0.864665 | AGREE | |
| L3.2 | 1 | 0.0228 | 0.0228 | AGREE | |
| L3.2 | 2 | 269.8 | 269.8 | AGREE | |
| L3.2 | 3 | 0.8186 | 0.8186 | AGREE | |
| L3.2 | 4 | zero-width argument | same | N/A | Both reasonable. |
| L3.3 | 1 | 0.75 | method only | RESOLVED | 0.15/(0.05+0.15)=0.75. Course correct. |
| L3.3 | 2 | 0.51 | method only | RESOLVED | 0.24+0.61−2·0.17=0.51. Course correct. |
| L3.3 | 3 | 6, −0.25 | 6, −1/4 | AGREE | |
| L3.3 | 4 | cell (0,0): 1/3 vs 1/9 | cell (X=0,Y=1): 0 vs 2/9 | AGREE | Different cell, both valid. |
| L4.1 | 1 | 2 ms | 2 ms | AGREE | |
| L4.1 | 2 | 26,968 | 26,968 | AGREE | 26,967.66 → 26,968. |
| L4.1 | 3 | 0.005 | 0.005 | AGREE | |
| L4.1 | 4 | No | Not by itself | AGREE | Same conclusion. |
| L4.2 | 1 | ≤0.2 | ≤0.2 | AGREE | |
| L4.2 | 2 | 1/9; 0.0027 | same | AGREE | |
| L4.2 | 3 | 6,250 | 6,250 | AGREE | Uses p(1−p) ≤ 1/4 implicitly (statement doesn't say "for any p"; acceptable). |
| L4.2 | 4 | ≤0.648 | ≤0.648 | AGREE | E[C]=647.85 verified. |
| L4.3 | 1 | 0.057 | 0.057 | AGREE | 0.05667; exact 0.0601. |
| L4.3 | 2 | 0.0228 | 0.0228 | AGREE | |
| L4.3 | 3 | 0.0228 | ≈0.023 | AGREE | Exact Poisson 0.02275. |
| L4.3 | 4 | skew/heavy tails | same | N/A | Both reasonable. |
| L5.1 | 1 | 8 | 8 | AGREE | |
| L5.1 | 2 | 0.15 | 0.15 | AGREE | |
| L5.1 | 3 | 2.25 | 2.25 | AGREE | |
| L5.1 | 4 | 4 | 4 | AGREE | |
| L5.2 | 1 | [174.12, 185.88] | (174.1, 185.9) | AGREE | |
| L5.2 | 2 | 385 | 385 | AGREE | |
| L5.2 | 3 | [0.255, 0.345] | same | AGREE | |
| L5.2 | 4 | CI is for mean | same | N/A | Both reasonable. |
| L5.3 | 1 | 0.0196 | 0.0196 | AGREE | 0.01963. |
| L5.3 | 2 | 0.401 | 0.4013 | AGREE | |
| L5.3 | 3 | 0.0284; 10% vs 5% | p: method only; reason agrees | RESOLVED | Binomial(100,0.5), P(X≥60)=0.02844. Course correct. |
| L5.3 | 4 | correct sentence | equivalent | N/A | Both correct. |
| L5.4 | 1 | 1.88 | 1.88 | AGREE | 1.8787. |
| L5.4 | 2 | 0.001 | 0.001 | AGREE | |
| L5.4 | 3 | ≈0.072 | method only | RESOLVED | Hypergeom(400,62,200): P(X≥38)+P(X≤24)=0.07187 → 0.072. Course correct. |
| L5.4 | 4 | suggests B better, not proof | same | N/A | Both reasonable. |

**Counts:** 64 problems. AGREE 52, DISAGREE 0, N/A 6, RESOLVED by me 6 (all six course answers correct).

**Course errors:** none.

**Minor wording note:** L1.1 #3 says "Using only the axioms and the complement rule", but the intended proof (and the course solution) uses additivity, not the complement rule.
