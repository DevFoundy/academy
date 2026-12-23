export default {
  id: "probability-and-statistics-for-cs",
  version: 1,
  status: "published",
  title: "Probability and Statistics for Computer Science",
  subtitle: "Reason about randomness, simulate it, and draw honest conclusions",
  summary: "Build probability from its axioms to the central limit theorem, then use it to estimate, test and compare: hashing collisions, randomised algorithms, load models, Monte Carlo simulation and A/B tests, all checked in Python.",
  description: `Computers are full of randomness: hash functions spread keys, randomised algorithms pick pivots, requests arrive at unpredictable moments, and every experiment on users is noisy. This course gives you the mathematics to reason about all of it precisely, and the statistical tools to turn noisy measurements into conclusions you can defend.

You start from three axioms and build everything else: counting-based probability, conditional probability and Bayes' theorem (with a naive Bayes spam filter as the application), random variables, expectation and variance, and the distributions programmers meet most often. Continuous distributions are introduced as areas under curves, using shapes whose areas you already know and Riemann sums in Python, so no calculus is needed. The limit theorems then explain why simulation works and why averages behave so predictably.

The last module is first-year university statistics: estimators and maximum likelihood, confidence intervals, hypothesis tests and p-values interpreted correctly, and A/B tests analysed with permutation tests and the bootstrap. Every lesson proves what can be proved at this level, checks the result in Python with exact fractions and seeded simulation, and ends with practice problems and full solutions.

The capstone asks you to analyse a synthetic A/B test and a server-load model end to end, from simulation to a written interpretation.`,
  school: "cs",
  track: "Mathematics",
  level: "intermediate",
  audience: "Programmers who have finished Discrete Mathematics and know basic Python, and want the probability and statistics that computer science degrees, machine learning and data-driven engineering assume.",
  updated: "2026-12",
  tags: [
    "probability",
    "statistics",
    "bayes",
    "random variables",
    "expectation",
    "variance",
    "distributions",
    "central limit theorem",
    "monte carlo",
    "confidence intervals",
    "hypothesis testing",
    "a/b testing",
    "bootstrap",
    "python",
    "mathematics",
  ],
  skills: [
    "Compute probabilities exactly by counting and by conditioning, and check them by seeded simulation",
    "Apply Bayes' theorem and build a naive Bayes classifier with smoothing",
    "Use expectation, linearity and indicator variables to analyse randomised algorithms and hashing",
    "Model counts, waiting times and measurements with the binomial, geometric, Poisson, exponential and normal distributions",
    "Construct and correctly interpret confidence intervals and p-values",
    "Analyse an A/B test with a two-proportion z-test, a permutation test and a bootstrap interval",
  ],
  objectives: [
    "Derive the basic rules of probability, the law of total probability and Bayes' theorem from the axioms",
    "Compute and interpret PMFs, CDFs, expectations and variances, proving linearity of expectation and the variance identities",
    "Work with continuous distributions as areas under a density curve, including the uniform, exponential and normal",
    "Explain the law of large numbers, Markov and Chebyshev bounds and the central limit theorem, and use them to size simulations",
    "Estimate parameters by maximum likelihood, explain bias and why the sample variance divides by n − 1",
    "Run and interpret hypothesis tests, permutation tests and bootstrap confidence intervals for A/B experiments",
  ],
  prerequisites: {
    courses: ["discrete-mathematics", "python-for-beginners"],
    knowledge: [
      "Sets and set operations, counting rules, permutations and combinations C(n, k)",
      "Summation notation and basic proof techniques (direct proof, contradiction)",
      "Writing Python functions with loops, lists and dictionaries",
      "Comfortable with fractions, powers and the exponential function e^x on a calculator or in Python",
      "Helpful but not required: quicksort, as taught in Algorithms and Data Structures; one lesson analyses it and recaps how it works",
      "Not required: NumPy. The NumPy code blocks are optional, the first lesson says how to read them, and every exercise uses the standard library",
    ],
  },
  resources: [
    {
      title: "random: Generate pseudo-random numbers (Python docs)",
      url: "https://docs.python.org/3/library/random.html",
      note: "Seeding, uniform and integer draws, shuffling and sampling in the standard library",
    },
    {
      title: "statistics: Mathematical statistics functions (Python docs)",
      url: "https://docs.python.org/3/library/statistics.html",
      note: "mean, variance, stdev and the NormalDist class used throughout the course",
    },
    {
      title: "Random sampling with numpy.random (NumPy docs)",
      url: "https://numpy.org/doc/stable/reference/random/index.html",
      note: "The Generator API and default_rng(seed)",
    },
    {
      title: "Probability axioms (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Probability_axioms",
      note: "Kolmogorov's axioms and their consequences",
    },
    {
      title: "Central limit theorem (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Central_limit_theorem",
      note: "Statements, conditions and history",
    },
    {
      title: "Bootstrapping (statistics) (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Bootstrapping_(statistics)",
      note: "Resampling methods for intervals and standard errors",
    },
  ],
  glossary: [
    {
      term: "Sample space (Ω)",
      definition: "The set of all possible outcomes of a random experiment.",
    },
    {
      term: "Event",
      definition: "A subset of the sample space; it happens when the outcome lies in it.",
    },
    {
      term: "Conditional probability",
      definition: "P(A ∣ B) = P(A ∩ B)/P(B): the probability of A once you know B happened.",
    },
    {
      term: "Independence",
      definition: "Events A and B are independent when P(A ∩ B) = P(A) × P(B).",
    },
    {
      term: "Bayes' theorem",
      definition: "A rule that turns P(A ∣ B) into P(B ∣ A) using the prior P(B) and the law of total probability.",
    },
    {
      term: "Random variable",
      definition: "A function that assigns a number to each outcome of an experiment.",
    },
    {
      term: "PMF",
      definition: "Probability mass function: p(x) = P(X = x) for a discrete random variable.",
    },
    {
      term: "CDF",
      definition: "Cumulative distribution function: F(x) = P(X ≤ x).",
    },
    {
      term: "Density",
      definition: "A curve whose area over an interval gives the probability that a continuous random variable falls in that interval.",
    },
    {
      term: "Expectation",
      definition: "E[X], the probability-weighted average of the values of X.",
    },
    {
      term: "Indicator variable",
      definition: "A random variable that is 1 when an event happens and 0 otherwise; its expectation is the event's probability.",
    },
    {
      term: "Variance",
      definition: "Var(X) = E[(X − μ)²], the expected squared distance from the mean.",
    },
    {
      term: "Covariance",
      definition: "Cov(X, Y) = E[XY] − E[X]E[Y], a measure of how two variables move together.",
    },
    {
      term: "Law of large numbers",
      definition: "The sample mean of independent, identically distributed values gets close to the true mean as the sample grows.",
    },
    {
      term: "Central limit theorem",
      definition: "The standardised mean of many independent, identically distributed values with finite variance is approximately standard normal.",
    },
    {
      term: "Estimator",
      definition: "A rule that turns data into a guess for an unknown parameter.",
    },
    {
      term: "Maximum likelihood estimate",
      definition: "The parameter value that makes the observed data most probable.",
    },
    {
      term: "Confidence interval",
      definition: "An interval produced by a procedure that captures the true parameter in a stated share of repeated samples.",
    },
    {
      term: "p-value",
      definition: "The probability, computed assuming the null hypothesis is true, of a test statistic at least as extreme as the one observed.",
    },
    {
      term: "Permutation test",
      definition: "A test that builds the null distribution by reshuffling group labels.",
    },
    {
      term: "Bootstrap",
      definition: "Resampling the observed data with replacement to approximate the sampling distribution of a statistic.",
    },
  ],
  modules: [
    {
      id: "probability-foundations",
      title: "Probability foundations",
      summary: "Build probability from three axioms, count equally likely outcomes, condition on new information and derive Bayes' theorem, ending with a naive Bayes spam filter.",
      lessons: [
        {
          id: "sample-spaces-events-axioms",
          title: "Sample spaces, events and axioms",
          objectives: [
            "Describe an experiment by its sample space and express events as subsets",
            "State the three axioms of probability and prove the complement rule and inclusion–exclusion from them",
            "Compute probabilities of equally likely outcomes by enumeration, and check them by seeded simulation",
          ],
          body: `**Builds on:** sets, subsets, union, intersection and complement from [Discrete Mathematics](#/course/discrete-mathematics); Python lists, loops and functions from [Python for Beginners](#/course/python-for-beginners).

A request may hit the cache or miss it; a randomised algorithm may pick a good pivot or a bad one. Probability gives you a precise language for that uncertainty, built on three ideas: a sample space, events and three axioms.

## Sample spaces and events

A **random experiment** is a process whose result you cannot predict with certainty, such as rolling a die or timing a request. The **sample space** Ω (capital omega) is the set of all possible outcomes; exactly one happens on each run.

- Roll one die: Ω = {1, 2, 3, 4, 5, 6}.
- Flip a coin three times: Ω has 2³ = 8 outcomes, from HHH to TTT.
- Roll two dice and record both faces: Ω = {(i, j) : i, j ∈ {1, …, 6}}, with 6 × 6 = 36 ordered pairs.

An **event** is a subset of Ω: a yes-or-no question about the outcome. "The sum of two dice is 7" is the event {(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)}. Set operations become logical operations on events:

| Set notation | Meaning as an event |
|---|---|
| A ∪ B | A happens, or B happens, or both |
| A ∩ B | A and B both happen |
| Aᶜ | A does not happen |
| A ∩ B = ∅ | A and B are **disjoint** (mutually exclusive): they cannot both happen |

## The three axioms

A **probability** is a function P that gives every event a number and obeys three **axioms** (Kolmogorov, 1933):

1. **Non-negativity:** P(A) ≥ 0 for every event A.
2. **Normalisation:** P(Ω) = 1.
3. **Additivity:** if A₁, A₂, … are pairwise disjoint, then P(A₁ ∪ A₂ ∪ …) = P(A₁) + P(A₂) + ….

Every other rule is a theorem.

**Complement rule.** A and Aᶜ are disjoint and A ∪ Aᶜ = Ω. By axioms 3 and 2, P(A) + P(Aᶜ) = P(Ω) = 1, so P(Aᶜ) = 1 − P(A). Taking A = Ω gives P(∅) = 0.

**Inclusion–exclusion for two events.** Split A ∪ B into three disjoint pieces: A ∩ Bᶜ, A ∩ B and Aᶜ ∩ B. Additivity gives P(A ∪ B) = P(A ∩ Bᶜ) + P(A ∩ B) + P(Aᶜ ∩ B). Since A is the disjoint union of A ∩ Bᶜ and A ∩ B, P(A ∩ Bᶜ) = P(A) − P(A ∩ B), and similarly for B. Substituting:

\`\`\`text
P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
\`\`\`

Adding P(A) and P(B) counts the overlap twice, so you subtract it once.

## Equally likely outcomes

When Ω is finite and every outcome is equally likely, additivity gives the counting formula

\`\`\`text
P(A) = |A| / |Ω|
\`\`\`

This is a *model*, not a law of nature. It fits a fair die; it does not fit "the server is up or down", where the two outcomes are far from equally likely.

## Worked example

Roll two fair dice. Find (a) P(sum is 7), (b) P(at least one six), (c) P(sum is 7 or the dice show a double).

1. **Sample space.** The 36 ordered pairs (i, j) are equally likely by symmetry.
2. **(a)** The sum-7 event has the 6 pairs listed earlier, so P = 6/36 = 1/6.
3. **(b)** Use the complement: "no six" means both dice show 1 to 5, which is 5 × 5 = 25 outcomes. P(at least one six) = 1 − 25/36 = 11/36 ≈ 0.306.
4. **(c)** Let S be "sum is 7" and D be "double". There are 6 doubles, so P(D) = 6/36. A double has an even sum, so S ∩ D = ∅ and P(S ∩ D) = 0. Inclusion–exclusion gives P(S ∪ D) = 6/36 + 6/36 − 0 = 12/36 = 1/3.

## In code

For small sample spaces, list every outcome and count: \`itertools.product\` builds Ω and \`fractions.Fraction\` keeps answers exact.

\`\`\`python
from itertools import product
from fractions import Fraction

omega = list(product(range(1, 7), repeat=2))

def prob(event):
    hits = sum(1 for outcome in omega if event(outcome))
    return Fraction(hits, len(omega))

print(len(omega))
print(prob(lambda o: o[0] + o[1] == 7))
print(prob(lambda o: 6 in o))
print(prob(lambda o: o[0] + o[1] == 7 or o[0] == o[1]))
\`\`\`

\`\`\`text
36
1/6
11/36
1/3
\`\`\`

A simulation repeats the experiment and reports the fraction of runs in which the event happened. A fixed seed makes the results reproducible.

\`\`\`python
import random

random.seed(2024)
n = 100_000
hits = 0
for _ in range(n):
    a, b = random.randint(1, 6), random.randint(1, 6)
    if a == 6 or b == 6:
        hits += 1
print(f"simulated {hits / n:.4f}  exact {11 / 36:.4f}")
\`\`\`

\`\`\`text
simulated 0.3053  exact 0.3056
\`\`\`

NumPy draws whole arrays at once from a seeded generator, \`np.random.default_rng(seed)\`.

\`\`\`python
import numpy as np

rng = np.random.default_rng(7)
rolls = rng.integers(1, 7, size=(200_000, 2))
at_least_one_six = (rolls == 6).any(axis=1)
print(f"{at_least_one_six.mean():.4f}")
\`\`\`

\`\`\`text
0.3048
\`\`\`

**The NumPy blocks in this course are optional.** They run simulations faster, and no exercise needs them. To read them, know three things: an operation on an array applies to every element, so \`rolls == 6\` is an array of True and False; \`axis=1\` works along each row; and the mean of True and False values is the fraction that are True. NumPy may change its random streams between versions, so your last digits can differ from those shown.

The simulated values are close to 11/36 ≈ 0.3056 but not equal to it: simulation gives estimates, counting gives exact answers.

## Common mistakes

- **Adding probabilities of overlapping events.** P(A ∪ B) = P(A) + P(B) only when P(A ∩ B) = 0, as it is for disjoint events. For "at least one six" with two dice, 1/6 + 1/6 = 12/36 counts (6, 6) twice; the right answer is 11/36.
- **Treating unordered results as equally likely.** "One 1 and one 6" has two outcomes, (1, 6) and (6, 1), while "two 6s" has one. Work with ordered pairs and the counts come out right.
- **Assuming symmetry where there is none.** |A| / |Ω| needs equally likely outcomes. A good hash function spreads keys evenly; users' password choices are not even.

## Practice problems

1. Two fair dice are rolled. What is P(sum ≥ 10)?
2. Events E and F have P(E) = 0.6, P(F) = 0.5 and P(E ∩ F) = 0.3. Find P(E ∪ F) and the probability that neither happens.
3. Using only the axioms, prove that if A ⊆ B then P(A) ≤ P(B).
4. A fair coin is flipped three times. What is the probability of at least two heads?

## Solutions

1. The sums 10, 11 and 12 come from (4, 6), (5, 5), (6, 4), (5, 6), (6, 5) and (6, 6): 6 outcomes. P = 6/36 = 1/6.
2. P(E ∪ F) = 0.6 + 0.5 − 0.3 = 0.8. "Neither" is the complement of E ∪ F, so its probability is 1 − 0.8 = 0.2.
3. If A ⊆ B, then B is the disjoint union of A and B ∩ Aᶜ. Additivity gives P(B) = P(A) + P(B ∩ Aᶜ). The second term is at least 0 by axiom 1, so P(B) ≥ P(A).
4. Ω has 8 equally likely outcomes. At least two heads: HHT, HTH, THH and HHH, which is 4 outcomes. P = 4/8 = 1/2.`,
          keyTerms: [
            {
              term: "Sample space",
              definition: "The set Ω of all possible outcomes of an experiment.",
            },
            {
              term: "Event",
              definition: "A subset of the sample space.",
            },
            {
              term: "Disjoint events",
              definition: "Events with no outcome in common, so A ∩ B = ∅.",
            },
            {
              term: "Axioms of probability",
              definition: "Non-negativity, P(Ω) = 1 and additivity for disjoint events.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Probabilities by enumeration",
            prompt: `Write \`p_sum_at_least(k)\` that returns the probability that the sum of two fair dice is **at least** \`k\`, as an exact \`Fraction\`.

Build the sample space of 36 ordered pairs with \`itertools.product\` and count the pairs whose sum is at least \`k\`. Your function must work for any integer \`k\`, including values below 2 and above 12.`,
            starter: `from fractions import Fraction
from itertools import product

def p_sum_at_least(k):
    # Return P(sum of two fair dice >= k) as a Fraction
    return Fraction(0)
`,
            solution: `from fractions import Fraction
from itertools import product

def p_sum_at_least(k):
    omega = list(product(range(1, 7), repeat=2))
    hits = sum(1 for a, b in omega if a + b >= k)
    return Fraction(hits, len(omega))
`,
            tests: [
              {
                name: "sum at least 10 is 1/6",
                check: "abs(p_sum_at_least(10) - 1/6) < 1e-12",
              },
              {
                name: "sum at least 7 is 7/12",
                check: "abs(p_sum_at_least(7) - 7/12) < 1e-12",
              },
              {
                name: "the result is an exact Fraction",
                check: "isinstance(p_sum_at_least(7), Fraction) and p_sum_at_least(7) == Fraction(7, 12)",
              },
              {
                name: "sum at least 12 is 1/36",
                check: "abs(p_sum_at_least(12) - 1/36) < 1e-12",
              },
              {
                name: "sum at least 2 is certain",
                check: "p_sum_at_least(2) == 1",
              },
              {
                name: "sum at least 13 is impossible",
                check: "p_sum_at_least(13) == 0",
              },
            ],
            hints: [
              "omega = list(product(range(1, 7), repeat=2)) gives all 36 pairs.",
              "Count with sum(1 for a, b in omega if a + b >= k), then divide using Fraction(hits, 36).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Two fair dice are rolled. What is the probability that at least one die shows a 1?",
              options: ["25/36", "1/3", "11/36", "1/6"],
              answer: 2,
              feedback: [
                "That is the probability that neither die shows a 1. Subtract it from 1.",
                "That adds 1/6 + 1/6 and counts the outcome (1, 1) twice.",
                "Correct: 1 − P(no 1) = 1 − 25/36 = 11/36.",
                "That is the probability for one die only; with two dice there are more chances.",
              ],
              explain: "The complement \"no die shows 1\" has 5 × 5 = 25 of the 36 equally likely ordered outcomes, so the answer is 1 − 25/36 = 11/36.",
            },
            {
              type: "multi",
              prompt: "Which statements can be proved from the three axioms of probability alone, for any events A and B?",
              options: [
                "P(Aᶜ) = 1 − P(A)",
                "P(∅) = 0",
                "P(A ∪ B) ≤ P(A) + P(B)",
                "If A ⊆ B, then P(A) ≤ P(B)",
                "P(A ∩ B) = P(A) × P(B)",
              ],
              answers: [0, 1, 2, 3],
              feedback: [
                "Correct: A and its complement are disjoint and their union is Ω.",
                "Correct: apply the complement rule to Ω, whose probability is 1.",
                "Correct: inclusion–exclusion subtracts P(A ∩ B), which is at least 0. Equality holds only when P(A ∩ B) = 0.",
                "Correct: B splits into A and the part of B outside A, which has probability at least 0.",
                "Not in general: this product rule is the definition of independence, which many pairs of events fail.",
              ],
              explain: "The complement rule, P(∅) = 0, the upper bound on P(A ∪ B) and monotonicity all follow from non-negativity, normalisation and additivity. The product rule needs an extra assumption: independence.",
            },
            {
              type: "fill",
              prompt: "A fair coin is flipped three times. P(exactly one head) = ____ (give a fraction, or a decimal to 3 decimal places).",
              accept: ["3/8", "0.375", ".375"],
              explain: "Of the 8 equally likely outcomes, HTT, THT and TTH have exactly one head, so the probability is 3/8 = 0.375.",
            },
          ],
          takeaways: [
            "A probability model is a sample space, a collection of events and a function P obeying three axioms.",
            "The complement rule and inclusion–exclusion are theorems you can prove from the axioms in a few lines.",
            "With equally likely outcomes, P(A) = |A| / |Ω|; enumeration gives exact answers and seeded simulation gives reproducible estimates.",
          ],
        },
        {
          id: "counting-based-probability",
          title: "Counting-based probability",
          objectives: [
            "Choose between ordered and unordered counts, with and without replacement, and count numerator and denominator consistently",
            "Compute hypergeometric probabilities for sampling without replacement",
            "Calculate hash-collision probabilities exactly and explain why collisions appear near √m keys",
          ],
          body: `**Builds on:** equally likely outcomes and the complement rule from *Sample spaces, events and axioms*; the multiplication rule, permutations and combinations C(n, k) from [Discrete Mathematics](#/course/discrete-mathematics).

When outcomes are equally likely, P(A) = |A| / |Ω| and probability becomes counting. The skill is choosing a description of Ω whose outcomes are equally likely, then counting the event *in the same description*.

## Four ways to sample

Suppose you choose k items from n. Two questions decide how to count:

| | Order matters | Order does not matter |
|---|---|---|
| With replacement | nᵏ sequences | (rarely needed here) |
| Without replacement | n!/(n − k)! arrangements | C(n, k) = n!/(k!(n − k)!) subsets |

Dealing a 5-card hand is unordered sampling without replacement: C(52, 5) = 2,598,960 equally likely hands. The rule that prevents most errors: **count the numerator and the denominator the same way**. If Ω is a set of unordered hands, count the event as unordered hands too. If you mix an ordered numerator with an unordered denominator, the answer is off by a factor of k!.

## Hypergeometric counting

A batch of 20 chips contains 4 faulty ones. A tester picks 3 at random without replacement. Unordered subsets of size 3 are equally likely, so |Ω| = C(20, 3) = 1,140. "Exactly j faulty" means choosing j of the 4 faulty chips and 3 − j of the 16 good ones:

\`\`\`text
P(exactly j faulty) = C(4, j) × C(16, 3 − j) / C(20, 3)
\`\`\`

This **hypergeometric** count appears whenever you sample without replacement from two kinds of item: faulty builds, malicious accounts, failing tests.

## The birthday problem and hash collisions

A hash table with m buckets receives n keys. Model each key as landing in a bucket chosen uniformly at random, independently of the others (the *uniform hashing* assumption). Ω is the set of all mⁿ ordered sequences of buckets, all equally likely. A **collision** happens when two keys share a bucket.

Counting "no collision" directly is easy: the first key has m free buckets, the second m − 1, and so on. So

\`\`\`text
P(no collision) = m(m − 1)(m − 2)…(m − n + 1) / mⁿ = Π_{i=0}^{n−1} (1 − i/m)
P(at least one collision) = 1 − Π_{i=0}^{n−1} (1 − i/m)
\`\`\`

With m = 365 birthdays and n = 23 people, the collision probability is about 0.507. Most people guess far lower because they compare 23 with 365; the right comparison is with the C(23, 2) = 253 *pairs*, each of which could collide.

For a quick estimate, use the fact that 1 − x ≈ e^(−x) when x is small. Multiplying the factors gives P(no collision) ≈ e^(−n(n−1)/(2m)), so collisions become likely once n(n − 1)/2 is comparable with m, roughly when n is near √m. A 32-bit hash has m = 2³² ≈ 4.3 billion values, yet a collision is more likely than not after only about 77,000 random keys. This is why hash tables must handle collisions.

## Worked example

From the batch above (20 chips, 4 faulty, pick 3), find P(no faulty chip) and P(at least one faulty chip).

1. **Sample space.** Unordered 3-chip subsets, all equally likely: |Ω| = C(20, 3) = 20 × 19 × 18 / 6 = 1,140.
2. **No faulty chip.** All 3 come from the 16 good chips: C(16, 3) = 16 × 15 × 14 / 6 = 560 subsets.
3. **Probability.** P(no faulty) = 560 / 1,140 = 28/57 ≈ 0.491.
4. **Complement.** P(at least one faulty) = 1 − 28/57 = 29/57 ≈ 0.509.
5. **Check with ordered counting.** 16 × 15 × 14 = 3,360 good sequences out of 20 × 19 × 18 = 6,840 gives 28/57 again: consistent counts agree.

## In code

\`math.comb\` does the counting, and a loop with \`Fraction\` gives exact collision probabilities.

\`\`\`python
from fractions import Fraction
from math import comb, exp

print(Fraction(comb(16, 3), comb(20, 3)))

def p_collision(n, m):
    p_none = Fraction(1)
    for i in range(n):
        p_none *= Fraction(m - i, m)
    return 1 - p_none

for n in (10, 23, 40, 57):
    exact = float(p_collision(n, 365))
    approx = 1 - exp(-n * (n - 1) / (2 * 365))
    print(f"n={n:2d}  exact={exact:.4f}  approx={approx:.4f}")
\`\`\`

\`\`\`text
28/57
n=10  exact=0.1169  approx=0.1160
n=23  exact=0.5073  approx=0.5000
n=40  exact=0.8912  approx=0.8820
n=57  exact=0.9901  approx=0.9874
\`\`\`

A text chart makes the S-shaped growth visible. Each █ is 2 percentage points.

\`\`\`python
from math import prod

for n in range(5, 61, 5):
    p = 1 - prod((365 - i) / 365 for i in range(n))
    print(f"{n:2d} {'█' * round(p * 50):<50} {p:.2f}")
\`\`\`

\`\`\`text
 5 █                                                  0.03
10 ██████                                             0.12
15 █████████████                                      0.25
20 █████████████████████                              0.41
25 ████████████████████████████                       0.57
30 ███████████████████████████████████                0.71
35 █████████████████████████████████████████          0.81
40 █████████████████████████████████████████████      0.89
45 ███████████████████████████████████████████████    0.94
50 █████████████████████████████████████████████████  0.97
55 █████████████████████████████████████████████████  0.99
60 ██████████████████████████████████████████████████ 0.99
\`\`\`

A NumPy simulation checks the model for 40 keys in 1,000 buckets: after sorting each row, a collision shows up as two equal neighbours.

\`\`\`python
import numpy as np

rng = np.random.default_rng(1)
trials, n, m = 20_000, 40, 1000
buckets = rng.integers(0, m, size=(trials, n))
buckets.sort(axis=1)
collided = (np.diff(buckets, axis=1) == 0).any(axis=1)
print(f"simulated {collided.mean():.4f}")
\`\`\`

\`\`\`text
simulated 0.5502
\`\`\`

The exact answer for n = 40 and m = 1,000 is 0.5464, and the simulation agrees to about two decimal places.

## Common mistakes

- **Mixing ordered and unordered counts.** Dividing ordered draws by C(n, k) inflates the answer by k!. Decide on one description of Ω and use it for both counts.
- **Scaling linearly.** "23 people out of 365 days is about 6%" ignores that collisions come from pairs. The number of pairs grows like n², which is why the answer is about 51%.
- **Forgetting the model's assumption.** The formula assumes uniform, independent hashing. An attacker who knows your hash function can force every key into one bucket.

## Practice problems

1. A 4-digit PIN is chosen with each digit uniform on 0–9, independently. What is the probability that all four digits are different?
2. What is the probability that a 5-card hand dealt from a standard 52-card deck is all hearts? Give an exact fraction and a decimal to 6 places.
3. In the chip batch (20 chips, 4 faulty, pick 3), what is the probability of exactly one faulty chip?
4. A cache uses m = 1,000,000 slots with uniform hashing. What is the smallest number of keys n for which a collision has probability at least 0.5? Use code.

## Solutions

1. Ordered with replacement: Ω has 10⁴ PINs. All digits different: 10 × 9 × 8 × 7 = 5,040. P = 5,040 / 10,000 = 0.504.
2. Hands are unordered: |Ω| = C(52, 5) = 2,598,960. All hearts: C(13, 5) = 1,287. P = 1,287 / 2,598,960 = 33/66,640 ≈ 0.000495.
3. Choose 1 of 4 faulty and 2 of 16 good: 4 × C(16, 2) = 4 × 120 = 480. P = 480 / 1,140 = 8/19 ≈ 0.421.
4. Increase n until \`p_collision(n, 10**6)\` reaches 0.5. At n = 1,177 the probability is 0.49960; at n = 1,178 it is 0.50019. The answer is **1,178**, close to the rule of thumb n ≈ √(2 log 2) × √m ≈ 1.177 × 1,000, where log is the natural logarithm.`,
          keyTerms: [
            {
              term: "Sampling without replacement",
              definition: "Choosing items so that each item can be picked at most once.",
            },
            {
              term: "Hypergeometric count",
              definition: "C(K, j) × C(N − K, n − j): the number of size-n samples with exactly j special items from N items of which K are special.",
            },
            {
              term: "Uniform hashing",
              definition: "The model in which each key lands in one of m buckets uniformly at random, independently of other keys.",
            },
            {
              term: "Birthday problem",
              definition: "The question of how many people (or keys) are needed before a shared birthday (collision) becomes likely.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "How many keys before a collision is likely?",
            prompt: `Write \`keys_for_collision(m, target)\` that returns the **smallest** number of keys n for which P(at least one collision) is at least \`target\`, when each key is hashed uniformly and independently into \`m\` buckets. You can assume 1 ≤ m ≤ 1,000,000 and 0.001 ≤ target ≤ 0.999.

Use the exact product from the lesson, not the e^(−n(n−1)/(2m)) estimate: the estimate can be off by one key. Floating-point rounding can leave a probability just below a target it equals, so compare with a small tolerance such as \`target - 1e-12\`. For 365 birthdays and a target of 0.5 the answer is 23.`,
            starter: `def keys_for_collision(m, target):
    # Smallest n with P(at least one collision) >= target
    return m
`,
            solution: `def keys_for_collision(m, target):
    n = 1
    p_none = 1.0          # one key cannot collide
    while 1 - p_none < target - 1e-12:
        p_none *= (m - n) / m
        n += 1
    return n
`,
            tests: [
              {
                name: "365 birthdays, target 0.5",
                check: "keys_for_collision(365, 0.5) == 23",
              },
              {
                name: "365 birthdays, target 0.99",
                check: "keys_for_collision(365, 0.99) == 57",
              },
              {
                name: "1,000 buckets, target 0.5",
                check: "keys_for_collision(1000, 0.5) == 38",
              },
              {
                name: "50,000 buckets, target 0.5",
                check: "keys_for_collision(50000, 0.5) == 264",
              },
              {
                name: "a target met exactly: 2 keys in 10 buckets collide with probability 0.1",
                check: "keys_for_collision(10, 0.1) == 2",
              },
              {
                name: "with one bucket, two keys always collide",
                check: "keys_for_collision(1, 0.999) == 2",
              },
            ],
            hints: [
              "Start with n = 1 and P(no collision) = 1, then add keys one at a time.",
              "When n keys are already placed without a collision, the next key avoids them all with probability (m − n)/m.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A service stores 30 session tokens in a table with 1,000 buckets. Assume uniform hashing.",
              prompt: "About how likely is it that at least two tokens share a bucket?",
              options: ["About 0.03", "About 0.44", "About 0.36", "About 0.71"],
              answer: 2,
              feedback: [
                "That is 30/1,000, which treats collisions as if they grew in proportion to n instead of with the number of pairs.",
                "That is C(30, 2)/1,000 = 0.435, which adds the pair probabilities and double counts overlapping collisions.",
                "Correct: 1 − Π (1 − i/1,000) for i = 0 to 29 is about 0.356.",
                "That is the answer for 30 people and 365 birthdays, not 1,000 buckets.",
              ],
              explain: "P(collision) = 1 − Π_{i=0}^{29} (1 − i/1,000) ≈ 0.356. The quick estimate 1 − e^(−435/1,000) ≈ 0.353 agrees.",
            },
            {
              type: "single",
              prompt: "A tester picks 3 of 20 chips, 4 of which are faulty, without replacement. Which expression gives P(exactly 2 faulty)?",
              options: [
                "C(4, 2) × C(16, 1) / 20³",
                "C(4, 2) × C(16, 1) / C(20, 3)",
                "4 × 3 × 16 / C(20, 3)",
                "C(4, 2) / C(20, 3)",
              ],
              answer: 1,
              feedback: [
                "The denominator 20³ counts ordered draws with replacement, which does not match an unordered numerator without replacement.",
                "Correct: choose 2 of the 4 faulty chips and 1 of the 16 good ones, out of all unordered 3-chip subsets.",
                "The numerator 4 × 3 × 16 counts ordered draws (and only one order), while the denominator counts unordered subsets.",
                "This forgets to choose the third chip from the 16 good ones.",
              ],
              explain: "Count unordered subsets in both places: C(4, 2) × C(16, 1) = 96 favourable subsets out of C(20, 3) = 1,140, so P = 96/1,140 = 8/95 ≈ 0.084.",
            },
            {
              type: "fill",
              prompt: "A 3-digit code has each digit chosen uniformly from 0–9, independently. P(all three digits are different) = ____ (exact decimal or fraction).",
              accept: ["0.72", ".72", "18/25", "0.720", "72/100"],
              explain: "There are 10³ = 1,000 equally likely codes and 10 × 9 × 8 = 720 with distinct digits, so the probability is 720/1,000 = 0.72.",
            },
          ],
          takeaways: [
            "Count the numerator and denominator in the same way: both ordered or both unordered.",
            "Sampling without replacement from two kinds of item gives the hypergeometric count C(K, j) × C(N − K, n − j) / C(N, n).",
            "Collisions among n uniformly hashed keys become likely once n is around √m, because the number of pairs grows like n².",
          ],
        },
        {
          id: "conditional-probability-independence",
          title: "Conditional probability and independence",
          objectives: [
            "Compute P(A ∣ B) from a definition, a table or a restricted sample space",
            "Use the multiplication rule for sequential experiments",
            "Test events for independence and distinguish independence from disjointness and from pairwise independence",
            "Compute the reliability of series and parallel systems under independence",
          ],
          body: `**Builds on:** events, the axioms and counting with equally likely outcomes from *Sample spaces, events and axioms* and *Counting-based probability*.

Once you know a request missed the cache, the chance that it is slow goes up. Conditional probability makes that update precise; independence is the case where information changes nothing.

## Conditional probability

For events A and B with P(B) > 0, the **conditional probability of A given B** is

\`\`\`text
P(A ∣ B) = P(A ∩ B) / P(B)
\`\`\`

Restrict attention to B, then ask what fraction of its probability also lies in A. With equally likely outcomes this is |A ∩ B| / |B|.

Here is a summary of 1,000 logged requests:

| | Slow | Fast | Total |
|---|---|---|---|
| Cache hit | 14 | 686 | 700 |
| Cache miss | 60 | 240 | 300 |
| Total | 74 | 926 | 1,000 |

If you pick a logged request at random, P(slow ∣ miss) = 60/300 = 0.2, while P(slow ∣ hit) = 14/700 = 0.02. A miss makes slowness ten times more likely. Now reverse the question: P(miss ∣ slow) = 60/74 ≈ 0.811. These answer different questions and have different values; confusing them is the most common error in probability.

## The multiplication rule

Rearranging the definition gives the **multiplication rule**:

\`\`\`text
P(A ∩ B) = P(B) × P(A ∣ B) = P(A) × P(B ∣ A)
\`\`\`

It suits sequential experiments. Draw two cards without replacement. P(first is an ace) = 4/52. Given that, 3 aces remain among 51 cards, so P(second is an ace ∣ first is an ace) = 3/51. Then P(both aces) = 4/52 × 3/51 = 1/221. The rule extends to chains: P(A ∩ B ∩ C) = P(A) × P(B ∣ A) × P(C ∣ A ∩ B).

## Independence

Events A and B are **independent** when

\`\`\`text
P(A ∩ B) = P(A) × P(B)
\`\`\`

If P(B) > 0, this is the same as P(A ∣ B) = P(A): learning B does not change the probability of A. The product form is symmetric and works even when a probability is 0.

Independence is a property of the probabilities, not of the physical story. With one fair die, "the roll is at most 4" and "the roll is even" are independent: P(both) = P({2, 4}) = 1/3, and P(at most 4) × P(even) = 2/3 × 1/2 = 1/3.

**Disjoint is not independent.** If A and B are disjoint with positive probabilities, P(A ∩ B) = 0 but P(A) × P(B) > 0, so they are *dependent*: knowing A happened tells you B did not.

**Several events.** Events A₁, …, Aₙ are **mutually independent** when the product rule holds for every sub-collection, not just every pair. Flip two fair coins and let A = "first is heads", B = "second is heads", C = "the coins match". Each pair is independent (1/4 = 1/2 × 1/2), yet P(A ∩ B ∩ C) = P(HH) = 1/4, not 1/8: any two of the events determine the third.

## Reliability of systems

Suppose components fail independently and component i is up with probability pᵢ.

- **Series** (every component is needed, like a chain of microservices): P(system up) = p₁ × p₂ × … × pₙ.
- **Parallel** (any one component is enough, like replicas behind a load balancer): the system is down only if all are down, so P(system up) = 1 − (1 − p₁)(1 − p₂)…(1 − pₙ).

Two servers that are each up 99% of the time give 0.99² = 0.9801 in series but 1 − 0.01² = 0.9999 in parallel. Independence is doing heavy lifting: replicas in one rack share power, so their failures are positively dependent and real availability is lower.

## Worked example

Roll two fair dice. Let T = "the first die shows 3" and E = "the sum is 8". Find P(E ∣ T) and P(T ∣ E), and decide whether T and E are independent.

1. **P(E ∣ T).** Given T, the outcomes are (3, 1), …, (3, 6), six equally likely pairs. Only (3, 5) has sum 8. So P(E ∣ T) = 1/6.
2. **P(T ∣ E).** Given E, the outcomes are (2, 6), (3, 5), (4, 4), (5, 3) and (6, 2). One of the five starts with 3. So P(T ∣ E) = 1/5.
3. **Independence.** P(T ∩ E) = 1/36 = 6/216, but P(T) × P(E) = 1/6 × 5/36 = 5/216. These differ, so T and E are dependent.

## In code

Conditioning is filtering the sample space and counting again.

\`\`\`python
from itertools import product
from fractions import Fraction

omega = list(product(range(1, 7), repeat=2))

def p(event, given=lambda o: True):
    space = [o for o in omega if given(o)]
    return Fraction(sum(1 for o in space if event(o)), len(space))

first_is_3 = lambda o: o[0] == 3
sum_is_8 = lambda o: o[0] + o[1] == 8
print(p(sum_is_8, given=first_is_3), p(first_is_3, given=sum_is_8))
print(p(lambda o: first_is_3(o) and sum_is_8(o)) == p(first_is_3) * p(sum_is_8))
\`\`\`

\`\`\`text
1/6 1/5
False
\`\`\`

A NumPy simulation of two replicas shows the parallel formula at work.

\`\`\`python
import numpy as np

rng = np.random.default_rng(3)
up = rng.random((500_000, 2)) < 0.99
print(f"series   {up.all(axis=1).mean():.4f}  (exact 0.9801)")
print(f"parallel {up.any(axis=1).mean():.5f} (exact 0.9999)")
\`\`\`

\`\`\`text
series   0.9800  (exact 0.9801)
parallel 0.99990 (exact 0.9999)
\`\`\`

## Common mistakes

- **Swapping the condition.** P(slow ∣ miss) = 0.2 but P(miss ∣ slow) ≈ 0.811. Always say aloud which event you are told has happened.
- **Calling disjoint events independent.** Disjoint events with positive probabilities are dependent.
- **Checking only pairs.** Pairwise independence does not imply mutual independence, as the coin example shows.

## Practice problems

1. Two cards are drawn without replacement from a standard deck. What is P(both are aces)?
2. Two dice are rolled. Are "the first die is even" and "the sum is 7" independent? Show the calculation.
3. A service runs 3 replicas, each up with probability 0.95, independently. It works if at least one replica is up. Find P(service up).
4. In the request table, find P(slow) and check that P(slow) = P(slow ∣ hit) × P(hit) + P(slow ∣ miss) × P(miss).

## Solutions

1. P = 4/52 × 3/51 = 12/2,652 = 1/221 ≈ 0.00452.
2. P(first even) = 1/2 and P(sum 7) = 6/36 = 1/6. The intersection is {(2, 5), (4, 3), (6, 1)}, so P = 3/36 = 1/12 = 1/2 × 1/6. They are independent.
3. P(all down) = 0.05³ = 0.000125, so P(up) = 1 − 0.000125 = 0.999875.
4. P(slow) = 74/1,000 = 0.074. The right side is 0.02 × 0.7 + 0.2 × 0.3 = 0.014 + 0.06 = 0.074. They agree. This identity, the law of total probability, is the starting point of the next lesson.`,
          keyTerms: [
            {
              term: "Conditional probability",
              definition: "P(A ∣ B) = P(A ∩ B)/P(B), defined when P(B) > 0.",
            },
            {
              term: "Multiplication rule",
              definition: "P(A ∩ B) = P(B) × P(A ∣ B).",
            },
            {
              term: "Independent events",
              definition: "Events with P(A ∩ B) = P(A) × P(B).",
            },
            {
              term: "Mutual independence",
              definition: "The product rule holds for every sub-collection of the events, not just every pair.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Independent or not?",
            prompt: "For each pair of events, decide whether the events are independent. Two dice are fair and rolled together; one die means a single fair die; coins are fair. Check P(both) against the product of the two probabilities.",
            categories: ["Independent", "Not independent"],
            items: [
              {
                text: "Two dice: the first die is even; the sum is 7",
                category: "Independent",
              },
              {
                text: "Two dice: the first die is even; the sum is 8",
                category: "Not independent",
              },
              {
                text: "One die: the roll is at most 4; the roll is even",
                category: "Independent",
              },
              {
                text: "One die: the roll is even; the roll is odd",
                category: "Not independent",
              },
              {
                text: "Two coins: the first coin is heads; the two coins match",
                category: "Independent",
              },
              {
                text: "Two cards without replacement: the first is an ace; the second is an ace",
                category: "Not independent",
              },
              {
                text: "Two dice: the first die shows 1; the sum is 7",
                category: "Independent",
              },
            ],
            explain: "Independent pairs satisfy P(both) = product: 3/36 = 1/2 × 1/6; 1/3 = 2/3 × 1/2; 1/4 = 1/2 × 1/2; 1/36 = 1/6 × 1/6. The others fail: first even and sum 8 gives 3/36 but 1/2 × 5/36 = 5/72; even and odd are disjoint (0 versus 1/4); two aces gives 1/221 but (1/13)² = 1/169.",
          },
          check: [
            {
              type: "single",
              prompt: "Using the table of 1,000 requests in the lesson (74 slow requests, 60 of them cache misses, 300 misses in all), what is P(miss ∣ slow)?",
              options: ["60/300", "60/74", "300/1,000", "60/1,000"],
              answer: 1,
              feedback: [
                "That is P(slow ∣ miss): you divided by the misses instead of the slow requests.",
                "Correct: among the 74 slow requests, 60 were misses.",
                "That is the unconditional P(miss), which ignores the information that the request was slow.",
                "That is P(miss ∩ slow), the joint probability, not the conditional one.",
              ],
              explain: "Conditioning on \"slow\" restricts attention to the 74 slow requests; 60 of them are misses, so P(miss ∣ slow) = 60/74 ≈ 0.811.",
            },
            {
              type: "scenario",
              scenario: "Two replicas are each up 99% of the time. An engineer reports parallel availability 1 − 0.01² = 0.9999. Both replicas sit in the same rack and share a power supply.",
              prompt: "What is the most reasonable conclusion about the true availability?",
              options: ["It is lower than 0.9999", "It is higher than 0.9999", "It equals 0.9999 exactly", "It equals 0.9801"],
              answer: 0,
              feedback: [
                "Correct: a shared power supply makes failures positively dependent, so both replicas are down together more often than independence predicts.",
                "Shared causes make joint failures more likely, not less, so availability drops.",
                "0.9999 assumes the replicas fail independently, which the shared power supply contradicts.",
                "0.9801 is the series availability, where both replicas are needed; here one is enough.",
              ],
              explain: "The formula 1 − (1 − p)² assumes independent failures. A shared power supply raises the probability that both fail together, so the real availability is below 0.9999.",
            },
            {
              type: "fill",
              prompt: "Events E and F are independent with P(E) = 0.3 and P(F) = 0.5. P(E ∩ F) = ____ (exact decimal).",
              accept: ["0.15", ".15", "3/20", "0.150"],
              explain: "For independent events P(E ∩ F) = P(E) × P(F) = 0.3 × 0.5 = 0.15.",
            },
          ],
          takeaways: [
            "P(A ∣ B) = P(A ∩ B)/P(B); P(A ∣ B) and P(B ∣ A) answer different questions and usually differ.",
            "Independence means P(A ∩ B) = P(A) × P(B). Disjoint events with positive probability are dependent.",
            "Series systems multiply availabilities; parallel systems multiply unavailabilities, but only if failures are independent.",
          ],
        },
        {
          id: "bayes-theorem-naive-bayes",
          title: "Bayes' theorem and naive Bayes",
          objectives: [
            "Prove the law of total probability and Bayes' theorem from the axioms",
            "Compute posterior probabilities and explain the effect of a small prior",
            "Build a naive Bayes spam classifier with add-one smoothing and explain why log-probabilities are used",
          ],
          body: `**Builds on:** conditional probability, the multiplication rule and independence from *Conditional probability and independence*; partitions of a set from [Discrete Mathematics](#/course/discrete-mathematics). For an intuitive introduction to base rates, see the lesson on base rates in [Introduction to AI](#/course/intro-to-ai).

A detector's documentation tells you P(alert ∣ attack), but the on-call engineer needs P(attack ∣ alert). Bayes' theorem converts one into the other. You will derive it from the axioms, then build a spam filter with it.

## The law of total probability

Events B₁, …, Bₙ form a **partition** of Ω if they are pairwise disjoint and their union is Ω, like "spam" and "not spam".

**Theorem (law of total probability).** If B₁, …, Bₙ partition Ω and each P(Bᵢ) > 0, then for any event A

\`\`\`text
P(A) = P(A ∣ B₁)P(B₁) + P(A ∣ B₂)P(B₂) + … + P(A ∣ Bₙ)P(Bₙ)
\`\`\`

**Proof.** Because the Bᵢ cover Ω, A = (A ∩ B₁) ∪ … ∪ (A ∩ Bₙ). These pieces are pairwise disjoint because the Bᵢ are. Additivity gives P(A) = Σᵢ P(A ∩ Bᵢ), and the multiplication rule rewrites each term as P(A ∣ Bᵢ)P(Bᵢ). ∎

## Bayes' theorem

**Theorem (Bayes).** With the same partition and P(A) > 0,

\`\`\`text
P(Bⱼ ∣ A) = P(A ∣ Bⱼ) P(Bⱼ) / Σᵢ P(A ∣ Bᵢ) P(Bᵢ)
\`\`\`

**Proof.** By the definition of conditional probability and the multiplication rule, P(Bⱼ ∣ A) = P(A ∩ Bⱼ)/P(A) = P(A ∣ Bⱼ)P(Bⱼ)/P(A). Replace P(A) using the law of total probability. ∎

The pieces have names. P(Bⱼ) is the **prior**: what you believed before seeing A. P(A ∣ Bⱼ) is the **likelihood**: how well hypothesis Bⱼ predicts the evidence. P(Bⱼ ∣ A) is the **posterior**. The denominator is the same for every j, so the posterior is proportional to likelihood × prior; the denominator only rescales the numbers to sum to 1.

**A rare event.** An intrusion detector fires on 99% of attacks and on 2% of normal sessions. Attacks are 0.1% of sessions. Then

\`\`\`text
P(attack ∣ alert) = 0.99 × 0.001 / (0.99 × 0.001 + 0.02 × 0.999)
                  = 0.00099 / 0.02097 ≈ 0.047
\`\`\`

Fewer than 5% of alerts are real attacks: attacks are so rare that false alarms from the huge normal population swamp the true ones.

## Naive Bayes classification

A spam filter must compute P(spam ∣ w₁, …, wₖ) for a message with words w₁, …, wₖ. By Bayes, this is proportional to P(spam) × P(w₁, …, wₖ ∣ spam). The joint probability of a whole word sequence is impossible to estimate from a realistic amount of data, so **naive Bayes** makes a bold assumption: **given the class, the words are independent**. Then

\`\`\`text
P(spam ∣ w₁, …, wₖ) ∝ P(spam) × P(w₁ ∣ spam) × P(w₂ ∣ spam) × … × P(wₖ ∣ spam)
\`\`\`

and the same for ham (legitimate mail). Normalise the two scores so they add to 1.

The assumption is false ("free" and "prize" co-occur far more than independence predicts), yet the classifier often works, because it only needs the *larger* score to belong to the right class.

Two practical details matter.

- **Smoothing.** If a word never appeared in training spam, its estimated P(word ∣ spam) is 0 and one word vetoes the whole product. **Add-one (Laplace) smoothing** estimates P(w ∣ c) = (count of w in class c + 1) / (total words in c + |V|), where V is the vocabulary.
- **Logarithms.** A product of hundreds of small numbers underflows to 0.0 in floating point. Add log-probabilities instead; the larger sum still wins. In this course, log means the natural logarithm.

## Worked example

Training data: three spam messages ("win cash now", "free cash offer", "win a free prize now") and four ham messages ("meeting at noon", "free lunch at noon", "project meeting notes now", "lunch with the project team"). Classify "free cash now".

1. **Priors.** P(spam) = 3/7 and P(ham) = 4/7.
2. **Counts.** Spam has 11 words in total, ham has 16, and the vocabulary has |V| = 16 distinct words. The smoothed denominators are 11 + 16 = 27 and 16 + 16 = 32.
3. **Spam likelihoods.** "free", "cash" and "now" each appear twice in spam, so each gets (2 + 1)/27 = 1/9. Score: 3/7 × (1/9)³ = 1/1,701.
4. **Ham likelihoods.** "free" once: 2/32. "cash" never: 1/32. "now" once: 2/32. Score: 4/7 × (2 × 1 × 2)/32³ = 1/14,336.
5. **Normalise.** P(spam ∣ message) = (1/1,701) / (1/1,701 + 1/14,336) = 2,048/2,291 ≈ 0.894. Classify as spam.

## In code

\`\`\`python
from collections import Counter
from fractions import Fraction

spam = ["win cash now", "free cash offer", "win a free prize now"]
ham = ["meeting at noon", "free lunch at noon",
       "project meeting notes now", "lunch with the project team"]

def word_counts(messages):
    counts = Counter()
    for m in messages:
        counts.update(m.split())
    return counts

cs, ch = word_counts(spam), word_counts(ham)
vocab = set(cs) | set(ch)

def p_spam(message):
    s = Fraction(len(spam), len(spam) + len(ham))
    h = 1 - s
    for w in message.split():
        if w not in vocab:
            continue          # unknown words carry no evidence here
        s *= Fraction(cs[w] + 1, sum(cs.values()) + len(vocab))
        h *= Fraction(ch[w] + 1, sum(ch.values()) + len(vocab))
    return s / (s + h)

for msg in ["free cash now", "free lunch", "win"]:
    print(f"{msg:14} {str(p_spam(msg)):10} {float(p_spam(msg)):.3f}")
\`\`\`

\`\`\`text
free cash now  2048/2291  0.894
free lunch     128/371    0.345
win            8/11       0.727
\`\`\`

Adding logs avoids the underflow. You will build a log-space classifier in the exercise.

\`\`\`python
import math

p_tiny = 1e-5
print(p_tiny ** 80)                 # underflows to zero
print(80 * math.log(p_tiny))        # the log-score is fine
\`\`\`

\`\`\`text
0.0
-921.0340371976183
\`\`\`

## Common mistakes

- **Ignoring the prior.** P(alert ∣ attack) = 0.99 does not make P(attack ∣ alert) high. The base rate of 0.1% drags it down to about 0.047.
- **Forgetting the denominator.** Likelihood × prior is not yet a probability. Divide by the sum over all classes.
- **Zero counts without smoothing.** One unseen word sets a class score to exactly 0, whatever the other words say.
- **Trusting naive Bayes probabilities.** They are often overconfident, close to 0 or 1. Use them for ranking and decisions.

## Practice problems

1. 40% of incoming mail is spam. The word "free" appears in 30% of spam and 2% of ham. Find P(spam ∣ "free").
2. A disk model is used by three suppliers: 50% from supplier X (failure rate 1%), 30% from Y (2%) and 20% from Z (5%). What fraction of all disks fail?
3. In problem 2, a disk fails. What is the probability it came from supplier Z?
4. Using the worked-example training data, compute P(spam ∣ "win").

## Solutions

1. Numerator: 0.3 × 0.4 = 0.12. Denominator: 0.12 + 0.02 × 0.6 = 0.132. P = 0.12/0.132 = 10/11 ≈ 0.909.
2. Total probability: 0.01 × 0.5 + 0.02 × 0.3 + 0.05 × 0.2 = 0.005 + 0.006 + 0.010 = 0.021.
3. Bayes: 0.010/0.021 = 10/21 ≈ 0.476. Z supplies only 20% of disks but nearly half of the failures.
4. "win" appears twice in spam and never in ham. Spam: 3/7 × 3/27 = 1/21. Ham: 4/7 × 1/32 = 1/56. P(spam ∣ "win") = (1/21)/(1/21 + 1/56) = 8/11 ≈ 0.727.`,
          keyTerms: [
            {
              term: "Partition",
              definition: "Pairwise disjoint events whose union is the whole sample space.",
            },
            {
              term: "Prior and posterior",
              definition: "The probability of a hypothesis before and after seeing the evidence.",
            },
            {
              term: "Likelihood",
              definition: "P(evidence ∣ hypothesis): how well a hypothesis predicts what was observed.",
            },
            {
              term: "Laplace smoothing",
              definition: "Adding 1 to every count so that no estimated probability is exactly 0.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A naive Bayes ticket sorter in log space",
            prompt: `The lesson classified two kinds of message by multiplying probabilities. Here you sort support tickets into **three** classes and add logs instead, so long tickets do not underflow. The starter holds the training data: a dictionary from each class to its messages.

1. Write \`log_scores(message)\` that returns a dictionary mapping each class c to its log-score:
   - start from log P(c), where P(c) = (number of messages in c) / (number of messages in all classes);
   - for each word w of the message that is in the vocabulary, add the log of (count of w in c + 1) / (total words in c + |V|). A word that appears twice in the message counts twice;
   - skip words that are not in the vocabulary V, the set of distinct words in **all** training messages.
2. Write \`classify(message)\` that returns the class with the largest log-score.

Words are separated by spaces. Use the natural logarithm, \`math.log\`.`,
            starter: `from collections import Counter
from math import log

training = {
    "billing": ["refund my card payment", "card charged twice", "invoice payment failed"],
    "login": ["password reset link failed", "cannot login", "reset my password", "login page failed"],
    "outage": ["site down again", "api down"],
}

def log_scores(message):
    # Return {class: log prior + sum of log smoothed likelihoods}
    return {c: 0.0 for c in training}

def classify(message):
    return "billing"
`,
            solution: `from collections import Counter
from math import log

training = {
    "billing": ["refund my card payment", "card charged twice", "invoice payment failed"],
    "login": ["password reset link failed", "cannot login", "reset my password", "login page failed"],
    "outage": ["site down again", "api down"],
}

def log_scores(message):
    counts = {c: Counter(w for m in msgs for w in m.split()) for c, msgs in training.items()}
    vocab = set().union(*counts.values())
    n_messages = sum(len(msgs) for msgs in training.values())
    scores = {}
    for c, msgs in training.items():
        total = sum(counts[c].values())
        score = log(len(msgs) / n_messages)
        for w in message.split():
            if w in vocab:
                score += log((counts[c][w] + 1) / (total + len(vocab)))
        scores[c] = score
    return scores

def classify(message):
    scores = log_scores(message)
    return max(scores, key=scores.get)
`,
            tests: [
              {
                name: "an unknown word leaves the log prior",
                check: "abs(log_scores('hello')['login'] - (-0.8109302162163288)) < 1e-9 and abs(log_scores('hello')['outage'] - (-1.5040773967762742)) < 1e-9",
              },
              {
                name: "\"payment failed\" scores log(1/392) for billing",
                check: "abs(log_scores('payment failed')['billing'] - (-5.971261839790463)) < 1e-9",
              },
              {
                name: "\"payment failed\" scores log(1/675) for login",
                check: "abs(log_scores('payment failed')['login'] - (-6.51471269087253)) < 1e-9",
              },
              {
                name: "a repeated word counts each time",
                check: "abs(log_scores('reset reset my')['login'] - (-8.12415060330663)) < 1e-9",
              },
              {
                name: "\"api down\" is an outage",
                check: "classify('api down') == 'outage'",
              },
              {
                name: "a ticket of 600 words does not underflow",
                check: "classify('reset ' * 600) == 'login'",
              },
            ],
            hints: [
              "Count the words of each class with a Counter. The vocabulary is the union of the words in all three.",
              "The classes hold 10, 12 and 5 words and the vocabulary has 18, so the smoothed denominators are 28, 30 and 23.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A malware scanner flags 98% of infected files and 1% of clean files. On this network, 0.5% of files are infected.",
              prompt: "A file is flagged. About how likely is it to be infected?",
              options: ["About 98 in 100", "About 1 in 200", "About 1 in 3", "About 99 in 100"],
              answer: 2,
              feedback: [
                "That is P(flag ∣ infected). The question asks for P(infected ∣ flag), which also depends on the base rate.",
                "That is the prior. A flag is evidence, so the probability should rise.",
                "Correct: 0.98 × 0.005 / (0.98 × 0.005 + 0.01 × 0.995) = 0.0049/0.01485 ≈ 0.33, about 1 in 3.",
                "That is P(no flag ∣ clean), which describes clean files, not flagged ones.",
              ],
              explain: "Bayes: P(infected ∣ flag) = 0.0049 / (0.0049 + 0.00995) ≈ 0.330. False alarms from the large clean population make up two thirds of the flags.",
            },
            {
              type: "single",
              prompt: "Why does a practical naive Bayes filter add log-probabilities instead of multiplying probabilities?",
              options: [
                "Logs make the naive independence assumption hold",
                "Products of many small probabilities underflow to 0.0",
                "Logs remove the need for smoothing",
                "Logs turn scores into calibrated probabilities",
              ],
              answer: 1,
              feedback: [
                "The independence assumption is about the data; no change of arithmetic can make it true.",
                "Correct: floating point cannot represent numbers like 10⁻⁴⁰⁰, but their logs are ordinary numbers.",
                "A zero count gives log 0, which is minus infinity, so smoothing is still needed.",
                "Log-scores are not probabilities at all; calibration is a separate question.",
              ],
              explain: "The product of hundreds of small likelihoods underflows to 0.0 in floating point. The logarithm is increasing, so comparing sums of logs gives the same decision without underflow.",
            },
            {
              type: "fill",
              prompt: "40% of batch jobs run on GPU nodes and fail 5% of the time; the other jobs fail 2% of the time. P(a random job fails) = ____ (exact decimal).",
              accept: ["0.032", ".032", "4/125", "3.2%"],
              explain: "Law of total probability: 0.05 × 0.4 + 0.02 × 0.6 = 0.020 + 0.012 = 0.032.",
            },
          ],
          takeaways: [
            "The law of total probability splits P(A) over a partition; Bayes' theorem divides one term by the total.",
            "The posterior is proportional to likelihood × prior; a tiny prior needs overwhelming evidence.",
            "Naive Bayes assumes words are independent given the class, uses smoothing to avoid zero counts and logs to avoid underflow.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "Two fair dice are rolled. P(the sum is 4) = ____ (give a fraction, or a decimal to 3 decimal places).",
            accept: ["1/12", "0.083", ".083", "3/36", "0.0833"],
            explain: "The sum is 4 for (1, 3), (2, 2) and (3, 1): 3 of 36 equally likely ordered pairs, so P = 3/36 = 1/12 ≈ 0.083.",
          },
          {
            type: "single",
            prompt: "Events E and F have P(E) = 0.5, P(F) = 0.4 and P(E ∪ F) = 0.7. What is P(E ∩ F)?",
            options: ["0.9", "0.3", "0.2", "0.1"],
            answer: 2,
            feedback: [
              "0.9 is P(E) + P(F), which counts the overlap twice; it is not the overlap itself.",
              "0.3 is P(E ∪ F) − P(F), which is P(E without F), not the intersection.",
              "Correct: P(E ∩ F) = P(E) + P(F) − P(E ∪ F) = 0.5 + 0.4 − 0.7 = 0.2.",
              "0.1 is P(E) − P(F), which has no meaning here.",
            ],
            explain: "Rearrange inclusion–exclusion: P(E ∩ F) = P(E) + P(F) − P(E ∪ F) = 0.2.",
          },
          {
            type: "scenario",
            scenario: "A fraud model flags 90% of fraudulent payments and 5% of legitimate ones. 1% of payments are fraudulent.",
            prompt: "What fraction of flagged payments are actually fraudulent?",
            options: ["About 0.90", "About 0.15", "About 0.95", "About 0.01"],
            answer: 1,
            feedback: [
              "That is P(flag ∣ fraud), the model's detection rate, not P(fraud ∣ flag).",
              "Correct: 0.009 / (0.009 + 0.0495) ≈ 0.154.",
              "That is P(no flag ∣ legitimate), the specificity, which says nothing directly about flagged payments.",
              "That is the base rate before any evidence; the flag raises it.",
            ],
            explain: "Numerator 0.9 × 0.01 = 0.009; denominator 0.009 + 0.05 × 0.99 = 0.0585. P(fraud ∣ flag) = 0.009/0.0585 ≈ 0.154.",
          },
          {
            type: "multi",
            prompt: "Two fair dice are rolled. Which pairs of events are independent?",
            options: [
              "First die is 6; second die is 6",
              "First die is odd; sum is odd",
              "First die is at most 3; sum is 6",
              "Sum is 2; sum is 12",
              "First die is 6; at least one die is 6",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: 1/36 = 1/6 × 1/6, as expected for separate fair dice.",
              "Correct: P(both) = P(first odd, second even) = 9/36 = 1/4 = 1/2 × 1/2.",
              "Not independent: P(both) = 3/36 = 1/12 but 1/2 × 5/36 = 5/72.",
              "Not independent: these are disjoint, so P(both) = 0 while the product is 1/36 × 1/36 > 0.",
              "Not independent: the first event is contained in the second, so P(both) = 1/6, but the product is 1/6 × 11/36 = 11/216.",
            ],
            explain: "Check P(both) against the product of the probabilities. Two pairs factor exactly. The sum-6 pair does not, disjoint events with positive probabilities are always dependent, and so is an event contained in another whose probability is below 1.",
          },
          {
            type: "order",
            prompt: "Put the steps of classifying a new message with naive Bayes in order.",
            items: [
              "Count how often each word appears in the spam and ham training messages",
              "Estimate the class priors and the smoothed word likelihoods from those counts",
              "For each class, add the log prior and the log likelihoods of the message's words",
              "Convert the two scores into a posterior and pick the class with the larger one",
            ],
            explain: "Training (counting, then estimating priors and smoothed likelihoods) comes before scoring a new message; the scores are compared or normalised last.",
          },
          {
            type: "single",
            prompt: "100 keys are hashed uniformly into 10,000 buckets. About how likely is at least one collision?",
            options: ["About 0.01", "About 0.39", "About 0.50", "About 0.99"],
            answer: 1,
            feedback: [
              "That is n/m = 100/10,000, which ignores that collisions come from pairs of keys.",
              "Correct: 1 − Π (1 − i/10,000) for i = 0 to 99 is about 0.391.",
              "0.5 is reached near 1.18 × √10,000 ≈ 118 keys, not 100.",
              "That would need far more keys; with 100 keys there are only 4,950 pairs.",
            ],
            explain: "The exact product gives 0.391, and the estimate 1 − e^(−4,950/10,000) ≈ 0.390 agrees. Collisions are likely well before the table is full.",
          },
          {
            type: "short",
            prompt: "A naive Bayes spam filter is trained without smoothing. Explain what goes wrong when a new spam message contains a word that never appeared in training spam, and how add-one smoothing fixes it.",
            modelAnswer: "Without smoothing, the estimated P(word ∣ spam) is 0/(total spam words) = 0. Because naive Bayes multiplies the word likelihoods, the whole spam score becomes 0, so the message can never be classified as spam however strongly its other words point that way. Add-one smoothing adds 1 to every word count (and |V| to the denominator), so every vocabulary word has a small positive probability in every class and one unseen word can only lower the score, not veto it.",
            keyPoints: [
              "The unsmoothed likelihood of the unseen word is exactly 0",
              "The product over words then makes the whole class score 0",
              "Add-one smoothing uses (count + 1)/(total + |V|), which is never 0",
              "With smoothing, the other words can still determine the decision",
            ],
          },
        ],
      },
    },
    {
      id: "discrete-random-variables",
      title: "Discrete random variables",
      summary: "Describe numeric outcomes with PMFs and CDFs, compute expectations and variances with linearity and indicators, and use the binomial, geometric and Poisson models.",
      lessons: [
        {
          id: "random-variables-pmfs-cdfs",
          title: "Random variables, PMFs and CDFs",
          objectives: [
            "Define a random variable as a function on the sample space and express statements about it as events",
            "Build the PMF of a discrete random variable by enumeration and check that it sums to 1",
            "Compute interval probabilities from a CDF, taking care with < and ≤",
          ],
          body: `**Builds on:** sample spaces, events and equally likely outcomes from *Sample spaces, events and axioms*; functions from [Discrete Mathematics](#/course/discrete-mathematics).

Events answer yes-or-no questions. Most questions in computing are numeric: how many requests failed, how many probes a lookup needed, how long a job ran. A random variable turns outcomes into numbers so you can ask those questions.

## Random variables

A **random variable** X is a function from the sample space to the real numbers: X: Ω → ℝ. It is neither random nor a variable in the programming sense; the randomness lives in which outcome ω occurs, and X(ω) is a fixed rule applied to it.

Flip a coin three times and let X be the number of heads. Then X(HTH) = 2 and X(TTT) = 0. Roll two dice and let M be the larger face, so M((2, 5)) = 5. Statements about X are events: "X = 2" is shorthand for the event {ω ∈ Ω : X(ω) = 2} = {HHT, HTH, THH}.

A random variable is **discrete** if it takes finitely many values, or countably many such as 0, 1, 2, ….

## The probability mass function

The **probability mass function** (PMF) of a discrete random variable is

\`\`\`text
p(x) = P(X = x)
\`\`\`

For the number of heads in three fair flips, p(0) = 1/8, p(1) = 3/8, p(2) = 3/8 and p(3) = 1/8. Every PMF has two properties, both consequences of the axioms: p(x) ≥ 0, and the values add to 1, because the events "X = x" for different x partition Ω.

## The cumulative distribution function

The **cumulative distribution function** (CDF) is

\`\`\`text
F(x) = P(X ≤ x)
\`\`\`

defined for *every* real x, not just the values X takes. For three flips, F(1) = 1/8 + 3/8 = 1/2, F(1.7) = 1/2 as well, and F(−3) = 0. A discrete CDF is a staircase: flat between the values of X, jumping by p(x) at each value x. Every CDF is non-decreasing, approaches 0 far to the left and 1 far to the right.

The CDF answers interval questions by subtraction. Since the event "X ≤ b" is the disjoint union of "X ≤ a" and "a < X ≤ b" when a < b,

\`\`\`text
P(a < X ≤ b) = F(b) − F(a)
\`\`\`

Watch the inequality signs: with a discrete X, P(X < 3) and P(X ≤ 3) differ by p(3).

## Worked example

Roll two fair dice and let M be the larger of the two faces. Find the PMF and CDF of M, then P(2 < M ≤ 5).

1. **CDF first.** M ≤ k exactly when *both* dice are at most k. That happens in k × k of the 36 ordered pairs, so F(k) = k²/36 for k = 1, …, 6.
2. **PMF by differences.** P(M = k) = F(k) − F(k − 1) = (k² − (k − 1)²)/36 = (2k − 1)/36. So p(1) = 1/36, p(2) = 3/36, …, p(6) = 11/36.
3. **Check.** The numerators 1 + 3 + 5 + 7 + 9 + 11 = 36, so the PMF sums to 1.
4. **Interval.** P(2 < M ≤ 5) = F(5) − F(2) = 25/36 − 4/36 = 21/36 = 7/12.

Computing the CDF first and differencing is a standard trick for maxima. It is also how you analyse "the slowest of k parallel requests", which is the maximum of k response times.

## In code

A PMF is naturally a dictionary from values to probabilities. Build it by applying the random variable to every outcome.

\`\`\`python
from itertools import product
from fractions import Fraction
from collections import defaultdict

pmf = defaultdict(Fraction)
for a, b in product(range(1, 7), repeat=2):
    pmf[max(a, b)] += Fraction(1, 36)

def cdf(pmf, x):
    return sum((p for v, p in pmf.items() if v <= x), Fraction(0))

print(", ".join(f"{k}: {p}" for k, p in sorted(pmf.items())))
print(cdf(pmf, 4), cdf(pmf, 4.5), cdf(pmf, 5) - cdf(pmf, 2))
\`\`\`

\`\`\`text
1: 1/36, 2: 1/12, 3: 5/36, 4: 7/36, 5: 1/4, 6: 11/36
4/9 4/9 7/12
\`\`\`

A text bar chart shows the shape of the PMF of the *sum* of two dice. Each █ stands for 1/36.

\`\`\`python
from itertools import product
from collections import Counter

counts = Counter(a + b for a, b in product(range(1, 7), repeat=2))
for s in range(2, 13):
    print(f"{s:2d} {'█' * counts[s]:<6} {counts[s]}/36")
\`\`\`

\`\`\`text
 2 █      1/36
 3 ██     2/36
 4 ███    3/36
 5 ████   4/36
 6 █████  5/36
 7 ██████ 6/36
 8 █████  5/36
 9 ████   4/36
10 ███    3/36
11 ██     2/36
12 █      1/36
\`\`\`

With NumPy, an empirical PMF is a normalised count from many seeded draws; it should look like the exact one.

\`\`\`python
import numpy as np

rng = np.random.default_rng(5)
m = rng.integers(1, 7, size=(100_000, 2)).max(axis=1)
values, counts = np.unique(m, return_counts=True)
print(" ".join(f"{v}:{c / m.size:.3f}" for v, c in zip(values, counts)))
print(" ".join(f"{k}:{(2 * k - 1) / 36:.3f}" for k in range(1, 7)))
\`\`\`

\`\`\`text
1:0.028 2:0.083 3:0.140 4:0.195 5:0.248 6:0.306
1:0.028 2:0.083 3:0.139 4:0.194 5:0.250 6:0.306
\`\`\`

To see the staircase CDF, run this matplotlib snippet locally. The figure shows a step function rising from 0 to 1, with jumps at 1, …, 6 that get larger to the right, because larger maxima are more likely.

\`\`\`python
import matplotlib.pyplot as plt

ks = range(0, 8)
plt.step(ks, [min(max(k, 0), 6) ** 2 / 36 for k in ks], where="post")
plt.xlabel("x")
plt.ylabel("F(x) = P(M ≤ x)")
plt.savefig("cdf_max_two_dice.png")
\`\`\`

## Common mistakes

- **Treating X as a number.** X is a function; X = 3 is an event that may or may not happen. Write P(X = 3), not "X is 3".
- **Defining the CDF only at the values.** F(x) exists for every real x. Between values it is flat, so F(4.5) = F(4).
- **Mixing up < and ≤.** For a discrete variable, P(X < b) = F(b) − p(b). For intervals, P(a < X ≤ b) = F(b) − F(a), and including the left endpoint adds p(a).
- **A PMF that does not sum to 1.** Always check; it catches most counting mistakes immediately.

## Practice problems

1. For the number of heads X in three fair flips, compute F(1) and P(X ≥ 2).
2. A random variable takes values 1, 2, 3, 4 with P(X = x) = c × x. Find c and P(X ≥ 3).
3. A discrete X has F(1) = 0.2, F(2) = 0.5, F(3) = 0.9 and F(4) = 1, and takes only the values 1 to 4. Find its PMF and P(X > 2).
4. Let N be the smaller face when two fair dice are rolled. Show that P(N ≥ k) = (7 − k)²/36 and find P(N = 1).

## Solutions

1. F(1) = 1/8 + 3/8 = 1/2. P(X ≥ 2) = 1 − F(1) = 1/2.
2. The probabilities must sum to 1: c(1 + 2 + 3 + 4) = 10c = 1, so c = 1/10. P(X ≥ 3) = 3/10 + 4/10 = 7/10.
3. Differences of the CDF: p(1) = 0.2, p(2) = 0.3, p(3) = 0.4, p(4) = 0.1. P(X > 2) = 1 − F(2) = 0.5.
4. N ≥ k exactly when both dice are at least k; each die has 7 − k such faces, so P(N ≥ k) = (7 − k)²/36. Then P(N = 1) = P(N ≥ 1) − P(N ≥ 2) = 36/36 − 25/36 = 11/36.`,
          keyTerms: [
            {
              term: "Random variable",
              definition: "A function X: Ω → ℝ that assigns a number to each outcome.",
            },
            {
              term: "PMF",
              definition: "p(x) = P(X = x) for a discrete random variable.",
            },
            {
              term: "CDF",
              definition: "F(x) = P(X ≤ x), defined for every real x.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "PMF and CDF of the smaller face",
            prompt: `Two fair dice are rolled and N is the **smaller** of the two faces.

1. Write \`pmf_of_min()\` that returns a dictionary mapping each value k = 1, …, 6 to P(N = k) (exact \`Fraction\` values are best).
2. Write \`cdf(pmf, x)\` that returns P(X ≤ x) for **any** PMF dictionary and **any** real number x.`,
            starter: `from fractions import Fraction
from itertools import product

def pmf_of_min():
    # Return {k: P(N = k)} for the smaller face of two fair dice
    return {}

def cdf(pmf, x):
    # Return P(X <= x) for a PMF given as a dict
    return 0
`,
            solution: `from fractions import Fraction
from itertools import product

def pmf_of_min():
    pmf = {}
    for a, b in product(range(1, 7), repeat=2):
        k = min(a, b)
        pmf[k] = pmf.get(k, Fraction(0)) + Fraction(1, 36)
    return pmf

def cdf(pmf, x):
    return sum((p for v, p in pmf.items() if v <= x), Fraction(0))
`,
            tests: [
              {
                name: "P(N = 1) = 11/36",
                check: "abs(pmf_of_min()[1] - 11/36) < 1e-12",
              },
              {
                name: "P(N = 6) = 1/36",
                check: "abs(pmf_of_min()[6] - 1/36) < 1e-12",
              },
              {
                name: "the PMF sums to 1",
                check: "abs(sum(pmf_of_min().values()) - 1) < 1e-12",
              },
              {
                name: "F(2) = 20/36",
                check: "abs(cdf(pmf_of_min(), 2) - 20/36) < 1e-12",
              },
              {
                name: "the CDF is flat between values",
                check: "abs(cdf(pmf_of_min(), 2.5) - 20/36) < 1e-12",
              },
              {
                name: "the CDF works for any PMF",
                check: "abs(cdf({1: 0.25, 3: 0.75}, 2) - 0.25) < 1e-12 and cdf({1: 0.25, 3: 0.75}, 0) == 0",
              },
            ],
            hints: [
              "Loop over product(range(1, 7), repeat=2) and add Fraction(1, 36) to the entry for min(a, b).",
              "For the CDF, add up p for every value v with v <= x.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "X is the number of heads in three fair coin flips. What is F(2.5) = P(X ≤ 2.5)?",
              options: ["3/8", "1/2", "7/8", "1"],
              answer: 2,
              feedback: [
                "3/8 is P(X = 2) alone; the CDF adds every value up to 2.5.",
                "1/2 is F(1), which stops one value too early.",
                "Correct: P(X ≤ 2.5) = P(X ≤ 2) = 1/8 + 3/8 + 3/8 = 7/8.",
                "That would include X = 3, which is larger than 2.5.",
              ],
              explain: "The CDF is defined for every real number; between the values 2 and 3 it stays at F(2) = 7/8.",
            },
            {
              type: "fill",
              prompt: "A discrete random variable has F(2) = 0.35 and F(5) = 0.8. P(2 < X ≤ 5) = ____ (exact decimal).",
              accept: ["0.45", ".45", "9/20", "0.450"],
              explain: "P(2 < X ≤ 5) = F(5) − F(2) = 0.8 − 0.35 = 0.45.",
            },
            {
              type: "multi",
              prompt: "Which statements are true for the CDF F of every random variable X?",
              options: [
                "F is non-decreasing",
                "P(X < b) = F(b) for every real number b",
                "F(x) = P(X = x)",
                "F(x) can exceed 1 when x is large",
                "P(a < X ≤ b) = F(b) − F(a) whenever a < b",
              ],
              answers: [0, 4],
              feedback: [
                "Correct: as x grows, the event X ≤ x can only gain outcomes.",
                "Not in general: the CDF uses ≤, not <. For a discrete X, the two sides differ by P(X = b).",
                "That is the PMF. The CDF accumulates probability up to x.",
                "F(x) is a probability, so it is at most 1; it approaches 1 as x grows.",
                "Correct: the event X ≤ b splits into X ≤ a and a < X ≤ b, which are disjoint.",
              ],
              explain: "A CDF is a non-decreasing function on all of ℝ with values in [0, 1], and interval probabilities are differences of CDF values. Because the CDF uses ≤, it includes the probability of the endpoint itself.",
            },
          ],
          takeaways: [
            "A random variable is a function on Ω; statements like X = 3 are events.",
            "A PMF is non-negative and sums to 1; a CDF is a non-decreasing staircase defined for every real x.",
            "P(a < X ≤ b) = F(b) − F(a). For maxima, find the CDF first and difference it to get the PMF.",
          ],
        },
        {
          id: "expectation-linearity-indicators",
          title: "Expectation, linearity and indicators",
          objectives: [
            "Compute expectations from a PMF and explain why E[g(X)] usually differs from g(E[X])",
            "Prove linearity of expectation and apply it without assuming independence",
            "Use indicator variables to find expected counts of collisions, empty buckets and quicksort comparisons",
          ],
          body: `**Builds on:** random variables and PMFs from *Random variables, PMFs and CDFs*; summation notation and C(n, 2) from [Discrete Mathematics](#/course/discrete-mathematics); helpful but not required, quicksort from [Algorithms and Data Structures](#/course/algorithms-data-structures), which the worked example recaps.

How many comparisons does randomised quicksort make? How many hash collisions should you expect? Questions like these ask for an average over the randomness. Expectation is that average, and one theorem about it, linearity, turns hard problems into easy ones.

## Expectation

The **expectation** (or expected value, or mean) of a discrete random variable X is

\`\`\`text
E[X] = Σₓ x × P(X = x)
\`\`\`

the probability-weighted average of its values. For a fair die, E[X] = (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5. The expected value need not be a possible value; it is the long-run average you would see over many repetitions, as the law of large numbers will make precise.

There is an equivalent way to write it on a finite sample space: E[X] = Σ_ω X(ω) P({ω}), summing over outcomes instead of values. Grouping the outcomes with the same value of X turns this back into the first formula.

## Linearity of expectation

**Theorem.** For any random variables X and Y on the same sample space and any constants a and b,

\`\`\`text
E[X + Y] = E[X] + E[Y]        E[aX + b] = a E[X] + b
\`\`\`

**Proof** (finite Ω). Using the outcome form,

\`\`\`text
E[X + Y] = Σ_ω (X(ω) + Y(ω)) P({ω}) = Σ_ω X(ω) P({ω}) + Σ_ω Y(ω) P({ω}) = E[X] + E[Y]
\`\`\`

and E[aX + b] = Σ_ω (aX(ω) + b) P({ω}) = a E[X] + b × Σ_ω P({ω}) = a E[X] + b, since the probabilities sum to 1. ∎

The proof never mentions independence. **Linearity holds for dependent variables too**, which is what makes it so powerful. By induction it extends to any finite sum. For two dice, E[sum] = 3.5 + 3.5 = 7 with no need for the PMF of the sum.

Linearity does *not* say E[g(X)] = g(E[X]) for non-linear g. For a die, E[X²] = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6 ≈ 15.17, not 3.5² = 12.25.

## Indicator variables

The **indicator** of an event A is the random variable I_A that equals 1 if A happens and 0 otherwise. Its expectation is

\`\`\`text
E[I_A] = 1 × P(A) + 0 × P(Aᶜ) = P(A)
\`\`\`

The **indicator method**: write a count as a sum of indicators, one per thing that might happen, then apply linearity. You never need the distribution of the count.

**Hash collisions.** Hash n keys uniformly into m buckets and let C be the number of colliding pairs. For each of the C(n, 2) pairs, let I be the indicator that the pair lands in the same bucket; P = 1/m. So E[C] = C(n, 2)/m. With 100 keys and 1,000 buckets, E[C] = 4,950/1,000 = 4.95 colliding pairs, even though the table is only 10% full.

## Worked example

Randomised quicksort sorts n distinct values by picking a pivot uniformly at random, comparing every other element of the subarray with it, and recursing on both sides. Find the expected number of comparisons for n = 4.

1. **Name the elements by rank.** Let z₁ < z₂ < … < zₙ be the values in sorted order. Every comparison is between a pivot and another element, and two elements are compared at most once (after a partition the pivot is never compared again).
2. **Indicators.** For i < j let Xᵢⱼ indicate that zᵢ and zⱼ are compared. Total comparisons C = Σ_{i<j} Xᵢⱼ.
3. **When are zᵢ and zⱼ compared?** Look at the block zᵢ, zᵢ₊₁, …, zⱼ, which has j − i + 1 elements. They stay in the same subarray until some element of the block is chosen as a pivot. If that first pivot is zᵢ or zⱼ, the two are compared; if it is strictly between them, they are split apart and never compared. Each element of the block is equally likely to be first, so P(Xᵢⱼ = 1) = 2/(j − i + 1).
4. **Linearity.** E[C] = Σ_{i<j} 2/(j − i + 1). For n = 4 there are 3 pairs at distance 1 (each 2/2), 2 at distance 2 (each 2/3) and 1 at distance 3 (2/4): E[C] = 3 + 4/3 + 1/2 = 29/6 ≈ 4.83.

The same sum gives E[C] = 2(n + 1)Hₙ − 4n, where Hₙ = 1 + 1/2 + … + 1/n. Since Hₙ grows like log n (natural log), the expected number of comparisons is Θ(n log n) for *every* input order: the randomness is in the algorithm, not the data.

## In code

\`\`\`python
from fractions import Fraction

def expected_comparisons(n):
    return sum(Fraction(2, j - i + 1) for i in range(1, n + 1) for j in range(i + 1, n + 1))

for n in (4, 10, 100):
    print(n, float(expected_comparisons(n)))
\`\`\`

\`\`\`text
4 4.833333333333333
10 24.437301587301587
100 647.8502585632033
\`\`\`

A seeded simulation of quicksort agrees with the formula.

\`\`\`python
import random

def quicksort_comparisons(values, rng):
    if len(values) <= 1:
        return 0
    pivot = rng.choice(values)
    smaller = [v for v in values if v < pivot]
    larger = [v for v in values if v > pivot]
    return len(values) - 1 + quicksort_comparisons(smaller, rng) + quicksort_comparisons(larger, rng)

rng = random.Random(42)
runs = [quicksort_comparisons(list(range(100)), rng) for _ in range(2000)]
print(f"mean over 2000 runs: {sum(runs) / len(runs):.1f}")
\`\`\`

\`\`\`text
mean over 2000 runs: 648.4
\`\`\`

## Common mistakes

- **Thinking linearity needs independence.** The colliding-pair indicators are dependent, and linearity still applies.
- **Pushing E inside a non-linear function.** E[X²] ≠ (E[X])² and E[1/X] ≠ 1/E[X] in general.
- **Expecting the expected value.** E[C] = 4.95 colliding pairs does not mean you will see about 5 every time; the next lesson measures the spread.
- **Counting comparisons twice.** Pairs are unordered; summing over i < j counts each once.

## Practice problems

1. A fair die is rolled 10 times. What is the expected total?
2. Ten keys are hashed uniformly into 10 buckets. What is the expected number of empty buckets? (Use an indicator per bucket.)
3. A random permutation of n items is chosen uniformly. What is the expected number of items that stay in their original position?
4. Use the indicator sum to compute the expected number of quicksort comparisons for n = 3, and check it against 2(n + 1)Hₙ − 4n.

## Solutions

1. By linearity, 10 × 3.5 = 35.
2. A given bucket is empty when all 10 keys miss it: probability (9/10)¹⁰. Summing 10 indicators gives 10 × 0.9¹⁰ ≈ 3.487.
3. Item i stays put with probability 1/n (each of n positions is equally likely for it). Summing n indicators gives n × 1/n = 1, for every n.
4. Pairs at distance 1: two, each 2/2 = 1. At distance 2: one, 2/3. E[C] = 2 + 2/3 = 8/3. The closed form gives 2 × 4 × (1 + 1/2 + 1/3) − 12 = 8 × 11/6 − 12 = 8/3.`,
          keyTerms: [
            {
              term: "Expectation",
              definition: "E[X] = Σ x P(X = x), the probability-weighted average of X.",
            },
            {
              term: "Linearity of expectation",
              definition: "E[aX + bY] = aE[X] + bE[Y] for any random variables, dependent or not.",
            },
            {
              term: "Indicator variable",
              definition: "A 0/1 random variable for an event A, with expectation P(A).",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "How often is one element compared?",
            prompt: `The lesson found the expected **total** number of comparisons in randomised quicksort. Now follow one element.

Write \`comparisons_with(k, n)\` that returns the expected number of comparisons that involve the element of rank \`k\` (1 is the smallest, \`n\` the largest) when randomised quicksort sorts \`n\` distinct values.

Use one indicator for each *other* element, and the lesson's rule that ranks i < j are compared with probability 2/(j − i + 1). Return an exact \`Fraction\` (a \`float\` also passes).`,
            starter: `from fractions import Fraction

def comparisons_with(k, n):
    # Expected number of comparisons that involve the element of rank k
    return 0
`,
            solution: `from fractions import Fraction

def comparisons_with(k, n):
    total = Fraction(0)
    for j in range(1, n + 1):
        if j != k:
            total += Fraction(2, abs(j - k) + 1)
    return total
`,
            tests: [
              {
                name: "a single element is never compared",
                check: "comparisons_with(1, 1) == 0",
              },
              {
                name: "smallest of 4 gives 13/6",
                check: "abs(comparisons_with(1, 4) - 13/6) < 1e-9",
              },
              {
                name: "second of 4 gives 8/3",
                check: "abs(comparisons_with(2, 4) - 8/3) < 1e-9",
              },
              {
                name: "fifth of 10 gives 82/15",
                check: "abs(comparisons_with(5, 10) - 82/15) < 1e-9",
              },
              {
                name: "each comparison involves two elements, so the sum over k is twice 29/6",
                check: "abs(sum(comparisons_with(k, 4) for k in range(1, 5)) - 29/3) < 1e-9",
              },
            ],
            hints: [
              "There are n − 1 indicators, one for each rank j other than k.",
              "The gap between ranks j and k is abs(j − k), so the block between them has abs(j − k) + 1 elements.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A service hashes 200 keys uniformly into a table with 10,000 buckets.",
              prompt: "What is the expected number of pairs of keys that share a bucket?",
              options: ["About 3.98", "About 0.02", "About 0.86", "About 1.99"],
              answer: 3,
              feedback: [
                "That counts ordered pairs, n(n − 1)/m; each unordered pair should be counted once.",
                "That is n/m = 200/10,000, which ignores that collisions come from pairs.",
                "That is roughly the probability of at least one collision, 1 − e^(−1.99), not the expected number of colliding pairs.",
                "Correct: C(200, 2)/10,000 = 19,900/10,000 = 1.99.",
              ],
              explain: "Sum one indicator per unordered pair: E = C(200, 2) × 1/10,000 = 1.99. Linearity works even though the pair indicators are dependent.",
            },
            {
              type: "single",
              prompt: "Which identity requires X and Y to be independent?",
              options: [
                "E[X + Y] = E[X] + E[Y]",
                "E[3X + 2] = 3E[X] + 2",
                "E[XY] = E[X] E[Y]",
                "E[X + Y + 1] = E[X] + E[Y] + 1",
              ],
              answer: 2,
              feedback: [
                "Linearity holds for any random variables; the proof sums over outcomes and never uses independence.",
                "This is linearity with constants, true for every random variable.",
                "Correct: the product rule for expectations needs independence (or at least zero covariance). With Y = X it fails whenever X is not constant.",
                "This is linearity again, valid without independence.",
              ],
              explain: "Linearity of expectation holds in general. The product rule E[XY] = E[X]E[Y] is the one that needs independence.",
            },
            {
              type: "fill",
              prompt: "X is a fair six-sided die. E[X²] = ____ (give a fraction, or a decimal to 2 decimal places).",
              accept: ["91/6", "15.17", "15.167", "15.1667"],
              explain: "E[X²] = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6 ≈ 15.17, which is not (3.5)² = 12.25.",
            },
          ],
          takeaways: [
            "E[X] is the probability-weighted average; E[g(X)] ≠ g(E[X]) for non-linear g.",
            "Linearity of expectation needs no independence, which makes it the main tool for analysing randomised algorithms.",
            "Indicator method: write a count as a sum of 0/1 variables and add their probabilities.",
          ],
        },
        {
          id: "variance-standard-deviation",
          title: "Variance and standard deviation",
          objectives: [
            "Compute variance and standard deviation, and prove Var(X) = E[X²] − (E[X])²",
            "Prove Var(aX + b) = a² Var(X) and that variances of independent variables add",
            "Recognise when variances do not add, and combine standard deviations correctly",
          ],
          body: `**Builds on:** expectation, linearity and indicators from *Expectation, linearity and indicators*; independence of events from *Conditional probability and independence*.

Two services can both average 100 ms per request while one always takes 100 ms and the other alternates between 10 ms and 190 ms. The mean cannot tell them apart. Variance measures the spread, and its rules explain why averaging many independent measurements makes them more precise.

## Definition

Let μ = E[X]. The **variance** of X is the expected squared distance from the mean:

\`\`\`text
Var(X) = E[(X − μ)²]
\`\`\`

The **standard deviation** is SD(X) = √Var(X). It has the same units as X (milliseconds, not milliseconds squared), so it is the number to quote; variance is the number to calculate with. Squaring makes every deviation count positively and weights large deviations heavily.

## A shortcut formula

**Theorem.** Var(X) = E[X²] − (E[X])².

**Proof.** Expand the square and use linearity, remembering that μ is a constant:

\`\`\`text
E[(X − μ)²] = E[X² − 2μX + μ²] = E[X²] − 2μ E[X] + μ² = E[X²] − 2μ² + μ² = E[X²] − μ²
\`\`\`

∎ For a fair die, E[X] = 7/2 and E[X²] = 91/6, so Var(X) = 91/6 − 49/4 = 35/12 ≈ 2.917 and SD(X) ≈ 1.708. Since a variance is never negative, the theorem also proves E[X²] ≥ (E[X])².

## Shifting and scaling

**Theorem.** Var(aX + b) = a² Var(X).

**Proof.** E[aX + b] = aμ + b, so (aX + b) − (aμ + b) = a(X − μ). Then Var(aX + b) = E[a²(X − μ)²] = a² Var(X). ∎

Adding a constant shifts every value and the mean together, so the spread is unchanged. Converting seconds to milliseconds (a = 1000) multiplies the SD by 1000 and the variance by a million.

## Sums of independent random variables

Discrete random variables X and Y are **independent** if P(X = x and Y = y) = P(X = x) × P(Y = y) for all values x and y.

**Lemma.** If X and Y are independent, E[XY] = E[X] E[Y].

**Proof.** Σₓ Σᵧ xy P(X = x, Y = y) = Σₓ Σᵧ xy P(X = x) P(Y = y) = (Σₓ x P(X = x)) (Σᵧ y P(Y = y)). ∎

**Theorem.** If X and Y are independent, Var(X + Y) = Var(X) + Var(Y).

**Proof.** Write μ = E[X] and ν = E[Y]. By the shortcut formula,

\`\`\`text
Var(X + Y) = E[(X + Y)²] − (μ + ν)²
           = E[X²] + 2E[XY] + E[Y²] − μ² − 2μν − ν²
           = (E[X²] − μ²) + (E[Y²] − ν²) + 2(E[XY] − μν)
\`\`\`

The last bracket is 0 by the lemma. ∎ By induction, the variances of n independent variables add.

Independence matters. Take Y = X: then Var(X + Y) = Var(2X) = 4 Var(X), not 2 Var(X). Take a die X and Y = 7 − X: then X + Y = 7 always, so Var(X + Y) = 0. The bracket 2(E[XY] − μν) is twice the **covariance**, which you will study in Module 3.

**Variances add; standard deviations do not.** Two independent calls with SDs of 6 ms and 8 ms give a total with variance 36 + 64 = 100 and SD 10 ms, not 14 ms.

## Worked example

Let X be the number of failures among n = 20 independent requests, each failing with probability p = 0.05. Find E[X], Var(X) and SD(X).

1. **Indicators.** X = I₁ + … + I₂₀, where Iₖ indicates that request k fails.
2. **One indicator.** E[Iₖ] = p. Since Iₖ² = Iₖ (because 0² = 0 and 1² = 1), E[Iₖ²] = p and Var(Iₖ) = p − p² = p(1 − p) = 0.0475.
3. **Expectation.** Linearity: E[X] = 20 × 0.05 = 1.
4. **Variance.** The requests are independent, so the variances add: Var(X) = 20 × 0.0475 = 0.95.
5. **SD.** SD(X) = √0.95 ≈ 0.975 failures.

## In code

Exact moments of a die with \`Fraction\`, then the same computation for the sum of two dice by enumeration.

\`\`\`python
from fractions import Fraction
from itertools import product

def moments(values_and_probs):
    m1 = sum(x * p for x, p in values_and_probs)
    m2 = sum(x * x * p for x, p in values_and_probs)
    return m1, m2 - m1 ** 2

die = [(x, Fraction(1, 6)) for x in range(1, 7)]
two = [(a + b, Fraction(1, 36)) for a, b in product(range(1, 7), repeat=2)]
print(moments(die))
print(moments(two))
\`\`\`

\`\`\`text
(Fraction(7, 2), Fraction(35, 12))
(Fraction(7, 1), Fraction(35, 6))
\`\`\`

The variance of the sum, 35/6, is exactly twice 35/12. Now a dependent case with NumPy: Y = 7 − X.

\`\`\`python
import numpy as np

rng = np.random.default_rng(11)
x = rng.integers(1, 7, size=200_000)
y_indep = rng.integers(1, 7, size=200_000)
y_dep = 7 - x
print(f"independent: {np.var(x + y_indep):.3f}   (35/6 = {35 / 6:.3f})")
print(f"Y = 7 - X:   {np.var(x + y_dep):.3f}")
\`\`\`

\`\`\`text
independent: 5.832   (35/6 = 5.833)
Y = 7 - X:   0.000
\`\`\`

## Common mistakes

- **Adding standard deviations.** For independent variables, add variances and then take the square root.
- **Adding variances of dependent variables.** Var(X + Y) = Var(X) + Var(Y) needs independence (or zero covariance).
- **Forgetting to square the scale factor.** Var(3X) = 9 Var(X), and Var(−X) = Var(X).
- **Subtracting the wrong square.** The shortcut is E[X²] − (E[X])², not E[X²] − E[X]; the second has the wrong units.

## Practice problems

1. X is 1 with probability 0.3 and 0 otherwise. Find Var(X).
2. Var(X) = 4. Find Var(3X − 2) and SD(3X − 2).
3. Two independent stages of a pipeline have SDs of 5 ms and 12 ms. What is the SD of the total time?
4. X is a fair die and Y = 7 − X. Compute Var(X) + Var(Y) and Var(X + Y), and explain why they differ.

## Solutions

1. E[X] = 0.3 and E[X²] = 0.3, so Var(X) = 0.3 − 0.09 = 0.21.
2. Var(3X − 2) = 9 × 4 = 36 and SD = 6. The −2 does not change the spread.
3. Variances add: 5² + 12² = 169, so the SD is 13 ms.
4. Var(Y) = (−1)² Var(X) = 35/12, so Var(X) + Var(Y) = 35/6. But X + Y = 7 is constant, so Var(X + Y) = 0. X and Y are dependent; their covariance is −35/12, which cancels the sum exactly.`,
          keyTerms: [
            {
              term: "Variance",
              definition: "Var(X) = E[(X − μ)²] = E[X²] − μ².",
            },
            {
              term: "Standard deviation",
              definition: "SD(X) = √Var(X), in the same units as X.",
            },
            {
              term: "Independent random variables",
              definition: "P(X = x and Y = y) = P(X = x) × P(Y = y) for all x and y.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict the exact moments",
            language: "python",
            code: `from fractions import Fraction

pmf = {0: Fraction(1, 2), 1: Fraction(1, 4), 4: Fraction(1, 4)}
mean = sum(x * p for x, p in pmf.items())
mean_sq = sum(x * x * p for x, p in pmf.items())
print(mean, mean_sq, mean_sq - mean ** 2)`,
            prompt: "What does this program print? (Printing a Fraction shows it in lowest terms, such as 3/4.)",
            accept: ["5/4 17/4 43/16"],
            explain: "E[X] = 0 × 1/2 + 1 × 1/4 + 4 × 1/4 = 5/4, E[X²] = 1 × 1/4 + 16 × 1/4 = 17/4, and Var(X) = 17/4 − 25/16 = 68/16 − 25/16 = 43/16.",
          },
          check: [
            {
              type: "single",
              prompt: "Two independent pipeline stages have standard deviations of 3 ms and 4 ms. What is the standard deviation of the total time?",
              options: ["7 ms", "5 ms", "25 ms", "12 ms"],
              answer: 1,
              feedback: [
                "Standard deviations do not add; variances do.",
                "Correct: variances add to 9 + 16 = 25, and √25 = 5.",
                "25 is the variance (in ms²), not the standard deviation.",
                "12 is the product of the SDs, which has no meaning here.",
              ],
              explain: "For independent stages Var(total) = 3² + 4² = 25 ms², so SD(total) = 5 ms.",
            },
            {
              type: "fill",
              prompt: "Var(X) = 3. Var(2X + 5) = ____",
              accept: ["12", "12.0"],
              explain: "Var(aX + b) = a² Var(X) = 4 × 3 = 12. Adding 5 shifts the values but not their spread.",
            },
            {
              type: "single",
              prompt: "A fair die has variance 35/12. What is the variance of the total of three independent fair dice?",
              options: ["35/12", "35/4", "105/4", "35/36"],
              answer: 1,
              feedback: [
                "That is the variance of a single die; adding independent dice adds their variances.",
                "Correct: 3 × 35/12 = 35/4.",
                "105/4 = 9 × 35/12 is Var(3X), one die tripled, which is not the same as three independent dice.",
                "Dividing by 3 is the rule for the variance of an average of three dice, not their total.",
              ],
              explain: "Variances of independent random variables add, so Var(X₁ + X₂ + X₃) = 3 × 35/12 = 35/4.",
            },
          ],
          takeaways: [
            "Var(X) = E[(X − μ)²] = E[X²] − μ²; quote the SD, which has the units of X.",
            "Var(aX + b) = a² Var(X): shifts do not change spread, scaling squares.",
            "Variances of independent variables add; standard deviations do not, and dependent variables need a covariance term.",
          ],
        },
        {
          id: "bernoulli-binomial-geometric-poisson",
          title: "Bernoulli, binomial, geometric and Poisson",
          objectives: [
            "Recognise the mechanisms behind the Bernoulli, binomial, geometric and Poisson distributions",
            "Compute their probabilities, means and variances, and prove E[X] = 1/p for the geometric",
            "Explain memorylessness and use the Poisson model for capacity planning",
          ],
          body: `**Builds on:** PMFs from *Random variables, PMFs and CDFs*; linearity and indicators from *Expectation, linearity and indicators*; variances of independent sums from *Variance and standard deviation*; geometric series from [Discrete Mathematics](#/course/discrete-mathematics).

A few distributions appear again and again because they come from simple, common mechanisms: a single yes/no trial, a count of successes, a wait for the first success, and a count of rare events in a time window. Knowing their PMFs, means and variances saves you deriving them every time.

## Bernoulli(p)

One trial that succeeds (X = 1) with probability p and fails (X = 0) otherwise: a request succeeds, a bit flips, a user converts. You showed in the previous lesson that E[X] = p and Var(X) = p(1 − p). The variance is largest at p = 1/2.

## Binomial(n, p)

X counts the successes in n **independent** Bernoulli(p) trials. A particular sequence with k successes has probability pᵏ(1 − p)ⁿ⁻ᵏ by independence, and there are C(n, k) such sequences, so

\`\`\`text
P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ,   k = 0, 1, …, n
E[X] = np        Var(X) = np(1 − p)
\`\`\`

The mean and variance follow from writing X as a sum of n indicators and using linearity and the independent-sum rule. If each of 20 requests fails independently with probability 0.05, then P(no failures) = 0.95²⁰ ≈ 0.358, so a batch with at least one failure is more likely than not.

## Geometric(p)

X counts the trials up to and including the first success. A flaky API call that succeeds with probability p is retried until it works; X is the number of attempts. The first k − 1 trials fail and the k-th succeeds:

\`\`\`text
P(X = k) = (1 − p)ᵏ⁻¹ p,   k = 1, 2, 3, …
P(X > k) = (1 − p)ᵏ
\`\`\`

The tail formula holds because X > k means the first k trials all failed.

**Theorem.** E[X] = 1/p.

**Proof.** A positive integer X equals the number of k ≥ 0 with X > k, so X = Σₖ₌₀^∞ I(X > k). Taking expectations term by term (valid here because every term is non-negative), E[X] = Σₖ₌₀^∞ P(X > k) = Σₖ₌₀^∞ (1 − p)ᵏ = 1/(1 − (1 − p)) = 1/p, by the geometric series. ∎

Its variance is (1 − p)/p², which you can check numerically. The geometric distribution is **memoryless**: P(X > s + t ∣ X > s) = (1 − p)ˢ⁺ᵗ/(1 − p)ˢ = (1 − p)ᵗ. After s failures, the remaining wait has the same distribution as a fresh start; past failures do not make success "due".

## Poisson(λ)

X counts events in a fixed window when events happen independently and at a constant average rate of λ per window: requests per second, errors per hour, packets per millisecond.

\`\`\`text
P(X = k) = e^(−λ) λᵏ / k!,   k = 0, 1, 2, …
E[X] = λ        Var(X) = λ
\`\`\`

The probabilities sum to 1 because e^λ = Σₖ λᵏ/k!, a standard series for the exponential function that you may take as given. The mean follows by reindexing: Σₖ k e^(−λ) λᵏ/k! = λ Σₖ₌₁^∞ e^(−λ) λᵏ⁻¹/(k − 1)! = λ × 1. The variance equal to the mean is a useful diagnostic: if your request counts have variance far above their mean, the arrivals are burstier than Poisson, because the rate changes or because events trigger each other.

**Why Poisson?** Split one second into n tiny slots, each holding a request with probability λ/n, independently. The count is Binomial(n, λ/n), and as n grows its PMF approaches the Poisson PMF. That is why Poisson models arrivals from many independent users, each of whom rarely sends a request.

## Worked example

A web server receives requests at an average of 4 per second, modelled as Poisson(4). It can handle c requests in a second. Find P(more than 8 requests in a second), and the smallest c with P(X > c) ≤ 0.01.

1. **Tail as a complement.** P(X > 8) = 1 − Σₖ₌₀⁸ e^(−4) 4ᵏ/k!.
2. **Compute.** Σₖ₌₀⁸ ≈ 0.97864, so P(X > 8) ≈ 0.0214: about 2% of seconds overload a server with c = 8.
3. **Search upwards.** Adding P(X = 9) ≈ 0.01323 gives P(X ≤ 9) ≈ 0.99187, so P(X > 9) ≈ 0.0081 ≤ 0.01.
4. **Answer.** The smallest capacity is c = 9 requests per second, more than double the mean. Capacity planning is about the tail, not the average.

## In code

\`\`\`python
from math import exp, factorial

def poisson_pmf(k, lam):
    return exp(-lam) * lam ** k / factorial(k)

lam = 4
cdf = 0.0
for c in range(0, 12):
    cdf += poisson_pmf(c, lam)
    print(f"c={c:2d}  P(X > c) = {1 - cdf:.4f}  {'█' * round(poisson_pmf(c, lam) * 100)}")
\`\`\`

\`\`\`text
c= 0  P(X > c) = 0.9817  ██
c= 1  P(X > c) = 0.9084  ███████
c= 2  P(X > c) = 0.7619  ███████████████
c= 3  P(X > c) = 0.5665  ████████████████████
c= 4  P(X > c) = 0.3712  ████████████████████
c= 5  P(X > c) = 0.2149  ████████████████
c= 6  P(X > c) = 0.1107  ██████████
c= 7  P(X > c) = 0.0511  ██████
c= 8  P(X > c) = 0.0214  ███
c= 9  P(X > c) = 0.0081  █
c=10  P(X > c) = 0.0028  █
c=11  P(X > c) = 0.0009
\`\`\`

The bars show the PMF itself (each █ is 0.01).

The direct formula suits λ up to about 100. Beyond that λᵏ and k! become too large for a \`float\`, and Python raises an \`OverflowError\`. Avoid the large numbers with the recurrence P(X = k) = P(X = k − 1) × λ/k, starting from P(X = 0) = e^(−λ). That works up to about λ = 700; beyond it e^(−λ) underflows to 0, so work with logs: log P(X = k) = k log λ − λ − log k!, where \`math.lgamma(k + 1)\` gives log k!.

The binomial-to-Poisson limit is easy to watch:

\`\`\`python
from math import comb, exp, factorial

lam, k = 3, 2
for n in (10, 100, 1000):
    p = lam / n
    print(n, round(comb(n, k) * p ** k * (1 - p) ** (n - k), 4))
print("Poisson", round(exp(-lam) * lam ** k / factorial(k), 4))
\`\`\`

\`\`\`text
10 0.2335
100 0.2252
1000 0.2242
Poisson 0.224
\`\`\`

NumPy samples all four distributions directly; the sample means and variances sit close to the formulas.

\`\`\`python
import numpy as np

rng = np.random.default_rng(8)
samples = {
    "binomial(20, 0.05)": rng.binomial(20, 0.05, 100_000),
    "geometric(0.2)": rng.geometric(0.2, 100_000),
    "poisson(4)": rng.poisson(4, 100_000),
}
for name, s in samples.items():
    print(f"{name:19} mean {s.mean():.3f}  var {s.var():.3f}")
\`\`\`

\`\`\`text
binomial(20, 0.05)  mean 1.001  var 0.948
geometric(0.2)      mean 5.015  var 19.999
poisson(4)          mean 3.993  var 4.005
\`\`\`

The exact values are 1 and 0.95, 5 and 20, 4 and 4. NumPy's geometric counts trials up to and including the first success, matching this lesson.

## Common mistakes

- **Using the binomial without independence or a fixed n.** Retries until success have no fixed n; that is geometric.
- **Two conventions for the geometric.** Some books count failures before the first success (support 0, 1, 2, …, mean (1 − p)/p). State which one you use.
- **Believing a success is "due".** Memorylessness says past failures do not change future chances.
- **Using Poisson for bursty traffic.** If counts have variance much larger than the mean, either the rate is changing or the events are not independent.

## Practice problems

1. Ten independent requests each fail with probability 0.2. Find P(exactly 3 fail) to 4 decimal places.
2. A job succeeds on each attempt with probability 0.2, independently. Find the expected number of attempts and P(more than 10 attempts).
3. Requests arrive as Poisson(4) per second. Find P(no requests in a given second).
4. With Poisson(4) arrivals, what is the smallest capacity c with P(X > c) ≤ 0.05?

## Solutions

1. C(10, 3) × 0.2³ × 0.8⁷ = 120 × 0.008 × 0.2097152 ≈ 0.2013.
2. E[X] = 1/0.2 = 5 attempts. P(X > 10) = 0.8¹⁰ ≈ 0.1074.
3. P(X = 0) = e^(−4) ≈ 0.0183.
4. From the table, P(X > 7) ≈ 0.0511 > 0.05 and P(X > 8) ≈ 0.0214 ≤ 0.05, so c = 8.`,
          keyTerms: [
            {
              term: "Binomial(n, p)",
              definition: "The number of successes in n independent trials with success probability p.",
            },
            {
              term: "Geometric(p)",
              definition: "The number of independent trials up to and including the first success.",
            },
            {
              term: "Poisson(λ)",
              definition: "A count of independent events at a constant average rate in a window, with P(X = k) = e^(−λ)λᵏ/k! and mean and variance λ.",
            },
            {
              term: "Memoryless",
              definition: "The remaining wait does not depend on how long you have already waited.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Capacity planning at realistic loads",
            prompt: `Requests arrive as Poisson(λ) per second, with λ from 1 to 500.

1. Write \`poisson_pmf(k, lam)\` returning P(X = k) = e^(−λ)λᵏ/k!.
2. Write \`capacity(lam, eps)\` returning the **smallest** integer c ≥ 0 such that P(X > c) ≤ eps.

The lesson's direct formula raises an \`OverflowError\` for the larger loads tested here, so use the log form or the recurrence P(X = k) = P(X = k − 1) × λ/k. For Poisson(4) and eps = 0.01 the answer is 9.`,
            starter: `from math import exp, lgamma, log

def poisson_pmf(k, lam):
    return 0.0

def capacity(lam, eps):
    # Smallest c with P(X > c) <= eps
    return lam
`,
            solution: `from math import exp, lgamma, log

def poisson_pmf(k, lam):
    return exp(k * log(lam) - lam - lgamma(k + 1))

def capacity(lam, eps):
    c = 0
    cdf = poisson_pmf(0, lam)
    while 1 - cdf > eps:
        c += 1
        cdf += poisson_pmf(c, lam)
    return c
`,
            tests: [
              {
                name: "P(X = 0) for Poisson(2) is e^(-2)",
                check: "abs(poisson_pmf(0, 2) - 0.1353352832366127) < 1e-9",
              },
              {
                name: "P(X = 3) for Poisson(4)",
                check: "abs(poisson_pmf(3, 4) - 0.19536681481316454) < 1e-9",
              },
              {
                name: "P(X = 200) for Poisson(200) does not overflow",
                check: "abs(poisson_pmf(200, 200) - 0.02819772768592) < 1e-9",
              },
              {
                name: "capacity(4, 0.01) is 9",
                check: "capacity(4, 0.01) == 9",
              },
              {
                name: "capacity(4, 0.05) is 8",
                check: "capacity(4, 0.05) == 8",
              },
              {
                name: "capacity(10, 0.001) is 21",
                check: "capacity(10, 0.001) == 21",
              },
              {
                name: "capacity(200, 0.01) is 234",
                check: "capacity(200, 0.01) == 234",
              },
              {
                name: "capacity(400, 0.001) is 463",
                check: "capacity(400, 0.001) == 463",
              },
            ],
            hints: [
              "Keep a running total of the CDF, starting from poisson_pmf(0, lam). While 1 − cdf is still above eps, increase c and add the next probability.",
              "log P(X = k) = k log λ − λ − log k!, and lgamma(k + 1) is log k!. Take exp only at the end.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A deploy step succeeds on each attempt with probability 0.25, independently, and is retried until it succeeds.",
              prompt: "What is the expected number of attempts?",
              options: ["1/0.25 − 1", "0.25", "1/0.25", "1/0.75"],
              answer: 2,
              feedback: [
                "1/0.25 − 1 = 3 is the expected number of failures before the success; the attempt that succeeds also counts.",
                "0.25 is the success probability itself, not an expected count of attempts.",
                "Correct: for Geometric(p) counting trials up to the first success, E[X] = 1/p = 4.",
                "1/0.75 ≈ 1.33 is 1/(1 − p), which mixes up success and failure.",
              ],
              explain: "The number of attempts is Geometric(0.25), so E[X] = 1/0.25 = 4.",
            },
            {
              type: "single",
              prompt: "Which distribution is the most natural first model for the number of HTTP 500 errors a large site logs in one hour?",
              options: ["Bernoulli", "Geometric", "Poisson", "Binomial with n = 60"],
              answer: 2,
              feedback: [
                "Bernoulli has only the values 0 and 1, but an hour can contain many errors.",
                "Geometric counts trials until a first success, not events in a fixed window.",
                "Correct: many independent requests, each rarely failing, give a count of rare events in a window.",
                "Splitting the hour into 60 minutes does not make each minute a single trial; a minute can hold several errors.",
              ],
              explain: "Counts of rare, independent events in a fixed window are modelled by the Poisson distribution, the limit of Binomial(n, λ/n) for large n.",
            },
            {
              type: "fill",
              prompt: "X ~ Poisson(2). P(X = 0) = ____ (4 decimal places).",
              accept: ["0.1353", ".1353"],
              explain: "P(X = 0) = e^(−2) × 2⁰/0! = e^(−2) ≈ 0.1353.",
            },
          ],
          takeaways: [
            "Binomial: successes in n independent trials, mean np, variance np(1 − p).",
            "Geometric: trials until the first success, mean 1/p, memoryless.",
            "Poisson: counts of independent events at a constant average rate, mean = variance = λ; plan capacity with the tail, not the mean.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Two fair dice are rolled and M is the larger face. What is P(M ≤ 3)?",
            options: ["1/2", "1/4", "5/36", "3/36"],
            answer: 1,
            feedback: [
              "1/2 is P(one die ≤ 3). The maximum is at most 3 only if both dice are.",
              "Correct: both dice must be at most 3, so P = 3 × 3/36 = 9/36 = 1/4.",
              "5/36 is P(M = 3), the PMF at 3, not the CDF.",
              "3/36 counts only the pairs with a 3 on the first die and a second die of at most 3.",
            ],
            explain: "F(k) = k²/36 for the maximum of two dice, so F(3) = 9/36 = 1/4.",
          },
          {
            type: "fill",
            prompt: "Twenty keys are hashed uniformly into 10 buckets. The expected number of empty buckets is ____ (2 decimal places).",
            accept: ["1.22", "1.216"],
            explain: "Each bucket is empty with probability 0.9²⁰. Summing 10 indicators gives 10 × 0.9²⁰ ≈ 1.22.",
          },
          {
            type: "scenario",
            scenario: "Randomised quicksort is run on 5 distinct values.",
            prompt: "What is the expected number of comparisons?",
            options: ["10.0", "7.4", "4.0", "25.0"],
            answer: 1,
            feedback: [
              "10 = C(5, 2) assumes every pair is compared; pairs split by an earlier pivot never are.",
              "Correct: Σ 2/(j − i + 1) = 4 × 1 + 3 × 2/3 + 2 × 2/4 + 1 × 2/5 = 7.4.",
              "4 = n − 1 counts only the first partition.",
              "25 = n² is far more than the 10 pairs that exist.",
            ],
            explain: "Group pairs by distance d = j − i: there are 5 − d pairs at distance d, each compared with probability 2/(d + 1). The total is 4 + 2 + 1 + 0.4 = 7.4.",
          },
          {
            type: "multi",
            prompt: "Which statements hold for any random variables X and Y, with no independence assumed?",
            options: [
              "E[X + Y] = E[X] + E[Y]",
              "Var(X + 3) = Var(X)",
              "Var(X + Y) = Var(X) + Var(Y)",
              "Var(−2X) = 4 Var(X)",
              "E[XY] = E[X] E[Y]",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: linearity of expectation needs no independence.",
              "Correct: shifting by a constant does not change the spread.",
              "Not in general: this needs independence (zero covariance). With Y = −X the left side is 0.",
              "Correct: Var(aX) = a² Var(X), and (−2)² = 4.",
              "Not in general: with Y = X this would say E[X²] = (E[X])², so the variance would be 0.",
            ],
            explain: "Linearity and the scaling rule Var(aX + b) = a² Var(X) are always true. Adding variances and multiplying expectations both need independence.",
          },
          {
            type: "fill",
            prompt: "X ~ Binomial(10, 0.2). P(X ≤ 2) = ____ (3 decimal places).",
            accept: ["0.678", ".678"],
            explain: "P(X ≤ 2) = 0.8¹⁰ + 10 × 0.2 × 0.8⁹ + 45 × 0.2² × 0.8⁸ ≈ 0.1074 + 0.2684 + 0.3020 = 0.678.",
          },
          {
            type: "order",
            prompt: "Order these random variables from smallest to largest variance.",
            items: ["Bernoulli(0.5)", "Binomial(10, 0.5)", "Geometric(0.4)", "Poisson(4)"],
            explain: "The variances are p(1 − p) = 0.25, np(1 − p) = 2.5, (1 − p)/p² = 0.6/0.16 = 3.75 and λ = 4.",
          },
          {
            type: "single",
            prompt: "A job succeeds on each attempt with probability 0.2, independently. It has already failed 5 times. What is the probability that it needs more than 3 further attempts?",
            options: ["0.8⁸", "0.8³", "0.8⁵", "1 − 0.8"],
            answer: 1,
            feedback: [
              "0.8⁸ is the probability of 8 failures from the start; the 5 past failures are already known to have happened.",
              "Correct: the geometric distribution is memoryless, so only the next 3 attempts matter.",
              "0.8⁵ is the probability of the 5 failures already observed.",
              "1 − 0.8 = 0.2 is the chance that a single attempt succeeds.",
            ],
            explain: "Memorylessness: P(X > 5 + 3 ∣ X > 5) = 0.8⁸/0.8⁵ = 0.8³ = 0.512.",
          },
          {
            type: "short",
            prompt: "Explain how indicator variables show that hashing n keys into m buckets gives C(n, 2)/m colliding pairs on average, and why it does not matter that the indicators are dependent.",
            modelAnswer: "Write the number of colliding pairs as a sum of one indicator per unordered pair of keys. Each indicator is 1 when its two keys land in the same bucket, which under uniform hashing has probability 1/m, so its expectation is 1/m. Linearity of expectation then gives C(n, 2) × 1/m. The indicators are dependent (if key 1 collides with key 2 and with key 3, then 2 and 3 collide), but linearity of expectation holds for any random variables, so dependence does not affect the expected value. It would matter for the variance.",
            keyPoints: [
              "One indicator per unordered pair of keys, C(n, 2) of them",
              "Each indicator has expectation P(same bucket) = 1/m",
              "Linearity of expectation sums the expectations",
              "Linearity needs no independence, although the variance would need covariances",
            ],
          },
        ],
      },
    },
    {
      id: "continuous-random-variables",
      title: "Continuous random variables",
      summary: "Treat probability as area under a density, work with the uniform, exponential and normal distributions, and describe pairs of variables with joint distributions, covariance and correlation.",
      lessons: [
        {
          id: "densities-uniform-exponential",
          title: "Densities as areas: uniform and exponential",
          objectives: [
            "Explain a density as a curve whose areas are probabilities, and why single values have probability 0",
            "Compute uniform, triangular and exponential probabilities from known areas",
            "Prove that the exponential distribution is memoryless and connect it to Poisson arrivals",
            "Approximate areas with Riemann sums in Python",
          ],
          body: `**Builds on:** PMFs and CDFs from *Random variables, PMFs and CDFs*; expectation from *Expectation, linearity and indicators*; the Poisson model from *Bernoulli, binomial, geometric and Poisson*; areas of rectangles and triangles.

Response times and waiting times can take any value in an interval, and the probability of any single exact value, such as a latency of exactly 103.000… ms, is zero. You need a different description: probability as **area under a curve**. Shapes with known areas and Riemann sums in Python replace calculus.

## Densities

A continuous random variable X has a **probability density function** (density) f with two properties:

1. f(x) ≥ 0 for every x;
2. the total area between the curve and the x-axis is 1.

Probabilities are areas:

\`\`\`text
P(a ≤ X ≤ b) = area under f between x = a and x = b
\`\`\`

A single point has zero width, hence zero area, so P(X = a) = 0. As a result, P(a ≤ X ≤ b) and P(a < X < b) are equal for continuous X, unlike the discrete case. A density value is **not** a probability: f(x) can exceed 1, as long as the total area is 1. Think of f(x) as probability per unit length.

The CDF is defined exactly as before, F(x) = P(X ≤ x), which is now the area to the left of x. Calculus formalises "area under f" as an integral; here you will compute areas with geometry or approximate them numerically.

## The uniform distribution

X ~ Uniform(a, b) has a flat density, f(x) = 1/(b − a) on [a, b] and 0 elsewhere. The region under it is a rectangle of width b − a and height 1/(b − a), so its area is 1. For a ≤ c ≤ d ≤ b, the area over [c, d] is another rectangle:

\`\`\`text
P(c ≤ X ≤ d) = (d − c)/(b − a)
\`\`\`

By symmetry E[X] = (a + b)/2. The variance is (b − a)²/12, a fact you can check by simulation below. A random retry backoff uniform on [0, 100] ms exceeds 75 ms with probability 25/100 = 0.25.

## A triangular density

Let f(x) = x/2 for 0 ≤ x ≤ 2 and 0 elsewhere. The region is a triangle with base 2 and height f(2) = 1, so its area is ½ × 2 × 1 = 1: a valid density. The area to the left of x is a smaller triangle with base x and height x/2, so F(x) = ½ × x × x/2 = x²/4. Then P(X ≤ 1) = 1/4, and the **median** m, where F(m) = 1/2, is √2 ≈ 1.414.

## The exponential distribution

X ~ Exponential(λ), with rate λ > 0, has density f(x) = λe^(−λx) for x ≥ 0. The curve starts at height λ and decays towards 0. You may take the following area fact as given (calculus proves it):

\`\`\`text
P(X > t) = e^(−λt)  for t ≥ 0,   so   F(t) = 1 − e^(−λt)
E[X] = 1/λ
\`\`\`

**Why it matters.** If events arrive as a Poisson process at rate λ per second, then "the next arrival is more than t seconds away" means "no arrivals in a window of length t", and a Poisson(λt) count is 0 with probability e^(−λt). So the gaps between Poisson arrivals are Exponential(λ). With 4 requests per second, the average gap is 1/4 s, and a gap longer than 0.5 s has probability e^(−2) ≈ 0.135.

**Memorylessness.** For s, t ≥ 0,

\`\`\`text
P(X > s + t ∣ X > s) = P(X > s + t) / P(X > s) = e^(−λ(s+t)) / e^(−λs) = e^(−λt) = P(X > t)
\`\`\`

The first step uses the definition of conditional probability, since the event X > s + t is contained in X > s. Having waited s seconds does not shorten the remaining wait. This is the continuous twin of the geometric distribution.

## Worked example

A job's run time X is exponential with mean 2 minutes. Find P(X > 3), P(1 ≤ X ≤ 3), and the probability it runs more than 5 minutes given that it has already run for 2.

1. **Rate.** E[X] = 1/λ = 2, so λ = 0.5 per minute.
2. **Tail.** P(X > 3) = e^(−0.5 × 3) = e^(−1.5) ≈ 0.2231.
3. **Interval.** P(1 ≤ X ≤ 3) = P(X > 1) − P(X > 3) = e^(−0.5) − e^(−1.5) ≈ 0.6065 − 0.2231 = 0.3834.
4. **Memoryless.** P(X > 5 ∣ X > 2) = P(X > 3) ≈ 0.2231: the two minutes already spent are irrelevant.

## In code

A Riemann sum approximates an area by thin rectangles. The midpoint rule uses each rectangle's height at the middle of its base.

\`\`\`python
from math import exp

def riemann(f, a, b, n):
    h = (b - a) / n
    return sum(f(a + (i + 0.5) * h) for i in range(n)) * h

lam = 0.5
f = lambda x: lam * exp(-lam * x)
for n in (10, 100, 1000):
    print(n, f"{riemann(f, 1, 3, n):.6f}")
print("exact", f"{exp(-0.5) - exp(-1.5):.6f}")
print("triangle", riemann(lambda x: x / 2, 0, 1, 10))
\`\`\`

\`\`\`text
10 0.383241
100 0.383399
1000 0.383400
exact 0.383400
triangle 0.25
\`\`\`

The approximation converges as the rectangles get thinner; for the straight-line triangle density the midpoint rule is exact.

Simulation checks the stated mean and variance facts. \`random.expovariate(lam)\` draws exponential values.

\`\`\`python
import random, statistics
from math import exp

random.seed(4)
xs = [random.expovariate(0.5) for _ in range(100_000)]
us = [random.uniform(0, 100) for _ in range(100_000)]
print(f"exponential mean {statistics.fmean(xs):.3f} (1/λ = 2)")
print(f"P(X > 3) {sum(x > 3 for x in xs) / len(xs):.4f} (exact {exp(-1.5):.4f})")
print(f"uniform variance {statistics.pvariance(us):.1f} (100²/12 = {100**2 / 12:.1f})")
\`\`\`

\`\`\`text
exponential mean 2.002 (1/λ = 2)
P(X > 3) 0.2238 (exact 0.2231)
uniform variance 834.6 (100²/12 = 833.3)
\`\`\`

A text histogram of 10,000 exponential draws (bins 0.5 wide) shows the decaying shape of the density. Each █ is 100 draws.

\`\`\`python
import numpy as np

rng = np.random.default_rng(9)
x = rng.exponential(scale=2.0, size=10_000)
counts, edges = np.histogram(x, bins=np.arange(0, 6.5, 0.5))
for c, left in zip(counts, edges):
    print(f"{left:3.1f}-{left + 0.5:3.1f} {'█' * round(c / 100)} {c}")
\`\`\`

\`\`\`text
0.0-0.5 ██████████████████████ 2237
0.5-1.0 █████████████████ 1666
1.0-1.5 ██████████████ 1362
1.5-2.0 ██████████ 1042
2.0-2.5 ████████ 795
2.5-3.0 ██████ 634
3.0-3.5 █████ 486
3.5-4.0 ████ 414
4.0-4.5 ███ 271
4.5-5.0 ███ 284
5.0-5.5 ██ 196
5.5-6.0 █ 140
\`\`\`

Note that NumPy's \`exponential\` takes the mean (scale = 1/λ), while Python's \`expovariate\` takes the rate λ.

## Common mistakes

- **Reading f(x) as a probability.** A density can exceed 1; only areas are probabilities.
- **Worrying about ≤ versus <.** For continuous variables, single points have probability 0, so the endpoints do not matter.
- **Mixing up rate and mean.** Exponential(λ) has mean 1/λ. A mean of 2 minutes means λ = 0.5 per minute.
- **Thinking a long wait makes an arrival "due".** The exponential is memoryless.

## Practice problems

1. X ~ Uniform(0, 100). Find P(20 ≤ X ≤ 50).
2. X has density f(x) = x/2 on [0, 2]. Find P(X > 1.5).
3. Requests arrive at 4 per second (Poisson). Find the probability that the gap between two requests exceeds 0.5 s, to 4 decimal places.
4. Use a Riemann sum with n = 1,000 to estimate the area under 2e^(−2x) from 0 to 1, and compare it with 1 − e^(−2).

## Solutions

1. Rectangle: (50 − 20)/100 = 0.3.
2. F(1.5) = 1.5²/4 = 0.5625, so P(X > 1.5) = 1 − 0.5625 = 0.4375.
3. Gaps are Exponential(4): P(X > 0.5) = e^(−2) ≈ 0.1353.
4. \`riemann(lambda x: 2 * exp(-2 * x), 0, 1, 1000)\` gives 0.864665 to 6 decimal places, matching 1 − e^(−2) ≈ 0.864665.`,
          keyTerms: [
            {
              term: "Density",
              definition: "A non-negative curve with total area 1; the area over an interval is the probability of that interval.",
            },
            {
              term: "Uniform(a, b)",
              definition: "A flat density 1/(b − a) on [a, b].",
            },
            {
              term: "Exponential(λ)",
              definition: "A waiting-time distribution with P(X > t) = e^(−λt) and mean 1/λ.",
            },
            {
              term: "Riemann sum",
              definition: "An approximation to an area as a sum of thin rectangles.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Quantiles from areas",
            prompt: `1. Write \`quantile(f, a, b, q, n)\` for a density \`f\` that is zero outside [a, b]. Split [a, b] into \`n\` strips of equal width, add up the strip areas from the left, and return the x at which the running area first reaches \`q\`. With q = 0.5 this is the median. Any Riemann sum passes; the midpoint rule is most accurate.
2. Write \`p_exp_between(lam, a, b)\` that returns P(a ≤ X ≤ b) for X ~ Exponential(λ) **exactly**, using P(X > t) = e^(−λt).`,
            starter: `from math import exp

def quantile(f, a, b, q, n):
    # Return the x where the area under f from a to x reaches q
    return a

def p_exp_between(lam, a, b):
    return 0.0
`,
            solution: `from math import exp

def quantile(f, a, b, q, n):
    h = (b - a) / n
    area = 0.0
    for i in range(n):
        area += f(a + (i + 0.5) * h) * h
        if area >= q:
            return a + (i + 1) * h
    return b

def p_exp_between(lam, a, b):
    return exp(-lam * a) - exp(-lam * b)
`,
            tests: [
              {
                name: "a quarter of Uniform(100, 200) lies below 125",
                check: "abs(quantile(lambda x: 0.01, 100, 200, 0.25, 20000) - 125) < 0.02",
              },
              {
                name: "the median of the triangle density x/2 is √2",
                check: "abs(quantile(lambda x: x / 2, 0, 2, 0.5, 20000) - 2 ** 0.5) < 0.01",
              },
              {
                name: "the 90th percentile of the triangle density is √3.6",
                check: "abs(quantile(lambda x: x / 2, 0, 2, 0.9, 20000) - 3.6 ** 0.5) < 0.01",
              },
              {
                name: "the median of Exponential(0.5) is 2 log 2",
                check: "abs(quantile(lambda x: 0.5 * 2.718281828459045 ** (-0.5 * x), 0, 40, 0.5, 20000) - 1.3862943611) < 0.01",
              },
              {
                name: "exact exponential interval",
                check: "abs(p_exp_between(0.5, 1, 3) - 0.38340049956420363) < 1e-12",
              },
              {
                name: "exact interval with rate 4",
                check: "abs(p_exp_between(4, 0.25, 0.5) - 0.23254415793482963) < 1e-12",
              },
            ],
            hints: [
              "Each strip has width h = (b − a)/n and area f(midpoint) × h. Stop as soon as the running total reaches q.",
              "P(a ≤ X ≤ b) = P(X > a) − P(X > b) = e^(−λa) − e^(−λb).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Is f(x) = 2 for 0 ≤ x ≤ 0.5 (and 0 elsewhere) a valid density?",
              options: [
                "No; density values cannot exceed 1",
                "Yes; the total area is 1",
                "No; the total area is 2",
                "Valid after dividing by 2",
              ],
              answer: 1,
              feedback: [
                "Density values can exceed 1. Only areas are probabilities, and they must total 1.",
                "Correct: the rectangle has width 0.5 and height 2, so its area is exactly 1, and f is never negative.",
                "The area is width × height = 0.5 × 2 = 1, not 2.",
                "Dividing by 2 would give total area 0.5, which is not a valid density.",
              ],
              explain: "A density needs f(x) ≥ 0 and total area 1. Here the area is 0.5 × 2 = 1, so it is valid even though f(x) = 2 > 1.",
            },
            {
              type: "fill",
              prompt: "Request gaps are exponential with mean 10 seconds. P(gap > 20 s) = ____ (4 decimal places).",
              accept: ["0.1353", ".1353"],
              explain: "Mean 10 means λ = 0.1 per second, so P(X > 20) = e^(−0.1 × 20) = e^(−2) ≈ 0.1353.",
            },
            {
              type: "scenario",
              scenario: "Requests arrive as a Poisson process at 0.1 per second. The server has been idle for 30 seconds.",
              prompt: "What is the probability that it stays idle for at least 10 more seconds?",
              options: ["e^(−4) ≈ 0.018", "e^(−1) ≈ 0.368", "e^(−3) ≈ 0.050", "1 − e^(−1) ≈ 0.632"],
              answer: 1,
              feedback: [
                "e^(−4) is P(idle for 40 s from the start); the 30 idle seconds have already happened.",
                "Correct: the waiting time is memoryless, so the past 30 s do not matter: P(X > 10) = e^(−0.1 × 10).",
                "e^(−3) is the probability of the 30 s that already passed, not of the next 10 s.",
                "That is P(an arrival within 10 s), the complement of what was asked.",
              ],
              explain: "Exponential waiting times are memoryless: P(X > 30 + 10 ∣ X > 30) = P(X > 10) = e^(−1) ≈ 0.368.",
            },
          ],
          takeaways: [
            "For continuous variables, probabilities are areas under the density and single points have probability 0.",
            "Uniform probabilities are rectangle areas; Exponential(λ) has P(X > t) = e^(−λt), mean 1/λ and no memory.",
            "Gaps between Poisson(λ) arrivals are Exponential(λ); Riemann sums approximate any area numerically.",
          ],
        },
        {
          id: "normal-distribution",
          title: "The normal distribution",
          objectives: [
            "Standardise normal variables and compute probabilities and quantiles with statistics.NormalDist",
            "Use the 68–95–99.7 rule and the quantiles 1.645 and 1.96",
            "Find the distribution of a sum of independent normal variables",
          ],
          body: `**Builds on:** densities, areas and CDFs from *Densities as areas: uniform and exponential*; Var(aX + b) = a² Var(X) and sums of independent variables from *Variance and standard deviation*.

Measurement noise, the average of many request times and the total of many small independent delays all tend to follow the same bell-shaped curve. The normal distribution is that curve. The central limit theorem in Module 4 explains why it appears so often; this lesson teaches you to compute with it.

## The normal density

X ~ N(μ, σ²) has mean μ, variance σ² (the second parameter is the variance, not the SD) and density

\`\`\`text
f(x) = 1/(σ√(2π)) × e^(−(x − μ)² / (2σ²))
\`\`\`

You will not need to manipulate this formula. What matters is its shape: symmetric about μ, highest at μ, with points of inflection at μ ± σ and tails that fall off extremely fast. Its areas cannot be written with rectangles and triangles, so you get them from software: Python's \`statistics.NormalDist\` gives the CDF and its inverse.

The **standard normal** Z ~ N(0, 1) has mean 0 and variance 1. Its CDF is written Φ(z) = P(Z ≤ z).

## Standardising

If X ~ N(μ, σ²), then

\`\`\`text
Z = (X − μ)/σ  ~  N(0, 1)
\`\`\`

Your rules for shifting and scaling already give E[Z] = 0 and Var(Z) = 1. The extra fact, which you can take as given, is that a shifted and scaled normal is still normal. Standardising turns every normal question into a question about Φ:

\`\`\`text
P(X ≤ x) = Φ((x − μ)/σ)
\`\`\`

The number z = (x − μ)/σ is the **z-score**: how many standard deviations x lies above the mean.

## Rules of thumb and quantiles

For any normal distribution:

| Interval | Probability |
|---|---|
| μ ± σ | about 0.683 |
| μ ± 2σ | about 0.954 |
| μ ± 3σ | about 0.997 |

This is the **68–95–99.7 rule**. Values beyond 3σ happen about 3 times in 1,000.

A **quantile** goes the other way: the value with a given area to its left. Two standard normal quantiles appear constantly in statistics: Φ(1.645) ≈ 0.95 and Φ(1.960) ≈ 0.975, so the middle 95% of N(0, 1) lies between −1.96 and 1.96. In Python, \`NormalDist().inv_cdf(0.975)\` returns 1.959964….

## Sums of independent normals

If X ~ N(μ₁, σ₁²) and Y ~ N(μ₂, σ₂²) are independent, then X + Y ~ N(μ₁ + μ₂, σ₁² + σ₂²). The means and variances add for any independent variables, as you proved; the new fact (again given) is that the sum stays normal.

## Worked example

A request passes through an authentication stage X ~ N(120, 16²) ms and a database stage Y ~ N(80, 12²) ms, independently. Find P(total > 240 ms) and the 95th percentile of the total.

1. **Distribution of the total.** T = X + Y has mean 120 + 80 = 200 and variance 16² + 12² = 256 + 144 = 400, so SD(T) = 20 and T ~ N(200, 20²).
2. **Standardise.** z = (240 − 200)/20 = 2.
3. **Tail.** P(T > 240) = 1 − Φ(2) ≈ 1 − 0.97725 = 0.02275, about 2.3% of requests.
4. **Percentile.** The 95th percentile is μ + 1.645σ = 200 + 1.645 × 20 ≈ 232.9 ms.
5. **Sanity check.** Adding the SDs (16 + 12 = 28) would have given a wrong, wider distribution.

## In code

\`\`\`python
from statistics import NormalDist

T = NormalDist(mu=200, sigma=20)
print(f"P(T > 240) = {1 - T.cdf(240):.5f}")
print(f"95th percentile = {T.inv_cdf(0.95):.1f} ms")
Z = NormalDist()
for k in (1, 2, 3):
    print(f"P(|Z| <= {k}) = {Z.cdf(k) - Z.cdf(-k):.4f}")
print(f"z for 0.975: {Z.inv_cdf(0.975):.4f}")
\`\`\`

\`\`\`text
P(T > 240) = 0.02275
95th percentile = 232.9 ms
P(|Z| <= 1) = 0.6827
P(|Z| <= 2) = 0.9545
P(|Z| <= 3) = 0.9973
z for 0.975: 1.9600
\`\`\`

A Riemann sum over the density formula reproduces the 68% figure without any special function, which is a good check that areas really are probabilities.

\`\`\`python
from math import exp, pi, sqrt

def phi(x):
    return exp(-x * x / 2) / sqrt(2 * pi)

n = 10_000
h = 2 / n
area = sum(phi(-1 + (i + 0.5) * h) for i in range(n)) * h
print(f"{area:.6f}")
\`\`\`

\`\`\`text
0.682689
\`\`\`

A text histogram of simulated totals, standardised, shows the bell shape. Each █ is 50 draws out of 20,000.

\`\`\`python
import numpy as np

rng = np.random.default_rng(10)
t = rng.normal(120, 16, 20_000) + rng.normal(80, 12, 20_000)
z = (t - 200) / 20
counts, edges = np.histogram(z, bins=np.arange(-3, 3.5, 0.5))
for c, left in zip(counts, edges):
    print(f"{left:+4.1f} {'█' * round(c / 50)}")
print(f"mean {t.mean():.1f}  sd {t.std():.1f}")
\`\`\`

\`\`\`text
-3.0 ██
-2.5 ███████
-2.0 ██████████████████
-1.5 █████████████████████████████████████
-1.0 ███████████████████████████████████████████████████████████
-0.5 ███████████████████████████████████████████████████████████████████████████
+0.0 ██████████████████████████████████████████████████████████████████████████████
+0.5 █████████████████████████████████████████████████████████████
+1.0 ████████████████████████████████████
+1.5 █████████████████
+2.0 ███████
+2.5 ██
mean 199.9  sd 20.1
\`\`\`

To draw the density curves for several values of σ, run this locally. The figure shows three bells centred at 0: the one with σ = 0.5 is tall and narrow, σ = 2 is low and wide, and all three enclose the same area of 1.

\`\`\`python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-6, 6, 400)
for s in (0.5, 1, 2):
    plt.plot(x, np.exp(-x**2 / (2 * s**2)) / (s * np.sqrt(2 * np.pi)), label=f"σ = {s}")
plt.legend()
plt.savefig("normal_densities.png")
\`\`\`

## Common mistakes

- **Reading N(μ, σ²) with σ in second place.** N(200, 400) has SD 20, not 400.
- **Adding SDs of independent normals.** Add variances; the SD of the sum is the square root.
- **Using 1.96 for a one-sided 95% bound.** One-sided 95% uses 1.645; 1.96 leaves 2.5% in *each* tail.
- **Assuming everything is normal.** Latencies are usually right-skewed with long tails; a normal model underestimates rare slow requests.

## Practice problems

1. Latency X ~ N(200, 30²) ms. Find P(X > 260).
2. For the same X, find the 99th percentile to 1 decimal place.
3. For the same X, find P(170 ≤ X ≤ 260) to 4 decimal places.
4. Explain why P(X = 200) = 0 even though 200 is the most likely region of values.

## Solutions

1. z = (260 − 200)/30 = 2, so P = 1 − Φ(2) ≈ 0.0228.
2. Φ⁻¹(0.99) ≈ 2.3263, so the percentile is 200 + 2.3263 × 30 ≈ 269.8 ms.
3. z-scores −1 and 2: Φ(2) − Φ(−1) ≈ 0.97725 − 0.15866 = 0.8186.
4. X is continuous, so a single value has zero width and zero area. The density is highest at 200, which means intervals near 200 have more probability than equally wide intervals elsewhere.`,
          keyTerms: [
            {
              term: "N(μ, σ²)",
              definition: "The normal distribution with mean μ and variance σ².",
            },
            {
              term: "Standard normal",
              definition: "Z ~ N(0, 1), with CDF written Φ(z).",
            },
            {
              term: "z-score",
              definition: "(x − μ)/σ: how many standard deviations x lies above the mean.",
            },
            {
              term: "Quantile",
              definition: "The value with a given probability to its left.",
            },
          ],
          exercise: {
            type: "match",
            title: "Standard normal areas",
            prompt: "Match each standard normal probability (Z ~ N(0, 1)) with its value to 4 decimal places. Use the 68–95–99.7 rule and the quantiles 1.645 and 1.96, or check with NormalDist().cdf.",
            pairs: [
              ["P(Z ≤ 0)", "0.5000"],
              ["P(−1 ≤ Z ≤ 1)", "0.6827"],
              ["P(−2 ≤ Z ≤ 2)", "0.9545"],
              ["P(Z > 1.96)", "0.0250"],
              ["P(Z ≤ 1.645)", "0.9500"],
              ["P(Z > 3)", "0.0013"],
            ],
            explain: "By symmetry P(Z ≤ 0) = 0.5. The 68–95–99.7 rule gives the ±1 and ±2 areas (0.6827 and 0.9545 more precisely). 1.96 leaves 2.5% in the upper tail and 1.645 leaves 5%. Beyond 3 SDs lies about 0.13% on each side.",
          },
          check: [
            {
              type: "single",
              prompt: "X ~ N(50, 100). What is P(X > 70)?",
              options: ["About 0.421", "About 0.023", "About 0.159", "About 0.977"],
              answer: 1,
              feedback: [
                "That uses 100 as the SD (z = 0.2). The second parameter is the variance, so the SD is 10.",
                "Correct: SD = √100 = 10, z = (70 − 50)/10 = 2, and 1 − Φ(2) ≈ 0.023.",
                "That is 1 − Φ(1), which would need an SD of 20.",
                "That is Φ(2) = P(X ≤ 70), the complement of what was asked.",
              ],
              explain: "N(50, 100) has variance 100 and SD 10. Then z = 2 and P(X > 70) = 1 − Φ(2) ≈ 0.0228.",
            },
            {
              type: "fill",
              prompt: "Latency is N(200, 30²) ms. The z-score of a 245 ms request is ____ (exact decimal).",
              accept: ["1.5", "1.50", "3/2"],
              explain: "z = (245 − 200)/30 = 45/30 = 1.5.",
            },
            {
              type: "multi",
              prompt: "Which statements about X ~ N(μ, σ²) are true?",
              options: [
                "About 95% of values lie within μ ± 1.96σ",
                "The density is symmetric about μ",
                "P(X = μ) is about 0.4",
                "The second parameter is the standard deviation",
                "SD(X + Y) = SD(X) + SD(Y) when Y is an independent normal",
              ],
              answers: [0, 1],
              feedback: [
                "Correct: Φ(1.96) ≈ 0.975 leaves 2.5% in each tail.",
                "Correct: the bell curve is a mirror image about its mean.",
                "Any single value has probability 0. About 0.4 is the height of the standard normal density at 0, which is not a probability.",
                "The second parameter is the variance σ²; N(0, 4) has SD 2.",
                "Variances add, not SDs: SD(X + Y) = √(Var(X) + Var(Y)), which is smaller than the sum of the SDs.",
              ],
              explain: "The normal density is symmetric and puts about 95% within 1.96 SDs. Single points have probability 0, N(μ, σ²) is written with the variance, and for independent normals the variances add.",
            },
          ],
          takeaways: [
            "N(μ, σ²) is written with the variance; standardise with z = (x − μ)/σ and use Φ.",
            "About 68%, 95% and 99.7% lie within 1, 2 and 3 SDs; 1.645 and 1.96 are the 95% one-sided and two-sided quantiles.",
            "Independent normals add to a normal whose mean and variance are the sums.",
          ],
        },
        {
          id: "joint-distributions-covariance-correlation",
          title: "Joint distributions, covariance and correlation",
          objectives: [
            "Read marginal and conditional distributions from a joint PMF and test independence",
            "Compute covariance and correlation, and use Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y)",
            "Explain why zero correlation does not imply independence",
          ],
          body: `**Builds on:** independence of random variables, E[XY] = E[X]E[Y] and the proof that variances add from *Variance and standard deviation*; conditional probability from *Conditional probability and independence*.

Real systems produce several numbers at once: a request has a latency *and* a payload size; a job has a CPU time *and* a memory peak. To reason about them together you need their joint distribution, and to summarise how they move together you need covariance and correlation.

## Joint and marginal distributions

The **joint PMF** of discrete X and Y is p(x, y) = P(X = x and Y = y). For each request in a log, let X = 1 if it missed the cache (0 otherwise) and Y = the number of retries:

| | Y = 0 | Y = 1 | Y = 2 | P(X = x) |
|---|---|---|---|---|
| X = 0 | 0.40 | 0.15 | 0.05 | 0.60 |
| X = 1 | 0.10 | 0.15 | 0.15 | 0.40 |
| P(Y = y) | 0.50 | 0.30 | 0.20 | 1 |

The **marginal** PMFs are the row and column totals: P(X = x) = Σᵧ p(x, y), by the law of total probability. **Conditional** distributions come from dividing a row or column by its total: P(Y = 2 ∣ X = 1) = 0.15/0.40 = 0.375, while P(Y = 2 ∣ X = 0) = 0.05/0.60 ≈ 0.083. Misses lead to more retries.

X and Y are **independent** exactly when every cell equals the product of its margins. Here p(1, 0) = 0.10 but P(X = 1) × P(Y = 0) = 0.40 × 0.50 = 0.20, so they are dependent. One failing cell is enough.

For continuous variables the same ideas use a joint density, a surface whose *volume* over a region gives a probability. This course works with the discrete case.

## Covariance

The **covariance** of X and Y, with means μ and ν, is

\`\`\`text
Cov(X, Y) = E[(X − μ)(Y − ν)] = E[XY] − μν
\`\`\`

The second form follows by expanding and using linearity, exactly as in the proof of Var(X) = E[X²] − μ². Covariance is positive when X and Y tend to be above their means together, negative when one tends to be high while the other is low. Note that Cov(X, X) = Var(X).

From the variance-of-a-sum proof in Module 2, for **any** X and Y:

\`\`\`text
Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y)
\`\`\`

Independence implies E[XY] = μν, hence Cov(X, Y) = 0, which recovers the rule that variances of independent variables add.

**Zero covariance does not imply independence.** Let X be uniform on {−1, 0, 1} and Y = X². Then E[X] = 0 and E[XY] = E[X³] = 0, so Cov(X, Y) = 0. Yet Y is completely determined by X: P(Y = 0 ∣ X = 0) = 1, while P(Y = 0) = 1/3. Covariance only detects *linear* association.

## Correlation

Covariance has awkward units (ms × bytes) and grows if you rescale either variable. The **correlation** removes both problems:

\`\`\`text
ρ(X, Y) = Cov(X, Y) / (SD(X) × SD(Y))
\`\`\`

It is unit-free and always lies between −1 and 1 (a consequence of the Cauchy–Schwarz inequality). ρ = 1 or −1 exactly when Y is a linear function of X; ρ = 0 means no linear association, which, as the example shows, is weaker than independence.

## Worked example

Compute Cov(X, Y) and ρ(X, Y) for the cache-and-retry table.

1. **Means.** E[X] = P(X = 1) = 0.40. E[Y] = 0 × 0.50 + 1 × 0.30 + 2 × 0.20 = 0.70.
2. **E[XY].** Only cells with X = 1 and Y > 0 contribute: 1 × 1 × 0.15 + 1 × 2 × 0.15 = 0.45.
3. **Covariance.** Cov(X, Y) = 0.45 − 0.40 × 0.70 = 0.45 − 0.28 = 0.17. Positive, as the conditional retry probabilities suggested.
4. **Variances.** X is Bernoulli(0.4): Var(X) = 0.4 × 0.6 = 0.24. E[Y²] = 0.30 + 4 × 0.20 = 1.10, so Var(Y) = 1.10 − 0.49 = 0.61.
5. **Correlation.** ρ = 0.17/√(0.24 × 0.61) = 0.17/√0.1464 ≈ 0.17/0.3826 ≈ 0.444, a moderate positive linear association.

## In code

Store a joint PMF as a dictionary keyed by (x, y) pairs.

\`\`\`python
from math import sqrt

joint = {(0, 0): 0.40, (0, 1): 0.15, (0, 2): 0.05,
         (1, 0): 0.10, (1, 1): 0.15, (1, 2): 0.15}

def E(g):
    return sum(g(x, y) * p for (x, y), p in joint.items())

mx, my = E(lambda x, y: x), E(lambda x, y: y)
cov = E(lambda x, y: x * y) - mx * my
vx = E(lambda x, y: x * x) - mx ** 2
vy = E(lambda x, y: y * y) - my ** 2
print(f"Cov = {cov:.2f}, rho = {cov / sqrt(vx * vy):.3f}")
print(f"Var(X + Y) = {E(lambda x, y: (x + y) ** 2) - (mx + my) ** 2:.2f} = {vx:.2f} + {vy:.2f} + 2 × {cov:.2f}")
\`\`\`

\`\`\`text
Cov = 0.17, rho = 0.444
Var(X + Y) = 1.19 = 0.24 + 0.61 + 2 × 0.17
\`\`\`

The zero-covariance example, checked exactly:

\`\`\`python
from fractions import Fraction

pmf = {x: Fraction(1, 3) for x in (-1, 0, 1)}
ex = sum(x * p for x, p in pmf.items())
exy = sum(x * x**2 * p for x, p in pmf.items())
ey = sum(x**2 * p for x, p in pmf.items())
print("Cov =", exy - ex * ey, "  P(Y=0) =", pmf[0], "  P(Y=0 | X=0) = 1")
\`\`\`

\`\`\`text
Cov = 0   P(Y=0) = 1/3   P(Y=0 | X=0) = 1
\`\`\`

With NumPy you can generate correlated data and measure ρ. Here Y = X + noise, so ρ = 1/√2 ≈ 0.707 in theory.

\`\`\`python
import numpy as np

rng = np.random.default_rng(12)
x = rng.normal(0, 1, 50_000)
y = x + rng.normal(0, 1, 50_000)
print(f"{np.corrcoef(x, y)[0, 1]:.3f}")
\`\`\`

\`\`\`text
0.705
\`\`\`

## Common mistakes

- **Adding variances of dependent variables.** For the table, Var(X) + Var(Y) = 0.85, but Var(X + Y) = 0.85 + 2 × 0.17 = 1.19.
- **Reading zero correlation as independence.** Y = X² has ρ = 0 with a symmetric X and is completely determined by it.
- **Reading correlation as causation.** Misses and retries are correlated; the table alone cannot say which causes which, or whether a third factor such as server load drives both.
- **Comparing covariances across units.** Use the unit-free correlation.

## Practice problems

1. From the table, find P(X = 1 ∣ Y = 2).
2. Find Var(X − Y) for the table, using Cov(X, −Y) = −Cov(X, Y).
3. X and Y each have variance 4 and Cov(X, Y) = −1. Find Var(X + Y) and ρ(X, Y).
4. Show that X uniform on {−1, 0, 1} and Y = X² are not independent by finding one cell of the joint PMF that is not the product of its margins.

## Solutions

1. P(X = 1 ∣ Y = 2) = 0.15/0.20 = 0.75.
2. Var(X − Y) = Var(X) + Var(Y) − 2 Cov(X, Y) = 0.24 + 0.61 − 0.34 = 0.51.
3. Var(X + Y) = 4 + 4 − 2 = 6. ρ = −1/(2 × 2) = −0.25.
4. P(X = 0 and Y = 0) = 1/3, but P(X = 0) × P(Y = 0) = 1/3 × 1/3 = 1/9.`,
          keyTerms: [
            {
              term: "Joint PMF",
              definition: "p(x, y) = P(X = x and Y = y).",
            },
            {
              term: "Marginal distribution",
              definition: "The distribution of one variable alone, found by summing the joint PMF over the other.",
            },
            {
              term: "Covariance",
              definition: "Cov(X, Y) = E[XY] − E[X]E[Y].",
            },
            {
              term: "Correlation",
              definition: "ρ = Cov(X, Y)/(SD(X) SD(Y)), between −1 and 1.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Covariance and correlation from a joint PMF",
            prompt: `A joint PMF is given as a dictionary mapping \`(x, y)\` pairs to probabilities.

1. Write \`covariance(joint)\` returning E[XY] − E[X]E[Y].
2. Write \`correlation(joint)\` returning Cov(X, Y)/(SD(X) × SD(Y)).

Test your functions on the cache-and-retry table from the lesson.`,
            starter: `from math import sqrt

table = {(0, 0): 0.40, (0, 1): 0.15, (0, 2): 0.05,
         (1, 0): 0.10, (1, 1): 0.15, (1, 2): 0.15}

def covariance(joint):
    return 0.0

def correlation(joint):
    return 0.0
`,
            solution: `from math import sqrt

table = {(0, 0): 0.40, (0, 1): 0.15, (0, 2): 0.05,
         (1, 0): 0.10, (1, 1): 0.15, (1, 2): 0.15}

def expect(joint, g):
    return sum(g(x, y) * p for (x, y), p in joint.items())

def covariance(joint):
    mx = expect(joint, lambda x, y: x)
    my = expect(joint, lambda x, y: y)
    return expect(joint, lambda x, y: x * y) - mx * my

def correlation(joint):
    vx = expect(joint, lambda x, y: x * x) - expect(joint, lambda x, y: x) ** 2
    vy = expect(joint, lambda x, y: y * y) - expect(joint, lambda x, y: y) ** 2
    return covariance(joint) / sqrt(vx * vy)
`,
            tests: [
              {
                name: "table covariance is 0.17",
                check: "abs(covariance(table) - 0.17) < 1e-9",
              },
              {
                name: "table correlation is about 0.444",
                check: "abs(correlation(table) - 0.4443) < 1e-3",
              },
              {
                name: "Y = X² has zero covariance",
                check: "abs(covariance({(-1, 1): 1/3, (0, 0): 1/3, (1, 1): 1/3})) < 1e-12",
              },
              {
                name: "Y = X gives correlation 1",
                check: "abs(correlation({(0, 0): 0.5, (1, 1): 0.5}) - 1) < 1e-9",
              },
              {
                name: "Y = 1 − X gives correlation −1",
                check: "abs(correlation({(0, 1): 0.5, (1, 0): 0.5}) + 1) < 1e-9",
              },
            ],
            hints: [
              "Write a helper that computes E[g(X, Y)] = Σ g(x, y) p(x, y) over the dictionary.",
              "Var(X) = E[X²] − (E[X])², and the same for Y.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Var(X) = 5, Var(Y) = 3 and Cov(X, Y) = 2. What is Var(X + Y)?",
              options: ["8", "12", "10", "4"],
              answer: 1,
              feedback: [
                "8 adds the variances but drops the covariance term, which only works for uncorrelated variables.",
                "Correct: 5 + 3 + 2 × 2 = 12.",
                "10 adds the covariance once; the formula has 2 Cov(X, Y).",
                "4 subtracts 2 Cov(X, Y), which is the formula for Var(X − Y).",
              ],
              explain: "Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y) = 5 + 3 + 4 = 12.",
            },
            {
              type: "scenario",
              scenario: "An engineer finds that request size and latency have correlation close to 0 across a large log and concludes that latency does not depend on size.",
              prompt: "Which response is best?",
              options: [
                "The conclusion is correct for a large log",
                "A non-linear relationship can still exist",
                "Correlation near 0 means the variables are independent",
                "Covariance would give a more reliable answer",
              ],
              answer: 1,
              feedback: [
                "A large sample makes the estimate of ρ precise, but ρ only measures linear association.",
                "Correct: zero correlation rules out a linear trend only; latency could, for example, be high for both very small and very large requests.",
                "Independence implies zero correlation, but not the other way round, as Y = X² shows.",
                "Covariance is zero exactly when correlation is zero, so it cannot add information here.",
              ],
              explain: "Correlation measures linear association. A U-shaped relationship can have ρ = 0 while latency depends strongly on size.",
            },
            {
              type: "fill",
              prompt: "Cov(X, Y) = 6, SD(X) = 3 and SD(Y) = 4. The correlation ρ(X, Y) = ____ (exact decimal).",
              accept: ["0.5", ".5", "1/2", "0.50"],
              explain: "Correlation divides the covariance by both standard deviations: ρ = 6/(3 × 4) = 0.5.",
            },
          ],
          takeaways: [
            "Marginals are row and column sums of a joint PMF; independence needs every cell to equal the product of its margins.",
            "Cov(X, Y) = E[XY] − E[X]E[Y] and Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y) for any X and Y.",
            "Correlation is unit-free and lies in [−1, 1]; zero correlation does not imply independence.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "X ~ Uniform(2, 10). P(X > 8) = ____ (exact decimal).",
            accept: ["0.25", ".25", "1/4", "0.250"],
            explain: "The density is 1/8 on [2, 10], so P(X > 8) is a rectangle of width 2 and height 1/8: area 0.25.",
          },
          {
            type: "single",
            prompt: "Gaps between requests are exponential with mean 0.25 seconds. What is P(gap > 1 second)?",
            options: ["e^(−0.25)", "1 − e^(−4)", "e^(−1)", "e^(−4)"],
            answer: 3,
            feedback: [
              "That treats 0.25 as the rate; a mean of 0.25 s means the rate is λ = 4 per second.",
              "That is P(gap ≤ 1 s), the complement.",
              "That uses a rate of 1 per second; a mean gap of 0.25 s means 4 gaps per second.",
              "Correct: λ = 1/0.25 = 4, so P(X > 1) = e^(−4) ≈ 0.018.",
            ],
            explain: "For Exponential(λ), the mean is 1/λ, so λ = 4 and P(X > 1) = e^(−4 × 1) ≈ 0.0183.",
          },
          {
            type: "scenario",
            scenario: "Latency is modelled as N(180, 25²) ms. The team wants a threshold T such that 95% of requests finish within T.",
            prompt: "What is T?",
            options: ["About 205 ms", "About 229 ms", "About 221 ms", "About 238 ms"],
            answer: 2,
            feedback: [
              "That is μ + σ, which covers only about 84%.",
              "That uses 1.96, which leaves 2.5% above; a one-sided 95% bound needs 1.645.",
              "Correct: T = 180 + 1.645 × 25 ≈ 221.1 ms.",
              "That uses 2.326, the 99th percentile.",
            ],
            explain: "The 95th percentile of N(μ, σ²) is μ + 1.645σ = 180 + 41.1 ≈ 221 ms.",
          },
          {
            type: "multi",
            prompt: "X is a continuous random variable with density f. Which statements must be true?",
            options: [
              "P(X = 3) = 0",
              "f(x) ≤ 1 for every x",
              "P(1 ≤ X ≤ 2) = P(1 < X < 2)",
              "The total area under f is 1",
              "f(x) ≥ 0 for every x",
            ],
            answers: [0, 2, 3, 4],
            feedback: [
              "Correct: a single point has zero width, so zero area.",
              "Not required: f(x) = 2 on [0, 0.5] is a valid density.",
              "Correct: the endpoints have probability 0, so including them changes nothing.",
              "Correct: the total probability is 1.",
              "Correct: a negative density would give some interval a negative probability.",
            ],
            explain: "Densities give probabilities as areas: single points have zero area, so endpoints do not matter; f is never negative and the total area is 1. Density values are not probabilities and may exceed 1.",
          },
          {
            type: "fill",
            prompt: "E[XY] = 3.5, E[X] = 1.5 and E[Y] = 2. Cov(X, Y) = ____ (exact decimal).",
            accept: ["0.5", ".5", "1/2", "0.50"],
            explain: "Cov(X, Y) = E[XY] − E[X]E[Y] = 3.5 − 3 = 0.5.",
          },
          {
            type: "order",
            prompt: "Order these standard normal probabilities from smallest to largest.",
            items: ["P(Z > 3)", "P(Z > 1.96)", "P(−1 ≤ Z ≤ 1)", "P(Z ≤ 1.645)"],
            explain: "The values are about 0.0013, 0.025, 0.683 and 0.950.",
          },
          {
            type: "single",
            prompt: "X has density f(x) = x/2 on [0, 2]. What is P(X ≤ 0.5)?",
            options: ["1/4", "1/8", "1/16", "15/16"],
            answer: 2,
            feedback: [
              "1/4 would be right for a uniform density; this one puts more area on the right.",
              "1/8 is base × height = 0.5 × 0.25, the area of a rectangle; a triangle has half that.",
              "Correct: a triangle with base 1/2 and height f(0.5) = 1/4 has area 1/16.",
              "15/16 is P(X > 0.5), the area to the right.",
            ],
            explain: "F(x) = x²/4 for this triangle, so P(X ≤ 0.5) = 0.25/4 = 1/16.",
          },
          {
            type: "short",
            prompt: "Give an example of two random variables with zero covariance that are not independent, and explain what this shows about covariance.",
            modelAnswer: "Let X be uniform on {−1, 0, 1} and Y = X². Then E[X] = 0 and E[XY] = E[X³] = 0, so Cov(X, Y) = 0. But Y is determined by X: P(Y = 0 ∣ X = 0) = 1 while P(Y = 0) = 1/3, so they are dependent. Covariance (and correlation) only measure linear association; a symmetric non-linear relationship can have zero covariance. Independence implies zero covariance, but not conversely.",
            keyPoints: [
              "A concrete pair such as X uniform on {−1, 0, 1} and Y = X²",
              "A calculation showing the covariance is 0",
              "A check showing the variables are dependent",
              "Covariance measures only linear association; zero covariance does not imply independence",
            ],
          },
        ],
      },
    },
    {
      id: "limit-theorems-and-simulation",
      title: "Limit theorems and simulation",
      summary: "Explain why averages and simulations work: the law of large numbers, Monte Carlo error, the Markov and Chebyshev bounds and the central limit theorem.",
      lessons: [
        {
          id: "law-of-large-numbers-monte-carlo",
          title: "The law of large numbers and Monte Carlo",
          objectives: [
            "Prove that the sample mean has expectation μ and variance σ²/n",
            "State the weak law of large numbers and explain what it does and does not promise",
            "Estimate quantities by Monte Carlo simulation and size a simulation from its standard error",
          ],
          body: `**Builds on:** linearity of expectation from *Expectation, linearity and indicators*; Var(aX) = a² Var(X) and variances of independent sums from *Variance and standard deviation*; Bernoulli variables from *Bernoulli, binomial, geometric and Poisson*; areas as probabilities from *Densities as areas: uniform and exponential*.

Every simulation in this course has used the same move: run an experiment many times and average. This lesson explains why that works, how quickly it works, and how to use it on problems with no tidy formula. Using randomness to compute is called the **Monte Carlo method**.

## The sample mean

Let X₁, X₂, …, Xₙ be **independent and identically distributed** (i.i.d.): independent repetitions of the same experiment, each with mean μ and variance σ². Their **sample mean** is

\`\`\`text
x̄ₙ = (X₁ + X₂ + … + Xₙ)/n
\`\`\`

The sample mean is itself a random variable: run the n experiments again and you get a different value.

**Theorem.** E[x̄ₙ] = μ and Var(x̄ₙ) = σ²/n.

**Proof.** By linearity, E[x̄ₙ] = (1/n)(μ + … + μ) = (1/n)(nμ) = μ. For the variance, independence lets the variances add, and scaling by 1/n multiplies the variance by 1/n²:

\`\`\`text
Var(x̄ₙ) = (1/n²) × (Var(X₁) + … + Var(Xₙ)) = (1/n²) × nσ² = σ²/n
\`\`\`

∎ The standard deviation of the sample mean, σ/√n, is called the **standard error**. It shrinks like 1/√n: to halve the error you need **four times** as many samples, and each extra decimal digit of accuracy costs a factor of 100.

## The law of large numbers

**Weak law of large numbers.** For i.i.d. X₁, X₂, … with mean μ and finite variance, and for every tolerance ε > 0, the probability that x̄ₙ differs from μ by at least ε tends to 0 as n → ∞:

\`\`\`text
P(|x̄ₙ − μ| ≥ ε) → 0
\`\`\`

In words: with enough samples, the sample mean is very probably very close to the true mean. You will prove this in the next lesson with Chebyshev's inequality. It is the reason that long-run frequencies match probabilities: the fraction of runs in which an event A happens is the sample mean of Bernoulli indicators, whose mean is P(A).

The law says nothing about any *particular* run being "due" to correct itself. Early deviations are not cancelled by later opposite deviations; they are diluted by the growing number of samples.

## Monte Carlo estimation

To estimate a probability p, simulate n independent runs and report the fraction p̂ of runs in which the event happened. Then p̂ is a sample mean of Bernoulli(p) indicators, so E[p̂] = p and

\`\`\`text
SE(p̂) = √(p(1 − p)/n)
\`\`\`

**Estimating π.** Throw n points uniformly into the unit square. The quarter disc x² + y² ≤ 1 has area π/4, so each point lands inside with probability π/4, and 4p̂ estimates π. Its standard error is 4√((π/4)(1 − π/4)/n) ≈ 1.642/√n: about 0.016 with 10,000 points.

Monte Carlo shines when exact calculation is hopeless. Nobody wants to work out by hand the expected *maximum* number of keys in any bucket when 100 keys are hashed into 100 buckets, but a simulation estimates it in a few lines.

## Worked example

You want to estimate the probability p that a randomised test is flaky, and you expect p to be near 0.5. How many runs n make the standard error at most 0.005?

1. **Standard error.** SE = √(p(1 − p)/n).
2. **Worst case.** p(1 − p) is largest at p = 1/2, where it equals 1/4. Using it makes the answer safe for any p.
3. **Solve.** √(0.25/n) ≤ 0.005 ⟺ 0.25/n ≤ 0.000025 ⟺ n ≥ 10,000.
4. **Interpret.** With 10,000 runs, the estimate typically lands within about 0.005 of the truth. To reach 0.0025 you would need 40,000 runs.

## In code

\`\`\`python
import random
from math import pi

rng = random.Random(1)
hits = 0
for n in range(1, 100_001):
    x, y = rng.random(), rng.random()
    hits += x * x + y * y <= 1
    if n in (10, 100, 1_000, 10_000, 100_000):
        est = 4 * hits / n
        print(f"n={n:>7}  estimate={est:.4f}  error={est - pi:+.4f}  SE={1.642 / n ** 0.5:.4f}")
\`\`\`

\`\`\`text
n=     10  estimate=3.6000  error=+0.4584  SE=0.5192
n=    100  estimate=3.2000  error=+0.0584  SE=0.1642
n=   1000  estimate=3.1120  error=-0.0296  SE=0.0519
n=  10000  estimate=3.1416  error=+0.0000  SE=0.0164
n= 100000  estimate=3.1378  error=-0.0038  SE=0.0052
\`\`\`

The errors shrink roughly like 1/√n, the standard error column. A text plot of the running mean of die rolls shows the law of large numbers: each row is the average after more rolls, and the marker settles at 3.5.

\`\`\`python
import random

rng = random.Random(3)
total = 0
for n in range(1, 4097):
    total += rng.randint(1, 6)
    if n & (n - 1) == 0:          # n is a power of two
        mean = total / n
        pos = round((mean - 1) / 5 * 40)
        print(f"{n:5d} |{' ' * pos}●{' ' * (40 - pos)}| {mean:.3f}")
\`\`\`

\`\`\`text
    1 |        ●                                | 2.000
    2 |                    ●                    | 3.500
    4 |                    ●                    | 3.500
    8 |                        ●                | 4.000
   16 |                     ●                   | 3.625
   32 |                      ●                  | 3.812
   64 |                      ●                  | 3.719
  128 |                     ●                   | 3.609
  256 |                     ●                   | 3.637
  512 |                    ●                    | 3.502
 1024 |                    ●                    | 3.512
 2048 |                    ●                    | 3.477
 4096 |                    ●                    | 3.496
\`\`\`

The vectorised NumPy version estimates the expected maximum bucket load, a quantity with no simple formula.

\`\`\`python
import numpy as np

rng = np.random.default_rng(2024)
trials, keys, buckets = 20_000, 100, 100
loads = np.zeros((trials, buckets), dtype=int)
idx = rng.integers(0, buckets, size=(trials, keys))
np.add.at(loads, (np.arange(trials)[:, None], idx), 1)
max_load = loads.max(axis=1)
print(f"mean max load {max_load.mean():.3f}, SE {max_load.std(ddof=1) / np.sqrt(trials):.3f}")
\`\`\`

\`\`\`text
mean max load 4.238, SE 0.005
\`\`\`

Here \`np.add.at\` adds 1 to a bucket for every key that lands in it, even when several keys of one trial share the bucket.

## Common mistakes

- **Expecting error to shrink like 1/n.** It shrinks like 1/√n; 100 times more samples buy only one more decimal digit.
- **Believing in compensation.** After ten heads, the next flip is still 50:50. The law works by dilution, not correction.
- **Forgetting the seed.** Unseeded simulations give different numbers on every run and cannot be checked or reproduced.
- **Reporting an estimate without its standard error.** 0.547 means little until you know whether the uncertainty is 0.001 or 0.05.

## Practice problems

1. Measurements have SD σ = 10 ms. What is the standard error of the mean of 25 independent measurements?
2. How many points does the π estimator need for a standard error of at most 0.01? Use SE ≈ 4√((π/4)(1 − π/4)/n).
3. A Monte Carlo estimate of a probability near 0.1 uses 3,600 runs. Find its standard error.
4. A colleague's simulation with n = 1,000 gave 0.52 and with n = 4,000 gave 0.49. Is this evidence of a bug?

## Solutions

1. SE = 10/√25 = 2 ms.
2. Square both sides of 4√((π/4)(1 − π/4)/n) ≤ 0.01: n ≥ 16 × (π/4)(1 − π/4)/0.0001 ≈ 26,967.7, so you need n = 26,968 points.
3. √(0.1 × 0.9/3,600) = √0.000025 = 0.005.
4. No. With p near 0.5 the standard errors are about √(0.25/1,000) ≈ 0.016 and √(0.25/4,000) ≈ 0.008. Both estimates are within two standard errors of 0.5, so the difference is consistent with ordinary sampling variation.`,
          keyTerms: [
            {
              term: "i.i.d.",
              definition: "Independent and identically distributed: independent repetitions of the same random experiment.",
            },
            {
              term: "Sample mean",
              definition: "x̄ₙ = (X₁ + … + Xₙ)/n.",
            },
            {
              term: "Standard error",
              definition: "The standard deviation of an estimator; σ/√n for a sample mean.",
            },
            {
              term: "Monte Carlo method",
              definition: "Estimating a quantity by averaging the results of many random simulations.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Monte Carlo volume of a ball",
            prompt: `The lesson estimated the area of a quarter disc. The same method gives the volume of the unit ball x₁² + … + x_d² ≤ 1 in any number of dimensions d.

1. Write \`standard_error(p, n)\` returning √(p(1 − p)/n), the standard error of a Monte Carlo probability estimate.
2. Write \`mc_ball_volume(d, n, seed)\` that creates its own generator with \`rng = random.Random(seed)\`, draws \`n\` points uniformly from the cube [−1, 1]ᵈ, and returns a tuple \`(estimate, se)\`. The cube has volume 2ᵈ, so the estimate is 2ᵈ × p̂, where p̂ is the fraction of points inside the ball. The second value is the standard error **of the volume estimate**, computed from p̂.

Using your own seeded generator makes the estimate reproducible. For d = 2 the ball is a disc, so the estimate is close to π.`,
            starter: `import random
from math import sqrt

def standard_error(p, n):
    return 0.0

def mc_ball_volume(d, n, seed):
    # Return (estimated volume, standard error of that estimate)
    return (3.0, 0.0)
`,
            solution: `import random
from math import sqrt

def standard_error(p, n):
    return sqrt(p * (1 - p) / n)

def mc_ball_volume(d, n, seed):
    rng = random.Random(seed)
    hits = 0
    for _ in range(n):
        if sum(rng.uniform(-1, 1) ** 2 for _ in range(d)) <= 1:
            hits += 1
    p_hat = hits / n
    return (2 ** d * p_hat, 2 ** d * standard_error(p_hat, n))
`,
            tests: [
              {
                name: "standard error for p = 0.5, n = 10,000",
                check: "abs(standard_error(0.5, 10000) - 0.005) < 1e-12",
              },
              {
                name: "standard error for p = 0.1, n = 3,600",
                check: "abs(standard_error(0.1, 3600) - 0.005) < 1e-12",
              },
              {
                name: "standard error for p = 0.2, n = 10,000",
                check: "abs(standard_error(0.2, 10000) - 0.004) < 1e-12",
              },
              {
                name: "two dimensions land near π",
                check: "abs(mc_ball_volume(2, 20000, 1)[0] - 3.14159) < 0.06",
              },
              {
                name: "three dimensions land near 4π/3",
                check: "abs(mc_ball_volume(3, 20000, 2)[0] - 4.18879) < 0.15",
              },
              {
                name: "the standard error is scaled by the volume of the cube",
                check: "(lambda r: abs(r[1] - 8 * (r[0] / 8 * (1 - r[0] / 8) / 20000) ** 0.5) < 1e-9)(mc_ball_volume(3, 20000, 3))",
              },
              {
                name: "in one dimension every point is inside",
                check: "mc_ball_volume(1, 500, 4) == (2, 0)",
              },
              {
                name: "the same seed gives the same estimate",
                check: "mc_ball_volume(2, 2000, 7) == mc_ball_volume(2, 2000, 7)",
              },
              {
                name: "different seeds give different estimates",
                check: "len({mc_ball_volume(2, 2000, s)[0] for s in range(1, 7)}) > 1",
              },
            ],
            hints: [
              "A coordinate uniform on [−1, 1] is rng.uniform(-1, 1). A point is inside when the sum of its d squared coordinates is at most 1.",
              "SD(aX) = |a| × SD(X), so multiplying p̂ by 2ᵈ multiplies its standard error by 2ᵈ too.",
              "With 20,000 points the standard error is about 0.012 for d = 2 and 0.028 for d = 3, so the test tolerances are generous.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A simulation's standard error is too large. By what factor must you multiply the number of runs to halve it?",
              options: ["2", "4", "√2", "8"],
              answer: 1,
              feedback: [
                "Doubling n divides the standard error by √2, not 2.",
                "Correct: the standard error is proportional to 1/√n, so halving it needs 4 times the runs.",
                "Multiplying n by √2 reduces the error by only about 16%.",
                "Eight times the runs reduces the error by a factor of √8 ≈ 2.83, more than needed.",
              ],
              explain: "SE ∝ 1/√n. To halve it, √n must double, so n must be multiplied by 4.",
            },
            {
              type: "fill",
              prompt: "Measurements have SD σ = 30 ms. The standard error of the mean of 100 independent measurements is ____ ms.",
              accept: ["3", "3.0", "3 ms"],
              explain: "SE = σ/√n = 30/√100 = 3 ms.",
            },
            {
              type: "scenario",
              scenario: "A fair-coin simulation shows 60 heads in its first 100 flips.",
              prompt: "What is the best prediction for the number of heads in the next 100 flips?",
              options: ["About 40 heads", "About 50 heads", "About 60 heads", "Exactly 50 heads"],
              answer: 1,
              feedback: [
                "This assumes the excess must be cancelled. Independent flips have no memory; the law of large numbers works by dilution.",
                "Correct: each of the next 100 flips is heads with probability 1/2, so the expected count is 50.",
                "The first 100 flips do not change the probability of later ones.",
                "50 is the expected count, but the actual count varies (SD 5); exactly 50 has probability only about 0.08.",
              ],
              explain: "The flips are independent, so the next 100 have expected value 50 heads. The overall proportion moves towards 1/2 because the early excess is diluted, not cancelled.",
            },
          ],
          takeaways: [
            "The sample mean has mean μ and standard error σ/√n; four times the samples halve the error.",
            "The law of large numbers makes long-run frequencies match probabilities by dilution, not compensation.",
            "Monte Carlo estimates need a fixed seed and a reported standard error.",
          ],
        },
        {
          id: "markov-chebyshev-bounds",
          title: "Markov and Chebyshev bounds",
          objectives: [
            "Prove Markov's inequality with an indicator and Chebyshev's inequality from Markov's",
            "Apply both bounds and compare them with exact probabilities",
            "Prove the weak law of large numbers and size a simulation with a guaranteed accuracy",
          ],
          body: `**Builds on:** expectation, linearity and indicators from *Expectation, linearity and indicators*; variance from *Variance and standard deviation*; the sample mean and the law of large numbers from *The law of large numbers and Monte Carlo*.

Sometimes you know only a mean, or a mean and a variance, and nothing about the shape of the distribution. Two inequalities still let you bound the probability of extreme values. They are often loose, but they are *guaranteed*, and one of them proves the law of large numbers.

## Markov's inequality

**Theorem (Markov).** If X ≥ 0 and a > 0, then

\`\`\`text
P(X ≥ a) ≤ E[X]/a
\`\`\`

**Proof.** Let I be the indicator of the event X ≥ a. Compare a × I with X outcome by outcome. If X ≥ a, then a × I = a ≤ X. If X < a, then a × I = 0 ≤ X, because X is non-negative. So a × I ≤ X for every outcome. Expectation preserves this ordering (X − a × I is a non-negative variable, so its expectation is non-negative, and linearity splits it), giving a × P(X ≥ a) = E[a × I] ≤ E[X]. Divide by a. ∎

**Example.** Mean latency is 50 ms. Without any other information, P(latency ≥ 500 ms) ≤ 50/500 = 0.1. At most 10% of requests can take ten times the mean, whatever the distribution.

**Randomised quicksort.** On 100 values the expected number of comparisons is about 647.9. Markov gives P(at least 1,296 comparisons) ≤ 647.9/1,296 ≈ 0.5: a run costing twice the expectation happens at most half the time. Repeating the algorithm on failure turns this into a strong guarantee.

Markov needs X ≥ 0. For a variable that can be negative, the bound can fail completely.

## Chebyshev's inequality

**Theorem (Chebyshev).** If X has mean μ and standard deviation σ > 0, then for every k > 0, the probability that X is at least kσ away from μ is at most 1/k²:

\`\`\`text
P(|X − μ| ≥ kσ) ≤ 1/k²
\`\`\`

**Proof.** Let Y = (X − μ)². Then Y ≥ 0 and E[Y] = Var(X) = σ². Being at least kσ from μ is the same event as Y ≥ k²σ², because both sides of the distance are non-negative and squaring preserves order. Markov's inequality applied to Y with a = k²σ² gives P(Y ≥ k²σ²) ≤ σ²/(k²σ²) = 1/k². ∎

So at least 75% of any distribution lies within 2 SDs of its mean, and at least 8/9 ≈ 89% within 3 SDs. For a normal distribution the true figures are 95.4% and 99.7%: Chebyshev pays for its generality with slack.

## Proving the law of large numbers

Apply Chebyshev to the sample mean x̄ₙ of i.i.d. variables with mean μ and variance σ². From the previous lesson, E[x̄ₙ] = μ and Var(x̄ₙ) = σ²/n. Write ε = kσ/√n, the distance in units of the standard error. Then 1/k² = σ²/(nε²), so

\`\`\`text
P(|x̄ₙ − μ| ≥ ε) ≤ σ²/(nε²)
\`\`\`

For fixed ε the right side tends to 0 as n grows. That is the weak law of large numbers. ∎

The bound also answers a planning question with a guarantee. For a Monte Carlo estimate of a probability, σ² = p(1 − p) ≤ 1/4, so to be within ε of the truth with probability at least 1 − δ it is enough that

\`\`\`text
n ≥ 1/(4ε²δ)
\`\`\`

## Worked example

Compare Markov and Chebyshev with the exact answer for X ~ Binomial(100, 0.5), the number of heads in 100 fair flips.

1. **Moments.** μ = np = 50 and σ² = np(1 − p) = 25, so σ = 5.
2. **Markov.** P(X ≥ 60) ≤ 50/60 ≈ 0.833.
3. **Chebyshev.** X ≥ 60 or X ≤ 40 means being at least 10 = 2σ from the mean, so that two-sided event has probability at most 1/2² = 0.25. By symmetry of this binomial the upper tail is half the two-sided probability, so P(X ≥ 60) ≤ 0.125.
4. **Exact.** Summing the binomial PMF gives P(X ≥ 60) ≈ 0.0284 and the two-sided probability ≈ 0.0569.
5. **Lesson.** Markov uses only the mean and is weakest; Chebyshev adds the variance and does better; the exact answer is far smaller. The bounds are guarantees, not estimates.

## In code

\`\`\`python
from math import comb

n = 100
pmf = [comb(n, k) / 2 ** n for k in range(n + 1)]
upper = sum(pmf[60:])
two_sided = upper + sum(pmf[:41])
print(f"Markov    P(X >= 60) <= {50 / 60:.3f}")
print(f"Chebyshev two-sided  <= {1 / 2 ** 2:.3f}")
print(f"exact     P(X >= 60) =  {upper:.4f}, two-sided = {two_sided:.4f}")
\`\`\`

\`\`\`text
Markov    P(X >= 60) <= 0.833
Chebyshev two-sided  <= 0.250
exact     P(X >= 60) =  0.0284, two-sided = 0.0569
\`\`\`

A simulation with a skewed distribution shows both bounds hold even when the distribution is far from normal. Here X is exponential with mean 1 (so σ = 1).

\`\`\`python
import numpy as np

rng = np.random.default_rng(13)
x = rng.exponential(1.0, 1_000_000)
for a in (2, 4, 8):
    print(f"P(X >= {a}) = {np.mean(x >= a):.4f}   Markov bound {1 / a:.3f}")
for k in (2, 3):
    print(f"P(|X - 1| >= {k}) = {np.mean(np.abs(x - 1) >= k):.4f}   Chebyshev bound {1 / k**2:.3f}")
\`\`\`

\`\`\`text
P(X >= 2) = 0.1348   Markov bound 0.500
P(X >= 4) = 0.0183   Markov bound 0.250
P(X >= 8) = 0.0003   Markov bound 0.125
P(|X - 1| >= 2) = 0.0497   Chebyshev bound 0.250
P(|X - 1| >= 3) = 0.0183   Chebyshev bound 0.111
\`\`\`

The sample-size rule for ε = δ = 0.05 asks for 2,000 runs. The central limit theorem in the next lesson will show that far fewer usually suffice, at the price of an approximation.

\`\`\`python
eps, delta = 0.05, 0.05
print("Chebyshev sample size:", round(1 / (4 * eps**2 * delta)))
\`\`\`

\`\`\`text
Chebyshev sample size: 2000
\`\`\`

## Common mistakes

- **Using Markov on a variable that can be negative.** The proof needs X ≥ 0.
- **Treating a bound as an estimate.** "P ≤ 0.25" says the probability is at most 0.25; it may be far smaller.
- **Forgetting the two tails.** Chebyshev bounds both tails together; a one-sided bound needs extra information such as symmetry.
- **Assuming Chebyshev is tight for normal data.** For normal data use the normal distribution; Chebyshev is for when you know nothing about shape.

## Practice problems

1. Files on a server have mean size 2 MB. Bound the fraction of files of size at least 10 MB.
2. A variable has mean 100 and SD 10. Bound the probability that it is at least 30 away from 100, and compare with the exact value for a normal distribution.
3. How many independent runs guarantee, by Chebyshev, that a Monte Carlo probability estimate is within 0.02 of the truth with probability at least 0.9?
4. Use Markov to bound the probability that randomised quicksort on 100 values makes at least 1,000 comparisons.

## Solutions

1. Markov: P(size ≥ 10) ≤ 2/10 = 0.2.
2. 30 = 3σ, so Chebyshev gives at most 1/9 ≈ 0.111. For a normal distribution the exact value is about 0.0027.
3. n ≥ 1/(4 × 0.02² × 0.1) = 1/0.00016 = 6,250 runs.
4. P(C ≥ 1,000) ≤ 647.85/1,000 ≈ 0.648.`,
          keyTerms: [
            {
              term: "Markov's inequality",
              definition: "For X ≥ 0 and a > 0, P(X ≥ a) ≤ E[X]/a.",
            },
            {
              term: "Chebyshev's inequality",
              definition: "The probability of being at least k SDs from the mean is at most 1/k².",
            },
            {
              term: "Tail bound",
              definition: "A guaranteed upper limit on the probability of extreme values.",
            },
          ],
          exercise: {
            type: "order",
            title: "Assemble the proof of Chebyshev's inequality",
            prompt: "X has mean μ and SD σ > 0, and k > 0. Put the steps of the proof that X is at least kσ from μ with probability at most 1/k² in order.",
            items: [
              "Define Y = (X − μ)², a non-negative random variable",
              "Note that E[Y] = Var(X) = σ², and that X is at least kσ from μ exactly when Y ≥ k²σ²",
              "Apply Markov's inequality to Y with a = k²σ²",
              "Conclude that the probability is at most σ²/(k²σ²) = 1/k²",
            ],
            explain: "Chebyshev is Markov applied to the squared deviation: define the non-negative Y, find its mean and rewrite the event in terms of Y, apply Markov, and simplify.",
          },
          check: [
            {
              type: "single",
              prompt: "Mean response time is 200 ms and nothing else is known about the distribution. What does Markov's inequality say about P(response ≥ 1,000 ms)?",
              options: ["It is at most 0.04", "It is at most 0.20", "It is at most 0.80", "It is approximately 0.20"],
              answer: 1,
              feedback: [
                "0.04 = (200/1,000)² squares the ratio, which Markov does not do and the data do not justify.",
                "Correct: P(X ≥ 1,000) ≤ E[X]/1,000 = 0.2, since response times are non-negative.",
                "0.8 is 1 − 0.2, which has no meaning here.",
                "Markov gives an upper bound, not an estimate; the true probability could be much smaller.",
              ],
              explain: "For a non-negative X, P(X ≥ a) ≤ E[X]/a = 200/1,000 = 0.2. It is a guarantee, not an estimate.",
            },
            {
              type: "fill",
              prompt: "By Chebyshev's inequality, at least ____ of any distribution with finite variance lies strictly within 4 standard deviations of its mean (exact decimal or fraction).",
              accept: ["0.9375", ".9375", "15/16", "93.75%"],
              explain: "The probability of being at least 4σ away is at most 1/4² = 1/16, so at least 15/16 = 0.9375 lies strictly within 4σ.",
            },
            {
              type: "scenario",
              scenario: "Daily temperatures in °C at a data centre site have mean 5 and are sometimes below 0. A student applies Markov's inequality to bound P(T ≥ 30) by 5/30.",
              prompt: "What is wrong with this?",
              options: [
                "Nothing; the bound is valid",
                "T can be negative",
                "Markov needs a normal distribution",
                "The bound should be 30/5",
              ],
              answer: 1,
              feedback: [
                "The proof uses X ≥ 0 when it shows a × I ≤ X; with negative values that step fails.",
                "Correct: Markov's inequality requires a non-negative random variable.",
                "Markov works for any non-negative distribution; normality is not needed.",
                "30/5 = 6 is greater than 1, so it would be useless as a probability bound.",
              ],
              explain: "Markov's proof relies on a × I ≤ X, which needs X ≥ 0. A variable that takes negative values can violate the bound.",
            },
          ],
          takeaways: [
            "Markov: for X ≥ 0, P(X ≥ a) ≤ E[X]/a. Chebyshev: at most 1/k² of the probability lies k or more SDs from the mean.",
            "Both are guarantees for any distribution, and usually much larger than the true probabilities.",
            "Chebyshev applied to the sample mean proves the weak law of large numbers and gives the sample size n ≥ 1/(4ε²δ).",
          ],
        },
        {
          id: "central-limit-theorem",
          title: "The central limit theorem",
          objectives: [
            "State the central limit theorem precisely, including its conditions",
            "Approximate probabilities for sums, means and counts with the normal distribution, using a continuity correction for integer counts",
            "Recognise when the approximation is unreliable",
          ],
          body: `**Builds on:** the sample mean and standard error σ/√n from *The law of large numbers and Monte Carlo*; standardising and Φ from *The normal distribution*; the binomial and Poisson distributions from *Bernoulli, binomial, geometric and Poisson*.

The law of large numbers says the sample mean settles near μ. It does not say how the remaining error is *distributed*. The central limit theorem does, and its answer is remarkable: almost regardless of the shape of the original distribution, the error is approximately normal. This is why the normal curve appears everywhere, and why most of the statistics in Module 5 works.

## The theorem

**Central limit theorem (CLT).** Let X₁, X₂, … be i.i.d. with mean μ and finite variance σ² > 0, and let x̄ₙ be the sample mean. Then for every real z,

\`\`\`text
P( (x̄ₙ − μ) / (σ/√n) ≤ z ) → Φ(z)   as n → ∞
\`\`\`

In practice you use it as an approximation for large n:

\`\`\`text
x̄ₙ ≈ N(μ, σ²/n)        Sₙ = X₁ + … + Xₙ ≈ N(nμ, nσ²)
\`\`\`

The mean and variance in these approximations are exact; you proved them. The new claim is the **shape**: normal. The proof needs tools beyond this course (moment generating or characteristic functions), so here the theorem is stated, not proved, and you will check it by simulation instead.

## What the theorem does and does not say

- **It is a limit.** For any fixed n the normal curve is an approximation. How large n must be depends on the original distribution. Symmetric distributions such as a die converge fast; strongly skewed ones such as latencies or file sizes converge slowly. The common "n ≥ 30" rule of thumb is not a theorem and can be badly wrong for skewed data.
- **It needs finite variance.** Some heavy-tailed distributions used to model file sizes and network traffic have infinite variance. For them the CLT in this form does not apply, and averages can be dominated by a few huge values.
- **It needs independence (or something close).** Strongly correlated measurements, such as latencies during one overloaded minute, do not average out the way independent ones do.
- **It is about sums and means.** It says nothing about the shape of the individual values, which stay as skewed as they were.

## Normal approximations to counts

A Binomial(n, p) count is a sum of n Bernoulli indicators, so for large n it is approximately N(np, np(1 − p)). Because the binomial takes only integer values, a **continuity correction** improves the approximation: treat the integer k as the interval from k − 0.5 to k + 0.5. So use k − 0.5 for P(X ≥ k), which includes k, and k + 0.5 for P(X ≤ k) or P(X > k). For X ~ Binomial(100, 0.5), with mean 50 and SD 5:

\`\`\`text
P(X ≥ 60) ≈ P(Z ≥ (59.5 − 50)/5) = 1 − Φ(1.9) ≈ 0.0287     exact: 0.0284
\`\`\`

Without the correction you would use 60 instead of 59.5 and get 1 − Φ(2) ≈ 0.0228, noticeably worse.

Similarly, a Poisson(λ) count with large λ is approximately N(λ, λ). Over an hour at 4 requests per second, the count is Poisson(14,400), approximately normal with SD √14,400 = 120.

## Worked example

A batch job makes 100 independent calls whose durations are exponential with mean 0.2 s (so the SD is also 0.2 s). Estimate the probability that the total exceeds 25 s.

1. **Exact moments of the sum.** E[T] = 100 × 0.2 = 20 s. Var(T) = 100 × 0.2² = 4, so SD(T) = 2 s.
2. **CLT approximation.** T ≈ N(20, 2²).
3. **Standardise.** z = (25 − 20)/2 = 2.5.
4. **Probability.** P(T > 25) ≈ 1 − Φ(2.5) ≈ 0.0062.
5. **Reality check.** The exact answer (computed with a distribution the course does not cover) is about 0.0094, and the simulation below agrees with it. The CLT is in the right region but underestimates this right tail by about a third: each term is skewed to the right, and 100 terms have not fully removed that skew. Treat CLT tail probabilities beyond about 2 SDs as rough.

## In code

The text histograms below show the distribution of the sample mean of n exponential(1) values for n = 1, 5 and 30, standardised so the normal approximation would have mean 0 and SD 1. Each █ is 1% of 20,000 simulated means. The first is strongly skewed; by n = 30 it is close to the symmetric bell, but the right tail is still a little heavier.

\`\`\`python
import numpy as np

rng = np.random.default_rng(14)
for n in (1, 5, 30):
    means = rng.exponential(1.0, size=(20_000, n)).mean(axis=1)
    z = (means - 1.0) / (1.0 / np.sqrt(n))
    counts, edges = np.histogram(z, bins=np.arange(-3, 3.5, 0.5))
    print(f"n = {n}")
    for c, left in zip(counts, edges):
        print(f"  {left:+4.1f} {'█' * round(100 * c / 20_000)}")
\`\`\`

\`\`\`text
n = 1
  -3.0 
  -2.5 
  -2.0 
  -1.5 
  -1.0 ████████████████████████████████████████
  -0.5 ████████████████████████
  +0.0 ██████████████
  +0.5 █████████
  +1.0 █████
  +1.5 ███
  +2.0 ██
  +2.5 █
n = 5
  -3.0 
  -2.5 
  -2.0 ███
  -1.5 ████████████
  -1.0 ████████████████████
  -0.5 █████████████████████
  +0.0 █████████████████
  +0.5 ████████████
  +1.0 ███████
  +1.5 ████
  +2.0 ██
  +2.5 █
n = 30
  -3.0 
  -2.5 █
  -2.0 ████
  -1.5 ██████████
  -1.0 █████████████████
  -0.5 ████████████████████
  +0.0 ███████████████████
  +0.5 █████████████
  +1.0 ████████
  +1.5 █████
  +2.0 ██
  +2.5 █
\`\`\`

The worked example, checked by simulation and by the standard library's normal distribution:

\`\`\`python
import random
from statistics import NormalDist

rng = random.Random(15)
runs = 100_000
over = sum(sum(rng.expovariate(5.0) for _ in range(100)) > 25 for _ in range(runs))
print(f"simulated P(T > 25) = {over / runs:.4f}")
print(f"CLT approximation   = {1 - NormalDist(20, 2).cdf(25):.4f}")
\`\`\`

\`\`\`text
simulated P(T > 25) = 0.0096
CLT approximation   = 0.0062
\`\`\`

The continuity correction for a binomial tail, compared with an exact sum:

\`\`\`python
from math import comb, sqrt
from statistics import NormalDist

n, p, k = 100, 0.5, 60
exact = sum(comb(n, j) * p**j * (1 - p) ** (n - j) for j in range(k, n + 1))
approx = NormalDist(n * p, sqrt(n * p * (1 - p)))
print(f"exact {exact:.4f}  corrected {1 - approx.cdf(k - 0.5):.4f}  uncorrected {1 - approx.cdf(k):.4f}")
\`\`\`

\`\`\`text
exact 0.0284  corrected 0.0287  uncorrected 0.0228
\`\`\`

## Common mistakes

- **Saying the data become normal.** The CLT is about the distribution of the mean or sum, not the individual values.
- **Trusting "n ≥ 30" blindly.** Skewed or heavy-tailed data need much larger n, especially for tail probabilities.
- **Using σ instead of σ/√n.** The SD of a mean of n values is σ/√n; forgetting the √n makes every interval far too wide.
- **Ignoring dependence.** Positively correlated observations carry less information than independent ones, so the true spread of the mean is larger than σ/√n.

## Practice problems

1. X ~ Binomial(400, 0.1). Use the continuity correction to approximate P(X ≥ 50) to 3 decimal places.
2. 36 independent measurements have mean μ = 10 and SD σ = 6. Approximate P(x̄ > 12).
3. Requests arrive as Poisson(4) per second. Approximate the probability that an hour has more than 14,640 requests.
4. Why might the CLT approximation be poor for the mean of 50 file sizes, even though 50 > 30?

## Solutions

1. Mean np = 40 and SD √(400 × 0.1 × 0.9) = 6. P(X ≥ 50) ≈ 1 − Φ((49.5 − 40)/6) = 1 − Φ(1.583) ≈ 0.057. The exact binomial value is about 0.060.
2. SE = 6/√36 = 1, so z = (12 − 10)/1 = 2 and P ≈ 1 − Φ(2) ≈ 0.0228.
3. The hourly count is approximately N(14,400, 14,400) with SD 120. z = (14,640 − 14,400)/120 = 2, so P ≈ 0.0228. The continuity correction uses 14,640.5 for "more than 14,640" and changes this only to 0.0225, because the SD is so large.
4. File sizes are usually heavily right-skewed, sometimes with extremely large values (and possibly infinite variance). Convergence to the normal shape is slow for such data, and a few huge files can dominate the mean.`,
          keyTerms: [
            {
              term: "Central limit theorem",
              definition: "For i.i.d. values with finite variance, the standardised sample mean is approximately N(0, 1) for large n.",
            },
            {
              term: "Continuity correction",
              definition: "Treating an integer k as the interval from k − 0.5 to k + 0.5 when approximating a count by a normal distribution.",
            },
            {
              term: "Heavy tail",
              definition: "A distribution whose extreme values are much more likely than a normal distribution allows.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Exact and approximate interval probabilities",
            prompt: `For X ~ Binomial(n, p) and integers a ≤ b:

1. Write \`binom_between_exact(n, p, a, b)\` returning P(a ≤ X ≤ b) by summing the PMF with \`math.comb\`.
2. Write \`binom_between_normal(n, p, a, b)\` returning the CLT approximation of the same probability **with a continuity correction at both ends**. Use \`statistics.NormalDist\`.

Both a and b are included in the interval, so decide which way each end must move.`,
            starter: `from math import comb, sqrt
from statistics import NormalDist

def binom_between_exact(n, p, a, b):
    return 0.0

def binom_between_normal(n, p, a, b):
    return 0.0
`,
            solution: `from math import comb, sqrt
from statistics import NormalDist

def binom_between_exact(n, p, a, b):
    return sum(comb(n, j) * p ** j * (1 - p) ** (n - j) for j in range(a, b + 1))

def binom_between_normal(n, p, a, b):
    approx = NormalDist(n * p, sqrt(n * p * (1 - p)))
    return approx.cdf(b + 0.5) - approx.cdf(a - 0.5)
`,
            tests: [
              {
                name: "exact: 45 to 55 heads in 100 fair flips",
                check: "abs(binom_between_exact(100, 0.5, 45, 55) - 0.7287469759) < 1e-9",
              },
              {
                name: "normal: 45 to 55 heads in 100 fair flips",
                check: "abs(binom_between_normal(100, 0.5, 45, 55) - 0.7286678781) < 1e-6",
              },
              {
                name: "exact: 35 to 50 for Binomial(400, 0.1)",
                check: "abs(binom_between_exact(400, 0.1, 35, 50) - 0.7758791721) < 1e-9",
              },
              {
                name: "normal: 35 to 50 for Binomial(400, 0.1)",
                check: "abs(binom_between_normal(400, 0.1, 35, 50) - 0.7802821740) < 1e-6",
              },
              {
                name: "normal: a single value has positive probability",
                check: "abs(binom_between_normal(100, 0.5, 50, 50) - 0.0796556746) < 1e-6",
              },
              {
                name: "exact: the whole range has probability 1",
                check: "abs(binom_between_exact(10, 0.3, 0, 10) - 1) < 1e-12",
              },
            ],
            hints: [
              "The exact probability is a sum over j from a to b of comb(n, j) p^j (1 − p)^(n − j); range(a, b + 1) includes b.",
              "The integer a covers a − 0.5 to a + 0.5 and must be inside the interval; the same goes for b.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "According to the central limit theorem, what becomes approximately normal as n grows?",
              options: [
                "Each individual observation",
                "The distribution of the sample mean",
                "The histogram of the observed data",
                "The population the data come from",
              ],
              answer: 1,
              feedback: [
                "Individual observations keep their original distribution, however many you collect.",
                "Correct: the standardised mean (or sum) of many i.i.d. values is approximately N(0, 1).",
                "A histogram of the data approaches the population's shape, which may be skewed, not a normal curve.",
                "The population is fixed; collecting more data does not change it.",
              ],
              explain: "The CLT is about the sampling distribution of the mean or sum, not about the data values themselves.",
            },
            {
              type: "fill",
              prompt: "144 i.i.d. values have mean μ and SD σ = 12. Using the CLT, P(x̄ > μ + 2) ≈ ____ (4 decimal places).",
              accept: ["0.0228", ".0228"],
              explain: "SE = 12/√144 = 1, so z = 2 and P ≈ 1 − Φ(2) ≈ 0.0228.",
            },
            {
              type: "scenario",
              scenario: "An analyst has the mean of 30 file sizes from a system where a few files are thousands of times larger than typical. They use the CLT to state the probability that the mean exceeds 3 standard errors above μ.",
              prompt: "How reliable is this?",
              options: [
                "Reliable, as n is at least 30",
                "Doubtful, as heavy skew slows the CLT",
                "Reliable, as the CLT is exact",
                "Doubtful, as the CLT needs normal data",
              ],
              answer: 1,
              feedback: [
                "\"n ≥ 30\" is a rule of thumb, not part of the theorem, and it fails for heavily skewed data.",
                "Correct: convergence is slow for skewed data, tail probabilities are the least accurate part, and the variance may not even be finite.",
                "The CLT is a limit statement; for any finite n it is an approximation.",
                "The CLT does not need normal data. It needs independence and finite variance, and enough data for the skew to fade.",
              ],
              explain: "With strongly skewed or heavy-tailed data, 30 observations may be far from the normal limit, especially in the tails.",
            },
          ],
          takeaways: [
            "CLT: for i.i.d. values with finite variance, x̄ₙ ≈ N(μ, σ²/n) and Sₙ ≈ N(nμ, nσ²) for large n.",
            "For integer counts use a continuity correction: k − 0.5 for P(X ≥ k), and k + 0.5 for P(X ≤ k) or P(X > k).",
            "The approximation is weakest for skewed or heavy-tailed data, small n, dependence and far tails.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Latency measurements have SD 20 ms. What is the standard error of the mean of 400 independent measurements?",
            options: ["0.05 ms", "1.00 ms", "20.00 ms", "4.47 ms"],
            answer: 1,
            feedback: [
              "That divides σ by n; the standard error divides by √n.",
              "Correct: 20/√400 = 20/20 = 1 ms.",
              "That is the SD of a single measurement; averaging reduces the spread.",
              "That is √20, which mixes up the SD with the variance.",
            ],
            explain: "SE = σ/√n = 20/√400 = 1 ms.",
          },
          {
            type: "fill",
            prompt: "By Chebyshev's bound n ≥ 1/(4ε²δ), how many independent runs guarantee that a Monte Carlo probability estimate is within ε = 0.05 of the truth with probability at least 0.9 (δ = 0.1)? n = ____",
            accept: ["1000", "1,000"],
            explain: "n ≥ 1/(4 × 0.0025 × 0.1) = 1/0.001 = 1,000.",
          },
          {
            type: "scenario",
            scenario: "A non-negative random variable has mean 40 and SD 10. Nothing else is known about its distribution.",
            prompt: "Using Markov's or Chebyshev's inequality, what is the tightest upper bound on P(X ≥ 80)?",
            options: ["40/80", "1/2²", "1/4²", "1 − Φ(2)"],
            answer: 2,
            feedback: [
              "40/80 = 0.5 is Markov's bound. It is valid, but the variance gives a better one.",
              "1/2² = 0.25 is Chebyshev with k = 2, but 80 is 4 SDs above the mean.",
              "Correct: 80 is 4σ above μ, so Chebyshev bounds the probability by 1/16 = 0.0625.",
              "1 − Φ(2) ≈ 0.0228 assumes a normal distribution, which you do not know; it is not a guarantee.",
            ],
            explain: "X ≥ 80 implies X is at least 40 = 4σ from μ, so Chebyshev gives at most 1/4² = 0.0625, better than Markov's 0.5.",
          },
          {
            type: "multi",
            prompt: "X₁, X₂, … are i.i.d. with mean μ and finite variance σ². Which statements are guaranteed?",
            options: [
              "E[x̄ₙ] = μ for every n",
              "SD(x̄ₙ) = σ/n for every n",
              "x̄ₙ is exactly normal once n ≥ 30",
              "For fixed ε > 0, P(x̄ₙ is ε or more from μ) → 0",
              "Each Xᵢ becomes approximately normal as n grows",
            ],
            answers: [0, 3],
            feedback: [
              "Correct: linearity of expectation gives this for every n.",
              "The variance is σ²/n, so the SD is its square root, σ/√n. Dividing by n makes the spread look far too small.",
              "The CLT is an approximation that improves with n; there is no n at which it becomes exact.",
              "Correct: this is the weak law of large numbers, proved with Chebyshev.",
              "Individual values keep their own distribution; only means and sums become approximately normal.",
            ],
            explain: "Unbiasedness and the law of large numbers are theorems. The SD of the mean is σ/√n, not σ/n. Normality of the mean is only an approximation, and individual values never change distribution.",
          },
          {
            type: "fill",
            prompt: "The total of 100 fair dice has mean 350 and SD √(100 × 35/12) ≈ 17.08. Using the CLT with continuity correction, P(total ≥ 380) ≈ ____ (3 decimal places).",
            accept: ["0.042", ".042"],
            explain: "z = (379.5 − 350)/17.078 ≈ 1.727, and 1 − Φ(1.727) ≈ 0.042. (The exact value is also about 0.042.)",
          },
          {
            type: "order",
            prompt: "For X ~ Binomial(100, 0.5), order these values for P(X ≥ 60) from largest to smallest.",
            items: [
              "Markov's bound",
              "Chebyshev's bound, halved using symmetry",
              "Normal approximation with continuity correction",
              "Normal approximation without continuity correction",
            ],
            explain: "Markov gives 50/60 ≈ 0.833; Chebyshev with symmetry gives 0.125; the corrected normal gives 1 − Φ(1.9) ≈ 0.0287; the uncorrected normal gives 1 − Φ(2) ≈ 0.0228. The exact value is about 0.0284.",
          },
          {
            type: "short",
            prompt: "State the central limit theorem, and describe two situations in which using its normal approximation would be unreliable.",
            modelAnswer: "If X₁, X₂, … are independent and identically distributed with mean μ and finite variance σ² > 0, then the standardised sample mean (x̄ₙ − μ)/(σ/√n) has a distribution that approaches N(0, 1) as n → ∞, so for large n the mean is approximately N(μ, σ²/n). The approximation is unreliable when n is small relative to the skewness of the data (for example latencies or file sizes with long right tails, especially for tail probabilities), when the variance is infinite (some heavy-tailed traffic models), and when observations are strongly dependent (measurements taken during the same overload).",
            keyPoints: [
              "Conditions: i.i.d. observations with finite variance",
              "Conclusion: the standardised mean converges in distribution to N(0, 1); the mean is approximately N(μ, σ²/n)",
              "It is a limit, so it is an approximation for finite n",
              "At least two valid failure cases, such as strong skew or small n, infinite variance, or dependence",
            ],
          },
        ],
      },
    },
    {
      id: "statistical-inference",
      title: "Statistical inference",
      summary: "Estimate parameters and their uncertainty, test hypotheses with correctly interpreted p-values, and analyse A/B experiments with z-tests, permutation tests and the bootstrap.",
      lessons: [
        {
          id: "estimators-bias-maximum-likelihood",
          title: "Estimators, bias and maximum likelihood",
          objectives: [
            "Define bias, variance and mean squared error of an estimator, and prove MSE = variance + bias²",
            "Prove that the sample variance with n − 1 is unbiased and choose the right Python function",
            "Find maximum likelihood estimates by grid search and recognise the closed forms for Bernoulli and Poisson data",
          ],
          body: `**Builds on:** expectation and variance rules from Module 2; the sample mean, E[x̄] = μ and Var(x̄) = σ²/n from *The law of large numbers and Monte Carlo*; the binomial and Poisson PMFs from *Bernoulli, binomial, geometric and Poisson*.

So far the parameters were given: p = 0.05, λ = 4, μ = 200. In practice you observe data and must *estimate* them. This lesson asks what makes an estimate good, proves why the sample variance divides by n − 1, and introduces maximum likelihood, the most widely used way to turn a model and data into an estimate.

## Estimators and their errors

A **parameter** θ is a fixed but unknown number in a model, such as a failure probability p. An **estimator** θ̂ is a rule that turns data into a guess, such as p̂ = (number of failures)/n. Because the data are random, θ̂ is a random variable with its own distribution, the **sampling distribution**.

- **Bias:** E[θ̂] − θ. An estimator is **unbiased** if its bias is 0: on average it hits the target.
- **Variance:** Var(θ̂), how much it scatters from sample to sample. Its square root is the **standard error**.
- **Mean squared error:** MSE(θ̂) = E[(θ̂ − θ)²], the average squared miss.

**Theorem.** MSE(θ̂) = Var(θ̂) + (bias)².

**Proof.** Let D = θ̂ − θ. Since θ is a constant, Var(D) = Var(θ̂) and E[D] = bias. The shortcut formula Var(D) = E[D²] − (E[D])² rearranges to E[D²] = Var(θ̂) + bias². ∎

So a slightly biased estimator with much smaller variance can have the smaller MSE. Unbiasedness is a nice property, not the only goal.

The sample mean is unbiased for μ (you proved E[x̄] = μ), and the sample proportion p̂ is unbiased for p, since it is the sample mean of Bernoulli indicators.

## Why the sample variance divides by n − 1

The natural estimate of σ² averages the squared deviations from x̄. The trouble is that x̄ is fitted to the same data, so the deviations are systematically too small.

**Lemma.** Σᵢ (Xᵢ − x̄)² = Σᵢ (Xᵢ − μ)² − n(x̄ − μ)².

**Proof.** Write Xᵢ − x̄ = (Xᵢ − μ) − (x̄ − μ) and expand the square:

\`\`\`text
Σ (Xᵢ − x̄)² = Σ (Xᵢ − μ)² − 2(x̄ − μ) Σ (Xᵢ − μ) + n(x̄ − μ)²
\`\`\`

Since Σ (Xᵢ − μ) = n x̄ − nμ = n(x̄ − μ), the middle term is −2n(x̄ − μ)², and the result follows. ∎

**Theorem.** For i.i.d. data with variance σ², E[Σ (Xᵢ − x̄)²] = (n − 1)σ², so s² = Σ (Xᵢ − x̄)²/(n − 1) is unbiased.

**Proof.** Take expectations in the lemma. Each E[(Xᵢ − μ)²] = σ², giving nσ². And E[(x̄ − μ)²] = Var(x̄) = σ²/n, so the last term contributes n × σ²/n = σ². The total is nσ² − σ² = (n − 1)σ². ∎

Dividing by n instead gives an estimator with expectation (n − 1)σ²/n: biased low, badly so for small n. In Python, \`statistics.variance\` divides by n − 1, \`statistics.pvariance\` by n, and NumPy's \`np.var\` divides by n unless you pass \`ddof=1\`.

## Maximum likelihood

Given a model with parameter θ and observed data, the **likelihood** L(θ) is the probability of the observed data, viewed as a function of θ. The **maximum likelihood estimate** (MLE) is the θ that makes the data most probable.

For n independent Bernoulli(p) trials with k successes, L(p) = pᵏ(1 − p)ⁿ⁻ᵏ. Products of many probabilities are tiny, so you usually maximise the **log-likelihood** log L(p) = k log p + (n − k) log(1 − p) (natural log); the logarithm is increasing, so it has the same maximiser. Calculus shows the maximum is exactly at p̂ = k/n, the sample proportion. Without calculus, you can find it by evaluating the log-likelihood on a fine grid, which also works for models with no tidy formula.

For i.i.d. Poisson counts x₁, …, xₙ, log L(λ) = −nλ + (Σ xᵢ) log λ + (terms without λ), and the maximum is at λ̂ = x̄.

## Worked example

A load test sends 50 requests and 7 fail. Assume independent failures with probability p. Find the MLE of p and compare log-likelihoods.

1. **Model.** The number of failures is Binomial(50, p); up to the constant C(50, 7), L(p) = p⁷(1 − p)⁴³.
2. **Log-likelihood.** ℓ(p) = 7 log p + 43 log(1 − p).
3. **Evaluate.** ℓ(0.10) ≈ −20.649, ℓ(0.14) ≈ −20.248, ℓ(0.20) ≈ −20.861.
4. **Grid search.** On the grid 0.001, 0.002, …, 0.999 the largest value is at p = 0.140, matching k/n = 7/50.
5. **Interpret.** p̂ = 0.14 is the failure rate that makes 7 failures out of 50 most probable. The next lesson attaches a margin of error to it.

## In code

\`\`\`python
from math import log

k, n = 7, 50
def loglik(p):
    return k * log(p) + (n - k) * log(1 - p)

for p in (0.10, 0.14, 0.20):
    print(f"l({p:.2f}) = {loglik(p):.3f}")
grid = [i / 1000 for i in range(1, 1000)]
print("grid MLE:", max(grid, key=loglik))
\`\`\`

\`\`\`text
l(0.10) = -20.649
l(0.14) = -20.248
l(0.20) = -20.861
grid MLE: 0.14
\`\`\`

The bias of dividing by n, by simulation. Each sample has 5 die rolls; the true variance is 35/12 ≈ 2.917.

\`\`\`python
import random, statistics

rng = random.Random(16)
div_n, div_n1 = [], []
for _ in range(40_000):
    xs = [rng.randint(1, 6) for _ in range(5)]
    div_n.append(statistics.pvariance(xs))
    div_n1.append(statistics.variance(xs))
print(f"divide by n:     {statistics.fmean(div_n):.3f}  (theory (4/5)(35/12) = {4 / 5 * 35 / 12:.3f})")
print(f"divide by n - 1: {statistics.fmean(div_n1):.3f}  (theory 35/12 = {35 / 12:.3f})")
\`\`\`

\`\`\`text
divide by n:     2.336  (theory (4/5)(35/12) = 2.333)
divide by n - 1: 2.920  (theory 35/12 = 2.917)
\`\`\`

\`\`\`python
import numpy as np

x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
print(np.var(x), np.var(x, ddof=1))
\`\`\`

\`\`\`text
4.0 4.571428571428571
\`\`\`

## Common mistakes

- **Using np.var for a sample variance.** Its default divides by n; pass \`ddof=1\`.
- **Thinking unbiased means accurate.** An unbiased estimator can still have a huge variance; MSE combines both.
- **Reading the likelihood as a probability of θ.** L(θ) is the probability of the data for each θ. It does not sum to 1 over θ.
- **Forgetting the model.** The MLE p̂ = k/n assumes independent trials with one common p.

## Practice problems

1. Samples of size n = 5 come from a distribution with σ² = 10. What is the expected value of the divide-by-n variance estimator?
2. In 80 independent trials there are 12 successes. Find the MLE of p.
3. An estimator has bias 0.5 and variance 2. Find its MSE.
4. Hourly error counts are 3, 5, 4, 6 and 2, modelled as i.i.d. Poisson(λ). Find the MLE of λ.

## Solutions

1. E = (n − 1)σ²/n = 4 × 10/5 = 8, an underestimate of 10.
2. p̂ = 12/80 = 0.15.
3. MSE = 2 + 0.5² = 2.25.
4. λ̂ = x̄ = (3 + 5 + 4 + 6 + 2)/5 = 4.`,
          keyTerms: [
            {
              term: "Estimator",
              definition: "A rule that turns data into a guess θ̂ for an unknown parameter θ.",
            },
            {
              term: "Bias",
              definition: "E[θ̂] − θ; an unbiased estimator has bias 0.",
            },
            {
              term: "Mean squared error",
              definition: "E[(θ̂ − θ)²] = Var(θ̂) + bias².",
            },
            {
              term: "Likelihood",
              definition: "The probability of the observed data, viewed as a function of the parameter.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Unbiased variance and a grid MLE",
            prompt: `1. Write \`sample_variance(xs)\` returning the **unbiased** sample variance s² = Σ(xᵢ − x̄)²/(n − 1). Work from the formula rather than calling a library function; the tests cannot check this, so it is on trust.
2. Write \`mle_grid(k, n)\` returning the value of p on the grid 0.001, 0.002, …, 0.999 that maximises the Bernoulli **log-likelihood** k log p + (n − k) log(1 − p) for k successes in n trials.

Use the log-likelihood, not the likelihood itself: with 2,000 trials pᵏ(1 − p)ⁿ⁻ᵏ underflows to 0.0 at every grid point. The grid leaves out 0 and 1 because log 0 is undefined.`,
            starter: `from math import log

def sample_variance(xs):
    return 0.0

def mle_grid(k, n):
    return 0.5
`,
            solution: `from math import log

def sample_variance(xs):
    n = len(xs)
    m = sum(xs) / n
    return sum((x - m) ** 2 for x in xs) / (n - 1)

def mle_grid(k, n):
    grid = [i / 1000 for i in range(1, 1000)]
    return max(grid, key=lambda p: k * log(p) + (n - k) * log(1 - p))
`,
            tests: [
              {
                name: "s² of [2, 4, 4, 4, 5, 5, 7, 9] is 32/7",
                check: "abs(sample_variance([2, 4, 4, 4, 5, 5, 7, 9]) - 32/7) < 1e-9",
              },
              {
                name: "s² of [1, 2, 3] is 1",
                check: "abs(sample_variance([1, 2, 3]) - 1) < 1e-12",
              },
              {
                name: "3 successes in 4 gives 0.75",
                check: "abs(mle_grid(3, 4) - 0.75) < 1e-9",
              },
              {
                name: "12 successes in 80 gives 0.15",
                check: "abs(mle_grid(12, 80) - 0.15) < 1e-9",
              },
              {
                name: "600 successes in 2,000 gives 0.3",
                check: "abs(mle_grid(600, 2000) - 0.3) < 1e-9",
              },
              {
                name: "no successes gives the lowest grid value",
                check: "abs(mle_grid(0, 10) - 0.001) < 1e-9",
              },
            ],
            hints: [
              "Divide the sum of squared deviations from the mean by n − 1, not n.",
              "max(grid, key=...) returns the grid value with the largest log-likelihood.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which call returns the unbiased sample variance s² of a Python list xs?",
              options: ["statistics.pvariance(xs)", "statistics.variance(xs)", "numpy.var(xs)", "statistics.stdev(xs)"],
              answer: 1,
              feedback: [
                "pvariance divides by n: it is the population variance, biased low for a sample.",
                "Correct: statistics.variance divides by n − 1.",
                "numpy.var divides by n unless you pass ddof=1.",
                "stdev returns s, the square root of the sample variance, not s² itself.",
              ],
              explain: "statistics.variance uses n − 1 and is unbiased for σ²; pvariance and NumPy's default np.var divide by n.",
            },
            {
              type: "fill",
              prompt: "An estimator has bias 0.3 and variance 0.16. Its mean squared error is ____ (exact decimal).",
              accept: ["0.25", ".25", "1/4", "0.250"],
              explain: "MSE = Var + bias² = 0.16 + 0.09 = 0.25.",
            },
            {
              type: "scenario",
              scenario: "In 200 requests, 18 timed out. Assume timeouts are independent with a common probability p.",
              prompt: "What is the maximum likelihood estimate of p?",
              options: ["19/202", "9/91", "9/100", "1/18"],
              answer: 2,
              feedback: [
                "That is the add-one smoothed estimate. It is a reasonable estimator, but not the MLE.",
                "That divides timeouts by successes, which gives the odds, not the probability.",
                "Correct: for Bernoulli data the likelihood pᵏ(1 − p)ⁿ⁻ᵏ is maximised at k/n = 18/200 = 9/100.",
                "1/18 inverts the count and has no connection to the likelihood.",
              ],
              explain: "The Bernoulli MLE is the sample proportion: p̂ = 18/200 = 0.09.",
            },
          ],
          takeaways: [
            "Judge estimators by bias, variance and MSE = variance + bias².",
            "Σ(Xᵢ − x̄)² has expectation (n − 1)σ², so the unbiased sample variance divides by n − 1.",
            "The MLE maximises the likelihood of the observed data: k/n for Bernoulli data and x̄ for Poisson counts.",
          ],
        },
        {
          id: "confidence-intervals",
          title: "Confidence intervals",
          objectives: [
            "Derive the interval x̄ ± 1.96σ/√n from the central limit theorem",
            "Build intervals for means (with z or a given t quantile) and for proportions",
            "Interpret a confidence level as the long-run coverage of a procedure and check it by simulation",
          ],
          body: `**Builds on:** the central limit theorem from *The central limit theorem*; normal quantiles such as 1.96 from *The normal distribution*; estimators, standard errors and the sample variance s² from *Estimators, bias and maximum likelihood*.

An estimate without a margin of error is hard to use. "The failure rate is 0.14" might mean "somewhere between 0.13 and 0.15" or "somewhere between 0.04 and 0.24", and those call for different decisions. A confidence interval states the margin, and its meaning comes straight from the sampling distribution of the estimator.

## Building an interval from the CLT

Let x̄ be the mean of n i.i.d. observations with unknown mean μ and SD σ. By the CLT, (x̄ − μ)/(σ/√n) is approximately N(0, 1), so

\`\`\`text
P( −1.96 ≤ (x̄ − μ)/(σ/√n) ≤ 1.96 ) ≈ 0.95
\`\`\`

Rearrange the two inequalities to isolate μ (multiply by σ/√n, then move terms):

\`\`\`text
P( x̄ − 1.96 σ/√n ≤ μ ≤ x̄ + 1.96 σ/√n ) ≈ 0.95
\`\`\`

The **95% confidence interval** for μ is therefore

\`\`\`text
x̄ ± 1.96 × σ/√n
\`\`\`

Read the probability statement carefully. μ is a fixed number; the **interval** is random, because x̄ is. Before you collect data, there is a 95% chance that the procedure will produce an interval containing μ. The quantity 1.96 × σ/√n is the **margin of error**. For other confidence levels, replace 1.96 with the matching quantile: 1.645 for 90%, 2.576 for 99%.

## When σ is unknown

You rarely know σ, so replace it with the sample SD s. For large n (a common guide is n ≥ 30, given moderate skew) this barely changes the coverage.

For small samples from roughly normal data, substituting s adds uncertainty, and the correct multiplier comes from the **t distribution with n − 1 degrees of freedom**. You can read its quantiles from a table or from software; for n = 10 the 95% value is t = 2.262, noticeably larger than 1.96. As n grows the t quantiles approach the normal ones.

## Intervals for a proportion

A proportion p̂ = k/n is a sample mean of indicators with SD √(p(1 − p)). Plugging in p̂ gives the standard (Wald) interval

\`\`\`text
p̂ ± 1.96 × √(p̂(1 − p̂)/n)
\`\`\`

It is usually acceptable when both k and n − k are well above 10, but its real coverage can fall below 95%, most of all when p is near 0 or 1. The **Wilson interval**, which statistics libraries offer, is safer. For 7 failures in 50 requests, k = 7 is below that guide, so treat the result as rough: p̂ = 0.14, margin 1.96 × √(0.14 × 0.86/50) ≈ 0.096, so the interval is about [0.044, 0.236]. Fifty requests pin the failure rate down only loosely.

## What "95% confidence" means

Imagine drawing many samples from a population with known μ, building an interval from each, and counting how many contain μ. For a procedure with exact 95% coverage, about 95% would. That is the whole meaning of the confidence level: a long-run success rate of the **procedure**. The simulation in the code section runs this experiment.

Two statements about one computed interval, say [207.4, 226.6]:

- Correct: "This interval came from a method that captures the true mean in 95% of samples."
- Incorrect: "There is a 95% probability that μ lies between 207.4 and 226.6." Once the numbers are computed, the interval either contains μ or it does not; the 95% describes the method, not this interval.

## Worked example

Ten latency measurements (ms) are 212, 198, 225, 240, 205, 219, 230, 201, 215 and 225. Assume they are roughly normal. Find a 95% confidence interval for the mean latency.

1. **Mean.** x̄ = 2,170/10 = 217.
2. **Sample variance.** The squared deviations sum to 1,620, so s² = 1,620/9 = 180 and s = √180 ≈ 13.416.
3. **Standard error.** s/√n = 13.416/√10 ≈ 4.243.
4. **Multiplier.** With n − 1 = 9 degrees of freedom, t = 2.262 (from a table).
5. **Interval.** 217 ± 2.262 × 4.243 = 217 ± 9.60, giving about [207.4, 226.6] ms.
6. **Check.** Using 1.96 would give [208.7, 225.3], slightly too narrow for n = 10.

## In code

\`\`\`python
import statistics
from math import sqrt

xs = [212, 198, 225, 240, 205, 219, 230, 201, 215, 225]
m, s, n = statistics.fmean(xs), statistics.stdev(xs), len(xs)
t = 2.262                      # 95% t quantile, 9 degrees of freedom
print(f"mean {m:.1f}, s {s:.3f}, interval [{m - t * s / sqrt(n):.1f}, {m + t * s / sqrt(n):.1f}]")
z = statistics.NormalDist().inv_cdf(0.975)
print(f"z = {z:.3f}; z-interval [{m - z * s / sqrt(n):.1f}, {m + z * s / sqrt(n):.1f}]")
\`\`\`

\`\`\`text
mean 217.0, s 13.416, interval [207.4, 226.6]
z = 1.960; z-interval [208.7, 225.3]
\`\`\`

Coverage by simulation: 1,000 samples of size 40 from an exponential population with mean 2 (a skewed population), each with a z-interval using s.

\`\`\`python
import numpy as np

rng = np.random.default_rng(17)
mu, n, reps = 2.0, 40, 1000
samples = rng.exponential(mu, size=(reps, n))
means = samples.mean(axis=1)
ses = samples.std(axis=1, ddof=1) / np.sqrt(n)
covered = (means - 1.96 * ses <= mu) & (mu <= means + 1.96 * ses)
print(f"{covered.sum()} of {reps} intervals contain mu")
for i in range(12):
    lo, hi = means[i] - 1.96 * ses[i], means[i] + 1.96 * ses[i]
    a, b = round((lo - 1) * 20), round((hi - 1) * 20)
    line = [" "] * 41
    for j in range(max(a, 0), min(b, 40) + 1):
        line[j] = "─"
    line[20] = "┼" if covered[i] else "×"
    print("".join(line), f"[{lo:.2f}, {hi:.2f}]")
\`\`\`

\`\`\`text
919 of 1000 intervals contain mu
────────────────────┼──────               [1.00, 2.29]
        ────────────┼───────────────────  [1.41, 2.97]
         ───────────┼───────────────      [1.46, 2.77]
     ───────────────┼──                   [1.24, 2.11]
     ───────────────┼──────               [1.26, 2.29]
    ────────────────┼────────             [1.22, 2.41]
             ───────┼────────────────     [1.63, 2.78]
      ──────────────┼────                 [1.30, 2.22]
         ───────────┼───────────────────  [1.46, 2.94]
       ─────────────┼───────────          [1.35, 2.57]
────────────────────┼─────                [0.94, 2.26]
      ──────────────┼─────────            [1.31, 2.44]
\`\`\`

Each row is one interval drawn on a scale from 1 to 3; the true mean 2 sits at the centre column, marked ┼ when the interval covers it and × when it misses. Only 919 of 1,000 intervals (about 92%) cover the mean, noticeably below the nominal 95%: the population is skewed and n = 40 is modest, so the CLT approximation behind 1.96 has not fully taken hold. The nominal level of a z-interval is an approximation, and you can check it by simulation like this.

## Common mistakes

- **Saying "95% probability that μ is in this interval".** The 95% belongs to the procedure.
- **Using σ/n or s instead of s/√n.** The margin uses the standard error of the mean.
- **Using 1.96 for tiny samples.** For small n with normal data, use the t quantile.
- **Thinking a 95% interval contains 95% of the data.** It is about the mean; individual values spread much more widely.

## Practice problems

1. 400 requests have mean latency 180 ms and s = 60 ms. Give a 95% confidence interval for the mean.
2. How many measurements are needed for a 95% margin of error of 5 ms if σ ≈ 50 ms?
3. 120 of 400 users clicked a button. Give a 95% interval for the click rate to 3 decimal places.
4. A report says "with 95% confidence, the mean is between 10 and 14, so 95% of users wait 10 to 14 seconds." What is wrong?

## Solutions

1. SE = 60/√400 = 3; 180 ± 1.96 × 3 = 180 ± 5.88, so [174.12, 185.88] ms.
2. Solve 1.96 × 50/√n ≤ 5: √n ≥ 19.6, n ≥ 384.16, so 385 measurements.
3. p̂ = 0.3, SE = √(0.3 × 0.7/400) ≈ 0.02291, margin ≈ 0.0449: [0.255, 0.345].
4. The interval is for the **mean** wait. Individual waits vary much more; the share of users waiting 10 to 14 seconds could be small.`,
          keyTerms: [
            {
              term: "Confidence interval",
              definition: "An interval from a procedure that contains the true parameter in a stated share of repeated samples.",
            },
            {
              term: "Margin of error",
              definition: "The half-width of the interval, such as 1.96 × s/√n.",
            },
            {
              term: "Coverage",
              definition: "The long-run proportion of intervals from a procedure that contain the true value.",
            },
            {
              term: "t quantile",
              definition: "The multiplier used instead of 1.96 for small samples from normal data, with n − 1 degrees of freedom.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Interval calculators",
            prompt: `1. Write \`mean_ci(xs, crit)\` returning a tuple \`(lo, hi)\` = x̄ ∓ crit × s/√n, where s is the sample SD with n − 1 and \`crit\` is the multiplier (1.96, or a t quantile such as 2.262).
2. Write \`prop_ci(k, n, z=1.96)\` returning the Wald interval p̂ ∓ z√(p̂(1 − p̂)/n) as a tuple \`(lo, hi)\`.`,
            starter: `from math import sqrt

def mean_ci(xs, crit):
    return (0.0, 0.0)

def prop_ci(k, n, z=1.96):
    return (0.0, 0.0)
`,
            solution: `from math import sqrt

def mean_ci(xs, crit):
    n = len(xs)
    m = sum(xs) / n
    s = sqrt(sum((x - m) ** 2 for x in xs) / (n - 1))
    half = crit * s / sqrt(n)
    return (m - half, m + half)

def prop_ci(k, n, z=1.96):
    p = k / n
    half = z * sqrt(p * (1 - p) / n)
    return (p - half, p + half)
`,
            tests: [
              {
                name: "t-interval lower end for the latency data",
                check: "abs(mean_ci([212, 198, 225, 240, 205, 219, 230, 201, 215, 225], 2.262)[0] - 207.40314676573618) < 1e-6",
              },
              {
                name: "t-interval upper end for the latency data",
                check: "abs(mean_ci([212, 198, 225, 240, 205, 219, 230, 201, 215, 225], 2.262)[1] - 226.59685323426382) < 1e-6",
              },
              {
                name: "constant data give a zero-width interval",
                check: "mean_ci([10, 10, 10, 10], 1.96) == (10, 10)",
              },
              {
                name: "a different multiplier for the mean",
                check: "(lambda r: abs(r[0] - 0.5121544376697718) < 1e-9 and abs(r[1] - 7.487845562330229) < 1e-9)(mean_ci([1, 2, 4, 9], 1.96))",
              },
              {
                name: "7 failures in 50",
                check: "abs(prop_ci(7, 50)[0] - 0.043820101892339286) < 1e-9 and abs(prop_ci(7, 50)[1] - 0.23617989810766074) < 1e-9",
              },
              {
                name: "120 clicks in 400",
                check: "abs(prop_ci(120, 400)[0] - 0.2550907581894328) < 1e-9",
              },
              {
                name: "a 90% interval uses the multiplier you pass",
                check: "abs(prop_ci(120, 400, 1.645)[0] - 0.2623083149089882) < 1e-9 and abs(prop_ci(120, 400, 1.645)[1] - 0.3376916850910118) < 1e-9",
              },
            ],
            hints: [
              "s = sqrt(sum((x - m) ** 2 for x in xs) / (n - 1)).",
              "Both functions compute a half-width and return (centre - half, centre + half).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A 95% confidence interval for mean latency is [207, 227] ms. Which statement is correct?",
              options: [
                "There is a 95% probability that the true mean lies in [207, 227]",
                "95% of intervals built this way contain the true mean",
                "95% of individual requests take between 207 and 227 ms",
                "The sample mean lies in [207, 227] with probability 0.95",
              ],
              answer: 1,
              feedback: [
                "Once computed, this interval either contains the fixed true mean or not; the 95% describes the method.",
                "Correct: the confidence level is the long-run coverage of the procedure.",
                "The interval is for the mean; individual requests vary much more widely.",
                "The sample mean is the centre of the interval, so it is always inside it.",
              ],
              explain: "A confidence level is a property of the procedure: in repeated samples, 95% of the intervals it produces contain the true mean.",
            },
            {
              type: "fill",
              prompt: "Measurements have σ ≈ 30 ms. How many are needed for a 95% margin of error of at most 3 ms? n = ____",
              accept: ["385"],
              explain: "Solve 1.96 × 30/√n ≤ 3: √n ≥ 19.6, n ≥ 384.16, so round up to 385.",
            },
            {
              type: "multi",
              prompt: "With everything else unchanged, which changes make a confidence interval for a mean narrower?",
              options: [
                "Collecting a larger sample",
                "Lowering the confidence level from 95% to 90%",
                "Measuring a less variable quantity",
                "Raising the confidence level to 99%",
                "Switching from 1.96 to a t quantile for a small sample",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct: the margin shrinks like 1/√n.",
                "Correct: the multiplier drops from 1.96 to 1.645.",
                "Correct: a smaller σ means a smaller standard error.",
                "Higher confidence needs a larger multiplier (2.576), so the interval widens.",
                "t quantiles are larger than 1.96, so the interval widens; this is the honest price of estimating σ from few points.",
              ],
              explain: "The margin is (multiplier) × σ/√n: a larger n, a smaller σ or a smaller multiplier make it narrower.",
            },
          ],
          takeaways: [
            "From the CLT, x̄ ± 1.96σ/√n is an approximate 95% interval; use s for σ when n is large and a t quantile when n is small.",
            "For a proportion, p̂ ± 1.96√(p̂(1 − p̂)/n) is usually acceptable when both counts are well above 10; below that treat it as rough or use the Wilson interval.",
            "The 95% is the long-run coverage of the procedure, not the probability that one computed interval contains μ.",
          ],
        },
        {
          id: "hypothesis-tests-p-values",
          title: "Hypothesis tests and p-values",
          objectives: [
            "Set up null and alternative hypotheses and compute exact and approximate p-values",
            "Interpret a p-value correctly and recognise the common misinterpretations",
            "Explain Type I and Type II errors, the multiple-testing problem and the link between tests and intervals",
          ],
          body: `**Builds on:** the binomial distribution from *Bernoulli, binomial, geometric and Poisson*; the CLT and normal approximations from *The central limit theorem*; confidence intervals from *Confidence intervals*; the difference between P(A ∣ B) and P(B ∣ A) from *Conditional probability and independence*.

A load balancer should send half of all requests to server A, but 60 of 100 sampled requests went to A. Is it broken, or is this ordinary wobble? A hypothesis test turns the question into a calculation whose result, the p-value, is one of the most misread numbers in engineering.

## The logic of a test

1. **Null hypothesis H₀:** the "nothing interesting" model, precise enough to compute probabilities. Here H₀: p = 0.5, so the count X ~ Binomial(100, 0.5).
2. **Alternative H₁:** what you suspect instead. Here H₁: p ≠ 0.5 (two-sided), because a bias either way matters.
3. **Test statistic:** a number that measures departure from H₀, here the count X, or its distance from 50.
4. **p-value:** assuming H₀ is true, the probability of a test statistic **at least as extreme** as the one observed.
5. **Decision:** choose a **significance level** α before looking (commonly 0.05). If p ≤ α, reject H₀; otherwise, do not reject it.

The reasoning is a probabilistic proof by contradiction: if H₀ were true, data this extreme would be rare, so either something rare happened or H₀ is false.

## Worked example

Test H₀: p = 0.5 against H₁: p ≠ 0.5 with 60 of 100 requests sent to A, at α = 0.05.

1. **Distribution under H₀.** X ~ Binomial(100, 0.5), mean 50, SD 5.
2. **"At least as extreme".** The observation is 10 above 50. Two-sided, that means X ≥ 60 or X ≤ 40.
3. **Exact p-value.** By symmetry, p = 2 × P(X ≥ 60) = 2 × 0.02844 ≈ 0.0569.
4. **Decision.** 0.0569 > 0.05, so you do not reject H₀ at the 5% level.
5. **Approximation.** The normal approximation without continuity correction gives z = (60 − 50)/5 = 2 and p = 2 × (1 − Φ(2)) ≈ 0.0455, which would reject. With the correction, z = 1.9 and p ≈ 0.0574, close to exact. Near the threshold, approximation details can flip a decision, which is one reason to report the p-value rather than only "significant" or "not".
6. **Conclusion in words.** "Sixty of 100 is somewhat unusual for a fair balancer (p ≈ 0.057), but not enough evidence at the 5% level to conclude it is biased. A larger sample would settle it."

## What a p-value is and is not

The p-value is P(data at least this extreme ∣ H₀). It is **not** P(H₀ ∣ data). These are the two conditional probabilities you learned not to swap in Module 1, and Bayes' theorem shows that turning one into the other needs a prior.

- p = 0.03 does **not** mean "a 3% chance the null hypothesis is true".
- It does **not** mean "a 3% chance the result is due to chance".
- A large p-value does **not** show H₀ is true; it shows the data are compatible with H₀, and perhaps with many alternatives too.
- **Statistical significance is not practical significance.** With millions of requests, a 0.1% difference can have a tiny p-value and still not matter.

## Errors and α

A **Type I error** rejects a true H₀ (a false alarm); a **Type II error** fails to reject a false H₀ (a miss). If you reject whenever p ≤ α, the probability of a Type I error when H₀ is true is at most α. The probability of avoiding a Type II error is the test's **power**; it grows with sample size and effect size. The next lesson uses power to choose a sample size.

**Multiple testing.** Each test at α = 0.05 has a 5% false-alarm rate when its null is true. Run 20 independent tests of true nulls and P(at least one false alarm) = 1 − 0.95²⁰ ≈ 0.64. Dashboards with dozens of metrics produce "significant" changes constantly. The Bonferroni correction tests each of m hypotheses at α/m, which keeps the chance of any false alarm at most α.

## Tests and intervals

A two-sided z-test of H₀: μ = μ₀ at level 0.05 rejects exactly when μ₀ lies outside the 95% z-interval x̄ ± 1.96σ/√n. The interval shows *which* values are compatible with the data, which is usually more informative than a single yes or no.

## In code

The exact p-value, then the same p-value estimated by simulating the null hypothesis.

\`\`\`python
from math import comb
import random

n, observed = 100, 60
pmf = [comb(n, k) / 2 ** n for k in range(n + 1)]
p_exact = sum(p for k, p in enumerate(pmf) if abs(k - 50) >= abs(observed - 50))
print(f"exact two-sided p = {p_exact:.4f}")

rng = random.Random(18)
reps = 20_000
extreme = 0
for _ in range(reps):
    x = sum(rng.random() < 0.5 for _ in range(n))
    extreme += abs(x - 50) >= 10
print(f"simulated p ≈ {extreme / reps:.4f}")
\`\`\`

\`\`\`text
exact two-sided p = 0.0569
simulated p ≈ 0.0578
\`\`\`

How often does a true null produce at least one "significant" result among m tests?

\`\`\`python
for m in (1, 5, 10, 20, 50):
    print(f"m={m:2d}  P(at least one p <= 0.05) = {1 - 0.95 ** m:.3f}  Bonferroni level {0.05 / m:.4f}")
\`\`\`

\`\`\`text
m= 1  P(at least one p <= 0.05) = 0.050  Bonferroni level 0.0500
m= 5  P(at least one p <= 0.05) = 0.226  Bonferroni level 0.0100
m=10  P(at least one p <= 0.05) = 0.401  Bonferroni level 0.0050
m=20  P(at least one p <= 0.05) = 0.642  Bonferroni level 0.0025
m=50  P(at least one p <= 0.05) = 0.923  Bonferroni level 0.0010
\`\`\`

## Common mistakes

- **Reading p as P(H₀ is true).** It is computed assuming H₀; it cannot be the probability of H₀.
- **Choosing α or the alternative after seeing the data.** Switching to a one-sided test because the result went one way halves the p-value dishonestly.
- **"Not significant" means "no effect".** Absence of evidence is not evidence of absence, especially with small samples.
- **Testing many things and reporting the winners.** Correct for multiple comparisons or pre-register what you will test.

## Practice problems

1. A service claims mean latency 200 ms with σ = 24 ms. A sample of 64 requests has mean 207 ms. Find the two-sided z-test p-value to 4 decimal places.
2. Ten independent metrics are tested at α = 0.05 and all nulls are true. What is P(at least one false alarm)?
3. In the load balancer example, what is the one-sided p-value for H₁: p > 0.5, and why must the choice of one-sided be made in advance?
4. A test gives p = 0.03. Write one correct sentence interpreting it.

## Solutions

1. SE = 24/√64 = 3, z = 7/3 ≈ 2.333, p = 2 × (1 − Φ(2.333)) ≈ 0.0196.
2. 1 − 0.95¹⁰ ≈ 0.401.
3. P(X ≥ 60) ≈ 0.0284. Choosing the direction after seeing the data would make the effective false-alarm rate 10%, not 5%, because you would reject for extremes in either direction while quoting a one-tail probability.
4. "If the null hypothesis were true, a result at least this extreme would occur with probability 0.03."`,
          keyTerms: [
            {
              term: "Null hypothesis",
              definition: "The baseline model H₀ under which the p-value is computed.",
            },
            {
              term: "p-value",
              definition: "Assuming H₀ is true, the probability of a test statistic at least as extreme as the one observed.",
            },
            {
              term: "Significance level α",
              definition: "The threshold, fixed in advance, at or below which a p-value leads to rejecting H₀.",
            },
            {
              term: "Type I and Type II errors",
              definition: "Rejecting a true null hypothesis, and failing to reject a false one.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Correct reading or misinterpretation?",
            prompt: "A two-sided test of H₀ at α = 0.05 gives p = 0.03. Classify each statement.",
            categories: ["Correct", "Misinterpretation"],
            items: [
              {
                text: "If H₀ were true, a result at least this extreme would occur with probability 0.03.",
                category: "Correct",
              },
              {
                text: "There is a 3% chance that H₀ is true.",
                category: "Misinterpretation",
              },
              {
                text: "There is a 97% chance that the alternative hypothesis is true.",
                category: "Misinterpretation",
              },
              {
                text: "At α = 0.05 the test rejects H₀.",
                category: "Correct",
              },
              {
                text: "Because p is small, the effect is large enough to matter in practice.",
                category: "Misinterpretation",
              },
              {
                text: "If H₀ is true, a test at level 0.05 rejects it with probability at most 0.05.",
                category: "Correct",
              },
              {
                text: "There is a 3% probability that the result is due to chance alone.",
                category: "Misinterpretation",
              },
              {
                text: "Had p been 0.40, that would have proved H₀ true.",
                category: "Misinterpretation",
              },
            ],
            explain: "A p-value is a probability about data computed assuming H₀; it is not the probability of H₀ or H₁, says nothing about practical importance, and a large p-value only shows the data are compatible with H₀.",
          },
          check: [
            {
              type: "single",
              prompt: "Which expression is the p-value of a test?",
              options: [
                "P(H₀ is true ∣ the observed data)",
                "P(data at least this extreme ∣ H₀ is true)",
                "P(H₁ is true ∣ the observed data)",
                "P(the observed data ∣ H₁ is true)",
              ],
              answer: 1,
              feedback: [
                "This swaps the condition. Going from a probability computed assuming H₀ to the probability of H₀ needs Bayes' theorem and a prior.",
                "Correct: the p-value is computed assuming H₀ and includes everything at least as extreme as what was seen.",
                "A p-value does not give the probability of the alternative hypothesis.",
                "The p-value is computed under the null hypothesis, not the alternative.",
              ],
              explain: "p = P(statistic at least as extreme as observed ∣ H₀). Confusing it with P(H₀ ∣ data) is the base-rate error from Module 1 in a new setting.",
            },
            {
              type: "fill",
              prompt: "A dashboard tests 15 independent metrics at α = 0.05 and every null hypothesis is true. P(at least one false alarm) = ____ (3 decimal places).",
              accept: ["0.537", ".537"],
              explain: "1 − 0.95¹⁵ ≈ 0.537: more likely than not, something looks \"significant\".",
            },
            {
              type: "scenario",
              scenario: "A service claims mean latency 500 ms with σ = 40 ms. A sample of 100 requests has mean 508 ms. You test H₀: μ = 500 against H₁: μ ≠ 500 at α = 0.05.",
              prompt: "What is the result?",
              options: [
                "p ≈ 0.046; reject H₀",
                "p ≈ 0.023; reject H₀",
                "p ≈ 0.046; do not reject H₀",
                "p ≈ 0.954; do not reject H₀",
              ],
              answer: 0,
              feedback: [
                "Correct: SE = 40/√100 = 4, z = 8/4 = 2, two-sided p = 2(1 − Φ(2)) ≈ 0.046 ≤ 0.05.",
                "0.023 is the one-sided p-value, but the alternative is two-sided.",
                "The p-value is right, but 0.046 ≤ 0.05 means you reject.",
                "0.954 is Φ(2) − Φ(−2), the probability of a less extreme result.",
              ],
              explain: "z = (508 − 500)/(40/√100) = 2, two-sided p ≈ 0.0455, which is below 0.05, so H₀ is rejected.",
            },
          ],
          takeaways: [
            "A p-value is P(data at least this extreme ∣ H₀), not P(H₀ ∣ data).",
            "Fix α and the alternative before looking; small p does not mean a large or important effect, and large p does not prove H₀.",
            "Many tests produce false alarms: 20 independent tests of true nulls at α = 0.05 give at least one with probability about 0.64.",
          ],
        },
        {
          id: "ab-tests-permutation-bootstrap",
          title: "A/B tests with permutation tests and the bootstrap",
          objectives: [
            "Analyse an A/B test with a two-proportion z-test and a confidence interval for the difference",
            "Run a permutation test and report its p-value as (c + 1)/(B + 1)",
            "Build a percentile bootstrap interval and interpret all three analyses together",
            "Choose the number of users per group from the difference you want to detect and the power you need",
          ],
          body: `**Builds on:** hypothesis tests and p-values from *Hypothesis tests and p-values*; confidence intervals from *Confidence intervals*; hypergeometric counting from *Counting-based probability*; Monte Carlo error from *The law of large numbers and Monte Carlo*.

An A/B test randomly assigns users to version A (the control) or version B (the change) and compares an outcome such as conversion. Randomisation makes the observed difference an unbiased estimate of the causal *effect*. Chance can still produce a difference, which is why you test it and give an interval. The reading also fails if users influence each other, or if one group is lost or logged differently from the other. This lesson analyses one experiment three ways.

## The experiment

200 users saw page A and 24 converted (p̂_A = 0.12). 200 saw page B and 38 converted (p̂_B = 0.19). The observed difference is p̂_B − p̂_A = 0.07. The null hypothesis is that the version makes no difference: each user would have converted, or not, whichever page they saw.

## The two-proportion z-test

Under H₀ both groups share one conversion rate, estimated by pooling: p̂ = 62/400 = 0.155. The standard error of the difference of two independent proportions adds the variances:

\`\`\`text
SE₀ = √(p̂(1 − p̂)(1/n_A + 1/n_B)) = √(0.155 × 0.845 × 0.01) ≈ 0.03619
z = 0.07 / 0.03619 ≈ 1.934,   two-sided p ≈ 0.053
\`\`\`

For a confidence interval you do not assume H₀, so each group keeps its own rate: SE = √(0.12 × 0.88/200 + 0.19 × 0.81/200) ≈ 0.03602, and the 95% interval is 0.07 ± 0.0706, about [−0.001, 0.141]. It just includes 0, matching p just above 0.05.

## The permutation test

The z-test leans on the CLT. A **permutation test** needs no normal approximation. If H₀ is true, the labels "A" and "B" are arbitrary: the same 62 converters would exist whichever group they were in. So:

1. Pool all 400 outcomes.
2. Shuffle them and split into two groups of 200.
3. Compute the difference in conversion rates.
4. Repeat many times. The shuffled differences form the **null distribution**.
5. The p-value is the share of shuffled differences at least as extreme as the observed 0.07.

With B shuffles, of which c are at least as extreme as the observed difference, this course reports **p = (c + 1)/(B + 1)**. Counting the observed arrangement as one of the possibilities keeps the p-value from being exactly 0 and makes the test valid at every B.

For this experiment the permutation distribution can even be computed exactly. The number of converters landing in group B, X, is hypergeometric: choose 200 of 400 users, 62 of whom convert. The difference is (2X − 62)/200, so "at least 0.07 in either direction" means X ≥ 38 or X ≤ 24, with probability about 0.072. Simulation estimates this value; its standard error is about √(0.072 × 0.928/B).

## The bootstrap

To get an interval without formulas, **resample**: draw 200 users *with replacement* from group A's observed outcomes and 200 from group B's, compute the difference, and repeat thousands of times. The middle 95% of these bootstrap differences (the 2.5th and 97.5th percentiles) is a **percentile bootstrap interval**. The bootstrap treats the sample as a stand-in for the population; it works for medians, ratios and other statistics with no simple standard-error formula. It needs independent observations and a reasonably large sample, and it fails for extremes such as the maximum.

## Choosing the sample size

The **power** of a test is the probability that it rejects H₀ when a real difference exists. In a two-sided test at α = 0.05 the observed difference must land at least 1.96 standard errors from 0. For 80% power the true difference d must sit another 0.84 standard errors further out, because Φ(0.84) ≈ 0.80. So d must be at least 1.96 + 0.84 = 2.80 standard errors, where SE = √((p_A(1 − p_A) + p_B(1 − p_B))/n) and n is the number of users **in each group**. Take p_A from past data and set p_B = p_A + d. Solving for n:

\`\`\`text
n ≥ 2.80² × (p_A(1 − p_A) + p_B(1 − p_B)) / d²
\`\`\`

To detect a rise from 0.12 to 0.19, n ≥ 7.84 × (0.1056 + 0.1539)/0.07² ≈ 415.2, so you need 416 users per group. With only 200 per group, the power is about Φ(0.07/0.03602 − 1.96) ≈ Φ(−0.02) ≈ 0.49: the test would miss a real 7-point lift about half the time. All these figures, including the 416, use the normal approximation. Because d is squared, halving the difference needs roughly four times the users. Set d to the smallest lift worth acting on, not to a difference you have already seen.

## Worked example

Interpret the three analyses together.

1. **Effect estimate.** B converted 7 percentage points more, a relative lift of 0.07/0.12 ≈ 58%.
2. **Uncertainty.** Both the formula interval [−0.001, 0.141] and the bootstrap interval below include values near 0 and values near 0.14: the data are compatible with no effect and with a large one.
3. **Tests.** The z-test (p ≈ 0.053) and the permutation test (p ≈ 0.07) agree that the evidence is not strong enough at α = 0.05. They differ because the z-test ignores that conversions are whole numbers. A continuity correction moves its p-value to about 0.072, the exact permutation value.
4. **Decision.** Do not declare B the winner. The experiment was too small: 200 per group gives only about 49% power against a 7-point lift. Either run a larger, pre-planned experiment (416 per group gives about 80%) or ship B for other reasons, saying honestly that the gain is uncertain.
5. **What not to say.** "B has a 95% chance of being better" and "there is no difference" are both unsupported.

## In code

\`\`\`python
import random

a = [1] * 24 + [0] * 176
b = [1] * 38 + [0] * 162
observed = sum(b) / len(b) - sum(a) / len(a)

def permutation_p(a, b, reps, seed):
    rng = random.Random(seed)
    pooled = a + b
    obs = abs(sum(b) / len(b) - sum(a) / len(a))
    count = 0
    for _ in range(reps):
        rng.shuffle(pooled)
        new_a, new_b = pooled[:len(a)], pooled[len(a):]
        if abs(sum(new_b) / len(new_b) - sum(new_a) / len(new_a)) >= obs - 1e-12:
            count += 1
    return (count + 1) / (reps + 1)

print(f"observed difference {observed:.3f}")
print(f"permutation p = {permutation_p(a, b, 5000, seed=19):.4f}")
\`\`\`

\`\`\`text
observed difference 0.070
permutation p = 0.0704
\`\`\`

The tiny tolerance \`1e-12\` protects the comparison from floating-point rounding when a shuffled difference equals the observed one. NumPy makes the bootstrap fast:

\`\`\`python
import numpy as np

rng = np.random.default_rng(20)
a = np.array([1] * 24 + [0] * 176)
b = np.array([1] * 38 + [0] * 162)
boot = np.array([rng.choice(b, b.size).mean() - rng.choice(a, a.size).mean() for _ in range(10_000)])
lo, hi = np.percentile(boot, [2.5, 97.5])
print(f"bootstrap 95% interval [{lo:.3f}, {hi:.3f}]")
counts, edges = np.histogram(boot, bins=np.arange(-0.06, 0.20, 0.02))
for c, left in zip(counts, edges):
    print(f"{left:+.2f} {'█' * round(c / 50)}")
\`\`\`

\`\`\`text
bootstrap 95% interval [0.000, 0.145]
-0.06 
-0.04 █
-0.02 █████
+0.00 ███████████
+0.02 ███████████████████████████
+0.04 ██████████████████████████████████████
+0.06 ████████████████████████████████████████████
+0.08 ████████████████████████████████████
+0.10 ██████████████████████
+0.12 ██████████
+0.14 ████
+0.16 █
\`\`\`

Each █ is 50 bootstrap differences. The histogram is centred near 0.07, and its left end reaches slightly below 0.

## Common mistakes

- **Peeking and stopping early.** Checking the p-value every day and stopping at the first p ≤ 0.05 inflates the false-alarm rate far above 5%. Fix the sample size in advance, from a power calculation.
- **Forgetting the two-sided convention.** Count shuffled differences extreme in *either* direction when H₁ is two-sided.
- **Reporting p = 0 from a simulation.** With B shuffles the smallest honest p-value is 1/(B + 1).
- **Bootstrapping the pooled data for an interval.** Intervals resample each group separately; pooling is for testing H₀.

## Practice problems

1. Compute the two-proportion z statistic for 40/250 conversions in A and 55/250 in B, to 2 decimal places.
2. A permutation test with B = 999 shuffles finds 0 shuffled differences as extreme as observed. What p-value should you report?
3. The current conversion rate is 0.10. How many users per group do you need for 80% power to detect a rise to 0.12 at α = 0.05?
4. A colleague's bootstrap interval for a difference is [0.01, 0.09]. What does it suggest, and what does it not prove?

## Solutions

1. Pooled p̂ = 95/500 = 0.19. SE₀ = √(0.19 × 0.81 × (2/250)) ≈ 0.03509. Difference 0.22 − 0.16 = 0.06, so z ≈ 0.06/0.03509 ≈ 1.71.
2. p = (0 + 1)/(999 + 1) = 0.001.
3. n ≥ 7.84 × (0.10 × 0.90 + 0.12 × 0.88)/0.02² = 7.84 × 0.1956/0.0004 ≈ 3,833.8, so 3,834 users per group.
4. Values of the difference between 0.01 and 0.09 are compatible with the data, and 0 is not inside, which suggests B is better. It does not prove B is better, and it says nothing about whether a lift of 0.01 would be worth shipping.`,
          keyTerms: [
            {
              term: "A/B test",
              definition: "A randomised experiment comparing a control version A with a changed version B.",
            },
            {
              term: "Permutation test",
              definition: "A test whose null distribution comes from reshuffling group labels.",
            },
            {
              term: "Bootstrap",
              definition: "Resampling the observed data with replacement to approximate the sampling distribution of a statistic.",
            },
            {
              term: "Power",
              definition: "The probability that a test rejects H₀ when a real difference of a stated size exists.",
            },
            {
              term: "Optional stopping",
              definition: "Stopping an experiment as soon as a test looks significant, which inflates false alarms.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A permutation test for any statistic",
            prompt: `The lesson tested a difference in conversion rates between equal groups. Write a version that works for **any statistic**, such as the median latency, and for groups of **different sizes**.

Write \`permutation_test(a, b, stat, reps, seed)\`, where \`a\` and \`b\` are lists of numbers and \`stat\` is a function that takes a list and returns a number (for example \`statistics.median\`):

1. Compute the observed absolute difference, |stat(b) − stat(a)|.
2. Create \`rng = random.Random(seed)\`, then \`reps\` times: shuffle the pooled list, split it into groups of the original sizes, and count shuffles whose absolute difference in \`stat\` is **at least** the observed one (compare with a tolerance such as \`>= obs - 1e-12\`).
3. Return (count + 1)/(reps + 1).`,
            starter: `import random

def permutation_test(a, b, stat, reps, seed):
    return 0.05
`,
            solution: `import random

def permutation_test(a, b, stat, reps, seed):
    rng = random.Random(seed)
    obs = abs(stat(b) - stat(a))
    pooled = list(a) + list(b)
    count = 0
    for _ in range(reps):
        rng.shuffle(pooled)
        new_a, new_b = pooled[:len(a)], pooled[len(a):]
        if abs(stat(new_b) - stat(new_a)) >= obs - 1e-12:
            count += 1
    return (count + 1) / (reps + 1)
`,
            tests: [
              {
                name: "identical groups give p = 1",
                check: "permutation_test([0] * 50 + [1] * 50, [0] * 50 + [1] * 50, lambda x: sum(x) / len(x), 200, 1) == 1",
              },
              {
                name: "p is never 0",
                check: "permutation_test([0] * 30, [1] * 30, lambda x: sum(x) / len(x), 100, 4) == 1 / 101",
              },
              {
                name: "means of groups of 3 and 1: exact p is 1/4",
                check: "abs(permutation_test([0, 0, 0], [1], lambda x: sum(x) / len(x), 10000, 1) - 0.25) < 0.03",
              },
              {
                name: "medians of groups of 5 and 3: exact p is 3/56",
                check: "abs(permutation_test([12, 15, 11, 14, 13], [18, 40, 16], lambda x: sorted(x)[len(x) // 2], 10000, 2) - 3/56) < 0.015",
              },
              {
                name: "medians, extreme in either direction: exact p is 17/56",
                check: "abs(permutation_test([12, 14, 11, 30, 13], [15, 17, 19], lambda x: sorted(x)[len(x) // 2], 10000, 3) - 17/56) < 0.03",
              },
              {
                name: "the same seed gives the same p",
                check: "permutation_test([3, 9, 4, 7], [8, 6, 12], max, 200, 5) == permutation_test([3, 9, 4, 7], [8, 6, 12], max, 200, 5)",
              },
              {
                name: "different seeds give different shuffles",
                check: "len({permutation_test([12, 14, 11, 30, 13], [15, 17, 19], lambda x: sorted(x)[len(x) // 2], 500, s) for s in range(1, 7)}) > 1",
              },
            ],
            hints: [
              "Copy the data into one list with pooled = list(a) + list(b) before shuffling.",
              "After rng.shuffle(pooled), the first len(a) items form the new group A and the rest form the new group B. Pass each to stat.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A permutation test with 1,999 shuffles finds no shuffled difference as extreme as the observed one. Which p-value should you report?",
              options: ["0", "1/2,000", "1/20", "1/1,999"],
              answer: 1,
              feedback: [
                "A simulation can never show the probability is exactly 0; the observed arrangement itself is one possible shuffle.",
                "Correct: (0 + 1)/(1,999 + 1) = 1/2,000 = 0.0005.",
                "1/20 = 0.05 is a common significance level, not this test's p-value.",
                "Close, but the convention adds 1 to both the count and the number of shuffles: 1/2,000.",
              ],
              explain: "With c = 0 extreme shuffles out of B = 1,999, the p-value is (c + 1)/(B + 1) = 1/2,000 = 0.0005.",
            },
            {
              type: "scenario",
              scenario: "A team checks the A/B dashboard every morning and stops the experiment on the first day the p-value is at or below 0.05.",
              prompt: "What is the main problem?",
              options: [
                "The false-alarm rate is well above 5%",
                "The p-value becomes too conservative",
                "Daily checks reduce the sample size",
                "Nothing, provided each test is two-sided",
              ],
              answer: 0,
              feedback: [
                "Correct: each look is another chance for a false alarm, so stopping at the first p ≤ 0.05 rejects true nulls far more than 5% of the time.",
                "Peeking makes false positives more likely, not less.",
                "Checking the data does not remove users from the experiment.",
                "Two-sided tests do not fix repeated looks; the number of chances to stop is the problem.",
              ],
              explain: "Optional stopping turns one test into many. Fix the sample size in advance or use a method designed for sequential monitoring.",
            },
            {
              type: "fill",
              prompt: "A had 30 conversions out of 250 users and B had 45 out of 250. The pooled two-proportion z statistic is ____ (2 decimal places).",
              accept: ["1.88"],
              explain: "Pooled p̂ = 75/500 = 0.15, SE₀ = √(0.15 × 0.85 × 2/250) ≈ 0.03194, and z = 0.06/0.03194 ≈ 1.88.",
            },
          ],
          takeaways: [
            "Randomisation makes the A/B difference an unbiased estimate of the effect; chance still moves it, so report an interval, not just a p-value.",
            "Permutation tests reshuffle labels under H₀ and report (c + 1)/(B + 1); bootstrap intervals resample each group with replacement.",
            "Fix the sample size (from the smallest lift worth detecting and the power you need) and the metrics in advance; peeking and many metrics inflate false alarms.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "For i.i.d. data with variance σ², what is E[Σᵢ (Xᵢ − x̄)²]?",
            options: ["nσ²", "(n − 1)σ²", "σ²", "(n + 1)σ²"],
            answer: 1,
            feedback: [
              "nσ² would be right for deviations from the true mean μ; deviations from x̄ are smaller.",
              "Correct: the n(x̄ − μ)² term removes exactly one σ², which is why s² divides by n − 1.",
              "σ² is the expectation of one squared deviation from μ, not of the whole sum.",
              "Fitting x̄ to the data makes the deviations smaller, not larger.",
            ],
            explain: "Σ(Xᵢ − x̄)² = Σ(Xᵢ − μ)² − n(x̄ − μ)², with expectation nσ² − σ² = (n − 1)σ².",
          },
          {
            type: "fill",
            prompt: "A sample of 100 requests has mean 50 ms and s = 8 ms. The lower end of the 95% confidence interval for the mean (using 1.96) is ____ ms (2 decimal places).",
            accept: ["48.43"],
            explain: "SE = 8/√100 = 0.8; 50 − 1.96 × 0.8 = 48.432 ≈ 48.43.",
          },
          {
            type: "scenario",
            scenario: "A performance report states: \"The test of the new cache gave p = 0.01, so there is a 99% chance the new cache is faster.\"",
            prompt: "What is wrong with the statement?",
            options: [
              "It reads a probability that assumes H₀ as the chance of H₀",
              "A two-sided p-value should be doubled",
              "p = 0.01 is too large to support a conclusion",
              "Nothing; 1 − p is the chance that H₁ holds",
            ],
            answer: 0,
            feedback: [
              "Correct: the p-value is computed assuming H₀; the probability that the cache is faster would need a prior and Bayes' theorem.",
              "Doubling applies when converting a one-sided tail to a two-sided p-value; it is not the error here.",
              "p = 0.01 is a small p-value: data this extreme would be rare if H₀ were true, so it counts as evidence against H₀. The problem is the interpretation, not the size.",
              "1 − p has no interpretation as the probability of the alternative hypothesis.",
            ],
            explain: "A p-value is P(data at least this extreme ∣ H₀). It does not give P(H₀ ∣ data) or P(H₁ ∣ data).",
          },
          {
            type: "multi",
            prompt: "Which steps belong to a permutation test comparing groups A and B?",
            options: [
              "Shuffle the group labels, keeping the outcomes fixed",
              "Count shuffles at least as extreme as the observed difference",
              "Report (count + 1)/(shuffles + 1) as the p-value",
              "Resample each group with replacement",
              "Pool the outcomes of groups A and B",
            ],
            answers: [0, 1, 2, 4],
            feedback: [
              "Correct: under H₀ the labels are arbitrary, so reshuffling them generates the null distribution.",
              "Correct: the p-value is the share of shuffles at least as extreme.",
              "Correct: counting the observed arrangement keeps the p-value valid and never 0.",
              "That is the bootstrap, used for intervals; a permutation test shuffles without replacement.",
              "Correct: if the version makes no difference, all the outcomes come from one common pool.",
            ],
            explain: "A permutation test pools the outcomes, reshuffles labels, counts extreme shuffles and reports (c + 1)/(B + 1). Resampling with replacement is the bootstrap.",
          },
          {
            type: "fill",
            prompt: "Hourly error counts 2, 0, 3, 1, 4 and 2 are modelled as i.i.d. Poisson(λ). The maximum likelihood estimate of λ is ____",
            accept: ["2", "2.0"],
            explain: "For Poisson data the MLE is the sample mean: 12/6 = 2.",
          },
          {
            type: "order",
            prompt: "Put the steps of a hypothesis test in order.",
            items: [
              "State H₀, H₁ and the significance level α",
              "Choose a test statistic and find its distribution under H₀",
              "Compute the statistic from the data",
              "Compute the p-value assuming H₀",
              "Compare the p-value with α and report the result with an interval",
            ],
            explain: "The hypotheses and α come first, before looking at the data; the statistic's null distribution makes the p-value computable; the decision and an interval come last.",
          },
          {
            type: "single",
            prompt: "A converted 40 of 400 users and B converted 56 of 400. What does the pooled two-proportion z-test give, with a two-sided p-value?",
            options: ["z ≈ 1.74, p ≈ 0.04", "z ≈ 1.74, p ≈ 0.08", "z ≈ 2.00, p ≈ 0.05", "z ≈ 0.04, p ≈ 0.97"],
            answer: 1,
            feedback: [
              "0.04 is the one-sided tail; a two-sided test doubles it.",
              "Correct: pooled p̂ = 0.12, SE₀ = √(0.12 × 0.88 × 2/400) ≈ 0.02298, z = 0.04/0.02298 ≈ 1.74, two-sided p ≈ 0.08.",
              "z = 2 would need a smaller standard error; check the pooled calculation.",
              "0.04 is the difference in rates, not the z statistic.",
            ],
            explain: "z = (0.14 − 0.10)/√(0.12 × 0.88 × (1/400 + 1/400)) ≈ 1.74 and the two-sided p-value is 2(1 − Φ(1.74)) ≈ 0.082.",
          },
          {
            type: "short",
            prompt: "An A/B test gives a difference in conversion of 0.07 with 95% interval [−0.001, 0.141] and p ≈ 0.053. Explain to a product manager what this means and what you would recommend.",
            modelAnswer: "B converted 7 percentage points more in this sample, but the experiment is small. Differences anywhere from about 0 to about 14 points are compatible with the data, so we cannot rule out that B makes no difference, and we also cannot rule out a large improvement. The p-value of 0.053 says that if B truly made no difference, a gap at least this large, in either direction, would appear about 5% of the time; it is not the probability that B is no better. I would not declare B the winner on this evidence. I would run a larger experiment with a sample size fixed in advance (about 416 users per group for 80% power against a 7-point lift), or ship B only if there are other reasons, describing the gain as uncertain.",
            keyPoints: [
              "States the estimated effect (0.07) and that the interval includes both 0 and large effects",
              "Interprets the p-value correctly as a probability computed assuming no difference",
              "Does not claim B is better, or that there is no difference",
              "Recommends a larger pre-planned experiment or an explicitly uncertain decision",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "End-to-end analysis of an A/B test and a server-load model",
    brief: `You are the engineer asked to answer two questions about a web service, using only data you generate yourself so that every number can be reproduced:

1. **Does the new checkout page (B) convert better than the current one (A)?**
2. **How many requests per second must the service handle so that overload happens in at most 1 second in 1,000?**

Generate the data with exactly this code (Python 3 standard library). The true parameters are written in the generator so the data are realistic, but your analysis must **not** use them: treat the data as if they came from production, and compare with the truth only at the end.

\`\`\`python
import random

rng = random.Random(2026)

# Part A: A/B test. The true rates are hidden from your analysis.
conv_a = [1 if rng.random() < 0.10 else 0 for _ in range(1200)]
conv_b = [1 if rng.random() < 0.125 else 0 for _ in range(1200)]

# Part B: one hour of request arrivals at a true rate of 6 per second.
arrivals = []
t = rng.expovariate(6.0)
while t < 3600:
    arrivals.append(t)
    t += rng.expovariate(6.0)
counts = [0] * 3600
for a in arrivals:
    counts[int(a)] += 1
\`\`\`

Then carry out the analysis below in a single Python script or notebook. Use exact calculation where the course gave you a formula, seeded simulation where it did not, and say which is which. Finish with a written report of 400–700 words for a product manager and an operations lead: what you found, how sure you are, and what you recommend. Every number in the report must be produced by your code.

You may use NumPy and matplotlib locally for plots and speed, but each required number must also be reproducible with the standard library (\`random\`, \`math\`, \`statistics\`, \`fractions\`).`,
    requirements: [
      "The data are generated with the exact code in the brief (seed 2026) and the script prints the number of conversions in each group and the number of arrivals",
      "The A/B analysis reports both conversion rates, their difference, a pooled two-proportion z-test with its two-sided p-value, and a 95% confidence interval for the difference",
      "A permutation test with B = 10,000 shuffles from random.Random(7) is implemented from scratch and its p-value is reported as (c + 1)/(B + 1)",
      "A percentile bootstrap 95% interval for the difference (at least 5,000 resamples, seeded) is reported and compared with the formula interval",
      "The load model estimates λ by maximum likelihood, compares the sample variance of the per-second counts with the mean, and compares the observed count distribution with the Poisson PMF in a table or text histogram",
      "The capacity recommendation is the smallest c with P(X > c) ≤ 0.001 under the fitted Poisson model, computed exactly, and is checked against the observed share of seconds above c",
      "The written report interprets the p-values and intervals correctly (no \"probability that H₀ is true\") and states the assumptions behind each model",
    ],
    milestones: [
      {
        id: "generate-and-describe",
        title: "Generate and describe the data",
        description: "Run the generator, then summarise both parts of the data before any modelling.",
        checks: [
          "Group A has 107 conversions and group B has 158, out of 1,200 users each",
          "The hour contains 21,789 arrivals, so the mean count per second is 6.0525",
          "A text histogram of the per-second counts is printed",
        ],
      },
      {
        id: "exact-calculations",
        title: "Exact calculations under the models",
        description: "Fit the Poisson model and compute the capacity exactly; compute the A/B test statistics from formulas.",
        checks: [
          "The MLE of λ equals the sample mean of the counts",
          "The smallest capacity with P(X > c) ≤ 0.001 is printed and its tail probability is shown",
          "The pooled z statistic, its two-sided p-value and the unpooled 95% interval for the difference are printed",
        ],
      },
      {
        id: "simulation-based-inference",
        title: "Permutation test and bootstrap",
        description: "Replace the normal approximations with resampling methods and compare.",
        checks: [
          "The permutation test uses random.Random(7), 10,000 shuffles and the (c + 1)/(B + 1) convention",
          "The bootstrap resamples each group separately with replacement and uses a fixed seed",
          "A short table compares the z-test, permutation and bootstrap results",
        ],
      },
      {
        id: "model-checks-and-report",
        title: "Model checks and written report",
        description: "Check the models against the data and write the report.",
        checks: [
          "The observed share of seconds above the recommended capacity is compared with the model's tail probability",
          "The report states assumptions (independent users, Poisson arrivals, constant rate) and at least one way each could fail",
          "The report gives a recommendation for each question with its uncertainty",
        ],
      },
    ],
    testCases: [
      {
        name: "Reproducible data",
        steps: "Run the generator from the brief in Python 3 and print sum(conv_a), sum(conv_b) and len(arrivals).",
        expected: "107, 158 and 21789.",
      },
      {
        name: "Two-proportion z-test",
        steps: "Compute the pooled rate, SE₀ = √(p̂(1 − p̂)(1/1200 + 1/1200)), z and the two-sided p-value; then the unpooled 95% interval for p̂_B − p̂_A.",
        expected: "Difference 51/1200 = 0.0425, z ≈ 3.32, two-sided p ≈ 0.0009, and a 95% interval of about [0.017, 0.068].",
      },
      {
        name: "Permutation test agrees with the exact permutation distribution",
        steps: "Run your permutation test with B = 10,000 shuffles from random.Random(7). Separately, compute the exact two-sided permutation p-value from the hypergeometric distribution (2,400 users, 265 converters, 1,200 in group B: conversions in B at least 158 or at most 107).",
        expected: "The exact value is about 0.0011. Your simulated p-value is within about 0.001 of it; because of the added 1s it averages about 0.0012 over many seeds, with a standard error of about 0.00033, so nearly all correct runs give 0.0002 to 0.0022. A value well outside that range points to a bug.",
      },
      {
        name: "Capacity under the fitted Poisson model",
        steps: "Set λ̂ to the mean count per second and find the smallest c with P(X > c) ≤ 0.001 by accumulating the Poisson PMF.",
        expected: "λ̂ = 6.0525 and c = 15, with P(X > 15) ≈ 0.00056. In the data, 3 of the 3,600 seconds exceed 15 requests.",
      },
      {
        name: "Dispersion check",
        steps: "Compare statistics.variance(counts) with statistics.fmean(counts).",
        expected: "Variance about 6.38 against mean 6.05, a ratio of about 1.055: close to 1 in practical terms, as a Poisson model predicts. For 3,600 Poisson counts the standard error of the ratio is about √(2/3,599) ≈ 0.024, so 1.055 is about 2.3 standard errors above 1. The generator is truly Poisson, so here the excess is chance; report it and say that it is small. A variance several times the mean would signal bursty traffic.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness of calculations",
        levels: {
          excellent: "Every required number is correct, reproducible from the seed, and computed by the method the brief asks for; exact and simulated results are clearly labelled.",
          proficient: "Nearly all numbers are correct and reproducible; one minor slip (for example a rounding or labelling error) does not change any conclusion.",
          developing: "Several numbers are wrong or cannot be reproduced, or simulation results are reported without seeds.",
        },
      },
      {
        criterion: "Correct statistical interpretation",
        levels: {
          excellent: "p-values, confidence intervals and the permutation and bootstrap results are interpreted precisely, with the distinction between statistical and practical significance made explicit.",
          proficient: "Interpretations are correct but brief, or one statement is loosely worded without being wrong.",
          developing: "The report contains a misinterpretation such as \"there is a 99.9% chance B is better\" or treats a non-significant result as proof of no effect.",
        },
      },
      {
        criterion: "Modelling assumptions and checks",
        levels: {
          excellent: "Assumptions behind each model are stated, checked against the data (dispersion, observed tail share) and their likely failure modes in production are discussed.",
          proficient: "Assumptions are stated and at least one is checked against the data.",
          developing: "Models are applied without stating or checking their assumptions.",
        },
      },
      {
        criterion: "Communication",
        levels: {
          excellent: "The report gives clear recommendations with quantified uncertainty that a non-statistician can act on, and every number traces to code.",
          proficient: "Recommendations are clear, and every number traces to code, but uncertainty is described only qualitatively.",
          developing: "The report is hard to act on, omits a recommendation, presents numbers without uncertainty, or includes numbers that do not trace to code.",
        },
      },
    ],
    estimatedMinutes: 360,
    stretch: [
      "Repeat the whole A/B analysis on 1,000 freshly seeded datasets (different seeds, same true rates) and estimate by simulation how often the 95% interval for the difference covers the true difference of 0.025",
      "Simulate the effect of checking the A/B p-value after every 100 users per group and stopping at the first p ≤ 0.05 when the true rates are equal, and report the false-alarm rate",
      "Generate a bursty hour by drawing a new rate for each minute from {3, 6, 9} and show how the dispersion check and the capacity recommendation change",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "fill",
        prompt: "A fair die is rolled twice. P(the two rolls are different) = ____ (give a fraction, or a decimal to 3 decimal places).",
        accept: ["5/6", "0.833", ".833", "30/36"],
        explain: "The rolls match in 6 of the 36 ordered outcomes, so they differ with probability 1 − 6/36 = 5/6 ≈ 0.833.",
      },
      {
        type: "scenario",
        scenario: "20% of a mailbox is spam. The word \"invoice\" appears in 10% of spam and in 5% of legitimate mail.",
        prompt: "A message contains \"invoice\". About how likely is it to be spam?",
        options: ["About 0.67", "About 0.33", "About 0.10", "About 0.20"],
        answer: 1,
        feedback: [
          "That is P(legitimate ∣ \"invoice\"), the complement of the answer.",
          "Correct: 0.1 × 0.2 / (0.1 × 0.2 + 0.05 × 0.8) = 0.02/0.06 = 1/3.",
          "That is P(\"invoice\" ∣ spam), the likelihood, not the posterior.",
          "That is the prior. The word is more common in spam, so the probability should rise.",
        ],
        explain: "Bayes: P(spam ∣ \"invoice\") = 0.02/(0.02 + 0.04) = 1/3. The word doubles the odds of spam, from 1:4 to 1:2.",
      },
      {
        type: "single",
        prompt: "A request passes through three independent services in series, each available 99% of the time. What is the probability that all three are available?",
        options: ["0.99", "1 − 2 × 0.01", "0.99³", "1 − 0.01³"],
        answer: 2,
        feedback: [
          "0.99 is the availability of one service; every service in a series must be up.",
          "1 − 2 × 0.01 = 0.98 subtracts 1% per extra service, which is close but not the product rule.",
          "Correct: independence gives 0.99³ = 0.970299 ≈ 0.970.",
          "1 − 0.01³ = 0.999999 is the parallel formula, where any one service is enough.",
        ],
        explain: "In series every component must work, so availabilities multiply: 0.99³ ≈ 0.970.",
      },
      {
        type: "fill",
        prompt: "Fifty keys are hashed uniformly into 500 buckets. The expected number of pairs of keys sharing a bucket is ____ (exact decimal).",
        accept: ["2.45", "49/20"],
        explain: "Indicator per pair: C(50, 2)/500 = 1,225/500 = 2.45.",
      },
      {
        type: "single",
        prompt: "X and Y are independent, each with variance 4. What is Var(X − Y)?",
        options: ["0", "8", "4", "16"],
        answer: 1,
        feedback: [
          "Variances do not subtract: Var(−Y) = (−1)² Var(Y) = 4.",
          "Correct: Var(X − Y) = Var(X) + Var(−Y) = 4 + 4 = 8.",
          "4 is the variance of one variable; combining two independent variables adds their variances.",
          "16 is Var(2X), which treats the two variables as identical.",
        ],
        explain: "For independent variables, Var(X − Y) = Var(X) + (−1)² Var(Y) = 8.",
      },
      {
        type: "multi",
        prompt: "X ~ Poisson(λ). Which statements are true?",
        options: ["E[X] = 1/λ", "Var(X) = λ²", "X takes only the values 1, 2, 3, …", "X is memoryless", "SD(X) = √λ"],
        answers: [4],
        feedback: [
          "The mean count is λ. 1/λ is the mean gap between events that arrive at rate λ, which is exponential.",
          "The variance equals the mean, λ. λ² would make the SD equal to λ.",
          "A count can also be 0: P(X = 0) = e^(−λ), which is positive.",
          "Memorylessness belongs to waiting times (geometric and exponential), not to counts.",
          "Correct: the variance is λ, so the SD is √λ.",
        ],
        explain: "A Poisson count has mean and variance λ (so SD √λ) and takes non-negative integer values. The exponential gaps between Poisson arrivals are what is memoryless.",
      },
      {
        type: "fill",
        prompt: "Job run times are exponential with mean 4 minutes. P(a job runs longer than 2 minutes) = ____ (4 decimal places).",
        accept: ["0.6065", ".6065"],
        explain: "λ = 1/4 per minute, so P(X > 2) = e^(−2/4) = e^(−0.5) ≈ 0.6065.",
      },
      {
        type: "scenario",
        scenario: "A request passes through two independent stages with times N(30, 3²) ms and N(50, 4²) ms.",
        prompt: "What is the probability that the total time exceeds 90 ms?",
        options: ["About 0.077", "About 0.345", "About 0.023", "About 0.046"],
        answer: 2,
        feedback: [
          "That adds the SDs (3 + 4 = 7). Independent variances add: 9 + 16 = 25, so the SD is 5.",
          "That uses the variance 25 as if it were the SD.",
          "Correct: the total is N(80, 25), so z = (90 − 80)/5 = 2 and P ≈ 1 − Φ(2) ≈ 0.023.",
          "That is the two-sided probability of being at least 2 SDs from the mean; only the upper tail is asked for.",
        ],
        explain: "Independent normals add: N(30 + 50, 9 + 16) = N(80, 5²). P(T > 90) = 1 − Φ(2) ≈ 0.0228.",
      },
      {
        type: "single",
        prompt: "Var(X) = 4, Var(Y) = 9 and the correlation between X and Y is −0.5. What is Var(X + Y)?",
        options: ["13", "7", "19", "10"],
        answer: 1,
        feedback: [
          "13 ignores the covariance, which is only right for uncorrelated variables.",
          "Correct: Cov = −0.5 × 2 × 3 = −3, so Var(X + Y) = 4 + 9 + 2 × (−3) = 7.",
          "19 adds 2 × 3 instead of subtracting; the correlation is negative.",
          "10 includes the covariance only once.",
        ],
        explain: "Cov(X, Y) = ρ × SD(X) × SD(Y) = −3, and Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y) = 7.",
      },
      {
        type: "single",
        prompt: "64 i.i.d. values have mean μ and SD 16. Using the central limit theorem, what is P(x̄ > μ + 3)?",
        options: ["About 0.426", "About 0.067", "About 0.134", "Almost 0"],
        answer: 1,
        feedback: [
          "That uses the SD of one value (16) instead of the standard error 16/√64 = 2.",
          "Correct: SE = 16/8 = 2, z = 3/2 = 1.5, and 1 − Φ(1.5) ≈ 0.067.",
          "That is the two-sided probability of being 1.5 SEs from μ in either direction.",
          "That divides by n instead of √n: 16/64 = 0.25 gives z = 12, which leaves almost no tail.",
        ],
        explain: "x̄ ≈ N(μ, 16²/64) = N(μ, 2²). P(x̄ > μ + 3) ≈ 1 − Φ(1.5) ≈ 0.0668.",
      },
      {
        type: "fill",
        prompt: "A Monte Carlo estimate of a probability close to 0.2 uses 10,000 independent runs. Its standard error is about ____ (exact decimal).",
        accept: ["0.004", ".004", "0.0040"],
        explain: "SE = √(p(1 − p)/n) = √(0.2 × 0.8/10,000) = √0.000016 = 0.004.",
      },
      {
        type: "fill",
        prompt: "200 of 1,000 sampled users enabled a feature. The margin of error (half-width) of the 95% Wald interval for the proportion is ____ (3 decimal places).",
        accept: ["0.025", ".025"],
        explain: "1.96 × √(0.2 × 0.8/1,000) = 1.96 × 0.01265 ≈ 0.0248, which is 0.025 to 3 decimal places.",
      },
      {
        type: "scenario",
        scenario: "An experiment tracks 12 metrics. The team wants the probability of any false alarm, when no metric is truly affected, to be at most 0.05.",
        prompt: "Using the Bonferroni correction, what significance level should each metric's test use?",
        options: ["0.05/12", "0.05", "0.05/6", "1 − 0.95¹²"],
        answer: 0,
        feedback: [
          "Correct: 0.05/12 ≈ 0.0042 keeps the family-wise false-alarm probability at most 0.05.",
          "Testing each metric at 0.05 gives a probability of at least one false alarm of about 1 − 0.95¹² ≈ 0.46 if the metrics are independent.",
          "0.05/6 ≈ 0.0083 divides by the wrong number of tests.",
          "1 − 0.95¹² ≈ 0.46 is the chance of at least one false alarm across 12 independent uncorrected tests, not a significance level.",
        ],
        explain: "Bonferroni tests each of m hypotheses at α/m = 0.05/12 ≈ 0.0042.",
      },
      {
        type: "order",
        prompt: "Put the stages of a well-run A/B test in order.",
        items: [
          "Fix the primary metric and the sample size in advance",
          "Randomly assign users to A or B and record outcomes until the planned sample is complete",
          "Run the planned test and compute a confidence interval for the difference",
          "Interpret the p-value and the interval together, then decide",
        ],
        explain: "Planning comes before data; random assignment makes the comparison fair; analysis happens once the planned sample is complete, with the interval and test read together.",
      },
      {
        type: "short",
        prompt: "Explain the difference between a permutation test and a bootstrap interval for an A/B experiment: what each resamples, what question each answers, and when you would use each.",
        modelAnswer: "A permutation test assumes the null hypothesis that the version makes no difference, so the group labels are exchangeable. It pools the outcomes, reshuffles the labels without replacement many times, and asks how often a difference at least as extreme as the observed one arises; the answer is a p-value, reported as (c + 1)/(B + 1). A bootstrap interval does not assume the null. It resamples each group separately with replacement to approximate the sampling distribution of the difference, and its percentiles give a confidence interval for the size of the effect. Use the permutation test to test whether there is any effect without relying on the normal approximation, and the bootstrap to estimate how large the effect is, especially for statistics without a simple standard-error formula.",
        keyPoints: [
          "Permutation: shuffles labels of pooled data without replacement, under H₀",
          "Permutation: produces a p-value for the null of no difference",
          "Bootstrap: resamples each group with replacement, without assuming H₀",
          "Bootstrap: produces an interval for the effect size",
        ],
      },
    ],
  },
};
