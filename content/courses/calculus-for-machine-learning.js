export default {
  id: "calculus-for-machine-learning",
  version: 1,
  status: "published",
  title: "Calculus for Machine Learning",
  subtitle: "Derivatives, gradients and backpropagation, derived and checked",
  summary:
    "The calculus underneath model training: limits, derivative rules, gradients, Jacobians, convergence of gradient descent, the gradients of standard losses, backpropagation derived on a computational graph, and integrals as expectations.",
  description: `Every time a model trains, a computer evaluates thousands of derivatives. This course teaches the mathematics behind that: what a derivative is, why the rules for computing one are true, how they extend to functions of many variables, and how backpropagation computes every gradient in a network at a small constant multiple of the cost of one forward pass.

You start with functions and rates of change measured with numbers, build the derivative from a limit, and justify the rules you will rely on: the power, product and chain rules. You then move to partial derivatives, gradients and Jacobians, and use them to analyse gradient descent: why it converges on a quadratic when the step size is below 2/L, and why it diverges when it is not. You derive the gradients of mean squared error, logistic regression and softmax with cross-entropy, then derive backpropagation on a computational graph and build a small automatic-differentiation engine in plain Python. The course ends with integrals as limits of Riemann sums and expectations as integrals.

Each lesson has a worked example, NumPy and SymPy code that checks the mathematics, practice problems with full solutions and an exercise. Every derivative you are asked to trust is either derived or checked numerically. The capstone asks you to build a tiny autodiff engine, train logistic regression and a two-layer network with it, and prove your gradients correct with gradient checking.`,
  school: "cs",
  track: "Mathematics",
  level: "advanced",
  audience: "Learners who know Python and basic linear algebra and want the first-year university calculus that machine learning is built on, derived rather than assumed.",
  updated: "2026-12",
  tags: ["calculus", "mathematics", "derivatives", "gradients", "gradient descent", "backpropagation", "machine learning", "optimisation", "jacobian", "integrals", "python", "numpy", "sympy"],
  skills: [
    "Differentiate functions from the limit definition and with the power, product and chain rules",
    "Compute partial derivatives, gradients, Jacobians and Hessians of functions of many variables",
    "Analyse when gradient descent converges and choose a stable step size",
    "Derive the gradients of mean squared error, logistic regression and softmax with cross-entropy",
    "Derive and implement backpropagation, and verify it with gradient checking",
    "Interpret integrals as limits of Riemann sums and expectations as integrals",
  ],
  objectives: [
    "Explain limits and continuity, and compute derivatives from the limit definition",
    "Justify and apply the derivative rules, including the chain rule for compositions used in neural networks",
    "Use gradients, directional derivatives, Jacobians and Hessians to describe how functions of many variables change",
    "Prove that gradient descent on a quadratic converges when the step size is below 2/L and diverges above it",
    "Derive the gradients of the standard regression and classification losses in vector and matrix form",
    "Derive backpropagation on a computational graph, implement it in plain Python and check it with central differences",
    "Approximate integrals with Riemann sums, apply the fundamental theorem of calculus and compute expectations as integrals",
  ],
  prerequisites: {
    courses: ["linear-algebra-for-computing-and-ai", "probability-and-statistics-for-cs"],
    knowledge: [
      "Algebra: expanding brackets, factorising, solving linear equations, laws of exponents",
      "Functions and their graphs, including straight lines and their slopes",
      "Python basics: functions, loops, lists and list comprehensions",
      "Vectors, matrices, matrix–vector products, transposes and dot products (from the linear algebra course)", "Probability, random variables, expectation and densities (from the probability and statistics course)",
    ],
  },
  resources: [
    { title: "Derivative (Wikipedia)", url: "https://en.wikipedia.org/wiki/Derivative", note: "Definition, notation and the standard rules" },
    { title: "Chain rule (Wikipedia)", url: "https://en.wikipedia.org/wiki/Chain_rule", note: "Single-variable and multivariable forms with proofs" },
    { title: "Gradient descent (Wikipedia)", url: "https://en.wikipedia.org/wiki/Gradient_descent", note: "The algorithm, step sizes and convergence" },
    { title: "Backpropagation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Backpropagation", note: "History and derivation of the algorithm" },
    { title: "Automatic differentiation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Automatic_differentiation", note: "Forward and reverse mode on computational graphs" },
    { title: "Riemann sum (Wikipedia)", url: "https://en.wikipedia.org/wiki/Riemann_sum", note: "Left, right and midpoint sums and their convergence" },
    { title: "NumPy documentation", url: "https://numpy.org/doc/stable/", note: "Arrays, broadcasting and linear algebra used in the lesson code" },
    { title: "math module (Python docs)", url: "https://docs.python.org/3/library/math.html", note: "exp, log and the other functions used in the plain-Python exercises" },
  ],
  glossary: [
    { term: "Limit", definition: "The value f(x) approaches as x approaches a point, whether or not f is defined at that point." },
    { term: "Continuous function", definition: "A function whose limit at each point equals its value there: no jumps, holes or blow-ups." },
    { term: "Derivative", definition: "The instantaneous rate of change f′(a) = lim of (f(a + h) − f(a))/h as h → 0; the slope of the tangent line." },
    { term: "Chain rule", definition: "The derivative of a composition: (g ∘ f)′(x) = g′(f(x)) · f′(x)." },
    { term: "Partial derivative", definition: "The derivative of a function of several variables with respect to one of them, holding the others fixed." },
    { term: "Gradient", definition: "The vector ∇f of all partial derivatives of a scalar function; it points in the direction of steepest increase." },
    { term: "Jacobian", definition: "For f: ℝⁿ → ℝᵐ, the m × n matrix of partial derivatives ∂fᵢ/∂xⱼ." },
    { term: "Hessian", definition: "The matrix of second partial derivatives of a scalar function; it describes curvature." },
    { term: "Convex function", definition: "A function whose graph lies on or below every chord; any local minimum is a global minimum." },
    { term: "Learning rate", definition: "The step size η in the gradient descent update w ← w − η∇L(w)." },
    { term: "Cross-entropy loss", definition: "The negative log of the probability a model assigns to the correct class." },
    { term: "Computational graph", definition: "A directed acyclic graph whose nodes are elementary operations and whose edges carry intermediate values." },
    { term: "Reverse-mode differentiation", definition: "Computing derivatives of one output with respect to all inputs by applying the chain rule backwards through a computational graph." },
    { term: "Gradient checking", definition: "Comparing an analytic gradient with a central-difference estimate to detect bugs." },
    { term: "Riemann sum", definition: "An approximation of an integral by a sum of rectangle areas f(xᵢ)Δx." },
    { term: "Expectation", definition: "The probability-weighted average of a random variable; for a density p, E[g(X)] = ∫ g(x) p(x) dx." },
  ],
  modules: [
    {
      id: "functions-and-limits",
      title: "Functions and limits",
      summary: "The functions machine learning is built from, rates of change measured with numbers, limits and continuity, and the derivative defined as a limit.",
      lessons: [
        {
          id: "functions-in-ml",
          title: "Functions used in machine learning",
          objectives: [
            "Describe the linear, polynomial, exponential, logarithmic, sigmoid and ReLU functions and their graphs",
            "Build a neuron and a loss function as compositions of simpler functions",
            "Compute the average rate of change of a function over an interval",
          ],
          body: `**Builds on:** algebra, functions and graphs, and Python basics (all prerequisites). Vector notation from [Linear Algebra for Computing and AI](#/course/linear-algebra-for-computing-and-ai) appears from Module 3 onwards.

A machine learning model is a function. It takes an input, such as the pixels of an image or the size of a house, and returns an output, such as a label or a price. Training adjusts the numbers inside that function so its outputs match the data. Calculus is the mathematics of how a function's output changes when its input changes, and that is exactly the question training asks: if I nudge this weight, does the error go up or down, and by how much?

## Functions as rules

A **function** f assigns to each input x in its **domain** exactly one output f(x). You will meet the same handful of functions again and again:

| Function | Formula | What it does in ML |
|---|---|---|
| Linear | f(x) = wx + b | The weighted sum inside every neuron |
| Polynomial | f(x) = x², x³, … | Squared error, polynomial features |
| Exponential | exp(x) = eˣ | Turns scores into positive weights (softmax) |
| Natural logarithm | log x, for x > 0 | Log-likelihood and cross-entropy losses |
| Sigmoid | σ(z) = 1 / (1 + exp(−z)) | Squashes any real number into (0, 1) |
| ReLU | ReLU(z) = max(0, z) | The default hidden-layer activation |

Throughout this course, log means the natural logarithm, base e ≈ 2.718. The exponential and the logarithm undo each other: log(exp(x)) = x for every real x, and exp(log x) = x for x > 0.

When z is large and positive, exp(−z) is tiny and σ(z) is close to 1; when z is large and negative, σ(z) is close to 0; and σ(0) = 1/(1 + 1) = 0.5. That is why the sigmoid turns a score into a probability.

## Composition: functions inside functions

Models are built by feeding one function's output into another. The **composition** of g after f is written (g ∘ f)(x) = g(f(x)). A single neuron with a sigmoid activation is a composition:

\`\`\`text
z = w·x + b        (linear)
a = σ(z)           (sigmoid)
neuron(x) = σ(w·x + b) = (σ ∘ linear)(x)
\`\`\`

A loss function is also a composition, but read it the other way round. Once the data are fixed, the loss is a function of the **parameters**. For one data point (x, y) = (2, 6) and the model prediction = w·x, the squared error is

\`\`\`text
L(w) = (2w − 6)²
\`\`\`

The input to L is the weight w, not the data. This shift of viewpoint, from input to parameters, is the one that matters for training.

## Rates of change you can compute

How fast does L change as w changes? Over an interval from a to b, the **average rate of change** is

\`\`\`text
average rate of change = (f(b) − f(a)) / (b − a)
\`\`\`

Geometrically it is the slope of the **secant line** through the points (a, f(a)) and (b, f(b)). A negative value means the function falls over the interval. For training, a negative rate means that increasing w reduces the loss.

Shrink the interval towards a single point and the averages settle towards one number: the rate of change at that point. Lesson 3 calls it the derivative.

## Worked example

Take L(w) = (2w − 6)² and measure how it changes starting from w = 1.

1. Evaluate at the start: L(1) = (2 − 6)² = 16.
2. Over [1, 2]: L(2) = (4 − 6)² = 4, so the average rate is (4 − 16)/(2 − 1) = −12.
3. Over [1, 1.5]: L(1.5) = (3 − 6)² = 9, so the rate is (9 − 16)/0.5 = −14.
4. Over [1, 1.1]: L(1.1) = (2.2 − 6)² = 14.44, so the rate is (14.44 − 16)/0.1 = −15.6.
5. Over [1, 1.01]: L(1.01) = (2.02 − 6)² = 15.8404, so the rate is (15.8404 − 16)/0.01 = −15.96.

The averages are −12, −14, −15.6, −15.96. They are closing in on −16. Every one is negative, so increasing w from 1 lowers the loss, which matches the data: the best weight is w = 3, where 2w = 6 and L = 0.

## In code

NumPy evaluates a function on many inputs at once. This table shows sigmoid and ReLU side by side, with a character bar for σ(z):

\`\`\`python
import numpy as np

z = np.arange(-6, 7, 2)
sigma = 1 / (1 + np.exp(-z))
relu = np.maximum(0, z)
for zi, s, r in zip(z, sigma, relu):
    print(f"z={zi:>3}  sigmoid={s:.4f}  relu={r:>2}  " + "#" * round(30 * s))
\`\`\`

\`\`\`text
z= -6  sigmoid=0.0025  relu= 0
z= -4  sigmoid=0.0180  relu= 0  #
z= -2  sigmoid=0.1192  relu= 0  ####
z=  0  sigmoid=0.5000  relu= 0  ###############
z=  2  sigmoid=0.8808  relu= 2  ##########################
z=  4  sigmoid=0.9820  relu= 4  #############################
z=  6  sigmoid=0.9975  relu= 6  ##############################
\`\`\`

The bars trace the S-shape of the sigmoid. Next, the shrinking-interval table from the worked example:

\`\`\`python
def L(w):
    return (2 * w - 6) ** 2

for h in [1, 0.5, 0.1, 0.01, 0.001]:
    rate = (L(1 + h) - L(1)) / h
    print(f"h={h:<6} average rate={rate:.4f}")
\`\`\`

\`\`\`text
h=1      average rate=-12.0000
h=0.5    average rate=-14.0000
h=0.1    average rate=-15.6000
h=0.01   average rate=-15.9600
h=0.001  average rate=-15.9960
\`\`\`

To see the graphs, run this locally. It draws σ(z) as a smooth S-curve rising from 0 to 1 through (0, 0.5), and ReLU as a flat line along zero for z < 0 that bends at the origin into the line y = z.

\`\`\`python
import numpy as np
import matplotlib.pyplot as plt

z = np.linspace(-6, 6, 200)
plt.plot(z, 1 / (1 + np.exp(-z)), label="sigmoid")
plt.plot(z, np.maximum(0, z), label="ReLU")
plt.axhline(0, color="grey", linewidth=0.5)
plt.legend()
plt.show()
\`\`\`

## Common mistakes

- **Treating the loss as a function of x.** During training the data are constants and the parameters are the variables. L(w) = (2w − 6)² is a parabola in w.
- **Reading a negative rate as "bad".** A negative rate of change of the loss is good news: moving w in the positive direction reduces the error.
- **Composing in the wrong order.** (g ∘ f)(x) means apply f first, then g. σ(wx + b) is not the same as w·σ(x) + b.

## Practice problems

1. Evaluate σ(0), ReLU(−3) and ReLU(2.5).
2. Find the average rate of change of f(x) = x² over [1, 3] and over [1, 1.1].
3. Write the squared-error loss L(w) for the model prediction = w·x and the single data point (x, y) = (3, 6). At which w is L zero?

## Solutions

1. σ(0) = 1/(1 + exp(0)) = 1/2 = 0.5. ReLU(−3) = max(0, −3) = 0. ReLU(2.5) = 2.5.
2. Over [1, 3]: (9 − 1)/(3 − 1) = 4. Over [1, 1.1]: (1.21 − 1)/0.1 = 2.1. The averages are heading towards 2, the slope at x = 1.
3. L(w) = (3w − 6)². It is zero when 3w = 6, so w = 2.`,
          keyTerms: [
            { term: "Function", definition: "A rule that assigns exactly one output to each input in its domain." },
            { term: "Composition", definition: "(g ∘ f)(x) = g(f(x)): apply f, then g." },
            { term: "Sigmoid", definition: "σ(z) = 1/(1 + exp(−z)), which maps any real number into (0, 1)." },
            { term: "ReLU", definition: "ReLU(z) = max(0, z)." },
            { term: "Average rate of change", definition: "(f(b) − f(a))/(b − a), the slope of the secant line over [a, b]." },
          ],
          exercise: {
            type: "match",
            title: "Match each function to its behaviour",
            prompt: "Match each function used in machine learning to the statement that describes it.",
            pairs: [
              ["σ(z) = 1/(1 + exp(−z))", "Output lies strictly between 0 and 1, with value 0.5 at z = 0"],
              ["ReLU(z) = max(0, z)", "Zero for negative inputs and equal to the input otherwise"],
              ["exp(z)", "Positive for every real input and grows faster than any polynomial"],
              ["log z", "Defined only for positive inputs and equal to 0 at z = 1"],
              ["L(w) = (2w − 6)²", "A parabola in the parameter, lowest at w = 3"],
            ],
            explain: "Sigmoid squashes into (0, 1) with σ(0) = 0.5. ReLU clips negatives to 0. exp is always positive and eventually outgrows every polynomial. log needs positive inputs and log 1 = 0. The squared-error loss is a parabola in w that is zero at w = 3.",
          },
          check: [
            {
              type: "single",
              prompt: "What is the average rate of change of f(x) = x² over the interval [2, 4]?",
              options: ["6", "12", "4", "2"],
              answer: 0,
              feedback: [
                "Correct: (16 − 4)/(4 − 2) = 12/2 = 6.",
                "12 is the change in f, f(4) − f(2). You still need to divide by the change in x, which is 2.",
                "4 is the slope at x = 2, not the average over [2, 4].",
                "2 is the length of the interval, the denominator of the rate.",
              ],
              explain: "The average rate of change is (f(4) − f(2))/(4 − 2) = (16 − 4)/2 = 6.",
            },
            {
              type: "scenario",
              scenario: "A model's loss is L(w) = (2w − 6)². At w = 1 you measure the average rate of change over [1, 1.1] and get −15.6.",
              prompt: "What does the negative sign tell you?",
              options: [
                "Increasing w a little from 1 lowers the loss",
                "The loss is negative near w = 1",
                "The model has reached its best weight",
                "Decreasing w a little from 1 lowers the loss",
              ],
              answer: 0,
              feedback: [
                "Correct: a negative rate means L falls as w increases over that interval.",
                "L is a square, so it cannot be negative. The sign belongs to the rate of change, not to L.",
                "At the best weight the rate would be close to 0. Here it is large and negative.",
                "This reverses the sign: a negative rate means increasing w lowers L, so decreasing w raises it.",
              ],
              explain: "The rate (L(1.1) − L(1))/0.1 is negative, so L(1.1) < L(1): moving w up reduces the loss.",
            },
          ],
          takeaways: [
            "Models and losses are functions; during training the loss is a function of the parameters.",
            "Neurons and losses are compositions of simple functions such as linear maps, exp, log, sigmoid and ReLU.",
            "The average rate of change over [a, b] is the secant slope; shrinking the interval approaches the rate at a point.",
          ],
        },
        {
          id: "limits-and-continuity",
          title: "Limits and continuity",
          objectives: [
            "Evaluate limits numerically and algebraically, including removable holes",
            "State the ε–δ definition of a limit and apply it to a linear function",
            "Decide whether a function is continuous at a point, including step and ReLU functions",
          ],
          body: `**Builds on:** Lesson 1 (functions in ML, average rate of change) and algebra (factorising).

In Lesson 1 the average rates −12, −14, −15.6, −15.96 seemed to close in on −16, but no interval gave −16. Setting the interval length to zero gives 0/0, which has no value. The tool for "what a quantity approaches" is the **limit**.

## The idea of a limit

We write

\`\`\`text
lim_{x→a} f(x) = L
\`\`\`

and say "the limit of f(x) as x approaches a is L" when f(x) can be made as close to L as you like by taking x close enough to a, **with x ≠ a**. The value f(a) itself plays no part. It may differ from L, or f may not be defined at a at all.

Here is the standard example. Let f(x) = (x² − 4)/(x − 2). At x = 2 this is 0/0, so f(2) is undefined. Near 2, though:

| x | 1.9 | 1.99 | 2.01 | 2.1 |
|---|---|---|---|---|
| f(x) | 3.9 | 3.99 | 4.01 | 4.1 |

The values approach 4 from both sides. Algebra confirms it. For x ≠ 2 you may cancel the common factor:

\`\`\`text
(x² − 4)/(x − 2) = (x − 2)(x + 2)/(x − 2) = x + 2      (for x ≠ 2)
\`\`\`

so the limit is 2 + 2 = 4. The graph is the line y = x + 2 with a single point missing, a **removable hole**.

## The precise definition

"As close as you like" is made exact by the **ε–δ definition**. For every tolerance ε > 0 on the output, there must be a tolerance δ > 0 on the input that guarantees it:

\`\`\`text
lim_{x→a} f(x) = L  means:
for every ε > 0 there is a δ > 0 such that
0 < |x − a| < δ   implies   |f(x) − L| < ε
\`\`\`

For a linear function you can write δ down explicitly. Take f(x) = 3x + 1 and a = 2, with L = 7. Then |f(x) − 7| = |3x − 6| = 3|x − 2|, which is below ε whenever |x − 2| < ε/3, so δ = ε/3 works. You rarely need ε–δ proofs in machine learning, but the definition makes a limit a precise number.

## Limit laws

If lim f(x) = A and lim g(x) = B as x → a, then the limit of f + g is A + B, of f·g is A·B, and of f/g is A/B **provided B ≠ 0**. These laws let you compute most limits by substitution once any 0/0 has been cancelled away.

## One-sided limits and limits at infinity

The limit from the right, x → a⁺, uses only x > a; the limit from the left, x → a⁻, uses only x < a. A two-sided limit exists exactly when both one-sided limits exist and agree. For g(x) = |x|/x, the right limit at 0 is 1 and the left limit is −1, so lim_{x→0} g(x) does not exist.

Limits at infinity describe long-run behaviour. As z → ∞, exp(−z) → 0, so σ(z) → 1; as z → −∞, σ(z) → 0. The sigmoid approaches 0 and 1 but never reaches either.

## Continuity

A function f is **continuous at a** when three things hold: f(a) is defined, lim_{x→a} f(x) exists, and the two are equal. Informally, you can draw the graph through a without lifting the pen. Polynomials, exp, sigmoid and ReLU are continuous everywhere, and log is continuous on x > 0. Sums, products and compositions of continuous functions are continuous, so every standard neural network is a continuous function of its weights.

The perceptron's **step function**, H(z) = 0 for z < 0 and 1 for z ≥ 0, is not continuous at 0: the left limit is 0 and the right limit is 1. A tiny change in a weight can flip its output, with no smooth signal about which way to adjust, which is one reason the sigmoid replaced it.

## Worked example

Find lim_{h→0} ((3 + h)² − 9)/h. This is the shape of the rate-of-change calculation for x² at x = 3.

1. Direct substitution gives (9 − 9)/0 = 0/0, which is undefined, so simplify first.
2. Expand the square: (3 + h)² = 9 + 6h + h².
3. Subtract 9: the numerator becomes 6h + h² = h(6 + h).
4. For h ≠ 0, cancel h: the expression equals 6 + h.
5. The limit of 6 + h as h → 0 is 6, by substitution into a continuous function.

So the limit is 6. Cancelling h is legal because a limit never looks at h = 0 itself.

## In code

A table of values suggests a limit, and SymPy computes it exactly:

\`\`\`python
import math
import sympy as sp

for x in [0.1, 0.01, 0.001]:
    print(f"x={x:<6} sin(x)/x={math.sin(x) / x:.8f}")

x, h = sp.symbols("x h")
print(sp.limit((x**2 - 4) / (x - 2), x, 2))
print(sp.limit(((3 + h)**2 - 9) / h, h, 0))
print(sp.limit(sp.Abs(x) / x, x, 0, "+"), sp.limit(sp.Abs(x) / x, x, 0, "-"))
print(sp.limit(1 / (1 + sp.exp(-x)), x, sp.oo))
\`\`\`

\`\`\`text
x=0.1    sin(x)/x=0.99833417
x=0.01   sin(x)/x=0.99998333
x=0.001  sin(x)/x=0.99999983
4
6
1 -1
1
\`\`\`

The table suggests that sin(x)/x → 1 as x → 0. The SymPy lines confirm the hole at x = 2, the worked example, the one-sided limits of |x|/x and the sigmoid's asymptote.

## Common mistakes

- **Setting x = a and stopping at 0/0.** 0/0 is not an answer; it is a signal to simplify. Factor, cancel or expand, then substitute.
- **Thinking f(a) decides the limit.** The limit ignores x = a. A function can have limit 4 at x = 2 while f(2) is undefined or equals 100.
- **Ignoring one side.** Checking only x > a can make a jump look like a limit. Both one-sided limits must agree.

## Practice problems

1. Compute lim_{x→3} (x² − 9)/(x − 3).
2. Compute lim_{x→1} (x² + 2x − 3)/(x − 1).
3. For f(x) = 5x − 2 and a = 1, find a δ that works for every ε in the ε–δ definition.
4. Is f(x) = (x² − 1)/(x − 1) for x ≠ 1, with f(1) = 3, continuous at 1? If not, what value of f(1) would make it continuous?

## Solutions

1. Factor: (x − 3)(x + 3)/(x − 3) = x + 3 for x ≠ 3, so the limit is 6.
2. Factor: x² + 2x − 3 = (x − 1)(x + 3), so the expression is x + 3 for x ≠ 1 and the limit is 4.
3. The limit is L = 5·1 − 2 = 3, and |f(x) − 3| = |5x − 5| = 5|x − 1|. Choosing δ = ε/5 makes |x − 1| < δ imply 5|x − 1| < ε.
4. For x ≠ 1, (x² − 1)/(x − 1) = x + 1, so the limit at 1 is 2. Since f(1) = 3 ≠ 2, f is not continuous at 1. Defining f(1) = 2 removes the discontinuity.`,
          keyTerms: [
            { term: "Limit", definition: "lim_{x→a} f(x) = L: f(x) gets arbitrarily close to L as x approaches a, with x ≠ a." },
            { term: "One-sided limit", definition: "A limit taken only from the right (x → a⁺) or only from the left (x → a⁻)." },
            { term: "Removable discontinuity", definition: "A point where the limit exists but f is undefined or has a different value." },
            { term: "Continuity", definition: "f is continuous at a when f(a) is defined and equals lim_{x→a} f(x)." },
          ],
          exercise: {
            type: "predict",
            title: "Approaching a hole",
            language: "python",
            code: `for h in [0.1, 0.01, 0.001]:
    x = 2 + h
    print(round((x**2 - 4) / (x - 2), 4))`,
            prompt: "What does this program print? Write the three lines exactly.",
            accept: ["4.1\n4.01\n4.001"],
            explain: "For x ≠ 2 the expression equals x + 2, so at x = 2.1, 2.01 and 2.001 it gives 4.1, 4.01 and 4.001 (rounded to 4 decimal places, which hides the tiny floating-point error). The values approach the limit 4.",
          },
          check: [
            {
              type: "fill",
              prompt: "Compute lim_{x→4} (x² − 16)/(x − 4). Give a whole number: ____",
              accept: ["8", "8.0"],
              explain: "For x ≠ 4 the expression is (x − 4)(x + 4)/(x − 4) = x + 4, which tends to 8.",
            },
            {
              type: "multi",
              prompt: "Which of these functions are continuous at z = 0? Select all that apply.",
              options: [
                "σ(z) = 1/(1 + exp(−z))",
                "ReLU(z) = max(0, z)",
                "The step function H(z), equal to 0 for z < 0 and 1 for z ≥ 0",
                "f(z) = |z|",
                "f(z) = z²",
              ],
              answers: [0, 1, 3, 4],
              feedback: [
                "Yes: the sigmoid is continuous everywhere, with σ(0) = 0.5.",
                "Yes: both one-sided limits at 0 are 0, which equals ReLU(0).",
                "No: the left limit is 0 and the right limit is 1, so there is a jump.",
                "Yes: both one-sided limits at 0 are 0, which equals |0|. The corner at 0 does not break continuity.",
                "Yes: polynomials are continuous everywhere.",
              ],
              explain: "Sigmoid, ReLU, |z| and z² have a limit at 0 equal to their value. The step function jumps at 0.",
            },
          ],
          takeaways: [
            "A limit describes what f(x) approaches as x → a, ignoring f(a) itself.",
            "0/0 on substitution means simplify first; a cancelled factor often reveals the limit.",
            "Continuity means the limit equals the value; sigmoid and ReLU are continuous, the step function is not.",
          ],
        },
        {
          id: "derivative-as-a-limit",
          title: "The derivative as a limit",
          objectives: [
            "Define the derivative as the limit of a difference quotient and compute it from the definition",
            "Write the tangent line at a point and use it as a local linear approximation",
            "Estimate derivatives numerically with forward and central differences and explain their errors",
          ],
          body: `**Builds on:** Lesson 1 (average rate of change) and Lesson 2 (limits and continuity).

You now have both ingredients. The average rate of change over [a, a + h] is a difference quotient, and a limit tells you what it approaches as h shrinks.

## Definition

The **derivative** of f at a is

\`\`\`text
f′(a) = lim_{h→0} (f(a + h) − f(a)) / h
\`\`\`

when this limit exists. If it does, f is **differentiable** at a. Geometrically, f′(a) is the slope of the **tangent line** to the graph at (a, f(a)); the secant slopes of Lesson 1 approach it. Two notations are common: Lagrange's f′(x) and Leibniz's df/dx, which reminds you that a derivative is a limit of a ratio of small changes.

## Derivatives from the definition

For f(x) = x²:

\`\`\`text
(f(x + h) − f(x))/h = ((x + h)² − x²)/h
                    = (x² + 2xh + h² − x²)/h
                    = (2xh + h²)/h
                    = 2x + h          (h ≠ 0)
→ 2x as h → 0
\`\`\`

So the derivative of x² is 2x. The same method for x³ uses (x + h)³ = x³ + 3x²h + 3xh² + h³, giving 3x² + 3xh + h² → 3x². For f(x) = 1/x with x ≠ 0, combine the fractions:

\`\`\`text
(1/(x + h) − 1/x)/h = (x − (x + h))/(h·x(x + h)) = −1/(x(x + h)) → −1/x²
\`\`\`

These three results are the first cases of the power rule you will prove in Lesson 4.

## The tangent line as an approximation

The tangent line at a is

\`\`\`text
y = f(a) + f′(a)(x − a)
\`\`\`

Near a, it is the best straight-line approximation to f: f(a + h) ≈ f(a) + f′(a)·h. This is the idea behind gradient descent. To predict how the loss changes when you move a weight by a small h, multiply the derivative by h.

## Differentiable implies continuous, but not the reverse

If f′(a) exists, then f(a + h) − f(a) = h × (difference quotient) → 0 × f′(a) = 0, so f is continuous at a. The converse fails. ReLU is continuous at 0, but the difference quotient (ReLU(h) − ReLU(0))/h equals 1 for h > 0 and 0 for h < 0. The one-sided limits disagree, so ReLU is not differentiable at 0. Its graph has a corner there. In practice, libraries simply choose the value 0 for the derivative at exactly 0, which Lesson 6 discusses.

## Estimating derivatives with numbers

You cannot take a limit on a computer, but you can choose a small h. The **forward difference** (f(x + h) − f(x))/h has an error roughly proportional to h. The **central difference**

\`\`\`text
(f(x + h) − f(x − h)) / (2h)
\`\`\`

is much better: its error is roughly proportional to h². For f(x) = x³, the central difference is exactly 3x² + h², so the error is h² while the forward error is 3xh + h². A smaller h is not always better, though. Floating-point numbers carry about 16 significant digits. When h is tiny, f(x + h) and f(x) agree in almost every digit, and subtracting them destroys the precision. This is **cancellation error**. For central differences, h around 10⁻⁵ to 10⁻⁶ is a good default in double precision.

## Worked example

Find f′(2) for f(x) = x² − 3x from the definition, then the tangent line.

1. Compute f(2) = 4 − 6 = −2.
2. Compute f(2 + h) = (2 + h)² − 3(2 + h) = 4 + 4h + h² − 6 − 3h = −2 + h + h².
3. Form the difference quotient: (−2 + h + h² − (−2))/h = (h + h²)/h = 1 + h for h ≠ 0.
4. Take the limit: 1 + h → 1, so f′(2) = 1.
5. Tangent line: y = −2 + 1·(x − 2) = x − 4.
6. Sanity check: at x = 2.1 the line gives −1.9, and f(2.1) = 4.41 − 6.3 = −1.89. They agree to 0.01, which is h² with h = 0.1.

## In code

The table compares forward and central differences for f(x) = x³ at x = 1, where the exact derivative is 3. Watch the error shrink, then grow again as cancellation takes over:

\`\`\`python
def f(x):
    return x ** 3

x0 = 1.0
print(f"{'h':>8} {'forward error':>14} {'central error':>14}")
for k in [1, 2, 4, 6, 8, 10, 12]:
    h = 10.0 ** -k
    fwd = (f(x0 + h) - f(x0)) / h
    cen = (f(x0 + h) - f(x0 - h)) / (2 * h)
    print(f"{h:>8.0e} {abs(fwd - 3):>14.2e} {abs(cen - 3):>14.2e}")
\`\`\`

\`\`\`text
       h  forward error  central error
   1e-01       3.10e-01       1.00e-02
   1e-02       3.01e-02       1.00e-04
   1e-04       3.00e-04       1.00e-08
   1e-06       3.00e-06       8.03e-11
   1e-08       3.97e-09       7.13e-09
   1e-10       2.48e-07       2.48e-07
   1e-12       2.67e-04       1.00e-04
\`\`\`

From h = 10⁻¹ down to 10⁻⁴ the forward error falls in proportion to h and the central error in proportion to h²: a hundredfold cut in h divides them by about 100 and 10,000. Below about 10⁻⁶ for the central difference, and 10⁻⁸ for the forward difference, the errors grow again as cancellation takes over. SymPy gives exact derivatives to compare with:

\`\`\`python
import sympy as sp

x, h = sp.symbols("x h")
f = x**2 - 3*x
quotient = sp.simplify((f.subs(x, x + h) - f) / h)
print(quotient)
print(sp.limit(quotient, h, 0), sp.diff(f, x))
print(sp.diff(x**3, x), sp.diff(1 / x, x))
\`\`\`

\`\`\`text
h + 2*x - 3
2*x - 3 2*x - 3
3*x**2 -1/x**2
\`\`\`

## Common mistakes

- **Substituting h = 0 before simplifying.** That gives 0/0. Cancel h first.
- **Assuming smaller h is always better numerically.** Below about 10⁻⁸ the forward difference loses accuracy to cancellation. Use central differences with h near 10⁻⁵.
- **Confusing f′(a) with f(a).** The value tells you the height; the derivative tells you the slope.
- **Assuming continuous means differentiable.** ReLU and |x| are continuous at 0 but have corners there.

## Practice problems

1. Use the definition to find f′(x) for f(x) = 5x + 2.
2. Use the definition to find f′(3) for f(x) = 2x², then write the tangent line at x = 3.
3. For f(x) = x³, show that the central difference equals 3x² + h² exactly.
4. Use the tangent line of f(x) = √x at x = 4 (with f′(4) = 1/4) to estimate √4.1, and compare with the true value to 4 decimal places.

## Solutions

1. (5(x + h) + 2 − (5x + 2))/h = 5h/h = 5, so f′(x) = 5 for every x. A line has constant slope.
2. f(3 + h) = 2(9 + 6h + h²) = 18 + 12h + 2h², so the quotient is (12h + 2h²)/h = 12 + 2h → 12. With f(3) = 18, the tangent is y = 18 + 12(x − 3) = 12x − 18.
3. (x + h)³ − (x − h)³ = (x³ + 3x²h + 3xh² + h³) − (x³ − 3x²h + 3xh² − h³) = 6x²h + 2h³. Dividing by 2h gives 3x² + h².
4. √4.1 ≈ 2 + (1/4)(0.1) = 2.025. The true value is 2.0248 to 4 decimal places, so the tangent estimate is off by about 0.0002.`,
          keyTerms: [
            { term: "Derivative", definition: "f′(a) = lim_{h→0} (f(a + h) − f(a))/h, the slope of the tangent line at a." },
            { term: "Tangent line", definition: "y = f(a) + f′(a)(x − a), the best linear approximation to f near a." },
            { term: "Central difference", definition: "(f(x + h) − f(x − h))/(2h), a derivative estimate with error proportional to h²." },
            { term: "Cancellation error", definition: "Loss of precision when subtracting two nearly equal floating-point numbers." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Numerical derivatives",
            prompt: `Write two functions:

- \`central_diff(f, x, h=1e-5)\` returns the central-difference estimate (f(x + h) − f(x − h)) / (2h).
- \`tangent_at(f, a)\` returns a pair \`(slope, intercept)\` for the tangent line y = slope·x + intercept at x = a, using \`central_diff\` for the slope.

For example, for f(x) = x² at a = 3 the tangent is y = 6x − 9, so \`tangent_at\` should return values close to \`(6, -9)\`.`,
            starter: `def central_diff(f, x, h=1e-5):
    # return the central-difference estimate of f'(x)
    return 0.0


def tangent_at(f, a):
    # slope from central_diff, intercept from y = f(a) + slope * (x - a)
    return (0.0, 0.0)
`,
            solution: `def central_diff(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)


def tangent_at(f, a):
    slope = central_diff(f, a)
    intercept = f(a) - slope * a
    return (slope, intercept)
`,
            tests: [
              { name: "derivative of x cubed at 2 is 12", check: "abs(central_diff(lambda x: x**3, 2) - 12) < 1e-6" },
              { name: "derivative of 1/x at 0.5 is -4", check: "abs(central_diff(lambda x: 1 / x, 0.5) + 4) < 1e-5" },
              { name: "tangent to x squared at 3 is y = 6x - 9", check: "abs(tangent_at(lambda x: x * x, 3)[0] - 6) < 1e-6 and abs(tangent_at(lambda x: x * x, 3)[1] + 9) < 1e-5" },
              { name: "tangent to x squared minus 3x at 2 is y = x - 4", check: "abs(tangent_at(lambda x: x * x - 3 * x, 2)[0] - 1) < 1e-6 and abs(tangent_at(lambda x: x * x - 3 * x, 2)[1] + 4) < 1e-5" },
            ],
            hints: [
              "The central difference divides by 2h, not h.",
              "The tangent y = f(a) + m(x − a) expands to y = m·x + (f(a) − m·a).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which expression is the derivative of f(x) = x² at x, before taking the limit, after simplifying the difference quotient?",
              options: ["2x + h", "2x", "x² + 2xh", "(2xh + h²)/h²"],
              answer: 0,
              feedback: [
                "Correct: (2xh + h²)/h simplifies to 2x + h for h ≠ 0, and its limit is 2x.",
                "This is the limit, the final answer, not the simplified quotient before the limit.",
                "This is part of (x + h)² before subtracting x² and dividing by h.",
                "The difference quotient divides by h, not h².",
              ],
              explain: "((x + h)² − x²)/h = (2xh + h²)/h = 2x + h for h ≠ 0, which tends to 2x.",
            },
            {
              type: "scenario",
              scenario: "To check a derivative, a colleague computes the forward difference (f(x + h) − f(x))/h with h = 10⁻¹⁵ in double precision. The result is wrong in the first significant digit.",
              prompt: "What is the most likely explanation?",
              options: [
                "Cancellation error from subtracting two nearly equal numbers",
                "The function is not differentiable at that point",
                "A forward difference needs a larger h than a central one",
                "The forward difference has an error proportional to h²",
              ],
              answer: 0,
              feedback: [
                "Correct: with h = 10⁻¹⁵, f(x + h) and f(x) agree in almost every stored digit, so their difference is mostly rounding noise.",
                "Nothing suggests a corner or jump; the same function gives a good estimate at h = 10⁻⁵.",
                "Both estimates suffer cancellation at tiny h. The issue is h far too small, not the type of difference.",
                "That is the central difference's truncation error. The forward difference's is proportional to h, and here truncation is not the problem.",
              ],
              explain: "At h = 10⁻¹⁵ the subtraction f(x + h) − f(x) keeps only one or two meaningful digits, which then get divided by a tiny h.",
            },
            {
              type: "fill",
              prompt: "The tangent line to f(x) = x² − 3x at x = 2 is y = x − c. What is c? ____",
              accept: ["4", "4.0"],
              explain: "f(2) = −2 and f′(2) = 1, so y = −2 + (x − 2) = x − 4.",
            },
          ],
          takeaways: [
            "f′(a) is the limit of difference quotients; compute it by simplifying before letting h → 0.",
            "The tangent line f(a) + f′(a)(x − a) approximates f near a; gradient descent relies on this.",
            "Central differences have error about h² and are the standard numerical check; tiny h causes cancellation.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What is the average rate of change of f(x) = x³ over [1, 3]?",
            options: ["13", "26", "27", "3"],
            answer: 0,
            feedback: [
              "Correct: (27 − 1)/(3 − 1) = 26/2 = 13.",
              "26 is the change in f. Divide by the change in x, which is 2.",
              "27 is f(3), the value at the right end, not a rate.",
              "3 is the derivative of x³ at x = 1, the slope at one point rather than the average over the interval.",
            ],
            explain: "(f(3) − f(1))/(3 − 1) = (27 − 1)/2 = 13.",
          },
          {
            type: "fill",
            prompt: "Compute lim_{h→0} ((2 + h)³ − 8)/h. Give a whole number: ____",
            accept: ["12", "12.0"],
            explain: "(2 + h)³ − 8 = 12h + 6h² + h³, so the quotient is 12 + 6h + h², which tends to 12. This is the derivative of x³ at 2.",
          },
          {
            type: "multi",
            prompt: "For f(x) = (x² − 9)/(x − 3) with f(3) undefined, which statements are true? Select all that apply.",
            options: [
              "lim_{x→3} f(x) = 6",
              "f is continuous at x = 3",
              "Defining f(3) = 6 would make f continuous at 3",
              "The limit at 3 does not exist, because f(3) is undefined",
              "For x ≠ 3, f(x) = x + 3",
            ],
            answers: [0, 2, 4],
            feedback: [
              "True: cancelling gives x + 3, which tends to 6.",
              "False: f(3) is undefined, so f cannot be continuous there.",
              "True: then f(3) would equal the limit, so the hole is removed.",
              "False: a limit ignores the point itself, so it can exist where f is undefined. Here it is 6.",
              "True: (x − 3)(x + 3)/(x − 3) = x + 3 when x ≠ 3.",
            ],
            explain: "The function is x + 3 with a hole at 3. The limit is 6; filling the hole with 6 makes it continuous.",
          },
          {
            type: "scenario",
            scenario: "A learner estimates f′(1) for f(x) = x³ with the forward difference and h = 0.1, and gets 3.31. The exact derivative is 3.",
            prompt: "Which change would most reduce the error without risking cancellation?",
            options: [
              "Use the central difference with h = 10⁻⁵",
              "Keep the forward difference but use h = 10⁻¹⁵",
              "Use the forward difference with h = 1",
              "Average the forward differences at h = 0.1 and h = 0.2",
            ],
            answer: 0,
            feedback: [
              "Correct: the central error is h² = 10⁻¹⁰ for x³, far below the forward error, and h = 10⁻⁵ is large enough to avoid cancellation.",
              "At h = 10⁻¹⁵ cancellation dominates and the estimate becomes unreliable.",
              "A larger h makes the truncation error larger: here 3xh + h² = 4.",
              "Both errors are positive and of order h, so their average, (0.31 + 0.64)/2 = 0.475, is still far too high.",
            ],
            explain: "Central differences cut the truncation error from order h to order h², and h = 10⁻⁵ is a safe size in double precision.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the central-difference estimate of f′(x).",
            code: `def central_diff(f, x, h=1e-5):
    return (f(x + h) - f(____)) / (2 * h)`,
            accept: ["x - h", "x-h"],
            explain: "The central difference evaluates f symmetrically at x + h and x − h and divides by the gap 2h.",
          },
          {
            type: "order",
            prompt: "Put the steps for computing f′(a) from the definition in order.",
            items: [
              "Write the difference quotient (f(a + h) − f(a))/h",
              "Expand f(a + h) and subtract f(a)",
              "Cancel the common factor h, valid because h ≠ 0",
              "Let h → 0 in the simplified expression",
            ],
            explain: "Form the quotient, simplify the numerator, cancel h, then take the limit by substitution.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This function should return the tangent line y = slope·x + intercept to f at a. Click the line with the bug.",
            code: `def tangent_at(f, fprime, a):
    slope = fprime(a)
    intercept = f(a) + slope * a
    return slope, intercept`,
            answerLine: 3,
            fix: "    intercept = f(a) - slope * a",
            explain: "At x = a the tangent meets the graph, so slope·a + intercept equals the value of f at a. Rearranging, the intercept is that value minus slope·a.",
          },
          {
            type: "short",
            prompt: "Explain why ReLU is continuous but not differentiable at 0, using one-sided limits.",
            modelAnswer:
              "ReLU(h) tends to 0 from both sides and ReLU(0) = 0, so it is continuous at 0. The difference quotient (ReLU(h) − ReLU(0))/h equals 1 for h > 0 and 0 for h < 0. The one-sided limits 1 and 0 differ, so the derivative at 0 does not exist: the graph has a corner.",
            keyPoints: [
              "Both one-sided limits of ReLU at 0 equal ReLU(0) = 0, so it is continuous",
              "The difference quotient is 1 for h > 0 and 0 for h < 0",
              "Different one-sided limits mean the derivative does not exist at 0",
            ],
          },
        ],
      },
    },
    {
      id: "differentiation",
      title: "Differentiation",
      summary: "The derivative rules with their justifications, the chain rule behind backpropagation, the derivatives of exp, log, sigmoid and ReLU, and optimisation in one variable with convexity.",
      lessons: [
        {
          id: "derivative-rules",
          title: "Derivative rules and why they hold",
          objectives: [
            "Prove the power rule for positive integer exponents with the binomial theorem",
            "Justify the sum, constant-multiple and product rules from the limit definition",
            "Differentiate polynomials, products and quotients and check the results numerically",
          ],
          body: `**Builds on:** Lesson 3 (the derivative as a limit) and Lesson 2 (limit laws).

Computing every derivative from the limit definition would be slow. Instead you prove a few rules once, and then combine them. Each rule below comes with the reason it is true, so you can trust it when you apply it to a loss with thousands of terms.

## Linearity: sums and constant multiples

For functions f and g and a constant c:

\`\`\`text
(f + g)′ = f′ + g′          (c·f)′ = c·f′
\`\`\`

Both follow from the limit laws. The difference quotient of f + g is the difference quotient of f plus that of g, and the limit of a sum is the sum of the limits. A constant factor passes straight through the limit. Together these say that differentiation is a **linear** operation, which is why the derivative of an average loss is the average of the per-example derivatives. The derivative of a constant is 0, because its difference quotient is 0/h = 0.

## The power rule for positive integers

**Claim:** for every positive integer n, the derivative of xⁿ is n·xⁿ⁻¹.

**Proof.** By the binomial theorem,

\`\`\`text
(x + h)ⁿ = xⁿ + n·xⁿ⁻¹·h + C(n,2)·xⁿ⁻²·h² + … + hⁿ
\`\`\`

where C(n, k) are the binomial coefficients. Subtract xⁿ and divide by h ≠ 0:

\`\`\`text
((x + h)ⁿ − xⁿ)/h = n·xⁿ⁻¹ + C(n,2)·xⁿ⁻²·h + … + hⁿ⁻¹
\`\`\`

Every term after the first contains at least one factor of h, so each tends to 0 as h → 0. The limit is n·xⁿ⁻¹. ∎

Lesson 3's results for x² and x³ are the cases n = 2 and 3. The rule also holds for n = 0 (the derivative of 1 is 0), for negative integers (practice problem 4), and for every real exponent, which you can use without proof here: the derivative of √x = x^(1/2) is (1/2)x^(−1/2) = 1/(2√x).

## The product rule

**Claim:** (f·g)′ = f′·g + f·g′.

**Sketch.** Add and subtract f(x + h)g(x) in the numerator:

\`\`\`text
f(x+h)g(x+h) − f(x)g(x)
  = f(x+h)·[g(x+h) − g(x)] + g(x)·[f(x+h) − f(x)]
\`\`\`

Divide by h and let h → 0. The first bracket over h tends to g′(x), the second to f′(x), and f(x + h) → f(x) because a differentiable function is continuous (Lesson 3). The result is f(x)g′(x) + g(x)f′(x).

A common wrong guess is (f·g)′ = f′·g′. Test it on x·x = x²: the guess gives 1·1 = 1, but the true derivative is 2x.

## The quotient rule

Where g(x) ≠ 0,

\`\`\`text
(f/g)′ = (f′·g − f·g′) / g²
\`\`\`

It follows from the product rule applied to f·(1/g), once you know that (1/g)′ = −g′/g², which the chain rule in Lesson 5 gives directly. The order in the numerator matters: swapping it flips the sign.

## Worked example

Differentiate p(x) = 3x⁴ − 2x³ + 5x − 7, then q(x) = (x² + 1)(x³ − x).

1. Linearity lets you differentiate p term by term.
2. Power rule: 3x⁴ → 12x³, −2x³ → −6x², 5x → 5, and the constant −7 → 0.
3. So p′(x) = 12x³ − 6x² + 5. At x = 2: 96 − 24 + 5 = 77.
4. For q, take f = x² + 1 and g = x³ − x, so f′ = 2x and g′ = 3x² − 1.
5. Product rule: q′ = 2x(x³ − x) + (x² + 1)(3x² − 1) = 2x⁴ − 2x² + 3x⁴ + 2x² − 1 = 5x⁴ − 1.
6. Check by expanding first: q = x⁵ − x³ + x³ − x = x⁵ − x, so q′ = 5x⁴ − 1. The two routes agree.

## In code

SymPy shows the binomial expansion behind the power rule for n = 4, then confirms the product rule on the worked example:

\`\`\`python
import sympy as sp

x, h = sp.symbols("x h")
quotient = sp.expand(((x + h)**4 - x**4) / h)
print(quotient)
print(sp.limit(quotient, h, 0))

f = x**2 + 1
g = x**3 - x
print(sp.expand(sp.diff(f * g, x)))
print(sp.expand(sp.diff(f, x) * g + f * sp.diff(g, x)))
print(sp.diff(3*x**4 - 2*x**3 + 5*x - 7, x))
\`\`\`

\`\`\`text
h**3 + 4*h**2*x + 6*h*x**2 + 4*x**3
4*x**3
5*x**4 - 1
5*x**4 - 1
12*x**3 - 6*x**2 + 5
\`\`\`

A rule is only as good as your algebra, so compare it with central differences at a few points:

\`\`\`python
def p(x):
    return 3 * x**4 - 2 * x**3 + 5 * x - 7

def dp(x):
    return 12 * x**3 - 6 * x**2 + 5

h = 1e-5
for x0 in [-1.0, 0.5, 2.0]:
    numeric = (p(x0 + h) - p(x0 - h)) / (2 * h)
    print(f"x={x0:>4}  rule={dp(x0):10.6f}  central={numeric:10.6f}")
\`\`\`

\`\`\`text
x=-1.0  rule=-13.000000  central=-13.000000
x= 0.5  rule=  5.000000  central=  5.000000
x= 2.0  rule= 77.000000  central= 77.000000
\`\`\`

## Common mistakes

- **Multiplying derivatives for a product.** (f·g)′ is f′g + fg′, not f′g′.
- **Dropping the constant's derivative incorrectly.** The derivative of 5x is 5, not 0; only a constant term differentiates to 0.
- **Reversing the quotient-rule numerator.** It is f′g − fg′, in that order.
- **Applying the power rule to exponentials.** The power rule handles xⁿ with a fixed exponent. 2ˣ and eˣ have the variable in the exponent and need Lesson 6.

## Practice problems

1. Differentiate 4x⁵ − 3x² + 2.
2. Use the product rule on x²(3x + 1), then check by expanding first.
3. Use the quotient rule to differentiate x/(x² + 1), and find where the derivative is 0.
4. Use the quotient rule to show that the derivative of x⁻ⁿ = 1/xⁿ is −n·x⁻ⁿ⁻¹ for a positive integer n.

## Solutions

1. 20x⁴ − 6x.
2. Product rule: 2x(3x + 1) + x²·3 = 6x² + 2x + 3x² = 9x² + 2x. Expanding first: 3x³ + x², whose derivative is 9x² + 2x.
3. With f = x and g = x² + 1: (1·(x² + 1) − x·2x)/(x² + 1)² = (1 − x²)/(x² + 1)². It is 0 when x² = 1, so at x = 1 and x = −1.
4. With f = 1 and g = xⁿ: (0·xⁿ − 1·n·xⁿ⁻¹)/x²ⁿ = −n·xⁿ⁻¹⁻²ⁿ = −n·x⁻ⁿ⁻¹, which is the power rule with exponent −n.`,
          keyTerms: [
            { term: "Linearity of the derivative", definition: "(f + g)′ = f′ + g′ and (c·f)′ = c·f′." },
            { term: "Power rule", definition: "The derivative of xⁿ is n·xⁿ⁻¹." },
            { term: "Product rule", definition: "(f·g)′ = f′·g + f·g′." },
            { term: "Quotient rule", definition: "(f/g)′ = (f′·g − f·g′)/g², where g ≠ 0." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Differentiate polynomials as coefficient lists",
            prompt: `Represent a polynomial by its coefficient list, lowest power first: \`[c0, c1, c2, …]\` means c0 + c1·x + c2·x² + …. (Python list index k holds the coefficient of xᵏ, so indexing starts at 0 here.)

Write:

- \`poly_eval(coeffs, x)\`, which returns the polynomial's value at x.
- \`poly_deriv(coeffs)\`, which returns the coefficient list of the derivative, using the power rule on each term. The derivative of a constant polynomial is the empty list \`[]\`.

For p(x) = 3x⁴ − 2x³ + 5x − 7 the list is \`[-7, 5, 0, -2, 3]\`, and the derivative list is \`[5, 0, -6, 12]\`.`,
            starter: `def poly_eval(coeffs, x):
    # sum of coeffs[k] * x**k
    return 0


def poly_deriv(coeffs):
    # power rule: the term c * x**k becomes k * c * x**(k - 1)
    return coeffs
`,
            solution: `def poly_eval(coeffs, x):
    return sum(c * x**k for k, c in enumerate(coeffs))


def poly_deriv(coeffs):
    return [k * coeffs[k] for k in range(1, len(coeffs))]
`,
            tests: [
              { name: "derivative of 3x^4 - 2x^3 + 5x - 7", check: "poly_deriv([-7, 5, 0, -2, 3]) == [5, 0, -6, 12]" },
              { name: "p'(2) = 77", check: "poly_eval(poly_deriv([-7, 5, 0, -2, 3]), 2) == 77" },
              { name: "constant differentiates to the empty list", check: "poly_deriv([4]) == []" },
              { name: "agrees with a central difference", check: "abs(poly_eval(poly_deriv([1, -1, 0, 2]), 1.5) - (poly_eval([1, -1, 0, 2], 1.5 + 1e-6) - poly_eval([1, -1, 0, 2], 1.5 - 1e-6)) / 2e-6) < 1e-5" },
            ],
            hints: [
              "enumerate(coeffs) gives pairs (k, c) with k the power.",
              "The constant term c0 disappears, so the derivative list is one shorter.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What is the derivative of x²·(3x + 1)?",
              options: ["9x² + 2x", "6x", "2x(3x + 1)", "3x² + 2x"],
              answer: 0,
              feedback: [
                "Correct: 2x(3x + 1) + 3x² = 9x² + 2x, which matches differentiating 3x³ + x².",
                "This multiplies the two derivatives, 2x and 3, which is not the product rule.",
                "This keeps only the f′g half of the product rule and forgets f·g′ = 3x².",
                "This differentiates only part of the expansion: 3x³ gives 9x², not 3x².",
              ],
              explain: "Product rule: (x²)′(3x + 1) + x²(3x + 1)′ = 2x(3x + 1) + 3x² = 9x² + 2x.",
            },
            {
              type: "fill",
              prompt: "For p(x) = 3x⁴ − 2x³ + 5x − 7, what is p′(1)? Give a whole number: ____",
              accept: ["11", "11.0"],
              explain: "p′(x) = 12x³ − 6x² + 5, so p′(1) = 12 − 6 + 5 = 11.",
            },
          ],
          takeaways: [
            "Differentiation is linear, so a sum of terms is differentiated term by term.",
            "The power rule n·xⁿ⁻¹ follows from the binomial theorem: every other term carries a factor of h.",
            "The product rule is f′g + fg′, proved by adding and subtracting one cross term.",
          ],
        },
        {
          id: "chain-rule",
          title: "The chain rule",
          objectives: [
            "State the chain rule in function and Leibniz notation and explain why it holds",
            "Differentiate compositions of two or more functions",
            "Derive the derivative of squared error for a one-weight model",
          ],
          body: `**Builds on:** Lesson 1 (composition), Lesson 3 (tangent-line approximation) and Lesson 4 (derivative rules).

Neural networks are long compositions: a linear map, then an activation, then another linear map, then a loss. The rule that differentiates a composition is the **chain rule**, and backpropagation (Module 5) is nothing more than the chain rule organised carefully.

## Statement

If u = f(x) and y = g(u), so that y = g(f(x)), then

\`\`\`text
(g ∘ f)′(x) = g′(f(x)) · f′(x)
dy/dx = dy/du · du/dx
\`\`\`

In words: the derivative of the outer function, evaluated at the inner function, times the derivative of the inner function. The Leibniz form looks like cancelling du, which is a useful memory aid but not a proof.

## Why it holds

Use the tangent-line idea from Lesson 3. Near x, a small change h in x changes u by about f′(x)·h. Near u = f(x), a small change k in u changes y by about g′(u)·k. Feed the first change into the second:

\`\`\`text
change in y ≈ g′(f(x)) · (f′(x)·h)
\`\`\`

Dividing by h and letting h → 0 gives g′(f(x))·f′(x). Rates multiply along a chain. If u changes 3 times as fast as x, and y changes 5 times as fast as u, then y changes 15 times as fast as x.

A rigorous proof must handle the case where f(x + h) = f(x) for some small h, which makes the naive "multiply and divide by Δu" argument divide by zero. The standard fix writes g(u + k) − g(u) = (g′(u) + ε(k))·k with ε(k) → 0, which never divides by k. The idea is unchanged.

## Using it

Identify the inner function, differentiate the outer one as if the inner were a plain variable, then multiply by the inner derivative.

- (3x + 1)⁵: outer u⁵, inner u = 3x + 1. Derivative 5(3x + 1)⁴ · 3 = 15(3x + 1)⁴.
- (x² + 1)³: derivative 3(x² + 1)² · 2x = 6x(x² + 1)².
- √(x² + 9) = (x² + 9)^(1/2): derivative (1/2)(x² + 9)^(−1/2) · 2x = x/√(x² + 9).
- 1/g(x) = g(x)⁻¹: derivative −g(x)⁻² · g′(x) = −g′/g², the piece the quotient rule needed in Lesson 4.

For a chain of three functions, y = h(g(f(x))), apply the rule twice: y′ = h′(g(f(x))) · g′(f(x)) · f′(x). There is one factor per link in the chain. A neural network with L layers produces a product with about L factors, a fact that returns in Lesson 6 when those factors are small.

## Squared error, by the chain rule

For one data point (x, y) and the model prediction = w·x, the squared error is L(w) = (w·x − y)². Here the variable is w and the data x, y are constants. Outer function u², inner u = w·x − y with du/dw = x:

\`\`\`text
dL/dw = 2(w·x − y) · x
\`\`\`

For n data points with mean squared error L(w) = (1/n) Σᵢ (w·xᵢ − yᵢ)², linearity gives

\`\`\`text
dL/dw = (2/n) Σᵢ (w·xᵢ − yᵢ) · xᵢ
\`\`\`

This is exactly the line \`gradient = sum(2 * (w * x - y) * x ...) / len(xs)\` in the gradient descent lesson of [Introduction to AI](#/course/intro-to-ai). There it was given; now you have derived it.

## Worked example

Data xs = [1, 2, 3], ys = [2, 4, 6]. Find L′(0) and one gradient descent step with learning rate 0.1.

1. Residuals at w = 0: w·xᵢ − yᵢ = −2, −4, −6.
2. Multiply each by xᵢ: −2·1 = −2, −4·2 = −8, −6·3 = −18. The sum is −28.
3. Apply 2/n with n = 3: L′(0) = (2/3)(−28) = −56/3 ≈ −18.667.
4. The negative sign says the loss falls as w increases.
5. Gradient descent step: w ← 0 − 0.1 × (−56/3) = 5.6/3 ≈ 1.8667. This matches the first line, 1.867, printed in the Introduction to AI lesson.

## In code

SymPy applies the chain rule symbolically, and a central difference checks the squared-error derivative:

\`\`\`python
import sympy as sp

x = sp.symbols("x")
print(sp.diff((3*x + 1)**5, x))
print(sp.diff((x**2 + 1)**3, x))
print(sp.diff(sp.sqrt(x**2 + 9), x).subs(x, 4))
\`\`\`

\`\`\`text
15*(3*x + 1)**4
6*x*(x**2 + 1)**2
4/5
\`\`\`

\`\`\`python
xs = [1, 2, 3]
ys = [2, 4, 6]

def loss(w):
    return sum((w * x - y) ** 2 for x, y in zip(xs, ys)) / len(xs)

def grad(w):
    return 2 * sum((w * x - y) * x for x, y in zip(xs, ys)) / len(xs)

w, h = 0.0, 1e-6
print(f"chain rule: {grad(w):.6f}")
print(f"central   : {(loss(w + h) - loss(w - h)) / (2 * h):.6f}")
print(f"after one step with rate 0.1: w = {w - 0.1 * grad(w):.4f}")
\`\`\`

\`\`\`text
chain rule: -18.666667
central   : -18.666667
after one step with rate 0.1: w = 1.8667
\`\`\`

## Common mistakes

- **Forgetting the inner derivative.** The derivative of (3x + 1)⁵ is 15(3x + 1)⁴, not 5(3x + 1)⁴. This is the single most common calculus bug in hand-written gradients.
- **Evaluating the outer derivative at x instead of f(x).** For (x² + 1)³ the outer derivative is 3(x² + 1)², not 3x².
- **Differentiating with respect to the data.** In dL/dw, the data x and y are constants.
- **Dropping the 1/n.** The derivative of a mean is the mean of the derivatives; forgetting 1/n scales every step by n.

## Practice problems

1. Differentiate (5x − 2)⁴.
2. Find the derivative of √(x² + 9) at x = 4.
3. For one data point (x, y) = (2, 6), compute dL/dw for L(w) = (w·x − y)² at w = 1. Compare with the shrinking-interval rates in the Lesson 1 worked example, which used the same data point and w = 1.
4. Differentiate ((2x + 1)² + 1)³.

## Solutions

1. 4(5x − 2)³ · 5 = 20(5x − 2)³.
2. x/√(x² + 9) at x = 4 is 4/√25 = 4/5 = 0.8.
3. dL/dw = 2(w·x − y)·x = 2(2 − 6)·2 = −16. The shrinking-interval rates in Lesson 1 approached −16, so the limit was this derivative.
4. Three links: 3((2x + 1)² + 1)² · 2(2x + 1) · 2 = 12(2x + 1)((2x + 1)² + 1)².`,
          keyTerms: [
            { term: "Chain rule", definition: "(g ∘ f)′(x) = g′(f(x))·f′(x); in Leibniz notation dy/dx = dy/du·du/dx." },
            { term: "Inner function", definition: "The function applied first in a composition; its derivative is the final factor." },
            { term: "Mean squared error", definition: "L(w) = (1/n) Σ (prediction − target)², the average squared residual." },
          ],
          exercise: {
            type: "predict",
            title: "Chain rule against a central difference",
            language: "python",
            code: `def f(x):
    return (x**2 + 1) ** 3

def fprime(x):
    return 6 * x * (x**2 + 1) ** 2

print(fprime(1))
print(round((f(1 + 1e-6) - f(1 - 1e-6)) / 2e-6, 4))`,
            prompt: "What does this program print? Write both lines exactly.",
            accept: ["24\n24.0"],
            explain: "By the chain rule f′(x) = 6x(x² + 1)², so f′(1) = 6·1·4 = 24, an integer. The central difference is a float within about 10⁻⁹ of 24, and rounding to 4 decimal places prints 24.0.",
          },
          check: [
            {
              type: "single",
              prompt: "What is the derivative of (4x − 1)⁵?",
              options: ["20(4x − 1)⁴", "5(4x − 1)⁴", "20x(4x − 1)⁴", "(4x − 1)⁴ · 4"],
              answer: 0,
              feedback: [
                "Correct: 5(4x − 1)⁴ times the inner derivative 4.",
                "This forgets to multiply by the inner derivative, 4.",
                "The inner derivative is 4, a constant; there is no extra factor of x.",
                "This forgets the factor 5 from the power rule on the outer function.",
              ],
              explain: "Outer u⁵ gives 5u⁴; inner 4x − 1 gives 4; the product is 20(4x − 1)⁴.",
            },
            {
              type: "scenario",
              scenario: "A one-weight model has mean squared error L(w) = (1/n) Σᵢ (w·xᵢ − yᵢ)². A colleague writes the gradient as (2/n) Σᵢ (w·xᵢ − yᵢ), and gradient descent heads to the wrong weight.",
              prompt: "What is missing from the gradient?",
              options: [
                "The factor xᵢ inside the sum",
                "A minus sign in front of the sum",
                "The square on (w·xᵢ − yᵢ)",
                "The factor 1/n in front of the sum",
              ],
              answer: 0,
              feedback: [
                "Correct: the inner function w·xᵢ − yᵢ has derivative xᵢ with respect to w, and the chain rule multiplies by it.",
                "The sign is right: the update itself subtracts the gradient.",
                "Differentiating u² gives 2u; the square should not remain.",
                "The 1/n is present, written as 2/n.",
              ],
              explain: "d/dw (w·xᵢ − yᵢ)² = 2(w·xᵢ − yᵢ)·xᵢ. Without xᵢ the update follows the slope of a different function and settles at the wrong weight.",
            },
          ],
          takeaways: [
            "The chain rule multiplies rates along a composition: g′(f(x))·f′(x).",
            "A chain of k functions gives a product of k derivative factors, one per link.",
            "The squared-error gradient (2/n) Σ (w·xᵢ − yᵢ)·xᵢ comes straight from the chain rule.",
          ],
        },
        {
          id: "exp-log-sigmoid-relu",
          title: "Derivatives of exp, log, sigmoid and ReLU",
          objectives: [
            "Derive the derivatives of exp and log, and of exp(ax) and log(g(x))",
            "Derive σ′(z) = σ(z)(1 − σ(z)) and explain vanishing gradients",
            "Differentiate ReLU, state its convention at 0, and implement stable activation functions",
          ],
          body: `**Builds on:** Lesson 4 (derivative rules) and Lesson 5 (chain rule).

The activations and losses of machine learning are built from exp and log. Once you have their derivatives, the chain rule gives you the derivative of sigmoid, softplus, cross-entropy and more.

## The exponential

The number e ≈ 2.71828 can be defined as the base for which the limit lim_{h→0} (eʰ − 1)/h equals 1: the graph of eˣ crosses the y-axis with slope exactly 1. From this one fact,

\`\`\`text
(e^(x+h) − eˣ)/h = eˣ · (eʰ − 1)/h  →  eˣ · 1 = eˣ
\`\`\`

So exp is its own derivative. With the chain rule, the derivative of exp(a·x) is a·exp(a·x), and the derivative of exp(−z) is −exp(−z). Since 2 = exp(log 2), 2ˣ = exp(x·log 2), and its derivative is log 2 · 2ˣ ≈ 0.693 · 2ˣ.

## The logarithm

log is the inverse of exp: exp(log x) = x for x > 0. Differentiate both sides with the chain rule:

\`\`\`text
exp(log x) · (log x)′ = 1   ⇒   x · (log x)′ = 1   ⇒   (log x)′ = 1/x
\`\`\`

This assumes log is differentiable, which is true but not proved here. With the chain rule again, the derivative of log(g(x)) is g′(x)/g(x). Cross-entropy losses take logs of probabilities, and this rule is what turns them into simple gradients in Module 4.

## The sigmoid

Write σ(z) = (1 + exp(−z))⁻¹. The chain rule with outer u⁻¹ and inner 1 + exp(−z):

\`\`\`text
σ′(z) = −(1 + exp(−z))⁻² · (−exp(−z)) = exp(−z) / (1 + exp(−z))²
\`\`\`

Now split it into two factors:

\`\`\`text
σ′(z) = [1/(1 + exp(−z))] · [exp(−z)/(1 + exp(−z))] = σ(z) · (1 − σ(z))
\`\`\`

The second factor is 1 − σ(z) because (1 + exp(−z) − 1)/(1 + exp(−z)) = 1 − 1/(1 + exp(−z)). This form is cheap: once you have computed σ(z) in the forward pass, its derivative costs one subtraction and one multiplication.

Since σ(1 − σ) is a product of two numbers that add to 1, it is largest when both equal 1/2, at z = 0. So σ′(z) ≤ 1/4 for every z, and it decays fast: σ′(5) ≈ 0.0066. In a deep network the chain rule multiplies one such factor per layer. Ten sigmoid layers contribute a factor of at most (1/4)¹⁰ ≈ 10⁻⁶. The weights multiply in as well, so large weights can offset this or even make gradients explode, but with weights of ordinary size the σ′ factors usually win and the early layers barely learn. This is the **vanishing gradient** problem.

## tanh and softplus

Two relatives are worth knowing. tanh(z) = (exp(z) − exp(−z))/(exp(z) + exp(−z)) has derivative 1 − tanh(z)², at most 1. Softplus, log(1 + exp(z)), is a smooth version of ReLU, and its derivative is exactly σ(z) (practice problem 4).

## ReLU

ReLU(z) = max(0, z) is z for z > 0 and 0 for z < 0, so its derivative is 1 for z > 0 and 0 for z < 0. At z = 0 the derivative does not exist (Lesson 3). Libraries choose a value there, usually 0. Any value in [0, 1] is a valid **subgradient**: the slope of a line through (0, 0) that stays on or below the graph. In exact arithmetic an input of exactly 0 is rare, but in the 32-bit and 16-bit arithmetic used for training it does occur, and the choice can change the gradients. [One study](https://arxiv.org/abs/2106.12915) suggests that 0 works best for plain SGD. ReLU's derivative is 1 on the active side, so it does not shrink the gradient the way the sigmoid does, which is a main reason it became the default.

## Worked example

Find the derivative of log σ(z), the log-probability a sigmoid model assigns to class 1. It appears in the logistic regression loss.

1. Outer function log u, with derivative 1/u; inner function u = σ(z).
2. Chain rule: (log σ(z))′ = σ′(z)/σ(z).
3. Substitute σ′ = σ(1 − σ): σ(z)(1 − σ(z))/σ(z) = 1 − σ(z).
4. At z = 0: 1 − 0.5 = 0.5. At z = 3: 1 − σ(3) ≈ 1 − 0.9526 = 0.0474.
5. Interpretation: when the model is already confident in class 1 (large z), the gradient is small, so there is little left to learn.

## In code

The defining limit of e, as a table:

\`\`\`python
import math

for h in [0.1, 0.01, 0.001, 0.0001]:
    print(f"h={h:<7} (e^h - 1)/h = {(math.exp(h) - 1) / h:.6f}")
\`\`\`

\`\`\`text
h=0.1     (e^h - 1)/h = 1.051709
h=0.01    (e^h - 1)/h = 1.005017
h=0.001   (e^h - 1)/h = 1.000500
h=0.0001  (e^h - 1)/h = 1.000050
\`\`\`

SymPy confirms the three identities of this lesson; each difference simplifies to 0:

\`\`\`python
import sympy as sp

z = sp.symbols("z")
s = 1 / (1 + sp.exp(-z))
print(sp.simplify(sp.diff(s, z) - s * (1 - s)))
print(sp.simplify(sp.diff(sp.log(1 + sp.exp(z)), z) - s))
print(sp.simplify(sp.diff(sp.tanh(z), z) - (1 - sp.tanh(z)**2)))
\`\`\`

\`\`\`text
0
0
0
\`\`\`

And a text plot of σ′(z), showing how quickly it vanishes:

\`\`\`python
import math

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

for z in [0, 1, 2, 3, 5, 10]:
    d = sigmoid(z) * (1 - sigmoid(z))
    print(f"z={z:>2}  sigma'={d:.6f}  " + "#" * round(160 * d))
\`\`\`

\`\`\`text
z= 0  sigma'=0.250000  ########################################
z= 1  sigma'=0.196612  ###############################
z= 2  sigma'=0.104994  #################
z= 3  sigma'=0.045177  #######
z= 5  sigma'=0.006648  #
z=10  sigma'=0.000045
\`\`\`

## Common mistakes

- **Misremembering σ′.** It is σ(1 − σ), not σ(1 + σ) and not 1 − σ². The last one is tanh′.
- **Writing (log x)′ = 1/x for log(g(x)).** The chain rule gives g′(x)/g(x); the inner derivative is easy to drop.
- **Computing sigmoid naively for large negative z.** 1/(1 + exp(1000)) overflows. For z < 0, use the equivalent form exp(z)/(1 + exp(z)), which never exponentiates a large positive number.
- **Treating ReLU′(0) as an error.** It is a convention, not a bug; pick 0 and be consistent.

## Practice problems

1. Differentiate exp(3x) and exp(−x²).
2. Differentiate log(x² + 1).
3. Compute σ′(0) exactly and σ′(2) to 4 decimal places.
4. Show that the derivative of softplus, log(1 + exp(z)), is σ(z).

## Solutions

1. 3·exp(3x), and exp(−x²)·(−2x) = −2x·exp(−x²).
2. 2x/(x² + 1).
3. σ(0) = 1/2, so σ′(0) = (1/2)(1/2) = 1/4. σ(2) ≈ 0.880797, so σ′(2) ≈ 0.880797 × 0.119203 ≈ 0.1050.
4. By the chain rule, exp(z)/(1 + exp(z)). Divide top and bottom by exp(z): 1/(exp(−z) + 1) = σ(z).`,
          keyTerms: [
            { term: "Exponential derivative", definition: "The derivative of exp(x) is exp(x); of exp(a·x) it is a·exp(a·x)." },
            { term: "Logarithm derivative", definition: "The derivative of log x is 1/x; of log(g(x)) it is g′(x)/g(x)." },
            { term: "Sigmoid derivative", definition: "σ′(z) = σ(z)(1 − σ(z)), at most 1/4." },
            { term: "Vanishing gradient", definition: "Gradients shrinking towards 0 as many small derivative factors are multiplied through deep layers." },
            { term: "Subgradient", definition: "At a corner of a convex function, the slope of any line through that point that stays on or below the graph." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Stable activations and their derivatives",
            prompt: `Implement four functions with the \`math\` module:

- \`sigmoid(z)\`, numerically stable: for z ≥ 0 use 1/(1 + exp(−z)); for z < 0 use exp(z)/(1 + exp(z)). It must not raise an error for z = −1000.
- \`sigmoid_prime(z)\` using σ(z)(1 − σ(z)).
- \`relu(z)\` = max(0, z).
- \`relu_prime(z)\`: 1.0 for z > 0, and 0.0 otherwise (the convention at 0).`,
            starter: `import math


def sigmoid(z):
    return 1 / (1 + math.exp(-z))


def sigmoid_prime(z):
    return sigmoid(z) * (1 + sigmoid(z))


def relu(z):
    return z


def relu_prime(z):
    return 1.0
`,
            solution: `import math


def sigmoid(z):
    if z >= 0:
        return 1 / (1 + math.exp(-z))
    e = math.exp(z)
    return e / (1 + e)


def sigmoid_prime(z):
    s = sigmoid(z)
    return s * (1 - s)


def relu(z):
    return max(0.0, z)


def relu_prime(z):
    return 1.0 if z > 0 else 0.0
`,
            tests: [
              { name: "sigmoid(0) is 0.5", check: "abs(sigmoid(0) - 0.5) < 1e-12" },
              { name: "stable for very negative z", check: "sigmoid(-1000) >= 0 and sigmoid(-1000) < 1e-300 and abs(sigmoid(1000) - 1) < 1e-12" },
              { name: "sigmoid'(0) is 0.25", check: "abs(sigmoid_prime(0) - 0.25) < 1e-12" },
              { name: "sigmoid' matches a central difference at z = 2", check: "abs(sigmoid_prime(2) - (sigmoid(2 + 1e-6) - sigmoid(2 - 1e-6)) / 2e-6) < 1e-8" },
              { name: "relu and its derivative", check: "relu(-2) == 0 and relu(3) == 3 and relu_prime(-1) == 0 and relu_prime(0) == 0 and relu_prime(4) == 1" },
            ],
            hints: [
              "In the z < 0 branch, exp(z) is at most 1, so nothing can overflow.",
              "σ′ = σ(1 − σ): compute σ once and reuse it.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "What is σ′(0) for the sigmoid σ(z) = 1/(1 + exp(−z))? Give an exact fraction or a decimal: ____",
              accept: ["1/4", "0.25", ".25"],
              explain: "σ(0) = 1/2 and σ′ = σ(1 − σ), so σ′(0) = 1/2 × 1/2 = 1/4.",
            },
            {
              type: "scenario",
              scenario: "A 12-layer network uses sigmoid activations in every hidden layer. The gradients of the first layer's weights are around 10⁻⁸, while the last layer's are around 10⁻¹.",
              prompt: "Which explanation fits best?",
              options: [
                "The chain rule multiplies one σ′ factor of at most 1/4 per layer",
                "The learning rate is too large for the first layer",
                "Sigmoid is not differentiable at z = 0",
                "The first layer's inputs are constants, which have zero derivative",
              ],
              answer: 0,
              feedback: [
                "Correct: twelve factors of at most 1/4 can shrink a gradient by a factor of (1/4)¹² ≈ 6 × 10⁻⁸.",
                "The learning rate scales the update, not the gradient that backpropagation computes.",
                "The sigmoid is smooth everywhere; ReLU is the activation with a corner.",
                "The weights, not the inputs, are the variables; their gradients are not zero by definition.",
              ],
              explain: "Gradients reaching early layers pass through many sigmoid derivatives, each at most 0.25. Unless large weights offset these factors, the gradients vanish.",
            },
            {
              type: "single",
              prompt: "What is the derivative of log(x² + 1)?",
              options: ["2x/(x² + 1)", "1/(x² + 1)", "2x·log(x² + 1)", "1/(2x)"],
              answer: 0,
              feedback: [
                "Correct: the outer derivative 1/u at u = x² + 1, times the inner derivative 2x.",
                "This forgets the inner derivative 2x.",
                "log does not differentiate to itself; that property belongs to exp.",
                "This takes 1/(inner derivative) instead of (inner derivative)/(inner function).",
              ],
              explain: "By the chain rule, (log g)′ = g′/g = 2x/(x² + 1).",
            },
          ],
          takeaways: [
            "exp is its own derivative; (log x)′ = 1/x follows by differentiating exp(log x) = x.",
            "σ′ = σ(1 − σ) ≤ 1/4, so stacked sigmoids tend to shrink gradients: the vanishing gradient problem.",
            "ReLU′ is 1 for positive inputs and 0 for negative ones, with 0 as the usual convention at 0.",
          ],
        },
        {
          id: "optimisation-and-convexity",
          title: "Optimisation in one variable and convexity",
          objectives: [
            "Find critical points and classify them with the second derivative test",
            "Define convexity and use f″ ≥ 0 to test for it",
            "Solve one-weight least squares exactly and explain why its minimum is global",
          ],
          body: `**Builds on:** Lesson 4 (derivative rules), Lesson 5 (chain rule) and Lesson 6 (exp, log, sigmoid).

Training is optimisation: find the parameter values that make the loss smallest. In one variable, calculus gives a complete recipe, and the notion of convexity tells you when the minimum you find is the best one.

## Critical points

If f has a local minimum or maximum at an interior point a and is differentiable there, then f′(a) = 0. The reason is the tangent line: if f′(a) were positive, moving slightly right would increase f and moving slightly left would decrease it, so a would be neither a minimum nor a maximum. Points with f′(a) = 0 are **critical points**. They are candidates, not guarantees: f(x) = x³ has f′(0) = 0 but no minimum or maximum at 0.

## The second derivative test

The **second derivative** f″ is the derivative of f′. It measures how the slope itself changes, which is **curvature**. At a critical point a:

- f″(a) > 0: the slope is increasing through 0, so the graph curves up, and a is a local minimum.
- f″(a) < 0: the graph curves down, and a is a local maximum.
- f″(a) = 0: the test is inconclusive (x³, x⁴ and −x⁴ all have f′(0) = f″(0) = 0).

## Convexity

A function f is **convex** if every chord lies on or above the graph. For all x, y and every t in [0, 1],

\`\`\`text
f(t·x + (1 − t)·y) ≤ t·f(x) + (1 − t)·f(y)
\`\`\`

For a twice-differentiable function there is an easier test: f is convex exactly when f″(x) ≥ 0 for every x. So x², eˣ and −log x (for x > 0) are convex; x³ and the sigmoid are not.

The reason convexity matters: **for a convex function, every local minimum is a global minimum.** Suppose a is a local minimum but some point b has f(b) < f(a). The chord inequality says points between a and b, arbitrarily close to a, have f at most t·f(a) + (1 − t)·f(b) < f(a), contradicting the local minimum. So gradient descent on a convex loss cannot get stuck in a worse valley. Linear regression with squared error and logistic regression with cross-entropy are both convex in their weights; neural networks are not.

Convexity does not need differentiability. ReLU and |x| are convex, as is any maximum of linear functions.

## One-weight least squares, exactly

For data (xᵢ, yᵢ) and L(w) = (1/n) Σᵢ (w·xᵢ − yᵢ)², Lesson 5 gave L′(w) = (2/n) Σᵢ (w·xᵢ − yᵢ)·xᵢ. Differentiate again:

\`\`\`text
L″(w) = (2/n) Σᵢ xᵢ² > 0     (unless every xᵢ = 0)
\`\`\`

So L is convex, and its single critical point is the global minimum. Set L′(w) = 0:

\`\`\`text
Σᵢ (w·xᵢ − yᵢ)·xᵢ = 0   ⇒   w·Σᵢ xᵢ² = Σᵢ xᵢyᵢ   ⇒   w⋆ = Σᵢ xᵢyᵢ / Σᵢ xᵢ²
\`\`\`

For xs = [1, 2, 3] and ys = [2, 4, 6], w⋆ = 28/14 = 2. With noisier targets ys = [2, 5, 5], w⋆ = (2 + 10 + 15)/14 = 27/14 ≈ 1.929. Module 4 derives the many-weight version with matrices.

## Worked example

Find and classify the critical points of f(x) = x³ − 3x.

1. f′(x) = 3x² − 3 = 3(x − 1)(x + 1), so the critical points are x = 1 and x = −1.
2. f″(x) = 6x.
3. At x = 1: f″(1) = 6 > 0, a local minimum with f(1) = 1 − 3 = −2.
4. At x = −1: f″(−1) = −6 < 0, a local maximum with f(−1) = −1 + 3 = 2.
5. f is not convex (f″ < 0 for x < 0), and the local minimum is not global: f(x) → −∞ as x → −∞. A local minimum of a non-convex function promises nothing beyond its neighbourhood.

## In code

SymPy finds and classifies critical points; a text plot shows the two valleys of the non-convex f(x) = x⁴ − 2x²:

\`\`\`python
import sympy as sp

x = sp.symbols("x")
for f in [x**3 - 3*x, x**4 - 2*x**2]:
    for c in sp.solve(sp.diff(f, x), x):
        print(f, "| critical point", c, "| f'' =", sp.diff(f, x, 2).subs(x, c))
\`\`\`

\`\`\`text
x**3 - 3*x | critical point -1 | f'' = -6
x**3 - 3*x | critical point 1 | f'' = 6
x**4 - 2*x**2 | critical point -1 | f'' = 8
x**4 - 2*x**2 | critical point 0 | f'' = -4
x**4 - 2*x**2 | critical point 1 | f'' = 8
\`\`\`

\`\`\`python
for i in range(-8, 9):
    x = i / 5
    f = x**4 - 2 * x**2
    print(f"x={x:5.1f}  f={f:6.3f}  " + "#" * round(10 * (f + 1.1)))
\`\`\`

\`\`\`text
x= -1.6  f= 1.434  #########################
x= -1.4  f=-0.078  ##########
x= -1.2  f=-0.806  ###
x= -1.0  f=-1.000  #
x= -0.8  f=-0.870  ##
x= -0.6  f=-0.590  #####
x= -0.4  f=-0.294  ########
x= -0.2  f=-0.078  ##########
x=  0.0  f= 0.000  ###########
x=  0.2  f=-0.078  ##########
x=  0.4  f=-0.294  ########
x=  0.6  f=-0.590  #####
x=  0.8  f=-0.870  ##
x=  1.0  f=-1.000  #
x=  1.2  f=-0.806  ###
x=  1.4  f=-0.078  ##########
x=  1.6  f= 1.434  #########################
\`\`\`

The bars are shortest at x = ±1, the two global minima, with a bump at the local maximum x = 0. The closed-form least-squares weight, checked with NumPy:

\`\`\`python
import numpy as np

xs = np.array([1.0, 2.0, 3.0])
ys = np.array([2.0, 5.0, 5.0])
w_star = xs @ ys / (xs @ xs)
print(f"w⋆ = {w_star:.4f}, L'(w⋆) = {2 * np.mean((w_star * xs - ys) * xs):.1e}")
\`\`\`

\`\`\`text
w⋆ = 1.9286, L'(w⋆) = 0.0e+00
\`\`\`

To see convexity, run this locally. The plot shows x² as one bowl with every chord above it, and x⁴ − 2x² as a W shape whose chord from x = −1 to x = 1 passes below the bump at 0.

\`\`\`python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-1.6, 1.6, 200)
plt.plot(x, x**2, label="x² (convex)")
plt.plot(x, x**4 - 2 * x**2, label="x⁴ − 2x² (not convex)")
plt.plot([-1, 1], [-1, -1], "k--", label="chord")
plt.legend()
plt.show()
\`\`\`

## Common mistakes

- **Assuming f′(a) = 0 means a minimum.** It could be a maximum or neither (x³ at 0). Check f″ or the shape.
- **Reading f″(a) = 0 as "not a minimum".** x⁴ has f″(0) = 0 and a minimum at 0. The test is simply inconclusive.
- **Assuming non-differentiable means non-convex.** ReLU and |x| are convex.
- **Expecting a global guarantee for neural networks.** Their losses are not convex; convergence to a good point is an empirical matter.

## Practice problems

1. Find the minimum of f(x) = 2x² − 8x + 3 and its value.
2. Classify the critical points of f(x) = x⁴ − 2x².
3. Find the least-squares weight w⋆ for xs = [1, 2] and ys = [3, 5].
4. Show that softplus, f(z) = log(1 + exp(z)), is convex.

## Solutions

1. f′(x) = 4x − 8 = 0 at x = 2, and f″ = 4 > 0, so it is the global minimum (f is convex). f(2) = 8 − 16 + 3 = −5.
2. f′(x) = 4x³ − 4x = 4x(x − 1)(x + 1), so x = −1, 0, 1. f″(x) = 12x² − 4: f″(±1) = 8 > 0 (minima, f = −1) and f″(0) = −4 < 0 (a local maximum, f = 0).
3. w⋆ = (1·3 + 2·5)/(1 + 4) = 13/5 = 2.6.
4. From Lesson 6, f′(z) = σ(z), so f″(z) = σ′(z) = σ(z)(1 − σ(z)). Both factors lie in (0, 1), so f″(z) > 0 for every z, and f is convex.`,
          keyTerms: [
            { term: "Critical point", definition: "A point where f′ = 0; a candidate for a minimum or maximum." },
            { term: "Second derivative", definition: "f″, the derivative of f′; it measures curvature." },
            { term: "Convex function", definition: "A function whose chords lie on or above its graph; equivalently f″ ≥ 0 when f is twice differentiable." },
            { term: "Global minimum", definition: "A point where f is at least as small as anywhere else in its domain." },
          ],
          exercise: {
            type: "classify",
            title: "Convex or not?",
            prompt: "Classify each function according to whether it is convex on its whole domain.",
            categories: ["Convex", "Not convex"],
            items: [
              { text: "f(x) = x²", category: "Convex" },
              { text: "f(x) = exp(x)", category: "Convex" },
              { text: "f(z) = ReLU(z) = max(0, z)", category: "Convex" },
              { text: "f(x) = −log x, for x > 0", category: "Convex" },
              { text: "f(z) = log(1 + exp(z))", category: "Convex" },
              { text: "f(x) = x³", category: "Not convex" },
              { text: "f(z) = σ(z), the sigmoid", category: "Not convex" },
              { text: "f(x) = x⁴ − 2x²", category: "Not convex" },
            ],
            explain: "x², exp and −log x have f″ > 0; ReLU is a maximum of two linear functions; softplus has f″ = σ(1 − σ) > 0. x³ has f″ = 6x < 0 for x < 0; the sigmoid curves down for z > 0; and x⁴ − 2x² has f″(0) = −4.",
          },
          check: [
            {
              type: "single",
              prompt: "At a critical point of f(x) = x³ − 3x, f″ = −6. What kind of point is it?",
              options: ["A local maximum", "A local minimum", "A global minimum", "An inflection point"],
              answer: 0,
              feedback: [
                "Correct: negative curvature means the graph bends down, so the point is a local maximum (x = −1).",
                "A minimum needs f″ > 0; here the graph curves down.",
                "Negative curvature rules out a minimum of any kind, and this function has no global minimum anyway.",
                "An inflection point is where curvature changes sign, typically where f″ = 0, not where f″ = −6.",
              ],
              explain: "The second derivative test: f′ = 0 and f″ < 0 give a local maximum.",
            },
            {
              type: "fill",
              prompt: "Find the least-squares weight w⋆ = Σ xᵢyᵢ / Σ xᵢ² for xs = [1, 2] and ys = [3, 5]. Give a decimal or a fraction: ____",
              accept: ["2.6", "13/5"],
              explain: "Σ xᵢyᵢ = 3 + 10 = 13 and Σ xᵢ² = 5, so w⋆ = 13/5 = 2.6.",
            },
          ],
          takeaways: [
            "Interior minima and maxima of differentiable functions are critical points, where f′ = 0.",
            "f″ > 0 at a critical point gives a local minimum; f″ = 0 is inconclusive.",
            "For a convex function every local minimum is global; one-weight least squares is convex with w⋆ = Σxᵢyᵢ / Σxᵢ².",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What is the derivative of (x² + 3)⁴?",
            options: ["8x(x² + 3)³", "4(x² + 3)³", "4(2x)³", "8x(x² + 3)⁴"],
            answer: 0,
            feedback: [
              "Correct: 4(x² + 3)³ from the outer power, times 2x from the inner function.",
              "This forgets the inner derivative 2x.",
              "This differentiates the inside and then raises it to the power, which is not the chain rule.",
              "The power drops by one: the outer derivative of u⁴ is 4u³.",
            ],
            explain: "Chain rule: 4(x² + 3)³ · 2x = 8x(x² + 3)³.",
          },
          {
            type: "fill",
            prompt: "Using σ′(z) = σ(z)(1 − σ(z)), and given σ(z) = 0.8 at some z, what is σ′(z)? Give a decimal: ____",
            accept: ["0.16", ".16", "4/25"],
            explain: "σ′ = 0.8 × (1 − 0.8) = 0.8 × 0.2 = 0.16.",
          },
          {
            type: "multi",
            prompt: "Which statements about f(x) = x⁴ − 2x² are true? Select all that apply.",
            options: [
              "f′(x) = 4x³ − 4x",
              "x = 0 is a local maximum",
              "f is convex on its whole domain",
              "The only minimum is at x = 1",
              "The second-derivative test is inconclusive at 0",
            ],
            answers: [0, 1],
            feedback: [
              "True: power rule on each term.",
              "True: f″(0) = −4 < 0.",
              "False: f″(0) = −4 < 0, so f curves down near 0.",
              "False: x = −1 is a minimum too, since f′(±1) = 0 and f″(±1) = 8 > 0.",
              "False: f″(x) = 12x² − 4, so f″(0) = −4, which is conclusive.",
            ],
            explain: "f′ = 4x(x − 1)(x + 1) and f″ = 12x² − 4: maxima where f″ < 0 (x = 0), minima where f″ > 0 (x = ±1); f is not convex.",
          },
          {
            type: "scenario",
            scenario: "A learner checks the product rule on f(x) = x · x by computing f′(x) = (x)′ · (x)′ = 1. A central-difference check at x = 3 returns 6.",
            prompt: "What went wrong?",
            options: [
              "The learner multiplied the derivatives instead of using f′g + fg′",
              "The central difference is unreliable for polynomials",
              "The power rule and product rule disagree for x²",
              "The learner should have used the quotient rule",
            ],
            answer: 0,
            feedback: [
              "Correct: f′g + fg′ = 1·x + x·1 = 2x, which is 6 at x = 3, matching the numerical check.",
              "Central differences are exact for quadratics, apart from rounding, so 6 is right.",
              "Both rules give 2x; they cannot disagree.",
              "There is no quotient here; the product rule applies.",
            ],
            explain: "(f·g)′ = f′g + fg′, not f′g′. For x·x this gives 2x.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This code should compute the derivative of the sigmoid. Click the line with the bug.",
            code: `import math

def sigmoid_prime(z):
    s = 1 / (1 + math.exp(-z))
    return s * (1 + s)`,
            answerLine: 5,
            fix: "    return s * (1 - s)",
            explain: "σ′(z) = σ(z)(1 − σ(z)). With (1 + s), σ′(0) would be 0.75 instead of 0.25.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the derivative of the squared error (w·x − y)² with respect to w.",
            code: `def grad(w, x, y):
    return 2 * (w * x - y) * ____`,
            accept: ["x"],
            explain: "The chain rule multiplies 2(w·x − y) by the derivative of the inner function w·x − y with respect to w, which is x.",
          },
          {
            type: "order",
            prompt: "Order the steps of the power-rule proof for xⁿ.",
            items: [
              "Expand (x + h)ⁿ with the binomial theorem",
              "Subtract xⁿ, leaving terms that each contain h",
              "Divide by h, leaving n·xⁿ⁻¹ plus terms with at least one h",
              "Let h → 0 so that only n·xⁿ⁻¹ remains",
            ],
            explain: "Binomial expansion, subtraction, division by h, then the limit.",
          },
          {
            type: "short",
            prompt: "Derive σ′(z) = σ(z)(1 − σ(z)) for σ(z) = 1/(1 + exp(−z)).",
            modelAnswer:
              "Write σ = (1 + exp(−z))⁻¹. By the chain rule σ′ = −(1 + exp(−z))⁻² · (−exp(−z)) = exp(−z)/(1 + exp(−z))². Split this as [1/(1 + exp(−z))]·[exp(−z)/(1 + exp(−z))]. The first factor is σ, and the second is (1 + exp(−z) − 1)/(1 + exp(−z)) = 1 − σ. So σ′ = σ(1 − σ).",
            keyPoints: [
              "Apply the chain rule to (1 + exp(−z))⁻¹, including the inner derivative −exp(−z)",
              "Obtain exp(−z)/(1 + exp(−z))²",
              "Factor into σ times exp(−z)/(1 + exp(−z)) and identify the second factor as 1 − σ",
            ],
          },
        ],
      },
    },
    {
      id: "multivariable-calculus",
      title: "Multivariable calculus",
      summary: "Partial derivatives, gradients and directional derivatives, the multivariable chain rule, and Jacobians and Hessians: the language of models with many parameters.",
      lessons: [
        {
          id: "partial-derivatives",
          title: "Partial derivatives",
          objectives: [
            "Compute partial derivatives by holding the other variables fixed",
            "Find the partial derivatives of a two-parameter loss",
            "Differentiate dot products and squared norms with respect to one component",
          ],
          body: `**Builds on:** Lessons 4 to 6 (single-variable rules) and vectors and dot products from [Linear Algebra for Computing and AI](#/course/linear-algebra-for-computing-and-ai).

Real models have many parameters. Even the simplest line, prediction = w·x + b, has two: a weight w and a bias b. The loss is then a function of both, L(w, b), and you need to know how it changes when you nudge each one. Partial derivatives answer that one variable at a time.

## Definition

For a function f(x, y), the **partial derivative with respect to x** is the ordinary derivative in x with y held constant:

\`\`\`text
∂f/∂x (x, y) = lim_{h→0} (f(x + h, y) − f(x, y)) / h
∂f/∂y (x, y) = lim_{h→0} (f(x, y + h) − f(x, y)) / h
\`\`\`

The curly ∂ signals "partial". In practice you treat every other variable as a number and use the rules you already know. For f(x, y) = x²y + 3y²:

- ∂f/∂x = 2xy (y is a constant multiplier; 3y² is a constant and vanishes).
- ∂f/∂y = x² + 6y (x² is a constant multiplier of y).

Geometrically, the graph of f is a surface. Fixing y slices it with a vertical plane; ∂f/∂x is the slope of that slice in the x-direction.

## A two-parameter loss

For one data point (x, y) and the model prediction = w·x + b, the squared error is L(w, b) = (w·x + b − y)². Write r = w·x + b − y for the **residual**. With the chain rule:

\`\`\`text
∂L/∂w = 2r · x        ∂L/∂b = 2r · 1 = 2r
\`\`\`

The inner function w·x + b − y has partial derivative x with respect to w and 1 with respect to b. Over n points with mean squared error, linearity averages these: ∂L/∂w = (2/n) Σᵢ rᵢxᵢ and ∂L/∂b = (2/n) Σᵢ rᵢ.

## Many variables and vectors

This course prints vectors in bold, such as **w**, to tell them apart from single numbers; the Linear Algebra course writes them as plain letters. Formula blocks and code cannot show bold, so there a vector is a plain letter here too.

With a weight vector **w** = (w₁, …, wₙ) and an input **x**, the weighted sum is the dot product **w** · **x** = w₁x₁ + … + wₙxₙ. Its partial derivative with respect to one weight wⱼ keeps only the one term that contains wⱼ:

\`\`\`text
∂(w · x)/∂wⱼ = xⱼ
\`\`\`

Similarly, the squared norm ‖**w**‖² = w₁² + … + wₙ², used in L2 regularisation, has ∂‖**w**‖²/∂wⱼ = 2wⱼ. Notation reminder: maths indexes components from 1, Python lists from 0, so wⱼ is \`w[j - 1]\` in code.

## Second partial derivatives

You can differentiate a partial derivative again. For f(x, y) = x²y + 3y²:

\`\`\`text
∂²f/∂x² = 2y     ∂²f/∂y² = 6     ∂²f/∂y∂x = ∂/∂y (2xy) = 2x     ∂²f/∂x∂y = ∂/∂x (x² + 6y) = 2x
\`\`\`

The two mixed partials agree. This is not a coincidence: **Schwarz's theorem** (also called Clairaut's) says the mixed partials are equal whenever they are continuous, which covers every smooth function in this course. Lesson 11 collects second partials into the Hessian matrix, which is symmetric for this reason.

## Worked example

A model prediction = w·x + b sees the data point (x, y) = (2, 5). Compute the loss and both partial derivatives at (w, b) = (1, 1).

1. Prediction: 1·2 + 1 = 3. Residual r = 3 − 5 = −2.
2. Loss: L = r² = 4.
3. ∂L/∂w = 2r·x = 2·(−2)·2 = −8.
4. ∂L/∂b = 2r = −4.
5. Interpretation: both partials are negative, so increasing either w or b a little lowers the loss. The prediction is too low, and raising w helps twice as fast as raising b because x = 2 multiplies w.
6. Check with numbers: L(1.001, 1) = (2.002 + 1 − 5)² = 1.998² = 3.992004, a drop of 0.007996, close to −8 × 0.001 = −0.008.

## In code

SymPy computes partial derivatives by naming the variable to differentiate:

\`\`\`python
import sympy as sp

x, y, w, b = sp.symbols("x y w b")
f = x**2 * y + 3 * y**2
print(sp.diff(f, x), "|", sp.diff(f, y))
print(sp.diff(f, x, y), "|", sp.diff(f, y, x))

L = (w * x + b - y)**2
print(sp.factor(sp.diff(L, w)), "|", sp.factor(sp.diff(L, b)))
print(sp.diff(L, w).subs({w: 1, b: 1, x: 2, y: 5}), sp.diff(L, b).subs({w: 1, b: 1, x: 2, y: 5}))
\`\`\`

\`\`\`text
2*x*y | x**2 + 6*y
2*x | 2*x
2*x*(b + w*x - y) | 2*(b + w*x - y)
-8 -4
\`\`\`

Central differences work one coordinate at a time: perturb one parameter, leave the rest alone.

\`\`\`python
def L(w, b, x=2.0, y=5.0):
    return (w * x + b - y) ** 2

h = 1e-6
dw = (L(1 + h, 1) - L(1 - h, 1)) / (2 * h)
db = (L(1, 1 + h) - L(1, 1 - h)) / (2 * h)
print(f"dL/dw ~ {dw:.6f}   dL/db ~ {db:.6f}")
\`\`\`

\`\`\`text
dL/dw ~ -8.000000   dL/db ~ -4.000000
\`\`\`

## Common mistakes

- **Forgetting which variables are constant.** In ∂/∂x of x²y, y is a constant factor, so the answer is 2xy, not 2x.
- **Treating the data as variables.** In ∂L/∂w the inputs and targets are fixed numbers.
- **Perturbing every parameter at once in a numerical check.** That estimates a directional derivative, not a partial. Move one coordinate at a time.
- **Mixing index conventions.** w₁ in the maths is \`w[0]\` in Python.

## Practice problems

1. Find ∂f/∂x and ∂f/∂y for f(x, y) = 3x²y − y³.
2. For prediction = w·x + b and the point (x, y) = (3, 4), find ∂L/∂w and ∂L/∂b of L = (w·x + b − y)² at (w, b) = (2, −1).
3. Verify that the mixed partials of f(x, y) = exp(xy) are equal.
4. Find ∂/∂wⱼ of (**w** · **x**)², where **x** is a fixed vector.

## Solutions

1. ∂f/∂x = 6xy and ∂f/∂y = 3x² − 3y².
2. The residual is r = 2·3 − 1 − 4 = 1, so ∂L/∂w = 2·1·3 = 6 and ∂L/∂b = 2·1 = 2.
3. ∂f/∂x = y·exp(xy). Then ∂/∂y of that is exp(xy) + xy·exp(xy) by the product rule. ∂f/∂y = x·exp(xy), and ∂/∂x of that is exp(xy) + xy·exp(xy). They are equal.
4. Outer u², inner u = **w** · **x** with ∂u/∂wⱼ = xⱼ, so the answer is 2(**w** · **x**)·xⱼ.`,
          keyTerms: [
            { term: "Partial derivative", definition: "∂f/∂x: the derivative of f in x with every other variable held constant." },
            { term: "Residual", definition: "r = prediction − target for one data point." },
            { term: "Mixed partial derivative", definition: "A second partial taken in two different variables, such as ∂²f/∂x∂y." },
            { term: "Schwarz's theorem", definition: "Mixed partials are equal when they are continuous: ∂²f/∂x∂y = ∂²f/∂y∂x." },
          ],
          exercise: {
            type: "match",
            title: "Match each function to its partial derivative",
            prompt: "Match each function to its partial derivative with respect to the variable named. Bold letters are vectors; x and y are fixed data.",
            pairs: [
              ["∂/∂x of x²y + 3y²", "2xy"],
              ["∂/∂y of x²y + 3y²", "x² + 6y"],
              ["∂/∂b of (w·x + b − y)²", "2(w·x + b − y)"],
              ["∂/∂wⱼ of **w** · **x**", "xⱼ"],
              ["∂/∂wⱼ of ‖**w**‖²", "2wⱼ"],
            ],
            explain: "Hold every other variable fixed and apply the single-variable rules. The dot product keeps only the term with wⱼ, and the squared norm differentiates wⱼ² to 2wⱼ.",
          },
          check: [
            {
              type: "single",
              prompt: "For f(x, y) = x²y + 3y², what is ∂f/∂y at (1, 2)?",
              options: ["13", "4", "12", "7"],
              answer: 0,
              feedback: [
                "Correct: ∂f/∂y = x² + 6y, which is 1 + 12 = 13 at (1, 2).",
                "That is ∂f/∂x = 2xy at (1, 2).",
                "This keeps only the 6y term and drops x².",
                "This is x² + 3y evaluated at (1, 2): the 3y² term was differentiated as 3y instead of 6y.",
              ],
              explain: "Treat x as a constant: ∂/∂y (x²y) = x² and ∂/∂y (3y²) = 6y. At (1, 2) that is 1 + 12 = 13.",
            },
            {
              type: "fill",
              prompt: "For prediction = w·x + b and one data point (x, y) = (2, 5), what is ∂L/∂w of L = (w·x + b − y)² at (w, b) = (1, 1)? Give a whole number, using - for a negative: ____",
              accept: ["-8", "−8", "-8.0"],
              explain: "The residual is 1·2 + 1 − 5 = −2, so ∂L/∂w = 2·(−2)·2 = −8.",
            },
          ],
          takeaways: [
            "A partial derivative differentiates in one variable with the others held fixed.",
            "For L = (w·x + b − y)², ∂L/∂w = 2r·x and ∂L/∂b = 2r, with residual r.",
            "∂(**w** · **x**)/∂wⱼ = xⱼ and ∂‖**w**‖²/∂wⱼ = 2wⱼ; mixed partials of smooth functions are equal.",
          ],
        },
        {
          id: "gradients-and-directional-derivatives",
          title: "Gradients and directional derivatives",
          objectives: [
            "Assemble the gradient vector and use it in the linear approximation",
            "Compute directional derivatives as ∇f · u",
            "Prove with Cauchy–Schwarz that −∇f is the direction of steepest descent",
          ],
          body: `**Builds on:** Lesson 8 (partial derivatives), Lesson 3 (tangent-line approximation), and dot products, norms and the Cauchy–Schwarz inequality from [Linear Algebra for Computing and AI](#/course/linear-algebra-for-computing-and-ai).

Partial derivatives describe change along the coordinate axes only. To move a model's parameters you need to know how the loss changes in every direction, and which direction lowers it fastest. Both answers come from one vector.

## The gradient

For f: ℝⁿ → ℝ, the **gradient** at **x** collects all the partial derivatives into a column vector:

\`\`\`text
∇f(x) = (∂f/∂x₁, ∂f/∂x₂, …, ∂f/∂xₙ)
\`\`\`

For f(x, y) = x² + 3y², ∇f = (2x, 6y), and at (1, 1) it is (2, 6). The gradient of a loss L(**w**) has the same shape as **w**: one entry per parameter.

## The linear approximation

The single-variable tangent line f(a + h) ≈ f(a) + f′(a)h becomes, for a small step **h** in ℝⁿ,

\`\`\`text
f(x + h) ≈ f(x) + ∇f(x) · h
\`\`\`

In several variables this is the definition of differentiability: the error in the approximation shrinks faster than ‖**h**‖. Each partial contributes its slope times the step in its own coordinate, and the dot product adds them up.

## Directional derivatives

Pick a **unit** vector **u** (‖**u**‖ = 1). The rate of change of f at **x** in direction **u** is the **directional derivative**

\`\`\`text
D_u f(x) = lim_{t→0} (f(x + t·u) − f(x)) / t = ∇f(x) · u
\`\`\`

The second equality follows from the linear approximation with **h** = t·**u**: the change is about t·(∇f · **u**), and dividing by t leaves ∇f · **u**. The partial derivatives are the special cases **u** = (1, 0, …, 0) and so on. **u** must have length 1; otherwise the result is scaled by its length.

## Steepest ascent and descent

Which unit direction increases f fastest? By the Cauchy–Schwarz inequality,

\`\`\`text
∇f · u ≤ ‖∇f‖ · ‖u‖ = ‖∇f‖
\`\`\`

with equality exactly when **u** points the same way as ∇f, that is **u** = ∇f/‖∇f‖ (assuming ∇f ≠ **0**). So:

- The gradient points in the direction of **steepest ascent**, and its length ‖∇f‖ is the steepest rate.
- −∇f points in the direction of **steepest descent**, with rate −‖∇f‖.
- Any direction with ∇f · **u** = 0 is perpendicular to the gradient and gives zero rate: it runs along a **level set** (contour) of f. So the gradient is perpendicular to the contours.

This is the whole justification for gradient descent: moving **w** a small step along −∇L(**w**) reduces L faster than any other step of the same length.

## Worked example

Let f(x, y) = x² + 3y² at the point (1, 1).

1. ∇f = (2x, 6y) = (2, 6).
2. Direction (3, 4) normalised: ‖(3, 4)‖ = 5, so **u** = (3/5, 4/5) = (0.6, 0.8).
3. D_u f = (2, 6) · (0.6, 0.8) = 1.2 + 4.8 = 6.
4. Steepest rate: ‖∇f‖ = √(4 + 36) = √40 ≈ 6.325, slightly more than 6, as Cauchy–Schwarz promises.
5. Steepest descent direction: −(2, 6)/√40 ≈ (−0.316, −0.949).
6. Contour direction: (6, −2)/√40 is perpendicular to (2, 6), and the directional derivative along it is (12 − 12)/√40 = 0.

## In code

A numerical gradient perturbs each coordinate in turn:

\`\`\`python
import numpy as np

def f(v):
    return v[0]**2 + 3 * v[1]**2

def numerical_gradient(f, v, h=1e-6):
    g = np.zeros_like(v)
    for i in range(len(v)):
        e = np.zeros_like(v)
        e[i] = h
        g[i] = (f(v + e) - f(v - e)) / (2 * h)
    return g

p = np.array([1.0, 1.0])
print(np.round(numerical_gradient(f, p), 6), np.linalg.norm([2, 6]).round(4))
\`\`\`

\`\`\`text
[2. 6.] 6.3246
\`\`\`

This table sweeps unit directions around a circle and draws the directional derivative as a bar. Positive rates use \`+\`, negative ones \`-\`. The largest rate appears near 72°, the angle of (2, 6), and the most negative near 252°, opposite it:

\`\`\`python
import math

grad = (2.0, 6.0)
for deg in range(0, 360, 36):
    u = (math.cos(math.radians(deg)), math.sin(math.radians(deg)))
    d = grad[0] * u[0] + grad[1] * u[1]
    bar = ("+" if d >= 0 else "-") * round(abs(d) * 3)
    print(f"{deg:>3} deg  D_u f = {d:6.3f}  {bar}")
\`\`\`

\`\`\`text
  0 deg  D_u f =  2.000  ++++++
 36 deg  D_u f =  5.145  +++++++++++++++
 72 deg  D_u f =  6.324  +++++++++++++++++++
108 deg  D_u f =  5.088  +++++++++++++++
144 deg  D_u f =  1.909  ++++++
180 deg  D_u f = -2.000  ------
216 deg  D_u f = -5.145  ---------------
252 deg  D_u f = -6.324  -------------------
288 deg  D_u f = -5.088  ---------------
324 deg  D_u f = -1.909  ------
\`\`\`

To see contours and the gradient, run this locally. It draws ellipses around the origin (the level sets of x² + 3y²) and an arrow at (1, 1) pointing outwards, perpendicular to the ellipse through that point.

\`\`\`python
import numpy as np
import matplotlib.pyplot as plt

X, Y = np.meshgrid(np.linspace(-2, 2, 200), np.linspace(-2, 2, 200))
plt.contour(X, Y, X**2 + 3 * Y**2, levels=[1, 2, 4, 6, 8])
plt.quiver(1, 1, 2, 6, angles="xy", scale_units="xy", scale=10)
plt.gca().set_aspect("equal")
plt.show()
\`\`\`

## Common mistakes

- **Using a direction that is not a unit vector.** D_u f = ∇f · **u** only for ‖**u**‖ = 1. Normalise first.
- **Thinking the gradient points at the minimum.** It points uphill, towards higher values. Even −∇f, the steepest descent direction, can aim far from the minimum when the contours are elongated. Lesson 12 shows the zig-zag this causes.
- **Stepping along +∇L.** That climbs. Gradient descent subtracts the gradient.
- **Forgetting the gradient's shape.** ∇L has one entry per parameter, matching **w**.

## Practice problems

1. Find ∇f at (1, 2) for f(x, y) = x²y + y.
2. Find the directional derivative of f(x, y) = x² + 3y² at (1, 1) in the direction of (1, 1).
3. For f(x, y) = x² + 3y² at (2, −1), give the direction of steepest descent as a unit vector and the steepest rate of increase.
4. Show that the gradient of L(**w**) = (**w** · **x** − y)² is 2(**w** · **x** − y)**x**.

## Solutions

1. ∂f/∂x = 2xy = 4 and ∂f/∂y = x² + 1 = 2, so ∇f = (4, 2).
2. **u** = (1, 1)/√2, so D_u f = (2 + 6)/√2 = 8/√2 = 4√2 ≈ 5.657.
3. ∇f = (4, −6) with ‖∇f‖ = √52 ≈ 7.211. Steepest descent is −(4, −6)/√52 = (−4, 6)/√52 ≈ (−0.555, 0.832), and the steepest rate of increase is √52 ≈ 7.211.
4. By Lesson 8, the j-th partial is 2(**w** · **x** − y)·xⱼ. Stacking these for j = 1, …, n gives the vector 2(**w** · **x** − y)**x**.`,
          keyTerms: [
            { term: "Gradient", definition: "∇f = (∂f/∂x₁, …, ∂f/∂xₙ), the vector of partial derivatives." },
            { term: "Directional derivative", definition: "D_u f = ∇f · u, the rate of change of f in the unit direction u." },
            { term: "Steepest descent", definition: "The direction −∇f/‖∇f‖, in which f decreases fastest." },
            { term: "Level set", definition: "The set of points where f takes one fixed value; the gradient is perpendicular to it." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Numerical gradient and directional derivative",
            prompt: `Using plain lists (no NumPy), write:

- \`numerical_gradient(f, v, h=1e-5)\`: returns a list whose i-th entry is the central difference of f in coordinate i, with every other coordinate unchanged. \`f\` takes a list and returns a number.
- \`directional_derivative(f, v, u)\`: normalises u to length 1, then returns the dot product of the numerical gradient with it.

For f(x, y) = x² + 3y² at (1, 1), the gradient is about [2, 6] and the directional derivative along (3, 4) is about 6.`,
            starter: `import math


def numerical_gradient(f, v, h=1e-5):
    # perturb one coordinate at a time
    return [0.0 for _ in v]


def directional_derivative(f, v, u):
    # normalise u, then dot with the gradient
    return 0.0
`,
            solution: `import math


def numerical_gradient(f, v, h=1e-5):
    grad = []
    for i in range(len(v)):
        plus = list(v)
        minus = list(v)
        plus[i] += h
        minus[i] -= h
        grad.append((f(plus) - f(minus)) / (2 * h))
    return grad


def directional_derivative(f, v, u):
    length = math.sqrt(sum(c * c for c in u))
    unit = [c / length for c in u]
    g = numerical_gradient(f, v)
    return sum(gi * ui for gi, ui in zip(g, unit))
`,
            tests: [
              { name: "gradient of x^2 + 3y^2 at (1, 1)", check: "all(abs(gi - ti) < 1e-6 for gi, ti in zip(numerical_gradient(lambda p: p[0]**2 + 3 * p[1]**2, [1.0, 1.0]), [2.0, 6.0]))" },
              { name: "gradient in three variables", check: "all(abs(gi - ti) < 1e-6 for gi, ti in zip(numerical_gradient(lambda p: p[0] * p[1] + p[2]**3, [2.0, 3.0, 1.0]), [3.0, 2.0, 3.0]))" },
              { name: "directional derivative along (3, 4) is 6", check: "abs(directional_derivative(lambda p: p[0]**2 + 3 * p[1]**2, [1.0, 1.0], [3, 4]) - 6) < 1e-6" },
              { name: "input list is not modified", check: "(lambda v: (numerical_gradient(lambda p: p[0]**2, v), v)[1] == [1.5])([1.5])" },
            ],
            hints: [
              "Copy the list with list(v) before changing one coordinate, or you will change the caller's list.",
              "Divide each component of u by math.sqrt(sum of squares).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "For f(x, y) = x² + 3y² at (1, 1), what is the directional derivative in the direction of (1, 1)?",
              options: ["8/√2 ≈ 5.657", "8", "√40 ≈ 6.325", "4"],
              answer: 0,
              feedback: [
                "Correct: ∇f = (2, 6) and u = (1, 1)/√2, so the rate is 8/√2.",
                "This dots the gradient with (1, 1) without normalising it to a unit vector.",
                "This is ‖∇f‖, the steepest rate, which is only reached along the gradient direction.",
                "This averages the two partials instead of taking a dot product with a unit vector.",
              ],
              explain: "D_u f = ∇f · u with u = (1/√2, 1/√2): (2 + 6)/√2 = 4√2 ≈ 5.657.",
            },
            {
              type: "multi",
              prompt: "Which statements about the gradient ∇f at a point where ∇f ≠ 0 are true? Select all that apply.",
              options: [
                "It points in the direction of steepest increase of f",
                "It is perpendicular to the level set of f through the point",
                "Its length is the largest directional derivative at the point",
                "It points directly at the minimum of f",
                "It has one entry for each input variable of f",
              ],
              answers: [0, 1, 2, 4],
              feedback: [
                "True: by Cauchy–Schwarz, ∇f · u is largest when u is parallel to ∇f.",
                "True: moving along the level set gives zero rate, so that direction is perpendicular to ∇f.",
                "True: the maximum of ∇f · u over unit vectors is ‖∇f‖.",
                "False: ∇f points uphill, towards higher values. Even −∇f, the steepest descent direction, need not aim at the minimum when the contours are elongated.",
                "True: it collects the partial derivatives, one per input.",
              ],
              explain: "Steepest ascent direction, length equal to the steepest rate, perpendicular to contours; it is a vector with one entry per input. It points uphill, not at the minimum.",
            },
          ],
          takeaways: [
            "The gradient collects the partial derivatives; f(x + h) ≈ f(x) + ∇f · h.",
            "The directional derivative along a unit vector u is ∇f · u.",
            "By Cauchy–Schwarz, ∇f is the steepest-ascent direction and −∇f the steepest-descent direction.",
          ],
        },
        {
          id: "multivariable-chain-rule",
          title: "The multivariable chain rule",
          objectives: [
            "Apply the chain rule when a quantity depends on several intermediate variables",
            "Distinguish a partial derivative from a total derivative",
            "Compute the gradient of a sigmoid neuron's loss by summing over paths",
          ],
          body: `**Builds on:** Lesson 5 (the chain rule), Lesson 9 (gradients and the linear approximation) and Lesson 6 (σ′ = σ(1 − σ)).

In a network, one weight affects the loss through a chain of intermediate values, and one intermediate value can feed into several later ones. The multivariable chain rule handles both situations, and it is the exact rule that backpropagation applies.

## Along a path

Suppose z = f(x, y), where x = x(t) and y = y(t) both depend on t. Then

\`\`\`text
dz/dt = ∂f/∂x · dx/dt + ∂f/∂y · dy/dt
\`\`\`

**Why.** A small change dt moves x by about x′(t)dt and y by about y′(t)dt. By the linear approximation of Lesson 9, f changes by about ∂f/∂x·(x′dt) + ∂f/∂y·(y′dt). Divide by dt. In vector form, dz/dt = ∇f · **r**′(t), where **r**(t) = (x(t), y(t)).

The rule reads: **for each route from t to z, multiply the derivatives along the route; then add the routes.** Here there are two routes, one through x and one through y.

## The general rule

If z depends on intermediate variables u₁, …, uₘ, each of which depends on x₁, …, xₙ, then

\`\`\`text
∂z/∂xⱼ = Σᵢ₌₁ᵐ (∂z/∂uᵢ) · (∂uᵢ/∂xⱼ)
\`\`\`

The sum runs over every intermediate variable through which xⱼ reaches z. In Lesson 11 this sum becomes a matrix product of Jacobians.

## Partial versus total derivative

When variables depend on each other, "the derivative with respect to x" can mean two things. Take f(x, y) = x·y with y = x².

- The **partial derivative** ∂f/∂x = y treats y as an independent variable held fixed.
- The **total derivative** df/dx accounts for y changing too: df/dx = ∂f/∂x + ∂f/∂y · dy/dx = y + x·2x = x² + 2x² = 3x².

The total derivative is right: substituting first gives f = x³, whose derivative is 3x². Using only the partial gives x², which misses the route through y. In a computational graph, forgetting a route is exactly this mistake.

## A sigmoid neuron

A neuron with two inputs, a sigmoid and squared error:

\`\`\`text
z = w₁x₁ + w₂x₂ + b
a = σ(z)
L = (a − y)²
\`\`\`

Each weight reaches L through one route, w₁ → z → a → L:

\`\`\`text
∂L/∂w₁ = (∂L/∂a) · (∂a/∂z) · (∂z/∂w₁) = 2(a − y) · a(1 − a) · x₁
\`\`\`

and likewise ∂L/∂w₂ = 2(a − y)·a(1 − a)·x₂ and ∂L/∂b = 2(a − y)·a(1 − a). The first two factors are shared. Call δ = ∂L/∂z = 2(a − y)·a(1 − a). Then every parameter's gradient is δ times its local factor. Computing δ once and reusing it is the saving that backpropagation scales up.

## Worked example

Take **x** = (1, 2), **w** = (0.5, −0.25), b = 0.1 and target y = 1.

1. Forward: z = 0.5·1 + (−0.25)·2 + 0.1 = 0.1.
2. a = σ(0.1) ≈ 0.524979.
3. ∂L/∂a = 2(a − 1) ≈ −0.950042.
4. ∂a/∂z = a(1 − a) ≈ 0.249376.
5. δ = ∂L/∂z ≈ −0.950042 × 0.249376 ≈ −0.236918.
6. ∂L/∂w₁ = δ·x₁ ≈ −0.236918, ∂L/∂w₂ = δ·x₂ ≈ −0.473835, ∂L/∂b = δ ≈ −0.236918.

All three are negative, so increasing each parameter raises z, pushes a towards the target 1 and lowers the loss.

## In code

SymPy confirms the total derivative, and central differences confirm the neuron's gradient:

\`\`\`python
import sympy as sp

x = sp.symbols("x")
y = x**2
f = x * y
print(sp.diff(f, x))

X, Y = sp.symbols("X Y")
F = X * Y
total = sp.diff(F, X) + sp.diff(F, Y) * sp.diff(x**2, x)
print(sp.simplify(total.subs({X: x, Y: x**2})))
\`\`\`

\`\`\`text
3*x**2
3*x**2
\`\`\`

\`\`\`python
import math

def loss(w1, w2, b, x1=1.0, x2=2.0, y=1.0):
    a = 1 / (1 + math.exp(-(w1 * x1 + w2 * x2 + b)))
    return (a - y) ** 2

w1, w2, b = 0.5, -0.25, 0.1
a = 1 / (1 + math.exp(-(w1 * 1 + w2 * 2 + b)))
delta = 2 * (a - 1) * a * (1 - a)
h = 1e-6
numeric = [
    (loss(w1 + h, w2, b) - loss(w1 - h, w2, b)) / (2 * h),
    (loss(w1, w2 + h, b) - loss(w1, w2 - h, b)) / (2 * h),
    (loss(w1, w2, b + h) - loss(w1, w2, b - h)) / (2 * h),
]
print("chain rule:", [round(v, 6) for v in (delta * 1, delta * 2, delta)])
print("central   :", [round(v, 6) for v in numeric])
\`\`\`

\`\`\`text
chain rule: [-0.236918, -0.473835, -0.236918]
central   : [-0.236918, -0.473835, -0.236918]
\`\`\`

## Common mistakes

- **Dropping a route.** If a variable reaches the output along two paths, both contributions must be added.
- **Using a partial derivative where a total derivative is needed.** If y depends on x, ∂f/∂x alone misses the change through y.
- **Multiplying routes instead of adding them.** Multiply along a route; add across routes.
- **Recomputing shared factors.** δ = ∂L/∂z is common to every parameter of the neuron. Compute it once.

## Practice problems

1. Let z = x²y with x = t² and y = 3t. Find dz/dt with the chain rule and check by substituting first.
2. For f(x, y) = x + y² with y = 3x, find the partial ∂f/∂x and the total df/dx.
3. Let u = x + y, v = x·y and z = u·v. Find ∂z/∂x by summing over the routes through u and v, and check by expanding.
4. For the worked-example neuron, the target changes to y = 0. Find δ = ∂L/∂z to 6 decimal places.

## Solutions

1. ∂z/∂x = 2xy and ∂z/∂y = x². So dz/dt = 2xy·2t + x²·3 = 2t²·3t·2t + 3t⁴ = 12t⁴ + 3t⁴ = 15t⁴. Substituting: z = t⁴·3t = 3t⁵, so dz/dt = 15t⁴.
2. ∂f/∂x = 1. Total: df/dx = 1 + 2y·3 = 1 + 6y = 1 + 18x.
3. Route through u: ∂z/∂u·∂u/∂x = v·1 = xy. Route through v: ∂z/∂v·∂v/∂x = u·y = (x + y)y. Sum: xy + xy + y² = 2xy + y². Expanding z = (x + y)xy = x²y + xy² gives ∂z/∂x = 2xy + y².
4. a ≈ 0.524979 as before, so δ = 2(a − 0)·a(1 − a) ≈ 2 × 0.524979 × 0.249376 ≈ 0.261834.`,
          keyTerms: [
            { term: "Multivariable chain rule", definition: "∂z/∂xⱼ = Σᵢ (∂z/∂uᵢ)(∂uᵢ/∂xⱼ): multiply along each route and add over routes." },
            { term: "Total derivative", definition: "The derivative that accounts for every route of dependence, including through other variables." },
            { term: "Delta (δ)", definition: "∂L/∂z for a neuron's pre-activation z; each parameter's gradient is δ times a local factor." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Gradient of a sigmoid neuron",
            prompt: `A neuron computes z = w1·x1 + w2·x2 + b, a = σ(z) and loss L = (a − y)². Write \`neuron_grads(w1, w2, b, x1, x2, y)\` that returns the tuple \`(L, dw1, dw2, db)\` using the chain rule: δ = 2(a − y)·a(1 − a), then dw1 = δ·x1, dw2 = δ·x2, db = δ. Use \`math.exp\`.

For the worked example, \`neuron_grads(0.5, -0.25, 0.1, 1, 2, 1)\` returns about \`(0.225645, -0.236918, -0.473835, -0.236918)\`.`,
            starter: `import math


def neuron_grads(w1, w2, b, x1, x2, y):
    z = w1 * x1 + w2 * x2 + b
    a = 1 / (1 + math.exp(-z))
    L = (a - y) ** 2
    # chain rule: compute delta = dL/dz, then each gradient
    return (L, 0.0, 0.0, 0.0)
`,
            solution: `import math


def neuron_grads(w1, w2, b, x1, x2, y):
    z = w1 * x1 + w2 * x2 + b
    a = 1 / (1 + math.exp(-z))
    L = (a - y) ** 2
    delta = 2 * (a - y) * a * (1 - a)
    return (L, delta * x1, delta * x2, delta)
`,
            tests: [
              { name: "worked example values", check: "all(abs(u - v) < 1e-6 for u, v in zip(neuron_grads(0.5, -0.25, 0.1, 1, 2, 1), (0.225645, -0.236918, -0.473835, -0.236918)))" },
              { name: "dw1 matches a central difference", check: "abs(neuron_grads(0.3, 0.7, -0.2, 1.5, -0.5, 0)[1] - (neuron_grads(0.3 + 1e-6, 0.7, -0.2, 1.5, -0.5, 0)[0] - neuron_grads(0.3 - 1e-6, 0.7, -0.2, 1.5, -0.5, 0)[0]) / 2e-6) < 1e-8" },
              { name: "dw2 matches a central difference", check: "abs(neuron_grads(0.3, 0.7, -0.2, 1.5, -0.5, 0)[2] - (neuron_grads(0.3, 0.7 + 1e-6, -0.2, 1.5, -0.5, 0)[0] - neuron_grads(0.3, 0.7 - 1e-6, -0.2, 1.5, -0.5, 0)[0]) / 2e-6) < 1e-8" },
              { name: "db matches a central difference", check: "abs(neuron_grads(0.3, 0.7, -0.2, 1.5, -0.5, 0)[3] - (neuron_grads(0.3, 0.7, -0.2 + 1e-6, 1.5, -0.5, 0)[0] - neuron_grads(0.3, 0.7, -0.2 - 1e-6, 1.5, -0.5, 0)[0]) / 2e-6) < 1e-8" },
            ],
            hints: [
              "δ is shared: compute it once from a and y.",
              "∂z/∂w1 = x1, ∂z/∂w2 = x2 and ∂z/∂b = 1.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "f(x, y) = x·y, and y is not independent: y = x². A colleague reports df/dx = y = x² and uses it in an optimiser. Substituting first gives f = x³.",
              prompt: "What has the colleague computed, and what is the correct derivative?",
              options: [
                "The partial ∂f/∂x; the total derivative is 3x²",
                "The total derivative; the partial is 3x²",
                "The correct derivative, x², by Schwarz's theorem",
                "The partial ∂f/∂y; the total derivative is 2x",
              ],
              answer: 0,
              feedback: [
                "Correct: ∂f/∂x = y ignores the route through y. Adding ∂f/∂y·dy/dx = x·2x gives 3x².",
                "The roles are swapped: holding y fixed is the partial derivative, and 3x² is the total.",
                "Schwarz's theorem is about mixed second partials, not about dependent variables. x² is wrong here.",
                "∂f/∂y = x, not x², and the total derivative of x³ is 3x², not 2x.",
              ],
              explain: "df/dx = ∂f/∂x + ∂f/∂y · dy/dx = y + x·2x = 3x², which matches differentiating x³.",
            },
            {
              type: "single",
              prompt: "Let u = x + y, v = x·y and z = u·v. What is ∂z/∂x?",
              options: ["2xy + y²", "xy", "y(x + y)", "x² + 2xy"],
              answer: 0,
              feedback: [
                "Correct: v·1 + u·y = xy + (x + y)y = 2xy + y².",
                "This is only the route through u.",
                "This is only the route through v.",
                "This is ∂z/∂y, not ∂z/∂x.",
              ],
              explain: "Sum both routes: ∂z/∂u·∂u/∂x + ∂z/∂v·∂v/∂x = v + u·y = 2xy + y².",
            },
          ],
          takeaways: [
            "Multiply derivatives along each route from input to output, then add over routes.",
            "A total derivative includes routes through dependent variables; a partial holds them fixed.",
            "For a neuron, δ = ∂L/∂z is computed once and each parameter's gradient is δ times its local factor.",
          ],
        },
        {
          id: "jacobians-and-hessians",
          title: "Jacobians and Hessians",
          objectives: [
            "Build the Jacobian of a vector-valued function and use it in the chain rule as a matrix product",
            "Derive the Jacobians of a linear layer, an elementwise activation and softmax",
            "Compute Hessians, use the second-order approximation, and test convexity with eigenvalues",
          ],
          body: `**Builds on:** Lessons 8 to 10, and matrix products, transposes and eigenvalues from [Linear Algebra for Computing and AI](#/course/linear-algebra-for-computing-and-ai).

A layer of a network takes a vector and returns a vector. Its derivative is therefore not a single number or a gradient but a matrix: the **Jacobian**. The second derivative of a scalar loss is also a matrix: the **Hessian**. Together they let you write the chain rule and the curvature of a model in the language of linear algebra.

## The Jacobian

For **f**: ℝⁿ → ℝᵐ with components f₁, …, fₘ, the Jacobian at **x** is the m × n matrix

\`\`\`text
J = [ ∂fᵢ/∂xⱼ ]     row i: the gradient of fᵢ (transposed)
                    column j: how every output responds to xⱼ
\`\`\`

It gives the linear approximation **f**(**x** + **h**) ≈ **f**(**x**) + J**h**. For a scalar function (m = 1), J is a 1 × n row and ∇f = Jᵀ.

Three Jacobians appear in every network:

- **Linear layer** **f**(**x**) = A**x** + **b**: since fᵢ = Σⱼ aᵢⱼxⱼ + bᵢ, ∂fᵢ/∂xⱼ = aᵢⱼ, so J = A.
- **Elementwise activation**, aᵢ = σ(zᵢ): aᵢ depends only on zᵢ, so J is diagonal, J = diag(σ′(z₁), …, σ′(zₖ)).
- **Softmax**, pᵢ = exp(zᵢ)/S with S = Σₖ exp(zₖ). For i = j the quotient rule gives (exp(zᵢ)S − exp(zᵢ)²)/S² = pᵢ − pᵢ²; for i ≠ j it gives −exp(zᵢ)exp(zⱼ)/S² = −pᵢpⱼ. In one formula:

\`\`\`text
∂pᵢ/∂zⱼ = pᵢ(δᵢⱼ − pⱼ)      J = diag(p) − p pᵀ
\`\`\`

where δᵢⱼ is 1 if i = j and 0 otherwise. Lesson 14 combines this with cross-entropy.

## The chain rule as a matrix product

If **g**: ℝᵐ → ℝᵏ and **f**: ℝⁿ → ℝᵐ, then

\`\`\`text
J_{g∘f}(x) = J_g(f(x)) · J_f(x)        (k × m) · (m × n) = (k × n)
\`\`\`

Entry (i, j) of the product is Σₗ (∂gᵢ/∂uₗ)(∂uₗ/∂xⱼ), which is exactly the sum over routes from Lesson 10. Matrix multiplication *is* the multivariable chain rule. The shapes must line up, which makes them a useful check on any derivation.

## The Hessian

For a scalar f: ℝⁿ → ℝ, the **Hessian** is the n × n matrix of second partials, Hᵢⱼ = ∂²f/∂xᵢ∂xⱼ. By Schwarz's theorem it is symmetric. It gives the second-order approximation

\`\`\`text
f(x + h) ≈ f(x) + ∇f(x) · h + ½ hᵀ H h
\`\`\`

For a quadratic f(**x**) = ½**x**ᵀA**x** − **b**ᵀ**x** with A symmetric, the gradient is A**x** − **b** and the Hessian is A, the same at every point.

The Hessian generalises f″. A symmetric matrix with every eigenvalue ≥ 0 is **positive semidefinite**, meaning **h**ᵀH**h** ≥ 0 for every **h**. If the Hessian is positive semidefinite everywhere, f is convex. At a critical point, all eigenvalues > 0 means a local minimum, all < 0 a local maximum, and mixed signs a **saddle point**. The largest eigenvalue is the steepest curvature, which Lesson 12 shows controls the largest safe learning rate.

## Worked example

Let **f**(x, y) = (x²y, x + 3y), and g(x, y) = x²y + y³.

1. Jacobian of **f**: row 1 is (∂(x²y)/∂x, ∂(x²y)/∂y) = (2xy, x²); row 2 is (1, 3).
2. At (1, 2): J = [[4, 1], [1, 3]].
3. Check the linear approximation with **h** = (0.01, 0): J**h** = (0.04, 0.01), and **f**(1.01, 2) − **f**(1, 2) = (2.0402 − 2, 7.01 − 7) = (0.0402, 0.01). They agree to first order.
4. Hessian of g: ∂²g/∂x² = 2y, ∂²g/∂x∂y = 2x, ∂²g/∂y² = 6y, so H = [[2y, 2x], [2x, 6y]].
5. At (1, 1): H = [[2, 2], [2, 6]]. Its eigenvalues solve λ² − 8λ + 8 = 0, giving λ = 4 ± 2√2 ≈ 6.83 and 1.17, both positive, so g curves upwards in every direction near (1, 1).

## In code

SymPy builds Jacobians and Hessians directly:

\`\`\`python
import sympy as sp

x, y = sp.symbols("x y")
F = sp.Matrix([x**2 * y, x + 3 * y])
J = F.jacobian([x, y])
print(J, J.subs({x: 1, y: 2}))
H = sp.hessian(x**2 * y + y**3, (x, y))
print(H, H.subs({x: 1, y: 1}).eigenvals())
\`\`\`

\`\`\`text
Matrix([[2*x*y, x**2], [1, 3]]) Matrix([[4, 1], [1, 3]])
Matrix([[2*y, 2*x], [2*x, 6*y]]) {4 - 2*sqrt(2): 1, 2*sqrt(2) + 4: 1}
\`\`\`

The softmax Jacobian formula, checked against central differences with NumPy:

\`\`\`python
import numpy as np

def softmax(z):
    e = np.exp(z - z.max())
    return e / e.sum()

z = np.array([2.0, 1.0, 0.1])
p = softmax(z)
J_formula = np.diag(p) - np.outer(p, p)
h = 1e-6
J_numeric = np.column_stack([(softmax(z + h * e) - softmax(z - h * e)) / (2 * h) for e in np.eye(3)])
print(np.round(J_formula, 4))
print(f"max difference: {np.abs(J_formula - J_numeric).max():.1e}")
print(f"column sums: {np.round(J_formula.sum(axis=0), 12)}")
\`\`\`

\`\`\`text
[[ 0.2247 -0.1598 -0.065 ]
 [-0.1598  0.1837 -0.0239]
 [-0.065  -0.0239  0.0889]]
max difference: 7.9e-11
column sums: [0. 0. 0.]
\`\`\`

The columns sum to zero because the probabilities always add to 1: raising one logit takes probability from the others.

## Common mistakes

- **Transposing the Jacobian.** Rows index outputs and columns index inputs: an m × n Jacobian for ℝⁿ → ℝᵐ.
- **Multiplying Jacobians in the wrong order.** The outer function's Jacobian goes on the left. The shapes (k × m)(m × n) tell you the order.
- **Treating softmax like an elementwise function.** Each pᵢ depends on every zⱼ through the sum S, so the Jacobian has off-diagonal entries −pᵢpⱼ.
- **Assuming a zero gradient means a minimum.** Mixed-sign Hessian eigenvalues mean a saddle point.

## Practice problems

1. Find the Jacobian of **f**(x, y) = (xy, x − y, y²) and state its shape.
2. A layer computes **f**(**x**) = W**x** + **b** with W of size 4 × 3. What is its Jacobian, and what shape is it?
3. Find the Hessian of f(x, y) = x² + xy + 2y² and decide whether f is convex.
4. Let g(**u**) = ‖**u**‖² and **u** = A**x**. Use the matrix chain rule to show ∇ₓ g = 2AᵀA**x**.

## Solutions

1. Rows (y, x), (1, −1) and (0, 2y). Three outputs and two inputs give a 3 × 2 matrix.
2. J = W, a 4 × 3 matrix, the same at every **x**.
3. H = [[2, 1], [1, 4]], constant. Its eigenvalues solve λ² − 6λ + 7 = 0, so λ = 3 ± √2 ≈ 4.41 and 1.59. Both are positive, so H is positive definite everywhere and f is convex.
4. The Jacobian of g is the row 2**u**ᵀ, and the Jacobian of **u** = A**x** is A. The product is 2**u**ᵀA = 2(A**x**)ᵀA. Transposing to get the gradient: ∇ₓ g = 2Aᵀ A**x**.`,
          keyTerms: [
            { term: "Jacobian", definition: "For f: ℝⁿ → ℝᵐ, the m × n matrix of partials ∂fᵢ/∂xⱼ." },
            { term: "Hessian", definition: "The symmetric n × n matrix of second partials of a scalar function." },
            { term: "Positive semidefinite", definition: "A symmetric matrix H with hᵀHh ≥ 0 for every h; equivalently, all eigenvalues ≥ 0." },
            { term: "Saddle point", definition: "A critical point where the function curves up in some directions and down in others." },
          ],
          exercise: {
            type: "match",
            title: "Match each map to its derivative",
            prompt: "Match each function to its Jacobian or Hessian.",
            pairs: [
              ["Jacobian of f(x) = Ax + b, with A of size 3 × 4", "The 3 × 4 matrix A"],
              ["Jacobian of an elementwise sigmoid on ℝⁿ", "An n × n diagonal matrix with entries σ′(zᵢ)"],
              ["Jacobian of softmax on ℝᵏ", "diag(p) − p pᵀ, a k × k matrix"],
              ["Jacobian of a scalar loss of n weights", "A 1 × n row: the transposed gradient"],
              ["Hessian of ½xᵀAx − bᵀx, with A symmetric", "The matrix A at every point"],
            ],
            explain: "A linear map's Jacobian is its matrix; elementwise maps give diagonal Jacobians; softmax couples every output to every input; a scalar function's Jacobian is a row; a quadratic's Hessian is constant.",
          },
          check: [
            {
              type: "single",
              prompt: "f maps ℝ⁵ to ℝ² and g maps ℝ² to ℝ³. What is the shape of the Jacobian of g ∘ f?",
              options: ["3 × 5", "5 × 3", "2 × 5", "3 × 2"],
              answer: 0,
              feedback: [
                "Correct: J_g (3 × 2) times J_f (2 × 5) gives 3 × 5: outputs by inputs.",
                "This is the transpose. Rows index the 3 outputs and columns the 5 inputs.",
                "This is the shape of J_f alone.",
                "This is the shape of J_g alone.",
              ],
              explain: "g ∘ f maps ℝ⁵ to ℝ³, so its Jacobian is 3 × 5, the product (3 × 2)(2 × 5).",
            },
            {
              type: "fill",
              prompt: "Softmax gives p = (0.5, 0.3, 0.2). What is the Jacobian entry ∂p₁/∂z₂ = −p₁p₂? Give a decimal, using - for a negative: ____",
              accept: ["-0.15", "−0.15", "-.15", "−.15"],
              explain: "For i ≠ j, ∂pᵢ/∂zⱼ = −pᵢpⱼ = −0.5 × 0.3 = −0.15.",
            },
            {
              type: "single",
              prompt: "At a critical point, the Hessian has eigenvalues 3 and −2. What kind of point is it?",
              options: ["A saddle point", "A local minimum", "A local maximum", "A global minimum"],
              answer: 0,
              feedback: [
                "Correct: positive curvature in one direction and negative in another.",
                "A minimum needs every eigenvalue ≥ 0 (and > 0 for the test to be conclusive).",
                "A maximum needs every eigenvalue ≤ 0 (and < 0 for the test to be conclusive).",
                "With a negative eigenvalue, f decreases along the corresponding eigenvector, so this is not a minimum of any kind.",
              ],
              explain: "Mixed-sign eigenvalues mean f curves up along one eigenvector and down along the other: a saddle.",
            },
          ],
          takeaways: [
            "The Jacobian of f: ℝⁿ → ℝᵐ is m × n; a linear layer's Jacobian is its weight matrix.",
            "The chain rule is a product of Jacobians, outer on the left; softmax has J = diag(p) − ppᵀ.",
            "The Hessian is symmetric; positive semidefinite everywhere means convex, mixed signs at a critical point mean a saddle.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "For L(w, b) = (w·x + b − y)² with one data point (x, y) = (3, 4), what is ∂L/∂b at (w, b) = (2, −1)?",
            options: ["2", "6", "1", "−2"],
            answer: 0,
            feedback: [
              "Correct: the residual is 6 − 1 − 4 = 1, so ∂L/∂b = 2r = 2.",
              "That is ∂L/∂w = 2r·x, which includes the factor x = 3.",
              "That is the residual r itself; the derivative of r² is 2r.",
              "The residual is +1, not −1: 2·3 − 1 − 4 = 1.",
            ],
            explain: "∂L/∂b = 2(w·x + b − y) = 2(6 − 1 − 4) = 2.",
          },
          {
            type: "fill",
            prompt: "For f(x, y) = x² + 3y² at (2, −1), what is the steepest rate of increase ‖∇f‖? Give a decimal to 2 places: ____",
            accept: ["7.21", "7.211"],
            explain: "∇f = (2x, 6y) = (4, −6), and ‖∇f‖ = √(16 + 36) = √52 ≈ 7.21.",
          },
          {
            type: "multi",
            prompt: "f: ℝ³ → ℝ² is f(x) = Wx with W a 2 × 3 matrix, and L = g(f(x)) for a scalar function g. Which statements are true? Select all that apply.",
            options: [
              "The Jacobian of f is W",
              "The Jacobian of f is 2 × 3",
              "∇ₓL = Wᵀ ∇g, a vector with 3 entries",
              "∇ₓL = W ∇g, a vector with 2 entries",
              "The Jacobian of f is Wᵀ",
            ],
            answers: [0, 1, 2],
            feedback: [
              "True: a linear map's Jacobian is its matrix.",
              "True: 2 outputs by 3 inputs.",
              "True: the row (∇g)ᵀW, transposed, is Wᵀ∇g, and it has one entry per input.",
              "False: W∇g does not even have compatible shapes (2 × 3 times 2 × 1).",
              "False: Wᵀ is 3 × 2; rows of the Jacobian index outputs.",
            ],
            explain: "J_f = W (2 × 3). The chain rule gives the row (∇g)ᵀW, so the gradient with respect to x is Wᵀ∇g ∈ ℝ³.",
          },
          {
            type: "scenario",
            scenario: "To check a two-parameter gradient numerically, a learner adds h to both w and b at once, computes (L(w + h, b + h) − L(w − h, b − h))/(2h), and compares the single number with ∂L/∂w.",
            prompt: "What has the learner actually estimated?",
            options: [
              "∂L/∂w + ∂L/∂b, the rate along the direction (1, 1)",
              "∂L/∂w, which the check was meant to estimate",
              "The product ∂L/∂w · ∂L/∂b",
              "The second derivative ∂²L/∂w∂b",
            ],
            answer: 0,
            feedback: [
              "Correct: moving along (1, 1) gives ∇L · (1, 1) = ∂L/∂w + ∂L/∂b (a directional derivative scaled by ‖(1, 1)‖ = √2).",
              "Perturbing b as well adds the b-contribution; a partial derivative moves one coordinate only.",
              "The linear approximation adds contributions; nothing multiplies them.",
              "A first difference cannot estimate a second derivative.",
            ],
            explain: "By the linear approximation, L(w + h, b + h) − L(w − h, b − h) ≈ 2h(∂L/∂w + ∂L/∂b).",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the softmax Jacobian entry ∂pᵢ/∂zⱼ = pᵢ(δᵢⱼ − pⱼ).",
            code: `def softmax_jacobian(p):
    n = len(p)
    return [[p[i] * ((1 if i == j else 0) - ____) for j in range(n)] for i in range(n)]`,
            accept: ["p[j]"],
            explain: "∂pᵢ/∂zⱼ = pᵢ(δᵢⱼ − pⱼ): the subtracted term is pⱼ, written p[j].",
          },
          {
            type: "order",
            prompt: "Order the steps for computing ∂L/∂w₁ for the neuron z = w₁x₁ + w₂x₂ + b, a = σ(z), L = (a − y)².",
            items: [
              "Run the forward pass to get z, then a, then L",
              "Compute ∂L/∂a = 2(a − y)",
              "Multiply by ∂a/∂z = a(1 − a) to get δ = ∂L/∂z",
              "Multiply δ by ∂z/∂w₁ = x₁",
            ],
            explain: "Forward first to have the values, then multiply local derivatives from the loss back to the weight.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This numerical gradient should perturb one coordinate at a time. Click the line with the bug.",
            code: `def numerical_gradient(f, v, h=1e-5):
    grad = []
    for i in range(len(v)):
        plus = [c + h for c in v]
        minus = list(v)
        minus[i] -= h
        grad.append((f(plus) - f(minus)) / (2 * h))
    return grad`,
            answerLine: 4,
            fix: "        plus = list(v); plus[i] += h",
            explain: "Line 4 adds h to every coordinate, so the estimate mixes all partial derivatives. Only coordinate i should move.",
          },
          {
            type: "short",
            prompt: "Use the Cauchy–Schwarz inequality to explain why −∇f is the direction of steepest descent.",
            modelAnswer:
              "For a unit vector u the rate of change is ∇f · u. Cauchy–Schwarz gives |∇f · u| ≤ ‖∇f‖‖u‖ = ‖∇f‖, so the rate lies between −‖∇f‖ and ‖∇f‖. The lower bound is reached exactly when u points opposite to ∇f, that is u = −∇f/‖∇f‖. So −∇f is the direction in which f decreases fastest, at rate ‖∇f‖.",
            keyPoints: [
              "The rate of change along a unit vector u is the dot product ∇f · u",
              "Cauchy–Schwarz bounds it: −‖∇f‖ ≤ ∇f · u ≤ ‖∇f‖",
              "The minimum is attained when u is parallel to −∇f",
            ],
          },
        ],
      },
    },
    {
      id: "optimisation-for-learning",
      title: "Optimisation for learning",
      summary: "Gradient descent and the step-size limit 2/L, the matrix gradient of mean squared error, logistic regression and softmax with cross-entropy, and stochastic and mini-batch gradient descent with momentum.",
      lessons: [
        {
          id: "gradient-descent-and-step-size",
          title: "Gradient descent and step size",
          objectives: [
            "Write the gradient descent update and explain why a small step lowers the loss",
            "Prove that gradient descent on a quadratic converges exactly when 0 < η < 2/L",
            "Predict monotone, oscillating and divergent behaviour from the step size and the curvature",
          ],
          body: `**Builds on:** Lesson 9 (gradients and steepest descent), Lesson 11 (Hessians and eigenvalues) and Lesson 7 (curvature). The intuition is in [Introduction to AI](#/course/intro-to-ai); this lesson proves when it works.

In Introduction to AI, gradient descent with η = 0.1 settled at w = 2, and with η = 0.25 it blew up. This lesson explains that threshold exactly.

## The update

**Gradient descent** with **learning rate** (step size) η > 0 repeats

\`\`\`text
wₖ₊₁ = wₖ − η ∇L(wₖ)
\`\`\`

Why a small step helps: by the linear approximation (Lesson 9),

\`\`\`text
L(w − η∇L) ≈ L(w) − η ∇L · ∇L = L(w) − η‖∇L‖²
\`\`\`

which is below L(w) whenever ∇L ≠ **0**. But the approximation ignores curvature. A step that is too long overshoots the valley floor and climbs the other side. How long is too long depends on the curvature, so we analyse the simplest curved loss exactly.

## One variable

Let L(w) = (λ/2)(w − w⋆)² with curvature L″ = λ > 0 and minimum at w⋆. Then L′(w) = λ(w − w⋆). Track the error eₖ = wₖ − w⋆:

\`\`\`text
eₖ₊₁ = wₖ − ηλ(wₖ − w⋆) − w⋆ = (1 − ηλ) eₖ
so    eₖ = (1 − ηλ)ᵏ e₀
\`\`\`

The error is multiplied by the same factor r = 1 − ηλ at every step. It shrinks to 0 exactly when |r| < 1, that is −1 < 1 − ηλ < 1, which means

\`\`\`text
0 < η < 2/λ
\`\`\`

Within that range, the behaviour depends on the sign of r:

| Step size | Factor r = 1 − ηλ | Behaviour |
|---|---|---|
| 0 < η < 1/λ | 0 < r < 1 | Monotone approach from one side |
| η = 1/λ | r = 0 | Exact minimum in one step |
| 1/λ < η < 2/λ | −1 < r < 0 | Converges, overshooting each step |
| η = 2/λ | r = −1 | Bounces between two points for ever |
| η > 2/λ | r < −1 | Diverges, oscillating with growing amplitude |

## The Introduction to AI example, explained

There, L(w) = (1/3) Σ (w·xᵢ − yᵢ)² with xs = [1, 2, 3], ys = [2, 4, 6]. Lesson 7 gave L″ = (2/3) Σ xᵢ² = 28/3 ≈ 9.33, so λ = 28/3 and the threshold is 2/λ = 3/14 ≈ 0.214.

- η = 0.1: r = 1 − 0.1 × 28/3 = 1/15 ≈ 0.067. From w₀ = 0 (e₀ = −2), w₁ = 2 − 2/15 ≈ 1.867. Fast, monotone.
- η = 0.25: r = 1 − 0.25 × 28/3 = −4/3. The error grows by 4/3 each step and flips sign: w = 4.667, −1.556, 6.741, … exactly the numbers that lesson printed.

## Many variables

Now let L(**w**) = ½(**w** − **w**⋆)ᵀA(**w** − **w**⋆), with A symmetric and positive definite. The Hessian is A and ∇L = A(**w** − **w**⋆). The error obeys

\`\`\`text
eₖ₊₁ = (I − ηA) eₖ
\`\`\`

Write **e** in the orthonormal eigenvector basis of A (the spectral theorem from the linear algebra course). Along an eigenvector with eigenvalue λᵢ, the component is multiplied by 1 − ηλᵢ each step, exactly as in one variable. So every component converges if and only if

\`\`\`text
0 < η < 2/λ_max
\`\`\`

The largest eigenvalue of the Hessian is called the **smoothness constant** and written L (a number, not to be confused with the loss L(**w**)): it bounds how fast the gradient can change. The rule "η < 2/L" holds far beyond quadratics as a guide, because near a minimum every smooth loss looks quadratic.

The slowest component has factor 1 − ηλ_min. With η close to 2/L and a small λ_min, it is close to 1, so progress along flat directions is slow while the steep directions oscillate. The ratio κ = λ_max/λ_min, the **condition number**, measures this tension. The best fixed step, η = 2/(λ_min + λ_max), gives the factor (κ − 1)/(κ + 1) in both extreme directions.

## Worked example

Let A = diag(1, 10), **w**⋆ = **0** and **w**₀ = (1, 1).

1. Eigenvalues are 1 and 10, so L = 10 and the stability limit is η < 2/10 = 0.2.
2. With η = 0.15: factors 1 − 0.15 = 0.85 and 1 − 1.5 = −0.5. Both have magnitude below 1. The second coordinate flips sign each step and the first creeps down.
3. After 10 steps: (0.85¹⁰, (−0.5)¹⁰) ≈ (0.197, 0.001). The flat direction dominates the remaining error.
4. With η = 0.21: the second factor is 1 − 2.1 = −1.1, so that coordinate grows like 1.1ᵏ and the iteration diverges, even though the first coordinate is still converging.
5. The best fixed step is 2/(1 + 10) = 2/11 ≈ 0.182, with factors ±9/11 ≈ ±0.818 = (κ − 1)/(κ + 1) for κ = 10.

## In code

This trace runs η = 0.15 on the worked example. The bar is the loss on a log scale, so a straight diagonal edge means a constant factor per step:

\`\`\`python
import numpy as np

A = np.diag([1.0, 10.0])
w = np.array([1.0, 1.0])
eta = 0.15
for k in range(13):
    loss = 0.5 * w @ A @ w
    if k % 2 == 0:
        print(f"k={k:>2}  w=({w[0]:7.4f}, {w[1]:8.5f})  loss={loss:.2e}  " + "#" * round(3 * (np.log10(loss) + 4)))
    w = w - eta * (A @ w)
\`\`\`

\`\`\`text
k= 0  w=( 1.0000,  1.00000)  loss=5.50e+00  ##############
k= 2  w=( 0.7225,  0.25000)  loss=5.74e-01  ###########
k= 4  w=( 0.5220,  0.06250)  loss=1.56e-01  ##########
k= 6  w=( 0.3771,  0.01562)  loss=7.23e-02  #########
k= 8  w=( 0.2725,  0.00391)  loss=3.72e-02  ########
k=10  w=( 0.1969,  0.00098)  loss=1.94e-02  #######
k=12  w=( 0.1422,  0.00024)  loss=1.01e-02  ######
\`\`\`

And the three regimes side by side, for the single-variable loss with λ = 10 (so 1/λ = 0.1 and 2/λ = 0.2):

\`\`\`python
lam = 10.0
for eta in [0.05, 0.15, 0.2, 0.21]:
    e = 1.0
    trace = []
    for _ in range(6):
        e = (1 - eta * lam) * e
        trace.append(f"{e:7.3f}")
    print(f"eta={eta:<5} factor={1 - eta * lam:5.2f}  errors:", " ".join(trace))
\`\`\`

\`\`\`text
eta=0.05  factor= 0.50  errors:   0.500   0.250   0.125   0.062   0.031   0.016
eta=0.15  factor=-0.50  errors:  -0.500   0.250  -0.125   0.062  -0.031   0.016
eta=0.2   factor=-1.00  errors:  -1.000   1.000  -1.000   1.000  -1.000   1.000
eta=0.21  factor=-1.10  errors:  -1.100   1.210  -1.331   1.464  -1.611   1.772
\`\`\`

## Common mistakes

- **Assuming a smaller learning rate is always better.** It is stable, but with η far below 1/L progress along flat directions crawls.
- **Using the wrong curvature.** The limit is set by the largest eigenvalue of the Hessian, not the average and not the smallest.
- **Expecting the weights to approach from one side at every stable step.** For 1/L < η < 2/L the parameters overshoot; on a quadratic the loss still falls, but the iterates alternate sides.
- **Blaming the gradient for divergence.** A correct gradient with η > 2/L diverges. Check the step size first.

## Practice problems

1. For L(w) = 5(w − 2)², find λ and the largest stable learning rate.
2. With η = 0.15 on the loss in problem 1, starting from w₀ = 0, find w₃.
3. For A = [[3, 1], [1, 3]], find the stability limit on η and the best fixed step size with its convergence factor.
4. Explain, with numbers, why η = 0.25 diverges in the Introduction to AI example while η = 0.2 converges.

## Solutions

1. L″ = 10, so λ = 10 and η must be below 2/10 = 0.2.
2. r = 1 − 0.15 × 10 = −0.5 and e₀ = −2, so e₃ = −2 × (−0.5)³ = 0.25 and w₃ = 2.25.
3. The eigenvalues are 2 and 4 (eigenvectors (1, −1) and (1, 1)), so η < 2/4 = 0.5. The best fixed step is 2/(2 + 4) = 1/3, with κ = 2 and factor (2 − 1)/(2 + 1) = 1/3.
4. λ = 28/3 gives the limit 3/14 ≈ 0.214. For η = 0.2, r = 1 − 0.2 × 28/3 = −13/15 ≈ −0.867, so the error shrinks while alternating sign. For η = 0.25, r = −4/3 and the error grows.`,
          keyTerms: [
            { term: "Learning rate", definition: "The step size η in wₖ₊₁ = wₖ − η∇L(wₖ)." },
            { term: "Smoothness constant L", definition: "An upper bound on curvature; for a quadratic, the largest Hessian eigenvalue." },
            { term: "Stability condition", definition: "Gradient descent on a quadratic converges exactly when 0 < η < 2/L." },
            { term: "Condition number", definition: "κ = λ_max/λ_min; large κ means elongated valleys and slow convergence." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Gradient descent and its stability limit",
            prompt: `Write, with plain lists:

- \`gradient_descent(grad, w0, lr, steps)\`: starting from the list \`w0\`, apply w ← w − lr·grad(w) \`steps\` times and return the list of all iterates, including \`w0\` (so its length is steps + 1). \`grad\` takes a list and returns a list.
- \`max_stable_lr(eigenvalues)\`: the stability limit 2/λ_max for a quadratic whose Hessian has the given positive eigenvalues.

The tests use the worked example, L(w) = ½(w₁² + 10w₂²), whose gradient is (w₁, 10w₂).`,
            starter: `def gradient_descent(grad, w0, lr, steps):
    return [w0]


def max_stable_lr(eigenvalues):
    return 2 / min(eigenvalues)
`,
            solution: `def gradient_descent(grad, w0, lr, steps):
    path = [list(w0)]
    w = list(w0)
    for _ in range(steps):
        g = grad(w)
        w = [wi - lr * gi for wi, gi in zip(w, g)]
        path.append(w)
    return path


def max_stable_lr(eigenvalues):
    return 2 / max(eigenvalues)
`,
            tests: [
              { name: "returns steps + 1 iterates", check: "len(gradient_descent(lambda w: [w[0], 10 * w[1]], [1.0, 1.0], 0.15, 10)) == 11" },
              { name: "first step matches the update rule", check: "all(abs(u - v) < 1e-12 for u, v in zip(gradient_descent(lambda w: [w[0], 10 * w[1]], [1.0, 1.0], 0.15, 1)[1], [0.85, -0.5]))" },
              { name: "path keeps w0 and every iterate", check: "(lambda p: list(p[0]) == [1.0, 1.0] and all(abs(u - v) < 1e-12 for u, v in zip(p[1], [0.85, -0.5])) and all(abs(u - v) < 1e-12 for u, v in zip(p[2], [0.7225, 0.25])))(gradient_descent(lambda w: [w[0], 10 * w[1]], [1.0, 1.0], 0.15, 2))" },
              { name: "the caller's w0 is not changed", check: "(lambda s: (gradient_descent(lambda w: [w[0], 10 * w[1]], s, 0.15, 3), s)[1] == [1.0, 1.0])([1.0, 1.0])" },
              { name: "converges with lr = 0.15", check: "max(abs(c) for c in gradient_descent(lambda w: [w[0], 10 * w[1]], [1.0, 1.0], 0.15, 200)[-1]) < 1e-10" },
              { name: "diverges with lr = 0.21", check: "abs(gradient_descent(lambda w: [w[0], 10 * w[1]], [1.0, 1.0], 0.21, 60)[-1][1]) > 100" },
              { name: "stability limit is 2/10", check: "abs(max_stable_lr([1, 10]) - 0.2) < 1e-12 and abs(max_stable_lr([2, 4]) - 0.5) < 1e-12" },
            ],
            hints: [
              "Build each new iterate as a new list so earlier entries of the path do not change.",
              "The limit depends on the largest eigenvalue.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Gradient descent runs on L(w) = 4(w − 1)². For which learning rates η > 0 does it converge from any starting point?",
              options: ["Any η below 0.25", "Any η below 0.5", "Any η below 0.125", "Any η below 2"],
              answer: 0,
              feedback: [
                "Correct: L″ = 8, so η must be below 2/8 = 0.25.",
                "This uses 2/4, taking the coefficient 4 as the curvature. The second derivative of 4(w − 1)² is 8.",
                "This is 1/8, the step that reaches the minimum in one step; anything up to 2/8 still converges.",
                "This is 2/λ with λ = 1, ignoring the curvature altogether.",
              ],
              explain: "With λ = L″ = 8 the error factor is 1 − 8η, which has magnitude below 1 exactly when 0 < η < 0.25.",
            },
            {
              type: "scenario",
              scenario: "On a one-parameter quadratic loss, the parameter's error goes 1, −0.5, 0.25, −0.125, … at successive steps.",
              prompt: "What does this tell you about the learning rate η and the curvature λ?",
              options: [
                "η is between 1/λ and 2/λ",
                "η is above 2/λ",
                "η is below 1/λ",
                "η equals 2/λ exactly",
              ],
              answer: 0,
              feedback: [
                "Correct: the factor r = 1 − ηλ = −0.5 is negative with |r| < 1, which happens for 1/λ < η < 2/λ.",
                "Above 2/λ the error would grow, not shrink.",
                "Below 1/λ the factor is positive, so the error would keep its sign.",
                "At exactly 2/λ the factor is −1 and the error would not shrink.",
              ],
              explain: "The error is multiplied by r = 1 − ηλ = −0.5, so ηλ = 1.5: overshooting but convergent.",
            },
          ],
          takeaways: [
            "On a quadratic, each eigen-direction's error is multiplied by 1 − ηλᵢ every step.",
            "Gradient descent converges exactly when 0 < η < 2/L, with L the largest Hessian eigenvalue.",
            "Large condition numbers force a small step for the steep directions and slow progress in the flat ones.",
          ],
        },
        {
          id: "mse-gradient-linear-regression",
          title: "Gradients of mean squared error for linear regression",
          objectives: [
            "Derive ∇L = (2/n)Xᵀ(Xw − y) for mean squared error in matrix form",
            "Show the loss is convex and connect its critical point to the normal equations",
            "Implement the gradient and verify it with central differences",
          ],
          body: `**Builds on:** Lesson 8 (partials of a two-parameter loss), Lesson 11 (Jacobians and the matrix chain rule), Lesson 12 (step-size limit), and least squares from [Linear Algebra for Computing and AI](#/course/linear-algebra-for-computing-and-ai).

Lesson 8 differentiated the squared error of one data point. Real regression has n data points and d parameters. Writing the gradient as a matrix expression makes it short, fast in NumPy and easy to check.

## Setting up

Stack the inputs into a **design matrix** X of size n × d, one row per example. To include a bias, make the first column all ones, so w₁ plays the role of b. The predictions are X**w** and the residuals are **r** = X**w** − **y**. The mean squared error is

\`\`\`text
L(w) = (1/n) ‖Xw − y‖² = (1/n) Σᵢ rᵢ²
\`\`\`

## Derivation by components

From Lesson 8, the partial derivative with respect to wⱼ is

\`\`\`text
∂L/∂wⱼ = (2/n) Σᵢ rᵢ · xᵢⱼ
\`\`\`

The sum Σᵢ xᵢⱼrᵢ is the dot product of column j of X with **r**, which is entry j of Xᵀ**r**. Stacking all j:

\`\`\`text
∇L(w) = (2/n) Xᵀ(Xw − y)
\`\`\`

## Derivation by the matrix chain rule

The same result falls out of Lesson 11. L is the composition **w** ↦ **r** = X**w** − **y** ↦ (1/n)‖**r**‖². The first map is affine with Jacobian X (n × d). The second has gradient (2/n)**r**, so its Jacobian is the row (2/n)**r**ᵀ (1 × n). Their product is (2/n)**r**ᵀX (1 × d), and transposing gives (2/n)Xᵀ**r**. Two derivations, one answer: a good sign.

## Curvature, convexity and the normal equations

Differentiate once more: the Hessian is H = (2/n)XᵀX, constant. For any **v**, **v**ᵀXᵀX**v** = ‖X**v**‖² ≥ 0, so H is positive semidefinite and L is convex. Every critical point is therefore a global minimum. Setting the gradient to zero gives

\`\`\`text
XᵀX w = Xᵀy
\`\`\`

These are the **normal equations** of least squares from the linear algebra course. If XᵀX is invertible, the minimiser is unique. Gradient descent and the normal equations are two routes to the same point. Gradient descent wins when d is large or the data arrive in batches.

The step-size limit of Lesson 12 applies with L = λ_max((2/n)XᵀX). Features on very different scales make XᵀX badly conditioned, which is why inputs are usually standardised before training.

## A note on constants

Many libraries define the loss as (1/(2n))‖X**w** − **y**‖² so that the gradient is (1/n)Xᵀ(X**w** − **y**), with no 2. Some use the sum instead of the mean, which multiplies the gradient by n. These constants do not move the minimum, but they rescale the gradient and so change which learning rate is stable. When you compare your gradient with a library's, check its convention first.

## Worked example

Data xs = [1, 2, 3] and ys = [3, 5, 7], which follow y = 2x + 1. Use **w** = (b, slope).

1. Design matrix X has rows (1, 1), (1, 2), (1, 3).
2. At **w** = (0, 0), the residuals are **r** = (−3, −5, −7).
3. Xᵀ**r**: first entry −3 − 5 − 7 = −15; second entry 1·(−3) + 2·(−5) + 3·(−7) = −34.
4. ∇L = (2/3)(−15, −34) = (−10, −22.667). Both negative: raise the bias and the slope.
5. Normal equations: XᵀX = [[3, 6], [6, 14]] and Xᵀ**y** = (15, 34). Solving gives **w** = (1, 2), the true intercept and slope.
6. Check at the solution: **r** = **0**, so the gradient is **0**.

## In code

The matrix formula, a central-difference check and a gradient descent trace:

\`\`\`python
import numpy as np

X = np.array([[1.0, 1.0], [1.0, 2.0], [1.0, 3.0]])
y = np.array([3.0, 5.0, 7.0])
n = len(y)

def loss(w):
    r = X @ w - y
    return r @ r / n

def grad(w):
    return 2 / n * X.T @ (X @ w - y)

w = np.zeros(2)
h = 1e-6
numeric = np.array([(loss(w + h * e) - loss(w - h * e)) / (2 * h) for e in np.eye(2)])
print("formula:", np.round(grad(w), 6), " central:", np.round(numeric, 6))

H = 2 / n * X.T @ X
L_smooth = np.linalg.eigvalsh(H).max()
print(f"largest Hessian eigenvalue L = {L_smooth:.4f}, so eta < {2 / L_smooth:.4f}")

eta = 0.15
for k in range(1, 201):
    w = w - eta * grad(w)
    if k in (1, 10, 50, 200):
        print(f"step {k:>3}: w = {np.round(w, 4)}, loss = {loss(w):.2e}")
print("lstsq:", np.round(np.linalg.lstsq(X, y, rcond=None)[0], 6))
\`\`\`

\`\`\`text
formula: [-10.       -22.666667]  central: [-10.       -22.666667]
largest Hessian eigenvalue L = 11.0929, so eta < 0.1803
step   1: w = [1.5 3.4], loss = 1.22e+01
step  10: w = [0.9153 1.9967], loss = 8.36e-03
step  50: w = [0.9839 2.0071], loss = 3.70e-05
step 200: w = [0.9999 2.    ], loss = 6.07e-10
lstsq: [1. 2.]
\`\`\`

## Common mistakes

- **Dropping the transpose.** The gradient contains Xᵀ(X**w** − **y**), not X(X**w** − **y**). The shapes (n × d)ᵀ(n × 1) = d × 1 force the transpose; without it the product is not even defined unless n = d.
- **Forgetting 1/n.** The summed loss has a gradient n times larger, so a learning rate tuned for the mean diverges.
- **Getting the residual's sign backwards.** With **r** = **y** − X**w** the gradient is −(2/n)Xᵀ**r**. Pick one convention and keep it.
- **Forgetting the column of ones.** Without it the model has no bias and the fitted line is forced through the origin.

## Practice problems

1. For the worked-example data, compute ∇L at **w** = (1, 1).
2. Show that the Hessian (2/n)XᵀX is positive semidefinite for any X.
3. For the worked-example data, find the largest stable learning rate to 4 decimal places.
4. If the loss is defined as (1/(2n))‖X**w** − **y**‖², what is its gradient, and what happens to the stable range of η compared with the 1/n loss?

## Solutions

1. **r** = (1 + 1 − 3, 1 + 2 − 5, 1 + 3 − 7) = (−1, −2, −3). Xᵀ**r** = (−6, −1 − 4 − 9) = (−6, −14). ∇L = (2/3)(−6, −14) = (−4, −9.333).
2. **v**ᵀ(2/n)XᵀX**v** = (2/n)(X**v**)·(X**v**) = (2/n)‖X**v**‖² ≥ 0.
3. H = (2/3)[[3, 6], [6, 14]] = [[2, 4], [4, 28/3]]. Its largest eigenvalue is (1/3)(17 + √265) ≈ 11.0929, so η < 2/11.0929 ≈ 0.1803.
4. The gradient is (1/n)Xᵀ(X**w** − **y**), half as large, so the Hessian halves and the stable range doubles: η < 2 × 0.1803 ≈ 0.3606 for this data.`,
          keyTerms: [
            { term: "Design matrix", definition: "The n × d matrix X whose rows are the examples, often with a first column of ones for the bias." },
            { term: "MSE gradient", definition: "∇L = (2/n)Xᵀ(Xw − y) for L = (1/n)‖Xw − y‖²." },
            { term: "Normal equations", definition: "XᵀXw = Xᵀy, the condition ∇L = 0 for least squares." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "The MSE gradient with plain lists",
            prompt: `Write \`mse_grad(X, y, w)\` for L(w) = (1/n)‖Xw − y‖², where \`X\` is a list of n rows (each a list of d numbers), \`y\` a list of n targets and \`w\` a list of d weights. Return the gradient (2/n)Xᵀ(Xw − y) as a list of d numbers. Do not use NumPy.

For X = [[1, 1], [1, 2], [1, 3]], y = [3, 5, 7] and w = [0, 0], the gradient is [−10, −22.667] (to 3 decimal places).`,
            starter: `def mse_grad(X, y, w):
    n = len(X)
    d = len(w)
    # residuals r_i = (row_i . w) - y_i, then gradient_j = (2/n) * sum_i r_i * X[i][j]
    return [0.0] * d
`,
            solution: `def mse_grad(X, y, w):
    n = len(X)
    d = len(w)
    r = [sum(xij * wj for xij, wj in zip(row, w)) - yi for row, yi in zip(X, y)]
    return [2 / n * sum(r[i] * X[i][j] for i in range(n)) for j in range(d)]
`,
            tests: [
              { name: "worked example at w = (0, 0)", check: "all(abs(u - v) < 1e-9 for u, v in zip(mse_grad([[1, 1], [1, 2], [1, 3]], [3, 5, 7], [0, 0]), [-10, -68 / 3]))" },
              { name: "practice problem at w = (1, 1)", check: "all(abs(u - v) < 1e-9 for u, v in zip(mse_grad([[1, 1], [1, 2], [1, 3]], [3, 5, 7], [1, 1]), [-4, -28 / 3]))" },
              { name: "zero at the least-squares solution", check: "max(abs(g) for g in mse_grad([[1, 1], [1, 2], [1, 3]], [3, 5, 7], [1, 2])) < 1e-12" },
              { name: "matches a central difference in 3 dimensions", check: "abs(mse_grad([[1, 2, 0], [0, 1, 1], [1, 0, 3], [2, 1, 1]], [1, 2, 0, 3], [0.5, -0.2, 0.1])[2] - (sum((r[0] * 0.5 + r[1] * -0.2 + r[2] * (0.1 + 1e-6) - t) ** 2 for r, t in zip([[1, 2, 0], [0, 1, 1], [1, 0, 3], [2, 1, 1]], [1, 2, 0, 3])) - sum((r[0] * 0.5 + r[1] * -0.2 + r[2] * (0.1 - 1e-6) - t) ** 2 for r, t in zip([[1, 2, 0], [0, 1, 1], [1, 0, 3], [2, 1, 1]], [1, 2, 0, 3]))) / 4 / 2e-6) < 1e-6" },
            ],
            hints: [
              "Compute the n residuals first, then one sum per weight.",
              "Entry j of Xᵀr is the sum over rows of r[i] * X[i][j].",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "For L(w) = (1/n)‖Xw − y‖² with X of size n × d, which expression is the gradient?",
              options: ["(2/n) Xᵀ(Xw − y)", "(2/n) X(Xw − y)", "(1/n) Xᵀ(Xw − y)", "(2/n) (Xw − y)ᵀ X w"],
              answer: 0,
              feedback: [
                "Correct: d entries, from the n × d Jacobian X and the outer gradient (2/n)r.",
                "X(Xw − y) multiplies n × d by n × 1, which is undefined unless d = n. The transpose is needed.",
                "This is the gradient of the 1/(2n) convention, not of the 1/n loss.",
                "This is a single number, but the gradient needs one entry per weight.",
              ],
              explain: "∂L/∂wⱼ = (2/n)Σᵢ rᵢxᵢⱼ, which stacks into (2/n)Xᵀr with r = Xw − y.",
            },
            {
              type: "multi",
              prompt: "Which statements about L(w) = (1/n)‖Xw − y‖² are true? Select all that apply.",
              options: [
                "Its Hessian is (2/n)XᵀX at every w",
                "It is convex in w",
                "Setting ∇L = 0 gives XᵀXw = Xᵀy",
                "Its gradient is zero exactly when the residuals are zero",
                "Scaling the loss by ½ changes the minimiser",
              ],
              answers: [0, 1, 2],
              feedback: [
                "True: differentiating (2/n)Xᵀ(Xw − y) again gives the constant (2/n)XᵀX.",
                "True: vᵀXᵀXv = ‖Xv‖² ≥ 0, so the Hessian is positive semidefinite.",
                "True: these are the normal equations.",
                "False: Xᵀr = 0 only needs the residuals to be orthogonal to the columns of X; with noisy data they are not all zero.",
                "False: a positive constant factor rescales the gradient but not where it vanishes.",
              ],
              explain: "The MSE is a convex quadratic with constant Hessian (2/n)XᵀX; its minimisers solve the normal equations, where the residual is orthogonal to the column space.",
            },
          ],
          takeaways: [
            "For L = (1/n)‖Xw − y‖², ∇L = (2/n)Xᵀ(Xw − y); component j is (2/n)Σᵢ rᵢxᵢⱼ.",
            "The Hessian (2/n)XᵀX is positive semidefinite, so the loss is convex and ∇L = 0 gives the normal equations.",
            "Constant factors such as ½ or 1/n change the gradient's scale and the stable learning rate, not the minimiser.",
          ],
        },
        {
          id: "logistic-regression-cross-entropy",
          title: "Logistic regression and cross-entropy",
          objectives: [
            "Derive the gradient (p − y)x of the binary cross-entropy loss for logistic regression",
            "Explain why cross-entropy trains a sigmoid better than squared error",
            "Derive the softmax with cross-entropy gradient p − y for a one-hot target",
          ],
          body: `**Builds on:** Lesson 6 (σ′ and (log g)′), Lesson 10 (chain rule through a neuron), Lesson 11 (softmax Jacobian), Lesson 13 (matrix gradients), and probabilities, Bernoulli variables and likelihood from [Probability and Statistics for Computer Science](#/course/probability-and-statistics-for-cs). Softmax itself is introduced in [LLMs Explained](#/course/llms-explained).

Linear regression predicts numbers. For a yes/no label, you want a probability. **Logistic regression** feeds the linear score through a sigmoid and trains it with **cross-entropy**. The gradient turns out to be just as simple as for regression.

## The model and the loss

For an input **x** with label y ∈ {0, 1}, the model computes

\`\`\`text
z = w · x + b,      p = σ(z)
\`\`\`

and reads p as its probability that the label is 1. A good loss should be large when the model gives low probability to the label that actually occurred. **Binary cross-entropy** is the negative log of that probability:

\`\`\`text
ℓ = −[ y log p + (1 − y) log(1 − p) ]
\`\`\`

If y = 1 only the first term survives, ℓ = −log p; if y = 0, ℓ = −log(1 − p). Predicting p = 0.99 for a true 1 costs −log 0.99 ≈ 0.01; predicting 0.01 costs −log 0.01 ≈ 4.6. The loss over a data set is the average of ℓ over the examples.

## The gradient

Apply the chain rule from ℓ to p to z:

\`\`\`text
∂ℓ/∂p = −y/p + (1 − y)/(1 − p)
∂p/∂z = p(1 − p)
∂ℓ/∂z = −y(1 − p) + (1 − y)p = −y + yp + p − yp = p − y
\`\`\`

The factor p(1 − p) cancels the denominators exactly. So

\`\`\`text
∂ℓ/∂z = p − y      ∇_w ℓ = (p − y) x      ∂ℓ/∂b = p − y
\`\`\`

Prediction minus target, times the input: the same shape as the squared-error gradient for linear regression, up to the factor 2. Over n examples with design matrix X and probabilities **p**, the averaged gradient is (1/n)Xᵀ(**p** − **y**).

## Why not squared error?

With L = (p − y)² and p = σ(z), the chain rule gives ∂L/∂z = 2(p − y)·p(1 − p). Suppose y = 1 but the model is confidently wrong with p = 0.01. Then

- cross-entropy: ∂ℓ/∂z = 0.01 − 1 = −0.99, a strong signal;
- squared error: 2(−0.99)(0.01)(0.99) ≈ −0.0196, fifty times weaker.

The factor p(1 − p) from the sigmoid flattens the squared-error gradient exactly when the model is most wrong. Cross-entropy cancels it. Cross-entropy is also convex in **w**: its Hessian is (1/n) Σᵢ pᵢ(1 − pᵢ)**x**ᵢ**x**ᵢᵀ, a positive-weighted sum of matrices **x****x**ᵀ, each positive semidefinite.

## Softmax with cross-entropy

For K classes, a model produces logits **z** ∈ ℝᴷ and probabilities **p** = softmax(**z**), pₖ = exp(zₖ)/Σⱼ exp(zⱼ). With correct class c, the loss is ℓ = −log p_c. Encode the target as a **one-hot** vector **y**, with y_c = 1 and every other entry 0, so ℓ = −Σₖ yₖ log pₖ. The quickest derivation takes logs first:

\`\`\`text
ℓ = −log p_c = −z_c + log Σₖ exp(zₖ)
∂ℓ/∂zⱼ = −[j = c] + exp(zⱼ)/Σₖ exp(zₖ) = pⱼ − yⱼ
\`\`\`

so ∇_z ℓ = **p** − **y**. You can also get it by multiplying ∂ℓ/∂p_c = −1/p_c by the softmax Jacobian of Lesson 11: −(1/p_c)·p_c(δ_cj − pⱼ) = pⱼ − δ_cj. For a linear layer **z** = W**x** + **b**, the chain rule gives ∇_W ℓ = (**p** − **y**)**x**ᵀ and ∇_b ℓ = **p** − **y**. Binary logistic regression is the case K = 2.

## Worked example

Take **x** = (1, 2), **w** = (0.5, −0.5), b = 0 and label y = 1.

1. z = 0.5·1 − 0.5·2 + 0 = −0.5.
2. p = σ(−0.5) ≈ 0.377541.
3. Loss ℓ = −log 0.377541 ≈ 0.974077.
4. ∂ℓ/∂z = p − y ≈ −0.622459.
5. ∇_w ℓ = (p − y)**x** ≈ (−0.622459, −1.244919) and ∂ℓ/∂b ≈ −0.622459.
6. Softmax case: logits **z** = (2, 1, 0.1) with correct class 1. **p** ≈ (0.659, 0.242, 0.099), so ∇_z ℓ = **p** − **y** ≈ (−0.341, 0.242, 0.099): push the correct logit up, the others down, in proportion to their probabilities.

## In code

SymPy confirms ∂ℓ/∂z = p − y for both labels:

\`\`\`python
import sympy as sp

z = sp.symbols("z")
p = 1 / (1 + sp.exp(-z))
for y in (0, 1):
    loss = -(y * sp.log(p) + (1 - y) * sp.log(1 - p))
    print(y, sp.simplify(sp.diff(loss, z) - (p - y)))
\`\`\`

\`\`\`text
0 0
1 0
\`\`\`

NumPy checks the softmax gradient against central differences:

\`\`\`python
import numpy as np

def softmax(z):
    e = np.exp(z - z.max())
    return e / e.sum()

def ce(z, c):
    return -np.log(softmax(z)[c])

z = np.array([2.0, 1.0, 0.1])
c = 0
y = np.eye(3)[c]
h = 1e-6
numeric = np.array([(ce(z + h * e, c) - ce(z - h * e, c)) / (2 * h) for e in np.eye(3)])
print("p - y  :", np.round(softmax(z) - y, 4))
print("central:", np.round(numeric, 4))
\`\`\`

\`\`\`text
p - y  : [-0.341   0.2424  0.0986]
central: [-0.341   0.2424  0.0986]
\`\`\`

## Common mistakes

- **Sign errors.** The gradient is p − y, not y − p. With y − p, gradient descent pushes the wrong way.
- **Taking log 0.** For z = 40, p rounds to exactly 1, and in Python \`math.log(1 - p)\` then raises a ValueError, even when its coefficient 1 − y is 0. Compute the loss from z instead. Substituting p = σ(z) gives ℓ = log(1 + exp(z)) − y·z, and the equal form ℓ = max(z, 0) − y·z + log(1 + exp(−|z|)) cannot overflow. \`math.log1p(x)\` computes log(1 + x) accurately. Libraries do the same for softmax, with log Σ exp shifted by the maximum.
- **Multiplying by σ′ again.** The p(1 − p) factor has already cancelled. Adding it back gives the weak squared-error-style gradient.
- **Forgetting that the softmax gradient touches every logit.** Even wrong classes get gradient pⱼ, not 0.

## Practice problems

1. For the worked example with label y = 0 instead, find the loss and ∇_w ℓ.
2. Show that ∂ℓ/∂z = p − y when y = 0, directly from ℓ = −log(1 − σ(z)).
3. Logits **z** = (1, 2, 3) and correct class 2 (the middle one). Find ∇_z ℓ to 3 decimal places.
4. For y = 1 and p = 0.9, compare the cross-entropy and squared-error gradients with respect to z.

## Solutions

1. p ≈ 0.377541, ℓ = −log(1 − p) = −log 0.622459 ≈ 0.474077, and ∇_w ℓ = (p − 0)**x** ≈ (0.377541, 0.755081).
2. ℓ = −log(1 − σ(z)). Its derivative is σ′(z)/(1 − σ(z)) = σ(z)(1 − σ(z))/(1 − σ(z)) = σ(z) = p, which is p − 0.
3. **p** = softmax(1, 2, 3) ≈ (0.090, 0.245, 0.665). Subtract the one-hot (0, 1, 0): (0.090, −0.755, 0.665).
4. Cross-entropy: p − y = −0.1. Squared error: 2(−0.1)(0.9)(0.1) = −0.018. Both point the same way; cross-entropy is stronger.`,
          keyTerms: [
            { term: "Logistic regression", definition: "A linear score z = w · x + b passed through a sigmoid to give a probability p." },
            { term: "Binary cross-entropy", definition: "ℓ = −[y log p + (1 − y) log(1 − p)], the negative log-probability of the true label." },
            { term: "One-hot vector", definition: "A vector with 1 in the position of the correct class and 0 elsewhere." },
            { term: "Softmax cross-entropy gradient", definition: "∇_z ℓ = p − y for p = softmax(z) and one-hot target y." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Logistic regression loss and gradient",
            prompt: `Write \`logistic_loss_grad(w, b, X, y)\` for binary logistic regression with plain lists. \`X\` is a list of n inputs (each a list of d numbers), \`y\` a list of 0/1 labels. Return a tuple \`(loss, grad_w, grad_b)\` where

- loss is the **average** binary cross-entropy over the n examples,
- grad_w is the list (1/n) Σᵢ (pᵢ − yᵢ)**x**ᵢ,
- grad_b is (1/n) Σᵢ (pᵢ − yᵢ).

Compute each example's loss from z with the stable form ℓ = max(z, 0) − y·z + log(1 + exp(−|z|)), and p with the two-branch sigmoid from Lesson 6, so that very confident predictions such as z = 40 or z = −800 do not crash. Use \`math.exp\` and \`math.log1p\`. For the worked example, \`logistic_loss_grad([0.5, -0.5], 0.0, [[1, 2]], [1])\` returns about \`(0.974077, [-0.622459, -1.244919], -0.622459)\`.`,
            starter: `import math


def logistic_loss_grad(w, b, X, y):
    n = len(X)
    loss = 0.0
    grad_w = [0.0] * len(w)
    grad_b = 0.0
    return loss, grad_w, grad_b
`,
            solution: `import math


def logistic_loss_grad(w, b, X, y):
    n = len(X)
    loss = 0.0
    grad_w = [0.0] * len(w)
    grad_b = 0.0
    for xi, yi in zip(X, y):
        z = sum(wj * xj for wj, xj in zip(w, xi)) + b
        p = 1 / (1 + math.exp(-z)) if z >= 0 else math.exp(z) / (1 + math.exp(z))
        loss += max(z, 0) - yi * z + math.log1p(math.exp(-abs(z)))
        for j in range(len(w)):
            grad_w[j] += (p - yi) * xi[j]
        grad_b += p - yi
    return loss / n, [g / n for g in grad_w], grad_b / n
`,
            tests: [
              { name: "worked example", check: "abs(logistic_loss_grad([0.5, -0.5], 0.0, [[1, 2]], [1])[0] - 0.974077) < 1e-6 and all(abs(u - v) < 1e-6 for u, v in zip(logistic_loss_grad([0.5, -0.5], 0.0, [[1, 2]], [1])[1], [-0.622459, -1.244919])) and abs(logistic_loss_grad([0.5, -0.5], 0.0, [[1, 2]], [1])[2] + 0.622459) < 1e-6" },
              { name: "averages over examples", check: "abs(logistic_loss_grad([0.0], 0.0, [[1], [3]], [1, 0])[2] - 0.0) < 1e-12 and abs(logistic_loss_grad([0.0], 0.0, [[1], [3]], [1, 0])[1][0] - 0.5) < 1e-12" },
              { name: "grad_w matches a central difference", check: "abs(logistic_loss_grad([0.2, -0.1], 0.3, [[1, 2], [0, -1], [2, 1]], [1, 0, 1])[1][1] - (logistic_loss_grad([0.2, -0.1 + 1e-6], 0.3, [[1, 2], [0, -1], [2, 1]], [1, 0, 1])[0] - logistic_loss_grad([0.2, -0.1 - 1e-6], 0.3, [[1, 2], [0, -1], [2, 1]], [1, 0, 1])[0]) / 2e-6) < 1e-8" },
              { name: "grad_b matches a central difference", check: "abs(logistic_loss_grad([0.2, -0.1], 0.3, [[1, 2], [0, -1], [2, 1]], [1, 0, 1])[2] - (logistic_loss_grad([0.2, -0.1], 0.3 + 1e-6, [[1, 2], [0, -1], [2, 1]], [1, 0, 1])[0] - logistic_loss_grad([0.2, -0.1], 0.3 - 1e-6, [[1, 2], [0, -1], [2, 1]], [1, 0, 1])[0]) / 2e-6) < 1e-8" },
              { name: "a very confident prediction does not crash", check: "abs(logistic_loss_grad([1.0], 0.0, [[40]], [1])[0]) < 1e-12 and abs(logistic_loss_grad([1.0], 0.0, [[40]], [0])[0] - 40) < 1e-9" },
              { name: "a very negative score does not overflow", check: "abs(logistic_loss_grad([1.0], 0.0, [[-800]], [0])[0]) < 1e-12" },
            ],
            hints: [
              "Accumulate the loss and the gradients in one loop, then divide by n at the end.",
              "The per-example gradient with respect to z is p − y.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "A logistic regression model gives p = 0.3 for an example whose label is y = 1. What is ∂ℓ/∂z for the binary cross-entropy loss? Give a decimal, using - for a negative: ____",
              accept: ["-0.7", "−0.7", "-.7", "−.7"],
              explain: "∂ℓ/∂z = p − y = 0.3 − 1 = −0.7.",
            },
            {
              type: "single",
              prompt: "A softmax classifier has probabilities p = (0.7, 0.2, 0.1) and the correct class is the second one. What is the gradient of the cross-entropy loss with respect to the logits?",
              options: ["(0.7, −0.8, 0.1)", "(−0.3, 0.2, 0.1)", "(0, −0.8, 0)", "(−0.7, 0.8, −0.1)"],
              answer: 0,
              feedback: [
                "Correct: p − y with y = (0, 1, 0).",
                "This subtracts the one-hot vector for the first class, not the correct second class.",
                "This keeps only the correct class's entry; every logit receives gradient pⱼ − yⱼ.",
                "This is y − p, the negative of the gradient.",
              ],
              explain: "∇_z ℓ = p − y = (0.7, 0.2, 0.1) − (0, 1, 0) = (0.7, −0.8, 0.1).",
            },
            {
              type: "scenario",
              scenario: "A team trains a sigmoid classifier with squared error. For examples where the model is confidently wrong (p ≈ 0.01, y = 1), the weights barely change.",
              prompt: "Which change addresses the cause?",
              options: [
                "Switch to cross-entropy, whose gradient with respect to z is p − y",
                "Raise the learning rate until those examples move",
                "Clip p to [0.01, 0.99] before computing the squared error",
                "Replace the sigmoid with ReLU at the output",
              ],
              answer: 0,
              feedback: [
                "Correct: cross-entropy cancels the p(1 − p) factor, giving −0.99 here instead of about −0.02.",
                "A larger learning rate scales every gradient, which destabilises the well-fitted examples too.",
                "Clipping does not remove the p(1 − p) factor; the gradient stays tiny.",
                "ReLU outputs are not probabilities in (0, 1), and it does not fix the loss.",
              ],
              explain: "Squared error on a sigmoid has gradient 2(p − y)p(1 − p), which is tiny when p is near 0 or 1; cross-entropy gives p − y.",
            },
          ],
          takeaways: [
            "For logistic regression with cross-entropy, ∂ℓ/∂z = p − y and ∇_w ℓ = (p − y)x.",
            "Cross-entropy cancels the sigmoid's p(1 − p), so confidently wrong predictions get strong gradients.",
            "For softmax with cross-entropy and a one-hot target, ∇_z ℓ = p − y.",
          ],
        },
        {
          id: "sgd-minibatch-momentum",
          title: "Stochastic and mini-batch gradient descent with momentum",
          objectives: [
            "Explain why a mini-batch gradient is an unbiased estimate of the full gradient",
            "Describe how batch size trades noise against cost per step",
            "Derive the long-run effect of momentum and implement the momentum update",
          ],
          body: `**Builds on:** Lesson 12 (gradient descent and step size), Lesson 13 (gradients as averages over examples), geometric series from algebra, and expectation and unbiased estimators from [Probability and Statistics for Computer Science](#/course/probability-and-statistics-for-cs).

Every loss in this module is an average over n examples, L(**w**) = (1/n) Σᵢ ℓᵢ(**w**), so its gradient is also an average, (1/n) Σᵢ ∇ℓᵢ(**w**). With n in the millions, computing the full average for a single step is wasteful. Two ideas make training practical: estimate the gradient from a small random sample, and smooth the steps with momentum.

## Stochastic and mini-batch gradients

**Stochastic gradient descent** (SGD) picks one example i at random and steps along its gradient:

\`\`\`text
w ← w − η ∇ℓᵢ(w)
\`\`\`

**Mini-batch** gradient descent averages over a random batch B of m examples:

\`\`\`text
g_B = (1/m) Σ_{i∈B} ∇ℓᵢ(w),      w ← w − η g_B
\`\`\`

Why this is reasonable: if i is chosen uniformly from the n examples, the average of ∇ℓᵢ over all n equally likely choices is (1/n) Σᵢ ∇ℓᵢ = ∇L. On average the stochastic gradient equals the true gradient: it is **unbiased**. The same holds for a uniformly random mini-batch, since its gradient is an average of unbiased terms. Individual steps are noisy, but their errors cancel over many steps.

## Batch size: noise against cost

A mini-batch step costs about m/n of a full step. The noise shrinks as the batch grows: the spread of g_B around ∇L falls roughly like 1/√m, so quadrupling the batch halves the noise. Common practice is m between 32 and 1024. One pass through all n examples, in batches, is an **epoch**; shuffling the data each epoch keeps the batches random.

With a constant step size, the noise never disappears, so SGD keeps jittering around the minimum instead of settling on it. Decaying the learning rate over time, for example ηₖ = η₀/(1 + k/T), lets the iterates settle.

## Momentum

Plain gradient descent zig-zags across a narrow valley (Lesson 12): the steep component flips sign each step while the flat component creeps. **Momentum** keeps a running velocity **v**:

\`\`\`text
vₖ₊₁ = β vₖ + ∇L(wₖ)
wₖ₊₁ = wₖ − η vₖ₊₁
\`\`\`

with β in [0, 1), typically 0.9. Unrolling the recursion from **v**₀ = **0** shows that **v** is a weighted sum of past gradients:

\`\`\`text
vₖ = gₖ₋₁ + β gₖ₋₂ + β² gₖ₋₃ + … + βᵏ⁻¹ g₀
\`\`\`

If the gradient were a constant **g**, this geometric series would approach **g**/(1 − β). With β = 0.9 that is 10**g**: along a consistent direction, momentum multiplies the effective step by 1/(1 − β). Along a direction where the gradient alternates sign, the terms partly cancel and the oscillation is damped. That is exactly what a narrow valley needs: faster progress along the floor and less bouncing across it.

Momentum changes the stability analysis of Lesson 12. On a quadratic with full gradients the limit rises, to η < 2(1 + β)/L, although the iterates may overshoot and oscillate on the way. Neural-network losses are not quadratic and mini-batch gradients are noisy, and there an effective step up to 1/(1 − β) times longer can make training unstable. A learning rate that worked without momentum often needs reducing when you add it.

## Worked example

Minimise L(w) = w², with gradient 2w, from w₀ = 1 using η = 0.1 and β = 0.9, and compare with plain gradient descent.

1. v₁ = 0.9·0 + 2·1 = 2, so w₁ = 1 − 0.1·2 = 0.8.
2. v₂ = 0.9·2 + 2·0.8 = 3.4, so w₂ = 0.8 − 0.34 = 0.46.
3. v₃ = 0.9·3.4 + 2·0.46 = 3.98, so w₃ = 0.46 − 0.398 = 0.062.
4. Plain gradient descent multiplies w by 1 − 0.1·2 = 0.8 each step: 0.8, 0.64, 0.512.
5. After three steps, momentum is at 0.062 and plain descent at 0.512. On this well-conditioned loss momentum will overshoot past 0 on the next step and oscillate, which is the price of the accumulated velocity.

## In code

SGD with batches of 1 and 4 against full-batch gradient descent on a noisy linear regression, with a seeded random generator. Each method runs 5 epochs of shuffled batches; the full-batch method takes one step per epoch:

\`\`\`python
import numpy as np

rng = np.random.default_rng(0)
n = 64
x = rng.uniform(-1, 1, n)
X = np.column_stack([np.ones(n), x])
y = 1.0 + 2.0 * x + 0.1 * rng.normal(size=n)

def loss(w):
    r = X @ w - y
    return r @ r / n

def grad(w, idx):
    Xb, yb = X[idx], y[idx]
    return 2 / len(idx) * Xb.T @ (Xb @ w - yb)

for m in [1, 4, 64]:
    w = np.zeros(2)
    order = np.random.default_rng(1)
    steps = 0
    for epoch in range(5):
        perm = order.permutation(n)
        for start in range(0, n, m):
            w = w - 0.05 * grad(w, perm[start:start + m])
            steps += 1
    print(f"batch {m:>2}: {steps:>3} steps, w = {np.round(w, 3)}, loss = {loss(w):.4f}")
\`\`\`

\`\`\`text
batch  1: 320 steps, w = [1.025 2.005], loss = 0.0101
batch  4:  80 steps, w = [1.009 1.898], loss = 0.0146
batch 64:   5 steps, w = [0.402 0.322], loss = 1.3460
\`\`\`

With the same five epochs, small batches take many cheap steps and get close to the least-squares fit, while one full-batch step per epoch has barely moved. Next, momentum against plain gradient descent on the badly conditioned quadratic of Lesson 12, counting steps until the loss falls below 10⁻⁶:

\`\`\`python
import numpy as np

A = np.diag([1.0, 50.0])

def steps_to_converge(eta, beta):
    w = np.array([1.0, 1.0])
    v = np.zeros(2)
    for k in range(1, 5001):
        v = beta * v + A @ w
        w = w - eta * v
        if 0.5 * w @ A @ w < 1e-6:
            return k
    return None

print("plain    (eta=0.039):", steps_to_converge(0.039, 0.0))
print("momentum (eta=0.02, beta=0.7):", steps_to_converge(0.02, 0.7))
\`\`\`

\`\`\`text
plain    (eta=0.039): 174
momentum (eta=0.02, beta=0.7): 78
\`\`\`

Plain gradient descent, even at a step just under its limit of 2/50 = 0.04, needs 174 steps because the flat direction shrinks by only 0.961 per step. Momentum, with a smaller η, needs 78.

## Common mistakes

- **Expecting every SGD step to lower the loss.** Single steps can raise it; the trend over many steps is what falls.
- **Not shuffling.** Batches drawn from sorted data are not random samples, so their gradients are biased.
- **Keeping the learning rate when adding momentum.** The effective step grows by up to 1/(1 − β), which can overshoot badly or destabilise a neural network. Retune η, usually downwards.
- **Confusing an epoch with a step.** An epoch is one pass over the data: n/m steps for batch size m.

## Practice problems

1. A data set has 50,000 examples and the batch size is 250. How many steps make one epoch?
2. With β = 0.9 and a constant gradient g, what does the momentum velocity approach? What about β = 0.99?
3. Continue the worked example one more step: find v₄ and w₄.
4. Show that the mini-batch gradient averaged over all possible batches of size 1 equals the full gradient.

## Solutions

1. 50,000/250 = 200 steps.
2. g/(1 − 0.9) = 10g. With β = 0.99, g/(1 − 0.99) = 100g.
3. v₄ = 0.9 × 3.98 + 2 × 0.062 = 3.582 + 0.124 = 3.706, and w₄ = 0.062 − 0.1 × 3.706 = −0.3086. Momentum has overshot past 0.
4. A batch of size 1 is a single index i, each of the n choices equally likely. The average of ∇ℓᵢ over them is (1/n) Σᵢ ∇ℓᵢ, which is the full gradient ∇L by linearity.`,
          keyTerms: [
            { term: "Stochastic gradient descent", definition: "Gradient descent using the gradient of one randomly chosen example per step." },
            { term: "Mini-batch", definition: "A random subset of m examples whose average gradient estimates the full gradient." },
            { term: "Epoch", definition: "One full pass through the training data; n/m steps for batch size m." },
            { term: "Momentum", definition: "v ← βv + ∇L, w ← w − ηv: a running sum of past gradients that speeds up consistent directions and damps oscillation." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Momentum and mini-batch gradients",
            prompt: `Write two functions with plain lists:

- \`momentum_step(w, v, grad, lr, beta)\`: given the current weights \`w\`, velocity \`v\` and gradient \`grad\` (all lists of equal length), return the pair \`(w_new, v_new)\` with v_new = beta·v + grad and w_new = w − lr·v_new.
- \`minibatch_grad(xs, ys, w, idx)\`: for the one-weight model prediction = w·x with squared error, return the average of 2(w·xᵢ − yᵢ)·xᵢ over the indices in \`idx\` (Python indices, starting at 0).

The worked example's first step, \`momentum_step([1.0], [0.0], [2.0], 0.1, 0.9)\`, returns \`([0.8], [2.0])\`.`,
            starter: `def momentum_step(w, v, grad, lr, beta):
    return w, v


def minibatch_grad(xs, ys, w, idx):
    return 0.0
`,
            solution: `def momentum_step(w, v, grad, lr, beta):
    v_new = [beta * vi + gi for vi, gi in zip(v, grad)]
    w_new = [wi - lr * vi for wi, vi in zip(w, v_new)]
    return w_new, v_new


def minibatch_grad(xs, ys, w, idx):
    return sum(2 * (w * xs[i] - ys[i]) * xs[i] for i in idx) / len(idx)
`,
            tests: [
              { name: "first momentum step", check: "momentum_step([1.0], [0.0], [2.0], 0.1, 0.9) == ([0.8], [2.0])" },
              { name: "three steps reach w = 0.062", check: "abs(momentum_step(*momentum_step(*momentum_step([1.0], [0.0], [2.0], 0.1, 0.9), [1.6], 0.1, 0.9), [0.92], 0.1, 0.9)[0][0] - 0.062) < 1e-12" },
              { name: "mini-batch gradient on two examples", check: "abs(minibatch_grad([1, 2, 3], [2, 4, 6], 0.0, [0, 2]) - (-20.0)) < 1e-12" },
              { name: "full batch equals the full gradient", check: "abs(minibatch_grad([1, 2, 3], [2, 4, 6], 0.0, [0, 1, 2]) - (-56 / 3)) < 1e-12" },
            ],
            hints: [
              "Update the velocity first, then use the new velocity to move the weights.",
              "Average over len(idx), not over the whole data set.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "With momentum β = 0.9 and a gradient that stays the same for many steps, roughly how much larger is each step than plain gradient descent with the same η?",
              options: ["About 10 times", "About 0.9 times", "About 1.9 times", "About 0.1 times"],
              answer: 0,
              feedback: [
                "Correct: the velocity approaches g/(1 − β) = 10g.",
                "β is the decay of the old velocity, not the overall scale of the step.",
                "This adds only one previous gradient; the geometric series keeps adding older ones.",
                "This is 1 − β, the reciprocal of the actual factor.",
              ],
              explain: "v = g + βg + β²g + … = g/(1 − β), which is 10g for β = 0.9.",
            },
            {
              type: "multi",
              prompt: "Which statements about mini-batch SGD are true? Select all that apply.",
              options: [
                "A uniformly random mini-batch gives an unbiased estimate of the full gradient",
                "Larger batches give less noisy gradient estimates",
                "One epoch with batch size m takes n/m steps",
                "A single SGD step can raise the training loss",
                "With noisy data and a constant step size, SGD settles exactly at the minimum",
              ],
              answers: [0, 1, 2, 3],
              feedback: [
                "True: averaged over all equally likely batches, the batch gradient equals the full gradient.",
                "True: the spread shrinks roughly like 1/√m.",
                "True: n examples split into batches of m.",
                "True: one noisy step can increase the loss; it is the trend over many steps that falls.",
                "False: the gradient noise never disappears, so the weights keep jittering around the minimum unless the step size decays.",
              ],
              explain: "Random mini-batches are unbiased, with noise falling as the batch grows. Individual steps are noisy and can raise the loss, and a constant step size leaves the weights jittering.",
            },
          ],
          takeaways: [
            "A uniformly random mini-batch gradient is an unbiased estimate of the full gradient, with noise falling as the batch grows.",
            "Momentum accumulates past gradients: about 1/(1 − β) times the step along consistent directions, damping along oscillating ones.",
            "Constant-step SGD jitters near the minimum; decaying the learning rate lets it settle.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Gradient descent on L(w) = ½(w₁² + 25w₂²) uses learning rate η. For which η does it converge?",
            options: ["0 < η < 0.08", "0 < η < 2", "0 < η < 0.04", "0 < η < 1"],
            answer: 0,
            feedback: [
              "Correct: the Hessian eigenvalues are 1 and 25, so η < 2/25 = 0.08.",
              "This uses the smallest eigenvalue, 1. The steep direction diverges long before η = 2.",
              "This is 1/25, the step that kills the steep direction in one move; larger steps up to 2/25 still converge.",
              "This is 1/λ_min, which ignores the steep direction.",
            ],
            explain: "Each direction needs |1 − ηλᵢ| < 1; the binding constraint is λ_max = 25, giving η < 0.08.",
          },
          {
            type: "fill",
            prompt: "For the one-weight quadratic with curvature λ = 10 and learning rate η = 0.15, the error is multiplied by r = 1 − ηλ each step. What is r? Give a decimal, using - for a negative: ____",
            accept: ["-0.5", "−0.5", "-.5", "−.5", "-1/2", "−1/2"],
            explain: "r = 1 − 0.15 × 10 = 1 − 1.5 = −0.5: the error halves and flips sign each step.",
          },
          {
            type: "multi",
            prompt: "Which statements about the gradients in this module are true? Select all that apply.",
            options: [
              "For L = (1/n)‖Xw − y‖², ∇L = (2/n)Xᵀ(Xw − y)",
              "For logistic regression with cross-entropy, ∂ℓ/∂z = p − y",
              "For softmax with cross-entropy and one-hot y, ∇_z ℓ = p − y",
              "For logistic regression with cross-entropy, ∂ℓ/∂z = (p − y)p(1 − p)",
              "For L = (1/n)‖Xw − y‖², ∇L = (2/n)(Xw − y)ᵀX w",
            ],
            answers: [0, 1, 2],
            feedback: [
              "True: derived by components and by the matrix chain rule.",
              "True: the sigmoid's p(1 − p) cancels the denominators of ∂ℓ/∂p.",
              "True: from ℓ = −z_c + log Σ exp(zₖ).",
              "False: that extra p(1 − p) belongs to squared error on a sigmoid, not cross-entropy.",
              "False: that is a scalar; the gradient has one entry per weight.",
            ],
            explain: "MSE: (2/n)Xᵀr. Cross-entropy with sigmoid or softmax: prediction minus target.",
          },
          {
            type: "scenario",
            scenario: "A deep neural network trains well with plain gradient descent at η = 0.1. A colleague adds momentum with β = 0.9, keeps η = 0.1, and the loss now oscillates wildly and then explodes.",
            prompt: "What is the most likely cause?",
            options: [
              "The effective step grew by up to 1/(1 − β) = 10 times",
              "Momentum makes the gradient estimate biased",
              "Momentum is designed for mini-batches",
              "β = 0.9 makes the velocity decay to zero",
            ],
            answer: 0,
            feedback: [
              "Correct: along consistent directions the velocity approaches 10 times the gradient, so η usually needs reducing.",
              "Momentum smooths gradients over time; it does not introduce sampling bias.",
              "Momentum also works with full-batch gradients, as the quadratic example showed.",
              "The velocity decays only without new gradients; with them it accumulates.",
            ],
            explain: "v approaches g/(1 − β), so the step η·v can be ten times larger than before. On a loss that is not quadratic, steps that long can leave the region where training was stable.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This function returns the per-example gradient of logistic regression with cross-entropy. Click the line with the bug.",
            code: `import math

def example_grad(w, b, x, y):
    z = sum(wj * xj for wj, xj in zip(w, x)) + b
    p = 1 / (1 + math.exp(-z))
    err = y - p
    return [err * xj for xj in x], err`,
            answerLine: 6,
            fix: "    err = p - y",
            explain: "∂ℓ/∂z = p − y. With y − p the gradient has the wrong sign, so gradient descent increases the loss.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the NumPy MSE gradient for L = (1/n)‖Xw − y‖².",
            code: `def mse_grad(X, y, w):
    n = len(y)
    return (2 / n) * X.T @ (____)`,
            accept: ["X @ w - y", "X@w-y", "(X @ w) - y", "X.dot(w) - y", "np.dot(X, w) - y"],
            explain: "The gradient is (2/n)Xᵀr with residual r = Xw − y.",
          },
          {
            type: "order",
            prompt: "Order the steps of one epoch of mini-batch gradient descent.",
            items: [
              "Shuffle the order of the n training examples",
              "Take the next batch of m examples",
              "Average the per-example gradients over the batch",
              "Update the weights with w ← w − η·(batch gradient)",
              "Repeat until every example has been used once",
            ],
            explain: "Shuffle, then for each batch: average the gradients and step. One pass over the data is an epoch.",
          },
          {
            type: "short",
            prompt: "Derive ∂ℓ/∂z = p − y for ℓ = −[y log p + (1 − y) log(1 − p)] with p = σ(z).",
            modelAnswer:
              "By the chain rule ∂ℓ/∂z = (∂ℓ/∂p)(∂p/∂z). First ∂ℓ/∂p = −y/p + (1 − y)/(1 − p). Second, ∂p/∂z = σ′(z) = p(1 − p). Multiplying, −y(1 − p) + (1 − y)p = −y + yp + p − yp = p − y.",
            keyPoints: [
              "Apply the chain rule through p",
              "∂ℓ/∂p = −y/p + (1 − y)/(1 − p)",
              "∂p/∂z = p(1 − p), which cancels the denominators to leave p − y",
            ],
          },
        ],
      },
    },
    {
      id: "backpropagation-and-integration",
      title: "Backpropagation and integration",
      summary: "Computational graphs and reverse-mode differentiation, backpropagation through a two-layer network with gradient checking, and integrals as limits of Riemann sums with expectations as integrals.",
      lessons: [
        {
          id: "computational-graphs-reverse-mode",
          title: "Computational graphs and reverse-mode differentiation",
          objectives: [
            "Draw a computational graph and run its forward pass",
            "Compute every gradient with one backward pass using adjoints and the sum-over-routes rule",
            "Explain why reverse mode is cheap for a scalar loss with many parameters, and build a tiny autodiff engine",
          ],
          body: `**Builds on:** Lesson 10 (the multivariable chain rule, summing over routes), Lesson 11 (Jacobian products) and Lesson 6 (local derivatives of sigmoid and friends).

Backpropagation is often presented as a special trick for neural networks. It is not. It is the multivariable chain rule, applied in a particular order on a graph of elementary operations. This lesson builds that idea from scratch and turns it into about 30 lines of Python.

## Computational graphs

A **computational graph** breaks a calculation into elementary operations. Each node is one operation (add, multiply, sigmoid, square) and each edge carries an intermediate value. For f(a, b) = (a + b)·b:

\`\`\`text
a ──┐
    ├─(+)── c ──┐
b ──┤           ├─(×)── f
    └───────────┘
\`\`\`

b feeds into two nodes: the addition and the multiplication. The **forward pass** evaluates nodes in order. With a = 2 and b = 3, c = 5 and f = 15.

Every node knows its **local derivatives**: for c = a + b, ∂c/∂a = ∂c/∂b = 1; for f = c·b, ∂f/∂c = b and ∂f/∂b = c; for s = σ(z), ds/dz = s(1 − s). Nothing else is needed.

## The backward pass

For each node v, define its **adjoint** v̄ = ∂f/∂v, the sensitivity of the final output to v. Start with f̄ = 1. Then visit the nodes in reverse order, applying the multivariable chain rule of Lesson 10:

\`\`\`text
v̄ = Σ over children u of v:  ū · ∂u/∂v
\`\`\`

Each child passes back its own adjoint times the local derivative, and contributions from different children **add**. For the example:

\`\`\`text
f̄ = 1
c̄ = f̄ · ∂f/∂c = 1 · b = 3
ā = c̄ · ∂c/∂a = 3 · 1 = 3
b̄ = f̄ · ∂f/∂b + c̄ · ∂c/∂b = 1 · c + 3 · 1 = 5 + 3 = 8
\`\`\`

Check by expanding: f = ab + b², so ∂f/∂a = b = 3 and ∂f/∂b = a + 2b = 8. The two routes into b are exactly the two terms of a + 2b.

## Why reverse mode

You could instead push derivatives forwards: pick one input, say a, and compute ∂v/∂a for every node in the forward order. That is **forward-mode** differentiation. It gives the derivative of every output with respect to **one input** per pass. Reverse mode gives the derivative of **one output** with respect to every input per pass.

Training has one scalar loss and millions of parameters. Forward mode would need a pass per parameter. Reverse mode needs one backward pass, whose cost is a small constant multiple of the forward pass (about twice the multiplications for the network in Lesson 17), because each node does a fixed amount of extra work. This is why training is feasible at all.

In Jacobian terms (Lesson 11), the gradient of L = g_k ∘ … ∘ g_1 is the transpose of the product J_k ⋯ J_1, where J_k is a 1 × m row. Reverse mode multiplies from the left: (J_k J_{k−1}) is again a row, and each step is a cheap row-times-matrix product. Forward mode multiplies from the right and carries a full matrix.

Two practical consequences:

- The backward pass needs the forward values (b and c above), so frameworks **store** the intermediate values of the forward pass. That is where training memory goes.
- Adjoints must be **accumulated** with +=, never overwritten, because a value can have several children.

## Worked example

Run the backward pass for the sigmoid neuron of Lesson 10 as a graph: u₁ = w₁x₁, u₂ = w₂x₂, z = u₁ + u₂ + b, a = σ(z), r = a − y, L = r². Use **x** = (1, 2), **w** = (0.5, −0.25), b = 0.1, y = 1.

1. Forward: u₁ = 0.5, u₂ = −0.5, z = 0.1, a ≈ 0.524979, r ≈ −0.475021, L ≈ 0.225645.
2. L̄ = 1, so r̄ = 2r ≈ −0.950042.
3. ā = r̄ · 1 ≈ −0.950042.
4. z̄ = ā · a(1 − a) ≈ −0.950042 × 0.249376 ≈ −0.236918.
5. ū₁ = ū₂ = b̄ = z̄ · 1 ≈ −0.236918.
6. w̄₁ = ū₁ · x₁ ≈ −0.236918 and w̄₂ = ū₂ · x₂ ≈ −0.473835, the same numbers as Lesson 10, now obtained mechanically.

## In code

Each \`Value\` records its parents and the local derivative with respect to each. \`backward\` sorts the graph so every node comes after its parents, then walks it in reverse, accumulating adjoints:

\`\`\`python
import math

class Value:
    def __init__(self, data, parents=(), local_grads=()):
        self.data = data
        self.grad = 0.0
        self.parents = parents
        self.local_grads = local_grads

    def __add__(self, other):
        return Value(self.data + other.data, (self, other), (1.0, 1.0))

    def __mul__(self, other):
        return Value(self.data * other.data, (self, other), (other.data, self.data))

    def sigmoid(self):
        s = 1 / (1 + math.exp(-self.data))
        return Value(s, (self,), (s * (1 - s),))

    def backward(self):
        order, seen = [], set()
        def visit(v):
            if id(v) not in seen:
                seen.add(id(v))
                for p in v.parents:
                    visit(p)
                order.append(v)
        visit(self)
        self.grad = 1.0
        for v in reversed(order):
            for p, g in zip(v.parents, v.local_grads):
                p.grad += v.grad * g

a, b = Value(2.0), Value(3.0)
f = (a + b) * b
f.backward()
print(f.data, a.grad, b.grad)

w1, w2, bias = Value(0.5), Value(-0.25), Value(0.1)
z = w1 * Value(1.0) + w2 * Value(2.0) + bias
r = z.sigmoid() + Value(-1.0)
L = r * r
L.backward()
print(round(L.data, 6), round(w1.grad, 6), round(w2.grad, 6), round(bias.grad, 6))
\`\`\`

\`\`\`text
15.0 3.0 8.0
0.225645 -0.236918 -0.473835 -0.236918
\`\`\`

Both results match the hand calculations. Libraries such as PyTorch and JAX do the same thing with tensors instead of scalars.

## Common mistakes

- **Overwriting instead of accumulating.** Writing \`p.grad = v.grad * g\` loses all but the last route. For f = (a + b)·b it would report b̄ = 3 instead of 8.
- **Visiting nodes in the wrong order.** A node's adjoint is complete only after all its children have passed back. Reverse topological order guarantees that.
- **Forgetting to reset gradients.** Calling backward twice without zeroing adds the second gradient to the first.
- **Thinking backprop is approximate.** It computes the exact derivative, up to floating-point rounding, unlike finite differences.

## Practice problems

1. Draw the graph of f(x, y) = x·y + y and compute x̄ and ȳ at (x, y) = (3, −2).
2. For g(x) = x·x·x as two multiplications, run the backward pass at x = 2 and confirm g′(2) = 12.
3. How many forward-mode passes and how many reverse-mode passes are needed for the gradient of a scalar loss with 10⁶ parameters?
4. In the \`Value\` code, why does \`__mul__\` store (other.data, self.data) as the local derivatives?

## Solutions

1. Nodes: m = x·y, f = m + y. f̄ = 1, m̄ = 1, x̄ = m̄·y = −2, ȳ = m̄·x + f̄·1 = 3 + 1 = 4. Check: ∂f/∂x = y = −2 and ∂f/∂y = x + 1 = 4.
2. m = x·x = 4, g = m·x = 8. ḡ = 1; m̄ = x = 2; x̄ gets ḡ·m = 4 from the second product, plus m̄·x + m̄·x = 2·2 + 2·2 = 8 from the two inputs of the first. Total 12 = 3·2².
3. Forward mode: 10⁶ passes, one per input. Reverse mode: one backward pass after one forward pass.
4. For out = self·other, ∂out/∂self = other and ∂out/∂other = self, evaluated at the forward values.`,
          keyTerms: [
            { term: "Computational graph", definition: "A directed acyclic graph of elementary operations whose edges carry intermediate values." },
            { term: "Adjoint", definition: "v̄ = ∂L/∂v, the sensitivity of the output to an intermediate value v." },
            { term: "Reverse mode", definition: "Propagating adjoints from the output back to the inputs; one pass gives the gradient with respect to every input." },
            { term: "Forward mode", definition: "Propagating derivatives with respect to one input forwards through the graph; one pass per input." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Finish a tiny autodiff engine",
            prompt: `The \`Value\` class below supports addition and the backward pass. Add:

- \`__mul__(self, other)\`: the product, with local derivatives ∂/∂self = other.data and ∂/∂other = self.data.
- \`sigmoid(self)\`: σ of the value, with local derivative s(1 − s).

Do not change \`backward\` or the two helper functions at the bottom; the tests call them. \`demo_grads\` builds f = (a + b)·b at (2, 3) and should return (3.0, 8.0).`,
            starter: `import math


class Value:
    def __init__(self, data, parents=(), local_grads=()):
        self.data = data
        self.grad = 0.0
        self.parents = parents
        self.local_grads = local_grads

    def __add__(self, other):
        return Value(self.data + other.data, (self, other), (1.0, 1.0))

    # add __mul__ and sigmoid here

    def backward(self):
        order, seen = [], set()

        def visit(v):
            if id(v) not in seen:
                seen.add(id(v))
                for p in v.parents:
                    visit(p)
                order.append(v)

        visit(self)
        self.grad = 1.0
        for v in reversed(order):
            for p, g in zip(v.parents, v.local_grads):
                p.grad += v.grad * g


def demo_grads():
    a, b = Value(2.0), Value(3.0)
    f = (a + b) * b
    f.backward()
    return (a.grad, b.grad)


def neuron_grads():
    w1, w2, bias = Value(0.5), Value(-0.25), Value(0.1)
    z = w1 * Value(1.0) + w2 * Value(2.0) + bias
    r = z.sigmoid() + Value(-1.0)
    L = r * r
    L.backward()
    return (L.data, w1.grad, w2.grad, bias.grad)
`,
            solution: `import math


class Value:
    def __init__(self, data, parents=(), local_grads=()):
        self.data = data
        self.grad = 0.0
        self.parents = parents
        self.local_grads = local_grads

    def __add__(self, other):
        return Value(self.data + other.data, (self, other), (1.0, 1.0))

    def __mul__(self, other):
        return Value(self.data * other.data, (self, other), (other.data, self.data))

    def sigmoid(self):
        s = 1 / (1 + math.exp(-self.data))
        return Value(s, (self,), (s * (1 - s),))

    def backward(self):
        order, seen = [], set()

        def visit(v):
            if id(v) not in seen:
                seen.add(id(v))
                for p in v.parents:
                    visit(p)
                order.append(v)

        visit(self)
        self.grad = 1.0
        for v in reversed(order):
            for p, g in zip(v.parents, v.local_grads):
                p.grad += v.grad * g


def demo_grads():
    a, b = Value(2.0), Value(3.0)
    f = (a + b) * b
    f.backward()
    return (a.grad, b.grad)


def neuron_grads():
    w1, w2, bias = Value(0.5), Value(-0.25), Value(0.1)
    z = w1 * Value(1.0) + w2 * Value(2.0) + bias
    r = z.sigmoid() + Value(-1.0)
    L = r * r
    L.backward()
    return (L.data, w1.grad, w2.grad, bias.grad)
`,
            tests: [
              { name: "product gradients with a shared input", check: "demo_grads() == (3.0, 8.0)" },
              { name: "x * x * x has derivative 12 at 2", check: "(lambda v: ((v * v) * v).backward() or v.grad)(Value(2.0)) == 12.0" },
              { name: "sigmoid neuron matches the chain rule", check: "all(abs(u - t) < 1e-6 for u, t in zip(neuron_grads(), (0.225645, -0.236918, -0.473835, -0.236918)))" },
            ],
            hints: [
              "Return a new Value whose parents are (self, other) and whose local_grads are the two partial derivatives.",
              "For sigmoid, compute s once and store s * (1 - s) as the single local derivative.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "For f(a, b) = (a + b)·b at (a, b) = (2, 3), what adjoint does the backward pass give for b?",
              options: ["8", "3", "5", "15"],
              answer: 0,
              feedback: [
                "Correct: 5 from the multiplication (∂f/∂b = c) plus 3 from the route through c.",
                "This keeps only the route through c = a + b and overwrites the direct route.",
                "This keeps only the direct route into the multiplication.",
                "This is the value f itself, not a derivative.",
              ],
              explain: "b̄ = f̄·c + c̄·1 = 5 + 3 = 8, matching ∂(ab + b²)/∂b = a + 2b.",
            },
            {
              type: "scenario",
              scenario: "A model has one scalar loss and 50 million parameters. An engineer proposes computing the gradient with forward-mode differentiation.",
              prompt: "What is the main problem with the proposal?",
              options: [
                "It needs one pass per parameter, about 50 million passes",
                "Forward mode gives approximate derivatives",
                "Forward mode fails on the sigmoid function",
                "It needs far more memory than reverse mode on typical models",
              ],
              answer: 0,
              feedback: [
                "Correct: forward mode gives the derivatives with respect to one input per pass; reverse mode gets all of them in one backward pass.",
                "Forward mode is exact up to rounding, just like reverse mode.",
                "Both modes handle any operation with a known local derivative.",
                "Forward mode usually needs less memory: it does not store the forward values. Its problem is the number of passes.",
              ],
              explain: "With many inputs and one output, reverse mode's single backward pass is the efficient choice.",
            },
          ],
          takeaways: [
            "A computational graph splits a function into elementary operations with known local derivatives.",
            "The backward pass computes adjoints v̄ = Σ ū·∂u/∂v in reverse order, accumulating over routes.",
            "Reverse mode gives the full gradient of a scalar loss in one backward pass, at a small constant multiple of the cost of the forward pass.",
          ],
        },
        {
          id: "backprop-and-gradient-checking",
          title: "Backpropagation in a small network and gradient checking",
          objectives: [
            "Derive the backpropagation equations for a two-layer network in vector form",
            "Implement forward and backward passes and train a small network",
            "Verify gradients with central differences and the relative error, and diagnose a failed check",
          ],
          body: `**Builds on:** Lesson 16 (reverse mode), Lesson 11 (Jacobians of linear and elementwise layers), Lesson 14 (∂ℓ/∂z = p − y) and Lesson 3 (central differences).

Lesson 16 differentiated scalar graphs node by node. A real network works with vectors and matrices, and the same reverse pass becomes a handful of matrix formulas. This lesson derives them for a two-layer network, then shows how to prove an implementation correct.

## The network

Input **x** ∈ ℝᴰ, a hidden layer of H sigmoid units, and one sigmoid output trained with cross-entropy for a label y ∈ {0, 1}:

\`\`\`text
z₁ = W₁x + b₁          (H)     W₁ is H × D
a  = σ(z₁)             (H)     elementwise
z₂ = w₂ · a + b₂       (1)
p  = σ(z₂),  ℓ = −[y log p + (1 − y) log(1 − p)]
\`\`\`

## Deriving the backward pass

Work from the loss backwards, one layer at a time, reusing results from earlier lessons.

1. **Output.** From Lesson 14, δ₂ = ∂ℓ/∂z₂ = p − y.
2. **Output parameters.** z₂ = **w**₂ · **a** + b₂, so ∂ℓ/∂**w**₂ = δ₂**a** and ∂ℓ/∂b₂ = δ₂.
3. **Into the hidden layer.** ∂ℓ/∂**a** = δ₂**w**₂, since ∂z₂/∂aⱼ = (w₂)ⱼ.
4. **Through the activation.** The Jacobian of the elementwise sigmoid is diag(σ′(**z**₁)) (Lesson 11), so
   δ₁ = ∂ℓ/∂**z**₁ = (δ₂**w**₂) ⊙ **a** ⊙ (1 − **a**), where ⊙ is elementwise multiplication.
5. **Hidden parameters.** (z₁)ᵢ = Σⱼ (W₁)ᵢⱼxⱼ + (b₁)ᵢ, so ∂ℓ/∂(W₁)ᵢⱼ = (δ₁)ᵢxⱼ. As a matrix, ∂ℓ/∂W₁ = δ₁**x**ᵀ, an outer product with the same shape as W₁, and ∂ℓ/∂**b**₁ = δ₁.

For deeper networks the pattern repeats. With layer l computing **z**ₗ = Wₗ**a**ₗ₋₁ + **b**ₗ and **a**ₗ = f(**z**ₗ):

\`\`\`text
δₗ = (Wₗ₊₁ᵀ δₗ₊₁) ⊙ f′(zₗ)
∂L/∂Wₗ = δₗ aₗ₋₁ᵀ        ∂L/∂bₗ = δₗ
\`\`\`

The transpose Wᵀ appears because the backward pass multiplies by the Jacobian W from the left, as in Lesson 11. Each layer costs one matrix–vector product backwards for δ, and one outer product for the weight gradient: about twice the multiplications of the forward pass.

This recursion is also where the vanishing gradients of Lesson 6 come from. Every step back multiplies by f′(**z**ₗ), at most 1/4 for a sigmoid, and by the weights. Large weights can offset the small factors, or make the gradients explode.

## Gradient checking

A backpropagation bug rarely crashes. It silently trains a worse model. **Gradient checking** compares each analytic partial derivative with a central difference (Lesson 3):

\`\`\`text
g_num = (ℓ(θ + h·e) − ℓ(θ − h·e)) / (2h),     h ≈ 10⁻⁵
relative error = ‖g_analytic − g_num‖ / (‖g_analytic‖ + ‖g_num‖)
\`\`\`

where e is a unit vector for one parameter. The norms run over one parameter group, such as all of W₁. The relative error is scale-free. In double precision with smooth activations, a correct implementation typically gives around 10⁻⁸ or smaller; anything above about 10⁻⁴ deserves investigation. Practical rules:

- Check in float64, on a tiny network and a handful of examples. It is slow: two forward passes per parameter.
- Turn off randomness such as dropout, or the two evaluations differ.
- Avoid points where ReLU inputs are near 0: the kink makes the central difference unreliable there.
- If both gradients are close to 0, the ratio means little: 0/0 is undefined, and rounding dominates. Look at the difference itself, and count anything below about 10⁻⁹ as agreement.
- Check each parameter group separately. A large error in W₁ but not **w**₂ points straight at the hidden-layer part of the backward pass.

## Worked example

D = 2, H = 2, **x** = (1, 2), W₁ = [[0.1, −0.2], [0.4, 0.3]], **b**₁ = (0, 0.1), **w**₂ = (0.5, −0.6), b₂ = 0.2 and y = 1.

1. **z**₁ = (0.1 − 0.4 + 0, 0.4 + 0.6 + 0.1) = (−0.3, 1.1).
2. **a** = σ(**z**₁) ≈ (0.425557, 0.750260).
3. z₂ = 0.5 × 0.425557 − 0.6 × 0.750260 + 0.2 ≈ −0.037377, so p ≈ 0.490657 and ℓ = −log p ≈ 0.712010.
4. δ₂ = p − 1 ≈ −0.509343, so ∂ℓ/∂**w**₂ = δ₂**a** ≈ (−0.216755, −0.382140) and ∂ℓ/∂b₂ ≈ −0.509343.
5. δ₂**w**₂ ≈ (−0.254672, 0.305606) and **a** ⊙ (1 − **a**) ≈ (0.244458, 0.187370), so δ₁ ≈ (−0.062257, 0.057261).
6. ∂ℓ/∂W₁ = δ₁**x**ᵀ ≈ [[−0.062257, −0.124513], [0.057261, 0.114523]] and ∂ℓ/∂**b**₁ = δ₁.

## In code

Forward and backward passes in NumPy, with a gradient check of the correct version and of a buggy one that forgets the σ′ factor:

\`\`\`python
import numpy as np

def sig(z):
    return 1 / (1 + np.exp(-z))

def loss(params, x, y):
    W1, b1, w2, b2 = params
    p = sig(w2 @ sig(W1 @ x + b1) + b2)
    return -(y * np.log(p) + (1 - y) * np.log(1 - p))

def backward(params, x, y, buggy=False):
    W1, b1, w2, b2 = params
    a = sig(W1 @ x + b1)
    p = sig(w2 @ a + b2)
    d2 = p - y
    d1 = d2 * w2 if buggy else d2 * w2 * a * (1 - a)
    return [np.outer(d1, x), d1, d2 * a, d2]

params = [np.array([[0.1, -0.2], [0.4, 0.3]]), np.array([0.0, 0.1]), np.array([0.5, -0.6]), 0.2]
x, y, h = np.array([1.0, 2.0]), 1.0, 1e-5

def numeric_W1():
    g = np.zeros((2, 2))
    for i in range(2):
        for j in range(2):
            plus = [p.copy() if isinstance(p, np.ndarray) else p for p in params]
            minus = [p.copy() if isinstance(p, np.ndarray) else p for p in params]
            plus[0][i, j] += h
            minus[0][i, j] -= h
            g[i, j] = (loss(plus, x, y) - loss(minus, x, y)) / (2 * h)
    return g

num = numeric_W1()
for buggy in (False, True):
    ana = backward(params, x, y, buggy)[0]
    rel = np.linalg.norm(ana - num) / (np.linalg.norm(ana) + np.linalg.norm(num))
    print(f"buggy={buggy!s:<5}  dL/dW1[0] = {np.round(ana[0], 6)}  relative error = {rel:.1e}")
\`\`\`

\`\`\`text
buggy=False  dL/dW1[0] = [-0.062257 -0.124513]  relative error = 3.8e-11
buggy=True   dL/dW1[0] = [-0.254672 -0.509343]  relative error = 6.5e-01
\`\`\`

The correct backward pass agrees to about 10⁻¹¹; the buggy one has a relative error of about 0.65, unmistakably wrong. Finally, the same formulas train a network with H = 4 on XOR, which no linear model can fit. The bar shows the loss on a log scale:

\`\`\`python
import numpy as np

def sig(z):
    return 1 / (1 + np.exp(-z))

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
Y = np.array([0, 1, 1, 0], dtype=float)
rng = np.random.default_rng(0)
W1, b1 = rng.normal(0, 1, (4, 2)), np.zeros(4)
w2, b2 = rng.normal(0, 1, 4), 0.0
lr = 1.0
for epoch in range(1, 2001):
    A = sig(X @ W1.T + b1)
    P = sig(A @ w2 + b2)
    loss = -np.mean(Y * np.log(P) + (1 - Y) * np.log(1 - P))
    D2 = (P - Y) / 4
    D1 = np.outer(D2, w2) * A * (1 - A)
    W1 -= lr * D1.T @ X
    b1 -= lr * D1.sum(axis=0)
    w2 -= lr * A.T @ D2
    b2 -= lr * D2.sum()
    if epoch in (1, 10, 50, 100, 200, 500, 1000, 2000):
        print(f"epoch {epoch:>4}  loss {loss:.4f}  " + "#" * round(10 * (np.log10(loss) + 3)))
print("predictions:", np.round(P, 2))
\`\`\`

\`\`\`text
epoch    1  loss 0.9107  ##############################
epoch   10  loss 0.6861  ############################
epoch   50  loss 0.6714  ############################
epoch  100  loss 0.6224  ############################
epoch  200  loss 0.4173  ##########################
epoch  500  loss 0.0408  ################
epoch 1000  loss 0.0113  ###########
epoch 2000  loss 0.0044  ######
predictions: [0.   0.99 1.   0.  ]
\`\`\`

From epoch 10 to epoch 100 the loss stays between about 0.62 and 0.69, close to log 2 ≈ 0.69, the cost of answering 0.5 for everything. It then falls steeply once the hidden units specialise.

## Starting weights

The code draws its starting weights at random, and it has to. Suppose every hidden unit starts with the same incoming and outgoing weights. Each unit then computes the same activation, receives the same entry of δ₁ and makes the same update, so the units stay identical for ever. H copies of one unit do no more than one unit can, and one sigmoid unit cannot fit XOR. An all-zero start is worse: on XOR every gradient is exactly 0, and the loss stays at log 2. Random weights break this **symmetry**. The biases can start at 0.

Size matters too. The code and the figures below use standard normal weights, \`random.gauss(0, 1)\` in plain Python. With a standard deviation of 0.01 the units start almost identical, and in a test of 200 starts with 3 hidden units none got below 0.05 in 5,000 steps.

Some random starts still stall or learn slowly. With 3 hidden units and 5,000 steps, 56 of 60 seeds got below a loss of 0.05 at learning rate 1, but only 26 of 60 at rate 0.1. If the loss stalls although the gradient check passes, the gradient is not to blame: try another seed, 4 to 8 hidden units, or a learning rate near 1.

## Common mistakes

- **Forgetting the activation derivative.** δ₁ needs ⊙ σ′(**z**₁). Without it, the gradient check fails exactly as shown.
- **Using W instead of Wᵀ going backwards.** Shapes catch this: δₗ must have the size of layer l.
- **Mismatched averaging.** If the loss averages over a batch, every gradient must too (the /4 above).
- **Checking with float32 or a huge h.** Rounding or truncation error then swamps a real bug or invents a fake one.

## Practice problems

1. In the worked example, what is ∂ℓ/∂b₂, and what is ∂ℓ/∂(b₁)₂?
2. What shape is ∂ℓ/∂W₁ for a network with D = 784 inputs and H = 128 hidden units, and how many central-difference loss evaluations would checking all of it take?
3. Replace the hidden sigmoid with ReLU. Write δ₁.
4. A gradient check reports relative error 3 × 10⁻² for **b**₁ and 2 × 10⁻⁹ for every other group. Where is the bug most likely?

## Solutions

1. ∂ℓ/∂b₂ = δ₂ ≈ −0.509343, and ∂ℓ/∂(b₁)₂ = (δ₁)₂ ≈ 0.057261.
2. H × D = 128 × 784, the shape of W₁. Two evaluations per entry: 2 × 100,352 = 200,704 loss evaluations, which is why gradient checks use tiny networks.
3. δ₁ = (δ₂**w**₂) ⊙ 1[**z**₁ > 0], where the indicator is 1 for positive entries and 0 otherwise.
4. In the line that computes the bias gradient of the hidden layer. δ₁ itself must be right, because ∂ℓ/∂W₁ = δ₁**x**ᵀ passes, so the error is local to ∂ℓ/∂**b**₁, for example summing over the wrong axis.`,
          keyTerms: [
            { term: "Backpropagation", definition: "Reverse-mode differentiation through a network: δₗ = (Wₗ₊₁ᵀδₗ₊₁) ⊙ f′(zₗ), ∂L/∂Wₗ = δₗaₗ₋₁ᵀ." },
            { term: "Delta (δₗ)", definition: "∂L/∂zₗ, the gradient of the loss with respect to a layer's pre-activations." },
            { term: "Gradient checking", definition: "Comparing analytic gradients with central differences using a relative error." },
            { term: "Relative error", definition: "‖g_a − g_n‖/(‖g_a‖ + ‖g_n‖), a scale-free measure of disagreement between two gradients." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Backpropagation for a two-layer network on lists",
            prompt: `The starter defines the network of this lesson with plain lists and a working \`loss\`. Write \`backward(x, y, W1, b1, w2, b2)\` that returns \`(gW1, gb1, gw2, gb2)\`:

- \`gW1\` is a list of H rows of D numbers (same shape as \`W1\`), \`gb1\` and \`gw2\` are lists of H numbers, \`gb2\` is a number.
- Use δ₂ = p − y, gw2 = δ₂·a, gb2 = δ₂, δ₁ = δ₂·w2 ⊙ a ⊙ (1 − a), gW1[i][j] = δ₁[i]·x[j], gb1 = δ₁.

The tests compare your result with the worked example and with central differences of \`loss\`.`,
            starter: `import math


def sig(z):
    return 1 / (1 + math.exp(-z))


def forward(x, W1, b1, w2, b2):
    a = [sig(sum(wij * xj for wij, xj in zip(row, x)) + bi) for row, bi in zip(W1, b1)]
    p = sig(sum(w * ai for w, ai in zip(w2, a)) + b2)
    return a, p


def loss(x, y, W1, b1, w2, b2):
    _, p = forward(x, W1, b1, w2, b2)
    return -(y * math.log(p) + (1 - y) * math.log(1 - p))


def backward(x, y, W1, b1, w2, b2):
    a, p = forward(x, W1, b1, w2, b2)
    H, D = len(W1), len(x)
    return [[0.0] * D for _ in range(H)], [0.0] * H, [0.0] * H, 0.0
`,
            solution: `import math


def sig(z):
    return 1 / (1 + math.exp(-z))


def forward(x, W1, b1, w2, b2):
    a = [sig(sum(wij * xj for wij, xj in zip(row, x)) + bi) for row, bi in zip(W1, b1)]
    p = sig(sum(w * ai for w, ai in zip(w2, a)) + b2)
    return a, p


def loss(x, y, W1, b1, w2, b2):
    _, p = forward(x, W1, b1, w2, b2)
    return -(y * math.log(p) + (1 - y) * math.log(1 - p))


def backward(x, y, W1, b1, w2, b2):
    a, p = forward(x, W1, b1, w2, b2)
    d2 = p - y
    gw2 = [d2 * ai for ai in a]
    d1 = [d2 * w * ai * (1 - ai) for w, ai in zip(w2, a)]
    gW1 = [[di * xj for xj in x] for di in d1]
    return gW1, d1, gw2, d2
`,
            tests: [
              { name: "worked example: gW1", check: "all(abs(u - v) < 1e-6 for u, v in zip(sum(backward([1.0, 2.0], 1, [[0.1, -0.2], [0.4, 0.3]], [0.0, 0.1], [0.5, -0.6], 0.2)[0], []), [-0.062257, -0.124513, 0.057261, 0.114523]))" },
              { name: "worked example: gw2 and gb2", check: "all(abs(u - v) < 1e-6 for u, v in zip(backward([1.0, 2.0], 1, [[0.1, -0.2], [0.4, 0.3]], [0.0, 0.1], [0.5, -0.6], 0.2)[2] + [backward([1.0, 2.0], 1, [[0.1, -0.2], [0.4, 0.3]], [0.0, 0.1], [0.5, -0.6], 0.2)[3]], [-0.216755, -0.38214, -0.509343]))" },
              { name: "gW1[1][0] matches a central difference (label 0)", check: "abs(backward([0.5, -1.0, 2.0], 0, [[0.2, 0.1, -0.3], [-0.5, 0.4, 0.2]], [0.1, -0.1], [1.0, -0.7], 0.05)[0][1][0] - (loss([0.5, -1.0, 2.0], 0, [[0.2, 0.1, -0.3], [-0.5 + 1e-6, 0.4, 0.2]], [0.1, -0.1], [1.0, -0.7], 0.05) - loss([0.5, -1.0, 2.0], 0, [[0.2, 0.1, -0.3], [-0.5 - 1e-6, 0.4, 0.2]], [0.1, -0.1], [1.0, -0.7], 0.05)) / 2e-6) < 1e-8" },
              { name: "gb1[0] matches a central difference", check: "abs(backward([0.5, -1.0, 2.0], 0, [[0.2, 0.1, -0.3], [-0.5, 0.4, 0.2]], [0.1, -0.1], [1.0, -0.7], 0.05)[1][0] - (loss([0.5, -1.0, 2.0], 0, [[0.2, 0.1, -0.3], [-0.5, 0.4, 0.2]], [0.1 + 1e-6, -0.1], [1.0, -0.7], 0.05) - loss([0.5, -1.0, 2.0], 0, [[0.2, 0.1, -0.3], [-0.5, 0.4, 0.2]], [0.1 - 1e-6, -0.1], [1.0, -0.7], 0.05)) / 2e-6) < 1e-8" },
            ],
            hints: [
              "Run forward first to get a and p; everything in the backward pass reuses them.",
              "gW1 is an outer product: one row per hidden unit, one column per input.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "In a two-layer sigmoid network, δ₂ = −0.5, w₂ = (0.4, −1.0) and the hidden activations are a = (0.5, 0.2). What is the first component of δ₁ = (δ₂w₂) ⊙ a ⊙ (1 − a)? Give a decimal, using - for a negative: ____",
              accept: ["-0.05", "−0.05", "-.05", "−.05"],
              explain: "(δ₂w₂)₁ = −0.5 × 0.4 = −0.2, and a₁(1 − a₁) = 0.5 × 0.5 = 0.25, so (δ₁)₁ = −0.2 × 0.25 = −0.05.",
            },
            {
              type: "scenario",
              scenario: "A gradient check on a two-layer network gives relative error 4 × 10⁻⁹ for w₂ and b₂, but 0.6 for W₁ and b₁.",
              prompt: "Which bug fits these results best?",
              options: [
                "The σ′(z₁) factor is missing from δ₁",
                "The output delta uses y − p instead of p − y",
                "The step h = 10⁻⁵ is too small for float64",
                "The loss is averaged but the gradients are summed",
              ],
              answer: 0,
              feedback: [
                "Correct: the output-layer gradients pass, so δ₂ is right; the error starts where δ₁ is formed.",
                "A sign error in δ₂ would break every group, including w₂ and b₂.",
                "h = 10⁻⁵ is the recommended size in double precision, and the passing groups show the check works.",
                "A scaling mismatch would affect every parameter group, not only the first layer.",
              ],
              explain: "Errors confined to the first layer point at the step that carries δ₂ into the hidden layer: the multiplication by w₂ and the activation derivative.",
            },
          ],
          takeaways: [
            "Backpropagation in vector form: δₗ = (Wₗ₊₁ᵀδₗ₊₁) ⊙ f′(zₗ) and ∂L/∂Wₗ = δₗaₗ₋₁ᵀ.",
            "Gradient checking compares analytic gradients with central differences; use the relative error, float64 and h ≈ 10⁻⁵.",
            "Checking parameter groups separately localises a backpropagation bug to one layer.",
            "Start hidden weights at random values: identical hidden units get identical gradients and never separate.",
          ],
        },
        {
          id: "integrals-and-expectations",
          title: "Integrals, Riemann sums and expectations",
          objectives: [
            "Approximate a definite integral with left, right and midpoint Riemann sums and compute one exactly as a limit",
            "State and apply the fundamental theorem of calculus",
            "Compute expectations of continuous random variables as integrals and connect them to training losses",
          ],
          body: `**Builds on:** Lesson 2 (limits), Lesson 3 (derivatives), Lesson 6 (exp and log), Lesson 15 (mini-batch averages), and densities as areas and expectation from [Probability and Statistics for Computer Science](#/course/probability-and-statistics-for-cs).

Derivatives measure rates of change; integrals measure accumulation. In machine learning integrals appear mainly as **expectations**, the averages that every training loss estimates.

## Area as a limit of sums

To find the area under f(x) ≥ 0 between a and b, cut [a, b] into n strips of width Δx = (b − a)/n, approximate each strip by a rectangle, and add:

\`\`\`text
Sₙ = Σᵢ₌₁ⁿ f(cᵢ) · Δx
\`\`\`

This is a **Riemann sum**. The sample point cᵢ can be the left end, the right end or the midpoint of strip i. For a continuous function, all three choices approach the same number as n → ∞. That limit is the **definite integral**:

\`\`\`text
∫ₐᵇ f(x) dx = lim_{n→∞} Σᵢ₌₁ⁿ f(cᵢ) Δx
\`\`\`

Where f is negative, the integral counts that area as negative.

## An integral from the definition

Take ∫₀¹ x² dx with right endpoints, xᵢ = i/n and Δx = 1/n. Using the formula Σᵢ₌₁ⁿ i² = n(n + 1)(2n + 1)/6, which you can check by induction:

\`\`\`text
Sₙ = Σ (i/n)² · (1/n) = (1/n³) Σ i² = (n + 1)(2n + 1) / (6n²)
   = (2n² + 3n + 1)/(6n²) = 1/3 + 1/(2n) + 1/(6n²)  →  1/3
\`\`\`

The error of the right sum is about 1/(2n): halve the strip width and the error halves. The midpoint rule is far better, with error proportional to 1/n². This is the same pattern as forward against central differences in Lesson 3.

## The fundamental theorem of calculus

Riemann sums are tedious. The **fundamental theorem of calculus** connects integrals to derivatives and makes most of them easy.

**Part 1.** For continuous f, define A(x) = ∫ₐˣ f(t) dt, the area from a up to x. Then A′(x) = f(x).

*Sketch.* A(x + h) − A(x) is the area of a thin strip of width h under f near x, which is about f(x)·h. Dividing by h and letting h → 0 gives f(x), using continuity.

**Part 2.** If F is any function with F′ = f on [a, b] (an **antiderivative**), then

\`\`\`text
∫ₐᵇ f(x) dx = F(b) − F(a)
\`\`\`

*Reason.* A and F have the same derivative, so A − F has derivative 0 and is a constant. Since A(a) = 0, A(x) = F(x) − F(a). Put x = b.

Reading the derivative rules backwards gives antiderivatives: xⁿ⁺¹/(n + 1) for xⁿ (n ≠ −1), exp(x) for exp(x), and log x for 1/x on x > 0. So ∫₀¹ x² dx = 1³/3 − 0 = 1/3, as the limit showed.

## Expectations as integrals

A continuous random variable X has a **density** p(x) ≥ 0 with ∫ p(x) dx = 1 over its range. Probabilities are areas: the probability that X lands in [a, b] is ∫ₐᵇ p(x) dx. The **expectation** of g(X) is the density-weighted average

\`\`\`text
E[g(X)] = ∫ g(x) p(x) dx
\`\`\`

which is the continuous version of a probability-weighted sum. For X uniform on [0, 1], p(x) = 1, so E[X] = ∫₀¹ x dx = 1/2 and E[X²] = 1/3, the integral above. The variance is E[X²] − E[X]² = 1/3 − 1/4 = 1/12. For an exponential variable with rate λ, p(x) = λ·exp(−λx) on x ≥ 0, and E[X] = 1/λ; the code below checks this with SymPy, and the exercise with a Riemann sum.

This is what training estimates. The true objective is the **expected loss** over the data distribution, R(**w**) = E[ℓ(**w**; X)]. The training-set average (1/n) Σ ℓ(**w**; **x**ᵢ) is a sample estimate of it, and a mini-batch average is a smaller one. Under mild smoothness conditions you can differentiate under the integral, so ∇R = E[∇ℓ]: the expected gradient is the gradient of the expected loss. That is the deeper reason mini-batch gradients point the right way on average.

## Worked example

Find E[X²] for X uniform on [0, 2], exactly and with a midpoint Riemann sum with n = 4.

1. Uniform on [0, 2] means p(x) = 1/2 on [0, 2], so that the total area is 2 × 1/2 = 1.
2. E[X²] = ∫₀² x² · (1/2) dx = (1/2) · [x³/3]₀² = (1/2)(8/3) = 4/3 ≈ 1.3333.
3. Midpoint sum: Δx = 0.5, midpoints 0.25, 0.75, 1.25, 1.75.
4. Values of x²·p(x): 0.03125, 0.28125, 0.78125, 1.53125, which add to 2.625.
5. Multiply by Δx: 2.625 × 0.5 = 1.3125, within 0.021 of 4/3 with only four strips.

## In code

Left, right and midpoint sums for ∫₀¹ x² dx, showing the 1/n and 1/n² error rates:

\`\`\`python
def riemann(f, a, b, n, rule):
    dx = (b - a) / n
    offset = {"left": 0.0, "mid": 0.5, "right": 1.0}[rule]
    return sum(f(a + (i + offset) * dx) for i in range(n)) * dx

f = lambda x: x * x
for n in [10, 100, 1000]:
    errs = [abs(riemann(f, 0, 1, n, r) - 1 / 3) for r in ("left", "right", "mid")]
    print(f"n={n:>5}  left err={errs[0]:.2e}  right err={errs[1]:.2e}  mid err={errs[2]:.2e}")
\`\`\`

\`\`\`text
n=   10  left err=4.83e-02  right err=5.17e-02  mid err=8.33e-04
n=  100  left err=4.98e-03  right err=5.02e-03  mid err=8.33e-06
n= 1000  left err=5.00e-04  right err=5.00e-04  mid err=8.33e-08
\`\`\`

SymPy integrates exactly, and a seeded Monte Carlo average estimates the same expectation as a mini-batch would:

\`\`\`python
import numpy as np
import sympy as sp

x, lam = sp.symbols("x lambda", positive=True)
print(sp.integrate(x**2, (x, 0, 1)), sp.integrate(x**2 / 2, (x, 0, 2)))
print(sp.integrate(x * lam * sp.exp(-lam * x), (x, 0, sp.oo)))

rng = np.random.default_rng(0)
for n in [100, 10000, 1000000]:
    print(f"Monte Carlo E[X^2], X uniform on [0, 2], n={n:>7}: {np.mean(rng.uniform(0, 2, n) ** 2):.4f}")
\`\`\`

\`\`\`text
1/3 4/3
1/lambda
Monte Carlo E[X^2], X uniform on [0, 2], n=    100: 1.5700
Monte Carlo E[X^2], X uniform on [0, 2], n=  10000: 1.3307
Monte Carlo E[X^2], X uniform on [0, 2], n=1000000: 1.3344
\`\`\`

To see a Riemann sum, run this locally. It draws the curve y = x² over [0, 1] with eight right-endpoint rectangles whose tops sit on the curve at their right edges, so they overshoot the area slightly.

\`\`\`python
import numpy as np
import matplotlib.pyplot as plt

xs = np.linspace(0, 1, 200)
plt.plot(xs, xs**2)
n = 8
edges = np.linspace(0, 1, n + 1)
plt.bar(edges[:-1], edges[1:] ** 2, width=1 / n, align="edge", alpha=0.3, edgecolor="k")
plt.show()
\`\`\`

## Common mistakes

- **Forgetting Δx.** A Riemann sum is Σ f(cᵢ)·Δx; without Δx it grows with n instead of converging.
- **Dropping the density in an expectation.** E[g(X)] = ∫ g(x)p(x) dx. For X uniform on [0, 2], p = 1/2, not 1.
- **Using xⁿ⁺¹/(n + 1) for n = −1.** The antiderivative of 1/x is log x.

## Practice problems

1. Compute ∫₀² (3x² + 1) dx.
2. Compute the right Riemann sum for ∫₀¹ x dx with n = 4, and compare it with the exact value.
3. For X uniform on [0, 1], compute E[X], E[X²] and Var(X).
4. Find the derivative of A(x) = ∫₀ˣ exp(−t²) dt.

## Solutions

1. An antiderivative is x³ + x, so the integral is (8 + 2) − 0 = 10.
2. Δx = 1/4 and right endpoints 1/4, 2/4, 3/4, 1: (1/4)(1/4 + 1/2 + 3/4 + 1) = (1/4)(2.5) = 0.625. The exact value is 1/2, so the right sum overestimates by 0.125 for this increasing function.
3. E[X] = 1/2, E[X²] = 1/3, Var(X) = 1/3 − 1/4 = 1/12.
4. By part 1 of the fundamental theorem, A′(x) = exp(−x²), even though this integral has no formula in elementary functions.`,
          keyTerms: [
            { term: "Riemann sum", definition: "Σ f(cᵢ)Δx, the total area of rectangles approximating the area under f." },
            { term: "Definite integral", definition: "The limit of Riemann sums as the strip width shrinks to 0." },
            { term: "Fundamental theorem of calculus", definition: "d/dx ∫ₐˣ f(t) dt = f(x), and ∫ₐᵇ f(x) dx = F(b) − F(a) for any antiderivative F." },
            { term: "Density", definition: "A function p(x) ≥ 0 with total integral 1; probabilities are areas under it." },
            { term: "Expectation", definition: "E[g(X)] = ∫ g(x)p(x) dx, the density-weighted average of g." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Riemann sums and expectations",
            prompt: `Write two functions:

- \`riemann(f, a, b, n, rule)\` returns the Riemann sum of f over [a, b] with n strips, where \`rule\` is \`"left"\`, \`"right"\` or \`"mid"\`.
- \`expectation(g, density, a, b, n)\` returns the midpoint Riemann sum of g(x)·density(x) over [a, b], an estimate of E[g(X)].

For example, \`riemann(lambda x: x, 0, 1, 4, "right")\` is 0.625, and \`expectation(lambda x: x * x, lambda x: 0.5, 0, 2, 4)\` is 1.3125.`,
            starter: `def riemann(f, a, b, n, rule):
    dx = (b - a) / n
    return sum(f(a + i * dx) for i in range(n))


def expectation(g, density, a, b, n):
    return 0.0
`,
            solution: `def riemann(f, a, b, n, rule):
    dx = (b - a) / n
    offset = {"left": 0.0, "mid": 0.5, "right": 1.0}[rule]
    return sum(f(a + (i + offset) * dx) for i in range(n)) * dx


def expectation(g, density, a, b, n):
    return riemann(lambda x: g(x) * density(x), a, b, n, "mid")
`,
            tests: [
              { name: "right sum for x on [0, 1] with n = 4", check: "abs(riemann(lambda x: x, 0, 1, 4, 'right') - 0.625) < 1e-12" },
              { name: "left and midpoint sums for x squared", check: "abs(riemann(lambda x: x * x, 0, 1, 10, 'left') - 0.285) < 1e-12 and abs(riemann(lambda x: x * x, 0, 1, 10, 'mid') - 0.3325) < 1e-12" },
              { name: "midpoint converges to 1/3", check: "abs(riemann(lambda x: x * x, 0, 1, 1000, 'mid') - 1 / 3) < 1e-6" },
              { name: "worked example E[X^2] for uniform [0, 2]", check: "abs(expectation(lambda x: x * x, lambda x: 0.5, 0, 2, 4) - 1.3125) < 1e-12" },
              { name: "exponential mean is 1/rate", check: "abs(expectation(lambda x: x, lambda x: 2 * __import__('math').exp(-2 * x), 0, 30, 30000) - 0.5) < 1e-6" },
            ],
            hints: [
              "The left, midpoint and right sample points of strip i are a + (i + 0)·dx, a + (i + 0.5)·dx and a + (i + 1)·dx.",
              "An expectation is the integral of g(x)·density(x), so reuse riemann with the midpoint rule.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "Compute ∫₀¹ x² dx exactly. Give a fraction or a decimal to 3 places: ____",
              accept: ["1/3", "0.333", ".333", "0.3333"],
              explain: "An antiderivative of x² is x³/3, so the integral is 1/3 − 0 = 1/3.",
            },
            {
              type: "single",
              prompt: "X is uniform on [0, 4], so its density is 1/4 there. What is E[X]?",
              options: ["2", "8", "1/2", "4"],
              answer: 0,
              feedback: [
                "Correct: ∫₀⁴ x · (1/4) dx = (1/4)(16/2) = 2, the midpoint of the interval.",
                "This is ∫₀⁴ x dx without the density 1/4.",
                "This integrates x·(1/4) only over [0, 2], or confuses the density with the mean.",
                "This is the right end of the interval, not the average.",
              ],
              explain: "E[X] = ∫ x p(x) dx = ∫₀⁴ x/4 dx = (1/4)(x²/2) from 0 to 4 = 2.",
            },
          ],
          takeaways: [
            "A definite integral is the limit of Riemann sums; midpoint sums converge much faster than left or right sums.",
            "The fundamental theorem: ∫ₐᵇ f = F(b) − F(a) for an antiderivative F, and d/dx ∫ₐˣ f = f(x).",
            "Expectations are integrals against a density; training losses and mini-batch gradients are sample estimates of them.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "For f(x, y) = x·y + y at (x, y) = (3, −2), what does the backward pass give for ȳ?",
            options: ["4", "3", "−2", "1"],
            answer: 0,
            feedback: [
              "Correct: x̄ comes from one route, but y has two: x = 3 through the product and 1 directly.",
              "This keeps only the route through the product x·y.",
              "This is x̄ = y, the adjoint of x, not of y.",
              "This keeps only the direct route into the sum.",
            ],
            explain: "ȳ = (∂(xy)/∂y)·1 + 1 = x + 1 = 4.",
          },
          {
            type: "fill",
            prompt: "Compute ∫₁³ 2x dx. Give a whole number: ____",
            accept: ["8", "8.0"],
            explain: "An antiderivative is x², so the integral is 9 − 1 = 8.",
          },
          {
            type: "multi",
            prompt: "Which statements about reverse-mode differentiation are true? Select all that apply.",
            options: [
              "One backward pass gives the gradient with respect to every parameter",
              "Adjoints from different children are multiplied",
              "The backward pass reuses values stored during the forward pass",
              "It gives a numerical approximation with error proportional to h²",
              "It needs one pass per parameter",
            ],
            answers: [0, 2],
            feedback: [
              "True: that is why it suits one scalar loss and many parameters.",
              "False: factors multiply along one route, but contributions from different children are added.",
              "True: local derivatives such as s(1 − s) need the forward values.",
              "False: it is exact up to rounding; h² describes central differences.",
              "False: that describes forward mode for a scalar loss.",
            ],
            explain: "Reverse mode is the exact chain rule run backwards once, accumulating over routes and reading stored forward values.",
          },
          {
            type: "scenario",
            scenario: "After a refactor, a network trains more slowly. A gradient check gives relative error 2 × 10⁻⁹ for the output layer and 0.4 for the hidden layer. The new hidden activation is ReLU, and the check uses h = 10⁻⁵ at random inputs.",
            prompt: "What should you investigate first?",
            options: [
              "Whether δ₁ multiplies by the ReLU derivative 1[z₁ > 0]",
              "Whether the output delta is p − y",
              "Whether h should be 10⁻¹⁵ for higher accuracy",
              "Whether the loss should be squared error instead of cross-entropy",
            ],
            answer: 0,
            feedback: [
              "Correct: the output layer passes, so the bug enters where δ₂ is carried through the new activation.",
              "If δ₂ were wrong, the output-layer check would fail too.",
              "A tiny h causes cancellation error; 10⁻⁵ is appropriate.",
              "Changing the loss does not fix a backward pass that mishandles the activation.",
            ],
            explain: "A hidden-only failure after changing the hidden activation points at the activation-derivative factor in δ₁. A few ReLU kinks can perturb individual entries, but not by 0.4 overall.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "In this autodiff Value class, f = (a + b)·b reports b.grad = 3 instead of 8. Click the line with the bug.",
            code: `def backward(self):
    order = topological_order(self)
    self.grad = 1.0
    for v in reversed(order):
        for p, g in zip(v.parents, v.local_grads):
            p.grad = v.grad * g`,
            answerLine: 6,
            fix: "            p.grad += v.grad * g",
            explain: "Adjoints must accumulate over every child. Assigning overwrites the contribution from the other route.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the hidden-layer delta for a sigmoid hidden layer with activations a.",
            code: `delta1 = [delta2 * w * ai * (1 - ____) for w, ai in zip(w2, a)]`,
            accept: ["ai"],
            explain: "σ′(z) = a(1 − a), so the factor is `ai * (1 - ai)`.",
          },
          {
            type: "order",
            prompt: "Order the computations in one backpropagation step for the two-layer network of this module, finishing all the gradients of one layer before moving back to the layer before it.",
            items: [
              "Forward pass: z₁, a, z₂ and p, keeping the values",
              "δ₂ = p − y",
              "Gradients of w₂ and b₂ from δ₂ and a",
              "δ₁ = (δ₂w₂) ⊙ a ⊙ (1 − a)",
              "Gradients of W₁ and b₁ from δ₁ and x",
            ],
            explain: "Forward first; then the output delta and its parameters; then carry the delta back to the hidden layer and finish with its parameters.",
          },
          {
            type: "short",
            prompt: "Use a Riemann sum to explain why ∫₀¹ x² dx = 1/3.",
            modelAnswer:
              "Split [0, 1] into n strips of width 1/n and use right endpoints i/n. The sum is Σ (i/n)²(1/n) = (1/n³)Σ i² = (n + 1)(2n + 1)/(6n²) = 1/3 + 1/(2n) + 1/(6n²). As n → ∞ the extra terms vanish, so the limit, the integral, is 1/3. The fundamental theorem agrees: x³/3 evaluated from 0 to 1 is 1/3.",
            keyPoints: [
              "Write the sum with Δx = 1/n and sample points i/n",
              "Use Σ i² = n(n + 1)(2n + 1)/6 to get (n + 1)(2n + 1)/(6n²)",
              "Take the limit as n → ∞ to get 1/3",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "A tiny automatic-differentiation engine, verified",
    brief: `Machine learning libraries compute gradients with reverse-mode automatic differentiation. In this project you build a small version yourself, in plain Python using only the standard library modules \`math\` and \`random\`, and use it to train two models. Nothing is trusted without evidence: every gradient your engine produces must pass a gradient check against central differences.

You will extend the \`Value\` class from Lesson 16 into a scalar autodiff engine, train logistic regression on a small data set, train a two-layer network on XOR, and write a short report explaining the calculus behind each component: which local derivative each operation uses, why adjoints accumulate, and how you chose the learning rate. The result is a portfolio piece that shows you understand backpropagation from the chain rule up.`,
    requirements: [
      "A Value class supporting +, −, ×, division, integer powers, exp, log, sigmoid and ReLU, each with the correct local derivative (ReLU′(0) = 0)",
      "backward() computes adjoints in reverse topological order and accumulates contributions from every child",
      "A zero_grad step (or equivalent) so that repeated training steps do not add stale gradients",
      "A gradient-check function that compares every parameter's gradient with a central difference (h = 10⁻⁵) and reports the relative error of each parameter group, using the norm formula from Lesson 17",
      "Logistic regression with average binary cross-entropy, trained by gradient descent using only the engine's gradients",
      "A two-layer network with at least 3 hidden units, trained on XOR to an average cross-entropy below 0.05",
      "A written report (about 500–800 words) deriving σ′ = σ(1 − σ), ∂ℓ/∂z = p − y and the backpropagation rule for δ, and explaining the learning rate chosen with reference to the 2/L condition",
    ],
    milestones: [
      {
        id: "engine-core",
        title: "Engine core",
        description: "Implement Value with +, ×, the elementary functions and backward with accumulation.",
        checks: [
          "f = (a + b)·b at (2, 3) gives a.grad = 3 and b.grad = 8",
          "x·x·x at x = 2 gives x.grad = 12",
          "log(exp(x)) at x = 0.7 gives x.grad = 1 to within 10⁻¹²",
        ],
      },
      {
        id: "gradient-checker",
        title: "Gradient checker",
        description: "Write the central-difference checker and run it on random expressions built from every operation. Keep the inputs of log and division away from 0, and the inputs of ReLU away from its kink.",
        checks: [
          "Relative error below 10⁻⁷ for at least five random expressions that use every operation",
          "A deliberately broken local derivative (for example sigmoid with s(1 + s)) is flagged with relative error above 10⁻³",
        ],
      },
      {
        id: "logistic-regression",
        title: "Logistic regression",
        description: "Train logistic regression on the OR data set using the engine and check its gradient against p − y.",
        checks: [
          "At zero weights the average loss is log 2 ≈ 0.6931",
          "The engine's gradient at zero weights equals (1/n)Σ(pᵢ − yᵢ)xᵢ = (−0.25, −0.25) with bias gradient −0.25",
          "After 1,000 full-batch steps with learning rate 1 from zero weights, the average loss is below 0.01",
        ],
      },
      {
        id: "two-layer-network",
        title: "Two-layer network on XOR",
        description: "Train a network with sigmoid hidden units on XOR and gradient-check it before training. Start from random weights such as random.gauss(0, 1), not from zeros or tiny values (Lesson 17). If the loss stalls although the gradient check passes, change the seed, use 4 to 8 hidden units or set the learning rate near 1.",
        checks: [
          "Gradient check passes for each parameter group (W₁, b₁, w₂, b₂) at the initial weights: relative error below 10⁻⁷ or, where both gradients are close to 0, a difference below 10⁻⁹",
          "Average cross-entropy falls below 0.05, and all four predictions are on the correct side of 0.5",
        ],
      },
      {
        id: "report",
        title: "Report",
        description: "Write up the derivations and the evidence.",
        checks: [
          "Derivations of σ′, ∂ℓ/∂z = p − y and δ₁ = (δ₂w₂) ⊙ a ⊙ (1 − a) are complete and correct",
          "Gradient-check results and a loss curve (a table or text plot) are included",
        ],
      },
    ],
    testCases: [
      {
        name: "Shared input accumulates",
        steps: "Build f = (a + b)·b with a = 2 and b = 3, then call f.backward().",
        expected: "f.data = 15, a.grad = 3 and b.grad = 8.",
      },
      {
        name: "Cube rule through repeated use",
        steps: "Build g = x·x·x with x = 2 and call g.backward().",
        expected: "g.data = 8 and x.grad = 12.",
      },
      {
        name: "Sigmoid neuron",
        steps: "Build L = (σ(0.5·1 + (−0.25)·2 + 0.1) − 1)² from Values w₁ = 0.5, w₂ = −0.25, b = 0.1 and call backward.",
        expected: "L ≈ 0.225645, w₁.grad ≈ −0.236918, w₂.grad ≈ −0.473835 and b.grad ≈ −0.236918 (6 decimal places).",
      },
      {
        name: "Logistic regression on OR",
        steps: "Inputs (0,0), (0,1), (1,0), (1,1) with labels 0, 1, 1, 1. Start from w = (0, 0), b = 0 and take 1,000 full-batch gradient descent steps with learning rate 1.",
        expected: "The initial loss is 0.6931; after training the average loss is below 0.01 and w₁ = w₂ by symmetry.",
      },
      {
        name: "Gradient check catches a bug",
        steps: "Replace the sigmoid local derivative with s(1 + s) and run the gradient checker on the sigmoid neuron.",
        expected: "The relative error for every weight is above 10⁻³, and restoring s(1 − s) brings it below 10⁻⁷.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness of the engine",
        levels: {
          excellent: "Every operation has the correct local derivative, adjoints accumulate, and all test cases and gradient checks pass.",
          proficient: "The core operations are correct and most checks pass; one edge case (such as ReLU at 0 or reusing a node) is mishandled.",
          developing: "Gradients are wrong for shared inputs or for at least one operation, and gradient checks fail.",
        },
      },
      {
        criterion: "Verification",
        levels: {
          excellent: "Gradient checks with relative errors cover every operation and both models, including a demonstration that a planted bug is caught.",
          proficient: "Gradient checks cover both models, but not every operation or no planted bug.",
          developing: "Gradients are checked by eye or not at all.",
        },
      },
      {
        criterion: "Training",
        levels: {
          excellent: "Both models reach their loss targets; the learning rate is justified with the 2/L condition and a loss curve is shown.",
          proficient: "Both models reach their targets, with little justification of the learning rate.",
          developing: "At least one model fails to reach its target or training diverges.",
        },
      },
      {
        criterion: "Mathematical explanation",
        levels: {
          excellent: "The derivations are complete, correct and connected to the code line by line.",
          proficient: "The derivations are correct but skip steps or are not linked to the code.",
          developing: "Derivations are missing, incorrect or copied without explanation.",
        },
      },
    ],
    estimatedMinutes: 420,
    stretch: [
      "Add vector operations (dot products) so a layer is one node instead of many scalars, and compare speed",
      "Add momentum and compare the number of steps to reach the XOR target",
      "Implement forward-mode differentiation with dual numbers and compare it with reverse mode on a function of one input and many outputs",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which expression defines the derivative f′(a)?",
        options: [
          "lim_{h→0} (f(a + h) − f(a))/h",
          "(f(a + h) − f(a))/h for h = 0.001",
          "lim_{h→0} (f(a + h) − f(a))",
          "lim_{x→a} f(x)",
        ],
        answer: 0,
        feedback: [
          "Correct: the limit of the difference quotient.",
          "This is a numerical estimate with a fixed h, not the derivative itself.",
          "Without dividing by h this limit is 0 for every continuous f.",
          "This is the limit of f itself, which for continuous f is its value at a, not its slope.",
        ],
        explain: "The derivative at a is the limit, as h → 0, of the secant slope: the change in f over [a, a + h] divided by h.",
      },
      {
        type: "fill",
        prompt: "Using the limit definition, f(x) = 2x² has f′(3) = ____. Give a whole number.",
        accept: ["12", "12.0"],
        explain: "(2(3 + h)² − 18)/h = (12h + 2h²)/h = 12 + 2h → 12.",
      },
      {
        type: "single",
        prompt: "What is the derivative of σ(3x), where σ is the sigmoid?",
        options: ["3σ(3x)(1 − σ(3x))", "σ(3x)(1 − σ(3x))", "3σ(x)(1 − σ(x))", "3σ(3x)(1 + σ(3x))"],
        answer: 0,
        feedback: [
          "Correct: σ′ evaluated at the inner function, times the inner derivative 3.",
          "This forgets the inner derivative 3.",
          "The outer derivative must be evaluated at 3x, not x.",
          "σ′ is σ(1 − σ), not σ(1 + σ).",
        ],
        explain: "Chain rule: σ′(3x)·3 = 3σ(3x)(1 − σ(3x)).",
      },
      {
        type: "scenario",
        scenario: "Gradient descent on the one-weight least-squares loss L(w) = (1/n) Σ (w·xᵢ − yᵢ)², with some xᵢ ≠ 0, stops at a weight where L′(w) = 0.",
        prompt: "Could another weight give a lower loss?",
        options: [
          "No, this critical point is the global minimum",
          "Yes, a lower valley may exist elsewhere",
          "Yes, unless L″ is negative at that weight",
          "It depends on the learning rate used to reach that weight",
        ],
        answer: 0,
        feedback: [
          "Correct: L″ = (2/n)Σxᵢ² > 0, so L is convex and its only critical point is the global minimum.",
          "A convex function has no separate valleys; this worry applies to neural networks, not to this loss.",
          "L″ is positive everywhere here; and a negative L″ would mean a maximum, not a better minimum elsewhere.",
          "The learning rate affects how you reach the point, not whether it is the minimum.",
        ],
        explain: "For a convex function every local minimum is global, and one-weight least squares has L″ = (2/n)Σxᵢ² > 0.",
      },
      {
        type: "fill",
        prompt: "For the model prediction = w·x with data xs = [1, 2, 3] and ys = [1, 2, 2], find the least-squares weight w⋆ = Σxᵢyᵢ / Σxᵢ². Give a fraction or a decimal to 3 places: ____",
        accept: ["11/14", "0.786", ".786"],
        explain: "Σxᵢyᵢ = 1 + 4 + 6 = 11 and Σxᵢ² = 14, so w⋆ = 11/14 ≈ 0.786.",
      },
      {
        type: "single",
        prompt: "What is the gradient of f(w) = ‖w‖² + w · x with respect to w, for a fixed vector x?",
        options: ["2w + x", "2‖w‖ + x", "w + x", "2w + w · x"],
        answer: 0,
        feedback: [
          "Correct: ∂(wⱼ²)/∂wⱼ = 2wⱼ and ∂(w · x)/∂wⱼ = xⱼ.",
          "‖w‖ is a number; the gradient must be a vector with one entry per weight.",
          "This forgets the factor 2 from differentiating wⱼ².",
          "w · x is a number; its gradient with respect to w is the vector x.",
        ],
        explain: "Component j of the gradient is 2wⱼ + xⱼ, so ∇f = 2w + x.",
      },
      {
        type: "multi",
        prompt: "A twice-differentiable loss has Hessian H at a point where ∇L = 0. Which statements are true? Select all that apply.",
        options: [
          "H is symmetric when the second partials are continuous",
          "If every eigenvalue of H is positive, the point is a local minimum",
          "If H has eigenvalues of both signs, the point is a saddle",
          "If H has a zero eigenvalue, the point is a maximum",
          "If every eigenvalue of H is positive, the point is the global minimum",
        ],
        answers: [0, 1, 2],
        feedback: [
          "True: by Schwarz's theorem the mixed partials are equal.",
          "True: the second-order approximation curves upwards in every direction.",
          "True: the function curves up along some directions and down along others.",
          "False: a zero eigenvalue makes the test inconclusive, as f″ = 0 does in one variable.",
          "False: H describes the curvature near this one point. A lower minimum may lie elsewhere unless the loss is convex.",
        ],
        explain: "The Hessian is symmetric; positive eigenvalues mean a local minimum, mixed signs a saddle, and zero eigenvalues are inconclusive.",
      },
      {
        type: "scenario",
        scenario: "A quadratic loss has a Hessian with eigenvalues 0.5 and 40. Gradient descent with η = 0.06 explodes after a few steps.",
        prompt: "Which learning rates converge?",
        options: [
          "Any η with 0 < η < 0.05",
          "Any η with 0 < η < 4",
          "Any η with 0 < η < 0.025",
          "Any η with 0 < η < 0.0125",
        ],
        answer: 0,
        feedback: [
          "Correct: η < 2/λ_max = 2/40 = 0.05, which explains why 0.06 diverged.",
          "This is 2/λ_min; the steep direction diverges long before that.",
          "This is 1/λ_max; any η up to twice this still converges, with overshooting.",
          "This is 1/(2λ_max), a quarter of the true limit.",
        ],
        explain: "Each eigen-direction needs |1 − ηλ| < 1; the largest eigenvalue, 40, sets the limit η < 0.05.",
      },
      {
        type: "code",
        language: "python",
        prompt: "Complete the per-example gradient of logistic regression with cross-entropy with respect to the weights.",
        code: `p = 1 / (1 + math.exp(-z))
grad_w = [(p - y) * ____ for xj in x]`,
        accept: ["xj"],
        explain: "∇_w ℓ = (p − y)x, so each component is (p − y)·xⱼ.",
      },
      {
        type: "single",
        prompt: "A softmax classifier outputs p = (0.1, 0.6, 0.3) and the correct class is the third. What is ∇_z ℓ for the cross-entropy loss?",
        options: ["(0.1, 0.6, −0.7)", "(−0.9, 0.6, 0.3)", "(0, 0, −0.7)", "(−0.1, −0.6, 0.7)"],
        answer: 0,
        feedback: [
          "Correct: p − y with y = (0, 0, 1).",
          "This uses the one-hot vector of the first class.",
          "Every logit gets gradient pⱼ − yⱼ, not only the correct one.",
          "This is y − p, the negative of the gradient.",
        ],
        explain: "∇_z ℓ = p − y = (0.1, 0.6, 0.3) − (0, 0, 1) = (0.1, 0.6, −0.7).",
      },
      {
        type: "debug",
        language: "python",
        prompt: "This NumPy function should return the gradient of L = (1/n)‖Xw − y‖², where X is n × d. Click the line with the bug.",
        code: `import numpy as np

def mse_grad(X, y, w):
    n = len(y)
    r = X @ w - y
    return 2 / n * X @ r`,
        answerLine: 6,
        fix: "    return 2 / n * X.T @ r",
        explain: "The gradient is (2/n)Xᵀr. X @ r multiplies an n × d matrix by an n-vector, which fails unless d = n, and is wrong even then.",
      },
      {
        type: "order",
        prompt: "Order the steps of reverse-mode differentiation on a computational graph.",
        items: [
          "Run the forward pass and store every node's value",
          "With the values stored, set the adjoint of the output to 1 and every other adjoint to 0",
          "Start at the output: add its adjoint times each local derivative into its parents' adjoints",
          "Do the same at each earlier node, once all of its children have passed theirs back",
          "When every node has been visited, read the gradient from the adjoints of the input nodes",
        ],
        explain: "Forward values first; seed the output with 1; then sweep backwards from the output in reverse topological order, accumulating; the inputs' adjoints are the gradient.",
      },
      {
        type: "scenario",
        scenario: "A gradient check on a ReLU network gives relative errors around 10⁻⁹ for almost every weight, but about 10⁻² for two weights. Those two weights feed units whose pre-activations are within 10⁻⁶ of zero.",
        prompt: "What is the most likely explanation?",
        options: [
          "The central difference straddles the ReLU kink for those units",
          "The backward pass leaves out the ReLU derivative in each hidden layer",
          "The learning rate is above the 2/L limit",
          "The loss should be averaged instead of summed",
        ],
        answer: 0,
        feedback: [
          "Correct: with h = 10⁻⁵, f(θ + h) and f(θ − h) land on different sides of the corner, so the numerical estimate is unreliable there.",
          "That would break most weights, not two isolated ones.",
          "Gradient checking does not involve the learning rate.",
          "A scaling mismatch would affect every weight equally.",
        ],
        explain: "Isolated failures at pre-activations near 0 are the signature of the ReLU kink; move the check point or use a smooth activation for checking.",
      },
      {
        type: "fill",
        prompt: "A random variable X on [0, 1] has density p(x) = 2x. Compute E[X] = ∫₀¹ x·p(x) dx. Give a fraction or a decimal to 3 places: ____",
        accept: ["2/3", "0.667", ".667", "0.6667"],
        explain: "E[X] = ∫₀¹ x · 2x dx = ∫₀¹ 2x² dx = [2x³/3] from 0 to 1 = 2/3.",
      },
      {
        type: "short",
        prompt: "Explain why reverse-mode differentiation computes the gradient of a scalar loss with respect to millions of parameters at the cost of a few forward passes, while forward mode would not.",
        modelAnswer:
          "Forward mode propagates the derivative with respect to one input through the whole graph, so a full gradient needs one pass per parameter: millions of passes. Reverse mode starts from the single output with adjoint 1 and sweeps backwards once, using the chain rule to pass each node's adjoint to its parents and adding contributions over routes. That one sweep yields the adjoint of every input. Each node does a constant amount of extra work, so the backward pass costs a small multiple of the forward pass, at the price of storing the forward values.",
        keyPoints: [
          "Forward mode needs one pass per input or parameter",
          "Reverse mode needs one backward pass for one scalar output",
          "The backward pass applies the chain rule node by node, accumulating over routes",
          "Its cost is a small constant times the forward pass, using stored forward values",
        ],
      },
    ],
  },
};
