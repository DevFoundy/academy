# Calculus for ML: solver vs course solutions

Verdicts: AGREE = same final answer; N/A = proof/derivation, both valid; RESOLVED = solver gave method only, truth computed here (script: `../../verify_calc.py`, venv Python, NumPy/SymPy).

| Problem | Course answer | Solver answer | Verdict | Notes |
|---|---|---|---|---|
| L1.1-1 | 0.5, 0, 2.5 | same | AGREE | |
| L1.1-2 | 4; 2.1 | same | AGREE | |
| L1.1-3 | (3w−6)², w=2 | same | AGREE | |
| L1.2-1 | 6 | 6 | AGREE | |
| L1.2-2 | 4 | 4 | AGREE | |
| L1.2-3 | δ=ε/5 | δ=ε/5 | AGREE | |
| L1.2-4 | not continuous; f(1)=2 | same | AGREE | |
| L1.3-1 | 5 | 5 | AGREE | |
| L1.3-2 | 12; y=12x−18 | same | AGREE | |
| L1.3-3 | 3x²+h² | same | N/A | derivation |
| L1.3-4 | 2.025 vs 2.0248, off ≈0.0002 | same (1.5×10⁻⁴) | AGREE | true error 0.000154 |
| L2.1-1 | 20x⁴−6x | same | AGREE | |
| L2.1-2 | 9x²+2x | same | AGREE | |
| L2.1-3 | (1−x²)/(x²+1)², x=±1 | same | AGREE | |
| L2.1-4 | −n·x⁻ⁿ⁻¹ | same | N/A | proof |
| L2.2-1 | 20(5x−2)³ | same | AGREE | |
| L2.2-2 | 0.8 | 4/5 | AGREE | |
| L2.2-3 | −16; matches Lesson 1 rates → −16 | −16 (flagged "compare with Lesson 1" as vague) | AGREE | Flag unfounded: Lesson 1 worked example uses the same point (2, 6) and w = 1, with rates −12, −14, −15.6, −15.96 → −16. Solver confused it with L1.1 practice problem 3, which uses (3, 6). Statement clear in context. |
| L2.2-4 | 12(2x+1)((2x+1)²+1)² | same | AGREE | |
| L2.3-1 | 3e^{3x}; −2x e^{−x²} | same | AGREE | |
| L2.3-2 | 2x/(x²+1) | same | AGREE | |
| L2.3-3 | 1/4; 0.1050 | same | AGREE | σ′(2)=0.104994 |
| L2.3-4 | σ(z) | same | N/A | proof |
| L2.4-1 | x=2, f=−5 | same | AGREE | |
| L2.4-2 | min at ±1 (f=−1), local max at 0 | same | AGREE | |
| L2.4-3 | 2.6 | 2.6 | AGREE | |
| L2.4-4 | f″=σ(1−σ)>0 | same | N/A | proof ("Lesson 6" = L2.3, correct cross-ref) |
| L3.1-1 | 6xy; 3x²−3y² | same | AGREE | |
| L3.1-2 | 6, 2 | 6, 2 | AGREE | |
| L3.1-3 | equal, (1+xy)e^{xy} | same | N/A | proof |
| L3.1-4 | 2(w·x)xⱼ | same | AGREE | |
| L3.2-1 | (4, 2) | same | AGREE | |
| L3.2-2 | 4√2 ≈ 5.657 | same | AGREE | |
| L3.2-3 | (−4,6)/√52; √52 ≈ 7.211 | (−2,3)/√13; 2√13 | AGREE | equivalent forms |
| L3.2-4 | 2(w·x−y)x | same | N/A | proof ("Lesson 8" = L3.1, correct) |
| L3.3-1 | 15t⁴ | same | AGREE | |
| L3.3-2 | 1; 1+18x | same | AGREE | |
| L3.3-3 | 2xy+y² | same | AGREE | |
| L3.3-4 | 0.261834 | method only; assumed CE loss (δ = p) | RESOLVED | Lesson neuron: x=(1,2), w=(0.5,−0.25), b=0.1, **squared-error** loss. a=0.524979, δ=2a·a(1−a)=0.261834. Course correct; solver's assumed CE method would be wrong for this lesson. |
| L3.4-1 | [[y,x],[1,−1],[0,2y]], 3×2 | same | AGREE | |
| L3.4-2 | W, 4×3 | same | AGREE | |
| L3.4-3 | [[2,1],[1,4]], 3±√2, convex | same | AGREE | |
| L3.4-4 | 2AᵀAx | same | N/A | proof |
| L4.1-1 | λ=10, η<0.2 | same | AGREE | |
| L4.1-2 | 2.25 | 2.25 | AGREE | |
| L4.1-3 | η<0.5; best 1/3, factor 1/3 | same (flagged ½wᵀAw convention) | AGREE | Convention clear: the lesson's "Many variables" section defines L = ½(w−w⋆)ᵀA(w−w⋆) with Hessian A, and the worked example uses A the same way. No change needed. |
| L4.1-4 | λ=28/3, limit 3/14; r=−13/15 vs −4/3 | method only (8<λ<10) | RESOLVED | Lesson: xs=[1,2,3], ys=[2,4,6], λ=28/3=9.333 (inside solver's bracket). r(0.2)=−0.8667, r(0.25)=−1.3333. Course correct. |
| L4.2-1 | (−4, −9.333) | method only | RESOLVED | Data xs=[1,2,3], ys=[3,5,7], w=(b,slope). Computed (−4, −9.3333). Course correct. |
| L4.2-2 | (2/n)‖Xv‖² ≥ 0 | same | N/A | proof |
| L4.2-3 | 0.1803 | method only | RESOLVED | λ_max(H)=11.092940=(17+√265)/3, η<0.180295. Course correct. |
| L4.2-4 | (1/n)Xᵀ(Xw−y); range doubles, 0.3606 | same (general) | AGREE | 2/(λ_max/2)=0.360590 |
| L4.3-1 | ℓ=0.474077, ∇=(0.377541, 0.755081) | method only | RESOLVED | x=(1,2), w=(0.5,−0.5), b=0 → p=0.377541, ℓ=0.474077, ∇=(0.377541, 0.755081). Course correct. |
| L4.3-2 | σ = p − 0 | same | N/A | proof |
| L4.3-3 | (0.090, −0.755, 0.665) | same | AGREE | |
| L4.3-4 | −0.1 vs −0.018 | same | AGREE | |
| L4.4-1 | 200 | 200 | AGREE | |
| L4.4-2 | 10g; 100g | 10g; 100g (flagged convention) | AGREE | Convention clear: lesson defines vₖ₊₁ = βvₖ + ∇L(wₖ) and states g/(1−β). No change needed. |
| L4.4-3 | v₄=3.706, w₄=−0.3086 | method only | RESOLVED | L=w², w₀=1, η=0.1, β=0.9; v₃=3.98, w₃=0.062 → v₄=3.706, w₄=−0.3086. Course correct. |
| L4.4-4 | (1/n)Σ∇ℓᵢ = ∇L | same | N/A | proof |
| L5.1-1 | x̄=−2, ȳ=4 | same | AGREE | |
| L5.1-2 | 12 | 12 | AGREE | |
| L5.1-3 | 10⁶ vs 1 | same | AGREE | |
| L5.1-4 | local derivs are the other factor | same | N/A | explanation |
| L5.2-1 | −0.509343; 0.057261 | method only | RESOLVED | Recomputed forward/backward from the lesson's network; δ₂=−0.509343, δ₁=(−0.062257, 0.057261); central difference on b₁ agrees. Course correct. |
| L5.2-2 | 128×784; 200,704 | same | AGREE | |
| L5.2-3 | (δ₂w₂) ⊙ 1[z₁>0] | (W₂ᵀδ₂) ⊙ 1[z₁>0] | AGREE | same for scalar output |
| L5.2-4 | b₁ gradient line | same | AGREE | |
| L5.3-1 | 10 | 10 | AGREE | |
| L5.3-2 | 0.625 vs 0.5 | same | AGREE | |
| L5.3-3 | 1/2, 1/3, 1/12 | same | AGREE | |
| L5.3-4 | e^{−x²} | same | AGREE | |

## Counts (75 problems)
- AGREE: 57 (includes the three flagged items L2.2-3, L4.1-3, L4.4-2)
- DISAGREE: 0
- N/A (proof/derivation): 11
- RESOLVED by me (solver method-only): 7, course correct in all 7

## Course errors / ambiguous statements
None. All three solver flags are resolved by the lesson text (Lesson 1 worked example uses (2, 6) at w = 1; L4.1 defines L = ½(w−w⋆)ᵀA(w−w⋆); L4.4 defines v ← βv + ∇L). No wording change required.

Optional hardening only (not needed for correctness), L2.2-3: replace "Compare with Lesson 1." with "Compare with the shrinking-interval rates in the Lesson 1 worked example, which used the same data point and w = 1."
