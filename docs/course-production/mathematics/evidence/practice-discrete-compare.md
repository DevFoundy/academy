# Discrete Mathematics practice: solver vs official solutions

Verdicts: AGREE = same final answer; N/A = proof, both valid; DISAGREE = different answer.
Spot checks run in venv Python: 14^27 mod 55 = 9, 3^100 mod 7 = 4, 7^-1 mod 26 = 15; n²−n+11 values for n=2..10 all prime, n=11 gives 121.

| Lesson | # | Verdict | Notes |
|---|---|---|---|
| L1.1 | 1 | AGREE | 32 |
| L1.1 | 2 | AGREE | T,F,T,T |
| L1.1 | 3 | AGREE | neither; ≡ q |
| L1.1 | 4 | N/A | case proof complete |
| L1.2 | 1 | AGREE | |
| L1.2 | 2 | AGREE | course writes ¬(d → a) without defining d, a (minor) |
| L1.2 | 3 | N/A | laws chain valid |
| L1.2 | 4 | AGREE | not equivalent, p=q=r=F |
| L1.3 | 1 | AGREE | ∃x (P(x) ∧ ¬Q(x)) |
| L1.3 | 2 | AGREE | both true |
| L1.3 | 3 | AGREE | ℕ true (lesson defines ℕ = {0,1,2,…}), ℤ false |
| L1.3 | 4 | AGREE | different witnesses (0,1) vs (1,2), both fine |
| L1.4 | 1 | N/A | |
| L1.4 | 2 | N/A | |
| L1.4 | 3 | AGREE | n = 11 |
| L1.4 | 4 | N/A | |
| L2.1 | 1 | AGREE | |
| L2.1 | 2 | AGREE | 32; 16 |
| L2.1 | 3 | AGREE | T, T, F; 2 |
| L2.1 | 4 | N/A | |
| L2.2 | 1 | AGREE | neither |
| L2.2 | 2 | AGREE | ℤ: neither; ℕ: injective only |
| L2.2 | 3 | AGREE | h⁻¹(y) = (5y+1)/2 |
| L2.2 | 4 | N/A | |
| L2.3 | 1 | AGREE | {1,2}, {3} |
| L2.3 | 2 | AGREE | course defers proof to the mod-3 worked example (lesson line ~1750); acceptable |
| L2.3 | 3 | AGREE | 7 covering pairs |
| L2.3 | 4 | AGREE | No (antisymmetry) |
| L3.1 | 1 | N/A | |
| L3.1 | 2 | N/A | |
| L3.1 | 3 | N/A | |
| L3.1 | 4 | AGREE | step P(1)→P(2) fails |
| L3.2 | 1 | N/A | strong induction, bases 8–10, valid |
| L3.2 | 2 | AGREE | a₅ = 63 |
| L3.2 | 3 | N/A | |
| L3.2 | 4 | N/A | bases n=2,3; step uses IH at k−1 ≥ 2; valid |
| L3.3 | 1 | AGREE | 2n + 3 |
| L3.3 | 2 | AGREE | 1023 |
| L3.3 | 3 | AGREE | (2n+1)2ⁿ |
| L3.3 | 4 | AGREE | 2·3ⁿ + (−2)ⁿ; a₂ = 22 |
| L3.4 | 1 | AGREE | c=12, n₀=1 |
| L3.4 | 2 | AGREE | c=2, 5; n₀=1 |
| L3.4 | 3 | AGREE | Θ(n² log n) |
| L3.4 | 4 | AGREE | Θ(√n log n), Θ(n³). Case labels differ: course "case 3" = lesson numbering (d < log_b a); solver "case 1" = CLRS numbering. Not an error |
| L4.1 | 1 | AGREE | 17,576,000 |
| L4.1 | 2 | AGREE | 720; 120 |
| L4.1 | 3 | AGREE | 120 |
| L4.1 | 4 | AGREE | 2,598,960; 1,287 |
| L4.2 | 1 | AGREE | 80 |
| L4.2 | 2 | AGREE | 26 |
| L4.2 | 3 | N/A | pigeonhole |
| L4.2 | 4 | AGREE | 36 |
| L4.3 | 1 | AGREE | q=−4, r=3 |
| L4.3 | 2 | AGREE | 21 |
| L4.3 | 3 | AGREE | x=−9, y=47 |
| L4.3 | 4 | N/A | |
| L4.4 | 1 | AGREE | 4 |
| L4.4 | 2 | AGREE | 15 |
| L4.4 | 3 | AGREE | No |
| L4.4 | 4 | AGREE | n=55, φ=40, d=27, c=14, decrypts to 9 |
| L5.1 | 1 | AGREE | 15; 5 |
| L5.1 | 2 | AGREE | 7 |
| L5.1 | 3 | AGREE | No; Yes (K₅) |
| L5.1 | 4 | AGREE | 7 |
| L5.2 | 1 | AGREE | 19; 38 |
| L5.2 | 2 | AGREE | odd n |
| L5.2 | 3 | AGREE | trail, no circuit |
| L5.3 | 1 | AGREE | 7 |
| L5.3 | 2 | N/A | course omits the V ≥ 3 hypothesis of E ≤ 3V − 6 (minor gap) |
| L5.3 | 3 | N/A | |

**Totals:** 53 AGREE, 0 DISAGREE, 17 N/A (70 problems).

## Minor fixes (optional, no wrong answers)
- L5.3 #2: "but a planar simple graph would need E ≤ 3 · 6 − 6 = 12." → "but a simple planar graph with V ≥ 3 vertices has E ≤ 3V − 6 = 3 · 6 − 6 = 12, and 15 > 12."
- L1.2 #2: "¬(d → a) ≡ d ∧ ¬a" → "With d = "the server is down" and a = "an alert is sent", ¬(d → a) ≡ d ∧ ¬a".
