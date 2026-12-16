# Mathematics track: course production checklist

Track: **Mathematics** · School C: Computer Science & Engineering (`school: "cs"`, `track: "Mathematics"`)
Branch: `courses/mathematics-expansion` (worktree `../academy-wt-math`), cut from `main` @ `79f17d5`.
Status: **all four courses are `status: "draft"` pending academic review.** Draft course files appear in the catalogue as "In development" with module titles only; the app never shows their lessons. Reviewers read the source files in `content/courses/`.

No DFA catalogue codes were found for these courses, so `code` is omitted. Do not invent codes: the catalogue builder rejects duplicates.

| Course id | Title | Level | Prerequisite courses |
|---|---|---|---|
| `discrete-mathematics` | Discrete Mathematics | intermediate | `python-for-beginners` |
| `linear-algebra-for-computing-and-ai` | Linear Algebra for Computing and AI | intermediate | `python-for-beginners` |
| `probability-and-statistics-for-cs` | Probability and Statistics for Computer Science | intermediate | `discrete-mathematics`, `python-for-beginners` |
| `calculus-for-machine-learning` | Calculus for Machine Learning | advanced | `linear-algebra-for-computing-and-ai`, `probability-and-statistics-for-cs` |

Required order: Discrete → Probability & Statistics, and Linear Algebra + Probability & Statistics → Calculus for ML (Calculus uses expectation, densities and likelihood). Discrete and Linear Algebra can be taken in either order. Probability never uses calculus: densities are areas computed with geometry or Riemann sums.

## How to resume this work

1. `cd ../academy-wt-math && git status` (branch `courses/mathematics-expansion`).
2. Per course: edit `content/courses/<id>.js`, then `node scripts/validate-content.mjs content/courses/<id>.js`, `npm run build:catalog`, `npm run check`.
3. Run the mathematics verification suite (below). Every check must pass before a course goes to academic review.
4. Never resolve a conflict in `src/data/catalog.generated.js` by picking a side: re-run `npm run build:catalog`.

## Notation standard (all four courses)

The renderer (`src/core/markdown.js`) has no LaTeX and no images; the house style is Unicode mathematics in plain text, as in `algorithms-data-structures` and `llms-explained`.

| Concept | Write | Notes |
|---|---|---|
| Multiplication | `a × b`, `a·b`, `2n` | Never a bare `*` in prose (the renderer makes italics). `*` only inside code. |
| Powers | `x²`, `xⁿ`, `2ⁿ⁺¹`; otherwise `x^(k+1)` inside a code span | Unicode superscripts where they exist. |
| Subscripts | `x₁`, `aₙ`, `log₂ n` | Math indexing starts at 1; Python indexing starts at 0 (say so when both appear). |
| Natural numbers | `ℕ = {0, 1, 2, …}`; `ℤ`, `ℚ`, `ℝ`, `ℝⁿ` | ℕ includes 0 in every course. |
| Sets | `∈ ∉ ⊆ ⊂ ∪ ∩ ∅`, complement `Aᶜ`, difference `A \ B`, size `|A|` | |
| Logic | `¬ ∧ ∨ → ↔ ∀ ∃`, equivalence `≡` | |
| Congruence | `a ≡ b (mod n)` | |
| Asymptotics | `O(·) Ω(·) Θ(·)` | |
| Vectors | bold lowercase **v**, components `(v₁, v₂, …, vₙ)` | Column vectors unless stated. |
| Matrices | uppercase `A`, entries `aᵢⱼ`, transpose `Aᵀ`, inverse `A⁻¹`, identity `I` | |
| Dot product, norm | `u · v`, `‖v‖` | Norm uses the double bar `‖`, never `||`. |
| Conditional probability | `P(A ∣ B)` | Use U+2223 `∣` (not the keyboard pipe) so it never breaks a table. |
| Expectation, variance | `E[X]`, `Var(X)`, `Cov(X, Y)`, `SD(X)` | Sample mean `x̄`, sample SD `s`. |
| Distributions | `X ~ Binomial(n, p)`, `N(μ, σ²)` | Normal is parameterised by variance. |
| Derivatives | `f′(x)`, `d/dx`, `∂f/∂x`, gradient `∇f`, Jacobian `J`, Hessian `H` | Prime is U+2032. |
| Logarithms | `log` = natural log in Probability and Calculus; `log₂` explicit; Discrete uses `log₂` | State the base on first use in each lesson. |
| Sums, products | `Σᵢ₌₁ⁿ aᵢ`, `Πᵢ₌₁ⁿ aᵢ` | Long derivations go in a fenced `text` block. |
| Approximation | `≈`, with rounding stated ("to 3 decimal places") | |

