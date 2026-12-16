# Linear algebra practice: solver vs official solutions

Verdicts: AGREE = same final answer (equivalent forms count); N/A = proof where both arguments are valid. Key numeric results re-checked with NumPy (L3.1 #2–3, L2.3 #2, L2.4 #3, L4.2 #3, L4.3 #2/#4, L5.2 #1/#3, L5.3 #2/#3, L5.4 #1).

| Lesson | # | Official | Solver | Verdict | Note |
|---|---|---|---|---|---|
| L1.1 | 1 | (4,3,0); (5,−6,6) | same | AGREE | |
| L1.1 | 2 | c = −2 | same | AGREE | |
| L1.1 | 3 | (3,3) | same | AGREE | |
| L1.1 | 4 | index 3 | same | AGREE | |
| L1.2 | 1 | 1; √14 ≈ 3.742 | same | AGREE | |
| L1.2 | 2 | k = 4/5 | same | AGREE | |
| L1.2 | 3 | 60° | 60° (π/3) | AGREE | |
| L1.2 | 4 | proof | proof | N/A | both valid |
| L1.3 | 1 | 3(1,1)+2(1,−1) | same | AGREE | |
| L1.3 | 2 | dependent | same | AGREE | |
| L1.3 | 3 | h = 1 | same | AGREE | |
| L1.3 | 4 | proof | proof | N/A | both valid |
| L2.1 | 1 | (3,11) | same | AGREE | |
| L2.1 | 2 | (5,3) | same | AGREE | |
| L2.1 | 3 | rows (1,2),(3,0),(−1,1) | same | AGREE | |
| L2.1 | 4 | not linear | same | AGREE | same counterexample |
| L2.2 | 1 | rows (2,8),(−5,7) | same | AGREE | |
| L2.2 | 2 | 3×2; BA undefined | same | AGREE | |
| L2.2 | 3 | 7,500 vs 75,000 | same | AGREE | |
| L2.2 | 4 | PS (0,1),(2,0); SP (0,2),(1,0) | same + descriptions | AGREE | |
| L2.3 | 1 | Aᵀ rows (1,4),(2,5),(3,6); 3×3 | same | AGREE | |
| L2.3 | 2 | rows (4,−1),(−7,2) | same | AGREE | |
| L2.3 | 3 | c ≠ 1 | same | AGREE | |
| L2.3 | 4 | proof | proof | N/A | solver shows one-sided inverse only; enough for square matrices |
| L2.4 | 1 | −I | same | AGREE | |
| L2.4 | 2 | (3,1) | same | AGREE | |
| L2.4 | 3 | rows (0,−1),(2,0) | same | AGREE | |
| L2.4 | 4 | (4,−1) | same | AGREE | |
| L3.1 | 1 | (2,1) | same | AGREE | |
| L3.1 | 2 | (2,1,1) | same | AGREE | |
| L3.1 | 3 | rows (7,−2),(−3,1) | same | AGREE | |
| L3.1 | 4 | inconsistent | same | AGREE | different but valid argument |
| L3.2 | 1 | rank 1; (−2,1) | same | AGREE | |
| L3.2 | 2 | RREF (1,0,1),(0,1,1); rank 2; (−1,−1,1) | same | AGREE | |
| L3.2 | 3 | nullity 3; yes | same | AGREE | |
| L3.2 | 4 | proof | proof | N/A | both valid |
| L3.3 | 1 | 14; 14 | same | AGREE | |
| L3.3 | 2 | −24 | same | AGREE | |
| L3.3 | 3 | 24; 1/3; 3 | same | AGREE | |
| L3.3 | 4 | t = ±2 | same | AGREE | |
| L4.1 | 1 | no | same | AGREE | |
| L4.1 | 2 | (5,1) | same | AGREE | |
| L4.1 | 3 | (−2,1,0),(1,0,1); dim 2 | same | AGREE | |
| L4.1 | 4 | proof | proof | N/A | both valid |
| L4.2 | 1 | p (3,3); e (1,−1) | same | AGREE | |
| L4.2 | 2 | rows (0.2,0.4),(0.4,0.8) | same | AGREE | |
| L4.2 | 3 | √9.5 ≈ 3.082 | same (flagged) | AGREE | **Statement ambiguous** (see below) |
| L4.2 | 4 | proof | proof | N/A | both valid |
| L4.3 | 1 | 29/14 ≈ 2.071 | same | AGREE | |
| L4.3 | 2 | c₀ = 7/3, c₁ = 3/2 | same | AGREE | |
| L4.3 | 3 | proof | proof | N/A | both valid |
| L4.3 | 4 | (1,0,1) | same | AGREE | |
| L4.4 | 1 | (0.6,0.8),(0.8,−0.6) | same | AGREE | |
| L4.4 | 2 | yes; inverse = transpose | same | AGREE | |
| L4.4 | 3 | (3,−1) | same | AGREE | |
| L4.4 | 4 | proof | proof | N/A | both valid |
| L5.1 | 1 | 3:(1,0); −1:(0,1) | same | AGREE | |
| L5.1 | 2 | 3:(1,1); 1:(1,−1) | same | AGREE | |
| L5.1 | 3 | 1, 2, −4 | same | AGREE | |
| L5.1 | 4 | proof | proof | N/A | both valid |
| L5.2 | 1 | A⁵ rows (122,121),(121,122) | same | AGREE | |
| L5.2 | 2 | no | same | AGREE | |
| L5.2 | 3 | (0.4,0.6) | same | AGREE | |
| L5.2 | 4 | proof | proof | N/A | both valid |
| L5.3 | 1 | Q cols (1,1)/√2,(1,−1)/√2; Λ diag(3,−1) | second column (−1,1)/√2 | AGREE | sign of eigenvector only |
| L5.3 | 2 | yes | same | AGREE | |
| L5.3 | 3 | max 6, min 1 | same | AGREE | |
| L5.3 | 4 | proof | proof | N/A | both valid |
| L5.4 | 1 | 4, 3 | same | AGREE | |
| L5.4 | 2 | 125/130 ≈ 96.15% | 25/26 ≈ 0.9615 | AGREE | |
| L5.4 | 3 | 18,020 | same | AGREE | |
| L5.4 | 4 | proof | proof | N/A | both valid |

**Totals:** 76 problems — 64 AGREE, 0 DISAGREE, 12 N/A.

## Ambiguous statement: L4.2 #3

Current: "Find the distance from (1, 2, 3) to the line through (1, 1, 0), to 3 decimal places."

A line is not fixed by one point. The official solution projects onto span{(1,1,0)}, i.e. it treats (1,1,0) as the direction of a line through the origin. In this lesson, "line through a" means span{a} (e.g. #2 "the line through (1, 2)"), so the intended reading can be guessed, but it is not clear from the problem text alone. Read literally, the problem has no unique answer.

Replacement: "Find the distance from (1, 2, 3) to the line through the origin in the direction of (1, 1, 0), to 3 decimal places."
(Optionally also change #2 for consistency: "…onto the line through the origin in the direction of (1, 2).") The official answer √9.5 ≈ 3.082 stays correct.

## Minor (not errors)
- L4.1 #4 cites "lesson 9" and L5.2 #1 cites "lesson 15"; these do not match the Lx.y labels used here. Check the numbering is right in the course.
- L5.3 #3 official says "This is the worked example's form: maximum 6 and minimum 1" without deriving it. A self-contained version: "The form is xᵀAx with A rows (5, 2), (2, 2); tr = 7, det = 6, eigenvalues 6 and 1, so max 6 and min 1."