Additional renderer rules:
- A prose line that starts **and** ends with `|` is read as a table row. Put lines like `|x − 3| < 1` inside a code block or reword.
- Inside the JS template literals, escape backticks (`` \` ``) and `${`. Write no LaTeX: `\f`, `\n`, `\t` are string escapes.
- Minus signs: prose may use `−` (U+2212), but every `fill`/`code` `accept[]` list must also contain the ASCII `-` form and the obvious equivalents (`1/2`, `0.5`, `.5`), and the prompt states the rounding.

## Lesson structure (every lesson)

Headings, in this order (topic headings go between the first line and `## Worked example`):

1. First line: `**Builds on:** …` naming the earlier lessons or prerequisite knowledge used. Nothing is used before it is taught or listed as a prerequisite.
2. Topic sections: definitions, intuition, the mathematics (derivation or proof where appropriate).
3. `## Worked example`: step-by-step, every step justified.
4. `## In code`: Python (stdlib) and/or NumPy demonstrating or checking the idea. Every runnable `python` block that prints is followed directly by a ```` ```text ```` block holding its exact output. A block that must not run (a deliberately broken snippet) starts with the line `# not-run`.
5. `## Common mistakes`: misconceptions and how to correct them.
6. `## Practice problems`: 3–4 problems, graded easy → harder.
7. `## Solutions`: full worked solutions to every practice problem.

Each lesson also has 2–3 `check` questions and an exercise. Runnable `code` exercises are **Python stdlib only** (`math`, `fractions`, `statistics`, `itertools`, `random` with a seed): the in-browser Pyodide runner does not load NumPy, and the validator runs the system `python3 -I`. NumPy and matplotlib appear only in lesson code blocks; their outputs were produced with NumPy 2.x in a local virtual environment.

**Visualisations.** The renderer has no images, so visualisations are (a) text plots and tables generated by scripts, (b) matplotlib code learners run locally, with a written description of what the figure shows, and (c) the existing `neural` lab where it fits.

## Assessment rules

- Module assessment: 6–8 questions, `passMark` 0.7, at least 4 auto-scored types across the course; final: 12–15 questions covering every module.
- Every choice question has `feedback` for every option. Feedback and `explain` never name an option by letter or position (options are shuffled on screen).
- Distractors encode real mistakes (sign errors, off-by-one, forgetting a condition, confusing P(A ∣ B) with P(B ∣ A)).
- Length cues: across a course, each option-length rank holds 10–40% of choice keys; no assessment can be passed by always picking one length rank. Options carry no reasons ("because…", "since…", "so that…"); reasons go in `feedback`. The one exception is a question where **every** option, key included, states a reason (e.g. "Reliable, as…" / "Doubtful, as…"), so dropping reasoned options gains nothing. No "all/none of the above". Avoid absolute words (always, never, only, every, must) in options unless the key has one too.
- Every numeric key, `accept` value, worked example and practice answer is recomputed in `docs/course-production/mathematics/verification/<id>.py`.

## Overlap map: what these courses deliberately do not re-teach

Existing courses already cover some topics at an intuitive level. These courses link to them and teach the mathematics underneath instead of repeating them.

| Existing coverage | Replaced here with |
|---|---|
| `algorithms-data-structures`: counting steps, Big-O growth classes | Formal O/Ω/Θ definitions with witnesses, proving bounds, solving recurrences, the Master theorem (Discrete) |
| `algorithms-data-structures`: BFS, DFS, Dijkstra | Graph theory and proof: handshake lemma, trees have n − 1 edges, Euler trails, bipartite graphs, colouring, Euler's formula (Discrete) |
| `cs-fundamentals` (draft): binary, logic gates and circuits | Propositional and predicate logic as a language for proof; modular arithmetic and number theory instead of number bases (Discrete) |
| `llms-explained`: embeddings and cosine similarity | Cauchy–Schwarz, orthogonality, general projections, least squares, SVD and PCA (Linear Algebra) |
| `intro-to-ai`: base rates, confusion matrix | Probability axioms, law of total probability, Bayes' theorem derived, naive Bayes as a model (Probability) |
| `evaluating-learning-interventions`: effect sizes, power | CLT, confidence intervals from first principles, permutation tests and the bootstrap (Probability) |
| `privacy-aware-learning-analytics`: Laplace mechanism | Not repeated; the exponential and Laplace-style distributions appear only as distributions |
| `intro-to-ai`: gradient descent intuition, neurons | Limits, derivative rules, chain rule, gradients, Jacobians, convergence of gradient descent on quadratics, backpropagation derived (Calculus) |
| `llms-explained`: softmax as a decoding step | Derivative of softmax with cross-entropy (Calculus) |

## Course outlines

### Discrete Mathematics (`discrete-mathematics`), 18 lessons
1. Logic and proof: propositions and truth tables · logical equivalence and conditionals · predicates and quantifiers · proof techniques (direct, contrapositive, contradiction)
2. Sets, functions and relations: sets and set operations · functions, injections, surjections, bijections · relations, equivalence relations and partial orders
3. Induction, recursion and growth: mathematical induction · strong induction and recursive definitions · recurrence relations · asymptotic notation and the Master theorem
4. Counting and number theory: counting rules, permutations and combinations · binomial theorem, pigeonhole, inclusion–exclusion · divisibility, primes and Euclid's algorithm · modular arithmetic and a toy RSA
5. Graph theory: graphs, degrees and the handshake lemma · trees and Euler trails · bipartite graphs, colouring and planarity

### Linear Algebra for Computing and AI (`linear-algebra-for-computing-and-ai`), 18 lessons
1. Vectors: vectors as data · dot products, norms and angles · linear combinations, span and independence
2. Matrices and linear maps: matrix–vector products · matrix multiplication as composition · transpose, identity and inverse · geometric transformations
3. Linear systems: Gaussian elimination · rank, null space and solution sets · determinants
4. Bases, orthogonality and least squares: basis, dimension and coordinates · orthogonal projections · least squares and linear regression · Gram–Schmidt and QR
5. Eigenvalues and decompositions: eigenvalues and eigenvectors · diagonalisation, matrix powers and Markov chains · symmetric matrices and the spectral theorem · SVD and PCA

### Probability and Statistics for Computer Science (`probability-and-statistics-for-cs`), 18 lessons
1. Probability foundations: sample spaces, events and axioms · counting-based probability · conditional probability and independence · Bayes' theorem and naive Bayes
2. Discrete random variables: random variables, PMFs and CDFs · expectation, linearity and indicators · variance and standard deviation · Bernoulli, binomial, geometric and Poisson
3. Continuous random variables: densities as areas, uniform and exponential · the normal distribution · joint distributions, covariance and correlation
4. Limit theorems and simulation: law of large numbers and Monte Carlo · Markov and Chebyshev bounds · the central limit theorem
5. Statistical inference: estimators, bias and maximum likelihood · confidence intervals · hypothesis tests and p-values · A/B tests with permutation tests and the bootstrap

### Calculus for Machine Learning (`calculus-for-machine-learning`), 18 lessons
1. Functions and limits: functions used in ML · limits and continuity · the derivative as a limit
2. Differentiation: derivative rules · the chain rule · derivatives of exp, log, sigmoid and ReLU · optimisation in one variable and convexity
3. Multivariable calculus: partial derivatives · gradients and directional derivatives · the multivariable chain rule · Jacobians and Hessians
4. Optimisation for learning: gradient descent and step size · gradients of MSE for linear regression · logistic regression and cross-entropy · stochastic and mini-batch gradient descent with momentum
5. Backpropagation and integration: computational graphs and reverse-mode differentiation · backpropagation in a small network and gradient checking · integrals, Riemann sums and expectations

## Verification suite

Run from the worktree root, with a Python that has NumPy, SymPy and SciPy (`python -m venv .venv && .venv/bin/pip install numpy sympy scipy`):

```bash
node docs/course-production/mathematics/check-math-courses.mjs --python .venv/bin/python
```

It (1) validates each course as if it were published (zero errors and zero warnings required), (2) checks the lesson structure and notation rules above, (3) runs every `python` block in every lesson and compares printed output with the `text` block that follows, and (4) runs each course's `verification/<id>.py`, which recomputes every numeric key, accepted answer, worked example and practice answer.

Proofs cannot be machine-checked. Identities, base cases and inductive steps are checked symbolically with SymPy where possible; the rest is AI self-review and is labelled that way in the completion report. **No content in this track has had human academic review yet.**

## Status (2026-12-16)

All four courses are written and kept at `status: "draft"`, pending academic review. **No human mathematician has reviewed any of them.**

| Course | Lessons | Prose words | Questions (checks + modules + final) | Exercises (runnable Python) | Est. hours* | Recomputed checks | Python blocks run | Blind re-solve |
|---|---|---|---|---|---|---|---|---|
| discrete-mathematics | 18 | 17,235 | 91 (assessments 7/8/8/8/8, final 15) | 18 (12) | 13 | 588 | 21 | 86/86 auto-scored keys agree |
| linear-algebra-for-computing-and-ai | 18 | 16,471 | 92 (8/8/8/8/8, final 15) | 18 (10) | 12.5 | 384 | 29 | 88/88 |
| probability-and-statistics-for-cs | 18 | 17,082 | 107 (7/8/8/7/8, final 15) | 18 (13) | 13.5 | 630 | 49 | 101/101 |
| calculus-for-machine-learning | 18 | 15,949 | 95 (8/8/8/8/8, final 15) | 18 (12) | 14 | 455 | 39 | 89/89 |

\* From the schema time model, including the capstone project (360–420 min).

- **Recomputed checks:** `verification/<id>.py` recomputes every worked example, practice answer, answer key, accepted fill value and project number (exact Fractions/SymPy, enumeration, NumPy/SciPy).
- **Blind re-solve:** a separate model answered every auto-scored question from a key-free dump; its transcript was audited for access to the course files (none). Depth of computation varied by solver, so this is a second opinion, not the primary proof. Ambiguities it flagged were fixed by rewording: 2 order questions (calculus, linear algebra) and 3 questions in probability (bound question limited to Markov/Chebyshev since Cantelli is sharper; "two-sided" added to a z-test; A/B-test order steps merged).
- **Assessment integrity:** all four pass the `fix/audit-remediation` assessment lint (run on a published copy, since that lint skips drafts) and this track's length-rank test. A precision cue in probability (only a wrong option carrying extra decimals, 10 questions) was removed.
- **Not machine-checkable (AI self-review only):** the proofs and derivations listed by each writer: e.g. irrationality of √2, Bézout, Fermat and RSA correctness, Euler's trail theorem, Euler's formula (assumes the Jordan curve theorem); Cauchy–Schwarz, rank–nullity, normal equations, Gram–Schmidt, orthogonality of symmetric-matrix eigenvectors; axioms' consequences, linearity of expectation, Markov/Chebyshev, unbiasedness of s²; ε–δ limits, product/chain-rule sketches, gradient-descent convergence (η < 2/λmax), the fundamental theorem sketch. Short-answer (`short`) questions are not auto-scored and were not blind re-solved.
- **Quoted without proof (stated as such in the lessons):** CLT, spectral theorem, existence of SVD, Eckart–Young, Perron–Frobenius, n×n determinant rules, four colour theorem.

### Second verification pass (2026-12-16)

- **Practice problems, blind re-solve.** Every lesson's practice problems were extracted without solutions and solved by a separate model; a third agent compared the answers with the course's `## Solutions` and recomputed every disagreement or method-only item. Results (`mathematics/evidence/practice-*-compare.md`): discrete 53 agree / 0 disagree / 17 proofs both valid; linear algebra 64 / 0 / 12; probability 52 / 0 / 6, plus 6 resolved by the comparer from lesson data; calculus 57 / 0 / 11, plus 7 resolved. **No course answer was found wrong.** Wording fixed where flagged: "line through the origin in the direction of …" (LA lesson 12), "Using only the axioms" (probability lesson 1), V ≥ 3 condition for E ≤ 3V − 6 and defined letters d, a (discrete), clearer cross-reference (calculus lesson 5). Two of the four practice solvers overstated how many problems they had answered (auto mode flagged their reports); the answer files themselves were counted and used.
- **Cross-course prerequisites.** Calculus uses expectation, densities and likelihood, so `probability-and-statistics-for-cs` is now a listed prerequisite of `calculus-for-machine-learning`, and the three affected lessons say so in **Builds on**. Probability uses no calculus (tested in `tests/mathematics.test.mjs`).
- **Rendering.** Every lesson body and question was passed through the real `markdown()` renderer (now part of `check-math-courses.mjs`); three bullets with bold wrapped around inline code were fixed. One lesson per course was opened in headless Chromium (Playwright, guest mode, scratch copy with status flipped to published — not committed): Unicode sub/superscripts, ‖, ∣, ᵀ, ′ and ∫ render; no console errors.
- **Known inconsistency, left for review:** the notation standard asks for bold vectors; Calculus and Probability use bold (**p**, **w**) but Linear Algebra writes vectors in plain type (v, x). Changing ~18 lessons mechanically risked breaking prose, so it is left for the academic reviewer to decide.
