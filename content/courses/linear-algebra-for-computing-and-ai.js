export default {
  id: "linear-algebra-for-computing-and-ai",
  version: 1,
  status: "published",
  title: "Linear Algebra for Computing and AI",
  subtitle: "Vectors, matrices, least squares and SVD, built up from first principles",
  summary:
    "Learn the linear algebra behind graphics, search, regression and machine learning: vectors and matrices, linear systems, projections and least squares, eigenvalues, the SVD and PCA, with proofs and Python throughout.",
  description: `Almost every data-heavy program is linear algebra in disguise. An image is a matrix, an embedding is a vector, a linear regression is a projection, PageRank is an eigenvector and PCA is a singular value decomposition. This course teaches the mathematics underneath those tools so that you can reason about them, not just call them.

You start with vectors as lists of numbers and build, one idea at a time, to first-year university level: Gaussian elimination, rank and the rank–nullity theorem, determinants, orthogonal projections, the normal equations, QR, eigenvalues, the spectral theorem for symmetric matrices and the SVD. Key results are proved; where a theorem is quoted without proof, the lesson says so.

Every lesson has a worked example, code with its real output, common mistakes, and practice problems with full solutions. You write the core algorithms yourself in plain Python: matrix multiplication, elimination, rank, projection, Gram–Schmidt, PageRank and the first principal component. The capstone asks you to compress and analyse a small dataset with the SVD and PCA and to fit a regression by least squares.`,
  school: "cs",
  track: "Mathematics",
  level: "intermediate",
  audience: "Programmers and students heading into computer science, data science or machine learning who know basic Python and school algebra.",
  updated: "2026-12",
  tags: ["linear algebra", "mathematics", "vectors", "matrices", "numpy", "least squares", "eigenvalues", "svd", "pca", "machine learning", "python"],
  skills: [
    "Compute with vectors and matrices by hand and in NumPy",
    "Solve linear systems with Gaussian elimination and describe their solution sets",
    "Use rank, null space, bases and determinants to reason about linear maps",
    "Fit models by least squares using projections, the normal equations and QR",
    "Compute and interpret eigenvalues, eigenvectors and matrix powers",
    "Apply the SVD and PCA to compress and analyse data",
  ],
  objectives: [
    "Calculate dot products, norms and angles, and prove the Cauchy–Schwarz inequality",
    "Interpret matrices as linear maps, compose them by multiplication and invert them",
    "Solve linear systems by elimination and use rank–nullity to describe every solution",
    "Project onto subspaces and derive the normal equations for least squares regression",
    "Diagonalise matrices, analyse Markov chains and apply the spectral theorem to symmetric matrices",
    "Use the singular value decomposition for low-rank approximation and principal component analysis",
  ],
  prerequisites: {
    courses: ["python-for-beginners"],
    knowledge: [
      "High-school algebra: expanding brackets, solving simultaneous equations, square roots",
      "Coordinates and graphs in two dimensions, and Pythagoras' theorem",
      "Basic trigonometry: sine and cosine of an angle",
      "Writing Python functions with loops and lists",
      "NumPy basics help but are not required: lesson 1 introduces shapes, slicing, axis and broadcasting",
    ],
  },
  resources: [
    { title: "Linear algebra (numpy.linalg reference)", url: "https://numpy.org/doc/stable/reference/routines.linalg.html", note: "Official reference for solve, lstsq, eig, eigh, svd, qr and friends" },
    { title: "fractions: rational numbers (Python docs)", url: "https://docs.python.org/3/library/fractions.html", note: "Exact arithmetic used in the plain-Python elimination exercises" },
    { title: "Linear algebra (Wikipedia)", url: "https://en.wikipedia.org/wiki/Linear_algebra", note: "Overview of the subject and its history" },
    { title: "Singular value decomposition (Wikipedia)", url: "https://en.wikipedia.org/wiki/Singular_value_decomposition", note: "Statements, proofs and applications of the SVD" },
    { title: "Principal component analysis (Wikipedia)", url: "https://en.wikipedia.org/wiki/Principal_component_analysis", note: "PCA from several points of view" },
  ],
  glossary: [
    { term: "Vector", definition: "An ordered list of n real numbers, written as a column; an element of ℝⁿ." },
    { term: "Dot product", definition: "u · v = u₁v₁ + … + uₙvₙ, a number that measures how much two vectors point the same way." },
    { term: "Norm", definition: "The length of a vector, ‖v‖ = √(v · v)." },
    { term: "Linear combination", definition: "A sum c₁v₁ + … + cₖvₖ of scalar multiples of vectors." },
    { term: "Span", definition: "The set of all linear combinations of a list of vectors." },
    { term: "Linearly independent", definition: "A list of vectors where the only linear combination equal to the zero vector has every coefficient zero." },
    { term: "Matrix", definition: "A rectangular array of numbers with m rows and n columns; it represents a linear map from ℝⁿ to ℝᵐ." },
    { term: "Linear map", definition: "A function T with T(u + v) = T(u) + T(v) and T(cv) = cT(v)." },
    { term: "Inverse matrix", definition: "For a square matrix A, the matrix A⁻¹ with AA⁻¹ = A⁻¹A = I, when it exists." },
    { term: "Rank", definition: "The number of pivots in the echelon form of a matrix; the dimension of its column space." },
    { term: "Null space", definition: "The set of all vectors x with Ax = 0." },
    { term: "Determinant", definition: "A number det(A) for a square matrix that gives the signed factor by which A scales area or volume." },
    { term: "Basis", definition: "A linearly independent list of vectors that spans a subspace." },
    { term: "Orthogonal projection", definition: "The closest point to a vector within a subspace; the error is orthogonal to the subspace." },
    { term: "Least squares", definition: "Choosing x to minimise ‖Ax − b‖² when Ax = b has no exact solution." },
    { term: "Eigenvector", definition: "A non-zero vector v with Av = λv; the scalar λ is the eigenvalue." },
    { term: "Singular value decomposition (SVD)", definition: "A factorisation A = UΣVᵀ with orthogonal U and V and non-negative singular values on the diagonal of Σ." },
    { term: "Principal component analysis (PCA)", definition: "Finding the orthogonal directions of greatest variance in centred data, computed from the SVD or the covariance matrix." },
  ],
  modules: [
    {
      id: "vectors",
      title: "Vectors",
      summary: "Treat data as vectors, measure length and angle with the dot product, and decide when vectors are redundant.",
      lessons: [
        {
          id: "vectors-as-data",
          title: "Vectors as data",
          objectives: [
            "Represent images, feature records and embeddings as vectors in ℝⁿ",
            "Add vectors and multiply them by scalars, by hand and in Python",
            "Avoid the list-versus-array traps in Python",
          ],
          body: `**Builds on:** Python lists and loops from [Python for Beginners](#/course/python-for-beginners); coordinates in the plane from school.

A **vector** in ℝⁿ is an ordered list of n real numbers. We write it as a plain lowercase letter, v = (v₁, v₂, …, vₙ), and the numbers vᵢ are its **components** or **entries**. (Many books, and the course [Calculus for Machine Learning](#/course/calculus-for-machine-learning), print vectors in bold instead. In this course only the zero vector is bold.) The order matters: (2, 5) and (5, 2) are different vectors. The symbol ℝⁿ means "all lists of n real numbers", so (3, −1) ∈ ℝ² and (0.2, 0.7, 0.1, 0.0) ∈ ℝ⁴.

In this course vectors are **column vectors** unless we say otherwise: (3, −1) is shorthand for a column with 3 on top and −1 underneath.

## Two pictures of the same object

In two or three dimensions you can draw a vector as an arrow from the origin to the point with those coordinates. The vector (3, 2) is the arrow that goes 3 across and 2 up. That picture gives intuition for length, angle and direction.

In computing, most vectors have far more than three components and nobody draws them. They are simply **records of numbers**:

- A house described by floor area in m², number of bedrooms and age in years is a vector such as (85, 3, 40) ∈ ℝ³. Each component is a **feature**.
- A 28 × 28 greyscale image has 784 pixel intensities. Reading the pixels row by row gives a vector in ℝ⁷⁸⁴.
- A language model represents each token by an **embedding**, a vector with hundreds or thousands of components learned during training. The course [Large Language Models Explained](#/course/llms-explained) shows where embeddings come from; here you learn the mathematics used to compare and transform them.

## Adding vectors and scaling them

Two operations define how vectors behave.

**Addition** works component by component, and only for vectors of the same length:

\`\`\`text
u + v = (u₁ + v₁, u₂ + v₂, …, uₙ + vₙ)
\`\`\`

**Scalar multiplication** multiplies every component by the same number c, called a **scalar**:

\`\`\`text
c v = (c v₁, c v₂, …, c vₙ)
\`\`\`

Geometrically, u + v is what you get by walking along u and then along v (the "tip-to-tail" rule), and cv stretches v by the factor c, reversing its direction when c < 0. The **zero vector** **0** = (0, …, 0) leaves any vector unchanged when added, and v − u = v + (−1)u is the displacement that takes you from the point u to the point v.

Because both operations act component by component, they inherit the familiar rules of arithmetic: u + v = v + u, (u + v) + w = u + (v + w), c(u + v) = cu + cv and (c + d)v = cv + dv. A set with addition and scalar multiplication obeying these rules is called a **vector space**; ℝⁿ is the main example in this course.

These two operations are enough for real tasks. The average of several data points, their **centroid**, is (1/k)(x₁ + … + xₖ). Fading between two images is a weighted sum t·a + (1 − t)·b.

## Worked example

Two 2 × 2 greyscale images (0 = black, 255 = white) are flattened row by row:

\`\`\`text
a = (200, 50, 50, 200)     a bright diagonal
b = (0, 100, 100, 0)       a dim anti-diagonal
\`\`\`

We want the cross-fade that is 70% a and 30% b, that is 0.7a + 0.3b.

1. Scale a by 0.7: (0.7 × 200, 0.7 × 50, 0.7 × 50, 0.7 × 200) = (140, 35, 35, 140).
2. Scale b by 0.3: (0, 30, 30, 0).
3. Add component by component: (140 + 0, 35 + 30, 35 + 30, 140 + 0) = (140, 65, 65, 140).

Because the weights 0.7 and 0.3 add up to 1, each pixel of the result lies between the corresponding pixels of a and b, so the result is a valid image. Reshaping the vector back into two rows gives the blended picture.

## In code

Python lists are **not** vectors. The \`+\` operator on lists joins them end to end:

\`\`\`python
a = [200, 50, 50, 200]
b = [0, 100, 100, 0]
print(a + b)
print([x + y for x, y in zip(a, b)])
print([0.7 * x + 0.3 * y for x, y in zip(a, b)])
\`\`\`

\`\`\`text
[200, 50, 50, 200, 0, 100, 100, 0]
[200, 150, 150, 200]
[140.0, 65.0, 65.0, 140.0]
\`\`\`

The comprehension works but is clumsy, and it hides a trap covered under common mistakes. NumPy arrays behave like vectors, and \`reshape\` turns the flat vector back into an image grid:

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

a = np.array([200, 50, 50, 200])
b = np.array([0, 100, 100, 0])
blend = 0.7 * a + 0.3 * b
print(blend)
print(blend.reshape(2, 2))
print(a.shape, (a + b).shape)
\`\`\`

\`\`\`text
[140.  65.  65. 140.]
[[140.  65.]
 [ 65. 140.]]
(4,) (4,)
\`\`\`

Read as an image, the blend is a mid-grey picture in which the diagonal is still clearly brighter.

## The NumPy you need

Later lessons store tables and matrices as two-dimensional arrays. These are the ideas they rely on:

\`\`\`python
T = np.array([[1, 2, 3], [4, 5, 6]])
print(T.shape, T[1, 0], T[:, 2], T[0, :2])
print(T.mean(axis=0), T.mean(axis=1))
print(T - T.mean(axis=0))
print(T / T.sum(axis=1, keepdims=True))
\`\`\`

\`\`\`text
(2, 3) 4 [3 6] [1 2]
[2.5 3.5 4.5] [2. 5.]
[[-1.5 -1.5 -1.5]
 [ 1.5  1.5  1.5]]
[[0.1667 0.3333 0.5   ]
 [0.2667 0.3333 0.4   ]]
\`\`\`

- **Shape and slicing.** \`T.shape\` is (rows, columns), \`T[1, 0]\` is one entry, \`T[:, 2]\` a whole column and \`T[0, :2]\` the first two entries of a row.
- **Axis.** \`axis=0\` runs down the rows and gives one result per column; \`axis=1\` gives one result per row. \`keepdims=True\` keeps those row results as a column, here of shape (2, 1).
- **Broadcasting.** NumPy lines shapes up from the right and stretches any size 1 (or missing) to fit. So subtracting a shape (3,) array acts on every row, and dividing by a (2, 1) array scales each row.
- **Building arrays.** \`np.column_stack([u, v])\` makes u and v the columns of a matrix, \`.T\` swaps rows and columns, and \`np.random.default_rng(0)\` creates a repeatable random generator.

## Common mistakes

- **Using + on lists.** It concatenates. Use a comprehension with \`zip\`, or NumPy arrays.
- **Adding vectors of different lengths.** The sum is undefined. Worse, \`zip\` silently stops at the shorter list, so a plain-Python version gives a wrong answer instead of an error. Check lengths first.
- **Mixing up maths and Python indexing.** The first component is v₁ in mathematics but \`v[0]\` in Python. Say which convention you are using.
- **Overflowing small integer types.** NumPy images are often \`uint8\` (0 to 255), and adding two of them wraps around: 200 + 100 becomes 44. Convert to \`float\` first.

## Practice problems

1. Let u = (3, −1, 2) and v = (1, 4, −2). Compute u + v and 2u − v.
2. Find the scalar c with c(2, −3) + (1, 9) = (−3, 15).
3. Find the centroid of the points (1, 2), (3, 8) and (5, −1).
4. A 2 × 3 greyscale image is flattened row by row into a vector in ℝ⁶. Which Python index holds the pixel in row 2, column 1 (counting rows and columns from 1)?

## Solutions

1. u + v = (3 + 1, −1 + 4, 2 − 2) = (4, 3, 0). For 2u − v: 2u = (6, −2, 4), and subtracting v gives (6 − 1, −2 − 4, 4 + 2) = (5, −6, 6).
2. Compare first components: 2c + 1 = −3, so c = −2. Check the second: −3 × (−2) + 9 = 6 + 9 = 15. It matches, so c = −2.
3. Add the points: (1 + 3 + 5, 2 + 8 − 1) = (9, 9). Divide by 3: the centroid is (3, 3).
4. Row 1 occupies Python indices 0, 1, 2. Row 2 starts at index 3, so row 2, column 1 is index 3. In general, row r and column c of a grid with w columns sit at index (r − 1)·w + (c − 1).`,
          keyTerms: [
            { term: "Component", definition: "One of the numbers in a vector; vᵢ is the i-th component." },
            { term: "Scalar", definition: "A single real number, used to multiply a vector." },
            { term: "Centroid", definition: "The average of a set of vectors, (1/k)(x₁ + … + xₖ)." },
          ],
          check: [
            {
              type: "single",
              prompt: "What does the Python expression `[1, 2] + [3, 4]` evaluate to?",
              options: ["`[4, 6]`", "`[1, 2, 3, 4]`", "`[[1, 2], [3, 4]]`", "`[3, 8]`"],
              answer: 1,
              feedback: [
                "That is the vector sum, which you get from NumPy arrays or a zip comprehension, not from + on lists.",
                "Correct. On lists, + concatenates. Vector addition needs zip or NumPy.",
                "That nests the lists. Concatenation produces one flat list.",
                "That multiplies matching components. Lists do not do arithmetic with +.",
              ],
              explain: "The list + operator joins two lists end to end, giving [1, 2, 3, 4].",
            },
            {
              type: "fill",
              prompt: "Compute 3(1, −2) − 2(0, 4). The second component of the result is ____ (an integer).",
              accept: ["-14", "−14", "-14.0"],
              explain: "3(1, −2) = (3, −6) and 2(0, 4) = (0, 8). The second component is −6 − 8 = −14.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Vector arithmetic without NumPy",
            prompt: `Write three functions that treat Python lists as vectors:

- \`add(u, v)\` returns the component-wise sum. If the lengths differ, raise \`ValueError\` (do not let \`zip\` truncate).
- \`scale(c, v)\` returns c·v.
- \`blend(a, b, t)\` returns t·a + (1 − t)·b, using your other two functions.`,
            starter: `def add(u, v):
    pass


def scale(c, v):
    pass


def blend(a, b, t):
    pass
`,
            solution: `def add(u, v):
    if len(u) != len(v):
        raise ValueError("vectors must have the same length")
    return [x + y for x, y in zip(u, v)]


def scale(c, v):
    return [c * x for x in v]


def blend(a, b, t):
    return add(scale(t, a), scale(1 - t, b))
`,
            tests: [
              { name: "adds component by component", check: "add([1, 2, 3], [4, 5, 6]) == [5, 7, 9]" },
              { name: "scales every component", check: "scale(-2, [1, 0, 3]) == [-2, 0, -6]" },
              { name: "blends two images half and half", check: "blend([200, 50], [0, 100], 0.5) == [100.0, 75.0]" },
              { name: "blend with t = 1 returns a", check: "blend([3, 4], [9, 9], 1) == [3, 4]" },
              { name: "rejects vectors of different lengths", check: "__import__('unittest').TestCase().assertRaises(ValueError, add, [1, 2], [1, 2, 3]) is None" },
              { name: "rejects a longer first vector too", check: "__import__('unittest').TestCase().assertRaises(ValueError, add, [1, 2, 3], [1, 2]) is None" },
            ],
            hints: ["Compare len(u) and len(v) before zipping.", "blend can be written as add(scale(t, a), scale(1 - t, b))."],
          },
          takeaways: [
            "A vector in ℝⁿ is an ordered list of n numbers; data records, images and embeddings are all vectors.",
            "Vectors add and scale component by component, and only vectors of the same length can be added.",
            "Python lists concatenate with +; use NumPy arrays or zip for vector arithmetic.",
          ],
        },
        {
          id: "dot-products-norms-angles",
          title: "Dot products, norms and angles",
          objectives: [
            "Compute dot products, norms, distances and angles in ℝⁿ",
            "Prove the Cauchy–Schwarz and triangle inequalities",
            "Relate cosine similarity to Euclidean distance for unit vectors",
          ],
          body: `**Builds on:** Vectors as data (addition and scaling); Pythagoras' theorem and cosines from school.

## The dot product

The **dot product** of two vectors of the same length is a single number:

\`\`\`text
u · v = u₁v₁ + u₂v₂ + … + uₙvₙ = Σᵢ₌₁ⁿ uᵢvᵢ
\`\`\`

For u = (1, 2, 2) and v = (4, 0, 3), u · v = 4 + 0 + 6 = 10. Directly from the definition, the dot product is symmetric (u · v = v · u), it distributes over addition (u · (v + w) = u · v + u · w), scalars pull out ((cu) · v = c(u · v)), and v · v = v₁² + … + vₙ² is never negative and is zero only for v = **0**.

## Length and distance

In the plane, Pythagoras gives the length of (3, 4) as √(9 + 16) = 5. The same formula in any dimension defines the **norm**:

\`\`\`text
‖v‖ = √(v · v) = √(v₁² + … + vₙ²)
\`\`\`

The **distance** between u and v is ‖u − v‖. A **unit vector** has norm 1, and any non-zero v can be **normalised** to the unit vector v / ‖v‖, which keeps its direction and discards its length. Scaling multiplies length: ‖cv‖ = |c|·‖v‖.

## Where the angle comes from

Expand the squared distance using the rules above:

\`\`\`text
‖u − v‖² = (u − v) · (u − v) = ‖u‖² − 2 u · v + ‖v‖²
\`\`\`

In the plane, the triangle with sides u, v and u − v obeys the law of cosines, ‖u − v‖² = ‖u‖² + ‖v‖² − 2‖u‖‖v‖ cos θ, where θ is the angle between u and v. Comparing the two lines gives

\`\`\`text
u · v = ‖u‖ ‖v‖ cos θ
\`\`\`

In ℝⁿ there is no picture to measure, so we turn this around and *define* the angle by cos θ = (u · v) / (‖u‖ ‖v‖). That only makes sense if the right-hand side lies between −1 and 1. The next theorem guarantees it.

## The Cauchy–Schwarz inequality

**Theorem.** For all u, v in ℝⁿ, |u · v| ≤ ‖u‖ ‖v‖, with equality exactly when one vector is a scalar multiple of the other.

**Proof.** If v = **0** both sides are 0. Otherwise, for every real number t the vector u − tv has a non-negative squared length:

\`\`\`text
0 ≤ ‖u − t v‖² = ‖u‖² − 2t (u · v) + t² ‖v‖²
\`\`\`

This holds for every t, so choose the t that makes the right-hand side smallest, t = (u · v) / ‖v‖². Substituting:

\`\`\`text
0 ≤ ‖u‖² − 2 (u · v)² / ‖v‖² + (u · v)² / ‖v‖² = ‖u‖² − (u · v)² / ‖v‖²
\`\`\`

Multiply by ‖v‖² > 0 to get (u · v)² ≤ ‖u‖² ‖v‖², and take square roots. Equality forces ‖u − tv‖ = 0, that is u = tv. Conversely, if u = cv then both sides equal |c| ‖v‖². ∎

Two consequences follow. First, the **triangle inequality** ‖u + v‖ ≤ ‖u‖ + ‖v‖: expand ‖u + v‖² = ‖u‖² + 2u · v + ‖v‖² and bound u · v by ‖u‖‖v‖ to get at most (‖u‖ + ‖v‖)². Second, vectors are **orthogonal** (perpendicular) when u · v = 0, the case θ = 90°.

## Cosine similarity, and what it ignores

The quantity cos θ = (u · v)/(‖u‖‖v‖) is the **cosine similarity** used to compare embeddings. It ranges from −1 to 1 and ignores length completely. For unit vectors there is a neat link to distance: if ‖u‖ = ‖v‖ = 1 then

\`\`\`text
‖u − v‖² = 1 − 2 u · v + 1 = 2 − 2 cos θ
\`\`\`

so ranking unit vectors by cosine similarity gives exactly the same order as ranking them by Euclidean distance. This is why vector databases often normalise embeddings once and then use whichever measure is faster.

## Worked example

Take u = (1, 2, 2) and v = (4, 0, 3).

1. Dot product: u · v = 1 × 4 + 2 × 0 + 2 × 3 = 10.
2. Norms: ‖u‖ = √(1 + 4 + 4) = 3 and ‖v‖ = √(16 + 0 + 9) = 5.
3. Cauchy–Schwarz check: |10| ≤ 3 × 5 = 15, as it must be.
4. Angle: cos θ = 10 / 15 = 2/3, so θ = arccos(2/3) ≈ 48.19° (to 2 decimal places).
5. Distance: u − v = (−3, 2, −1), so ‖u − v‖ = √14 ≈ 3.742. The expansion agrees: 9 − 2 × 10 + 25 = 14.

## In code

\`\`\`python
import math

def dot(u, v):
    return sum(x * y for x, y in zip(u, v))

def norm(v):
    return math.sqrt(dot(v, v))

u, v = [1, 2, 2], [4, 0, 3]
cos_theta = dot(u, v) / (norm(u) * norm(v))
print(dot(u, v), norm(u), norm(v))
print(round(math.degrees(math.acos(cos_theta)), 2))
\`\`\`

\`\`\`text
10 3.0 5.0
48.19
\`\`\`

In NumPy, \`@\` computes the dot product of two 1-D arrays. The second part checks the identity ‖u − v‖² = 2 − 2 cos θ on three made-up unit-length "embeddings":

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

u, v = np.array([1, 2, 2]), np.array([4, 0, 3])
print(u @ v, np.linalg.norm(u), np.linalg.norm(u - v) ** 2)

E = np.array([[0.9, 0.1, 0.4], [0.8, 0.3, 0.5], [-0.2, 0.9, 0.1]])
E = E / np.linalg.norm(E, axis=1, keepdims=True)
cos = E @ E[0]
dist2 = np.sum((E - E[0]) ** 2, axis=1)
print(cos)
print(dist2)
print(np.allclose(dist2, 2 - 2 * cos))
\`\`\`

\`\`\`text
10 3.0 14.0
[ 1.      0.9694 -0.0545]
[0.     0.0612 2.1089]
True
\`\`\`

## Common mistakes

- **Forgetting the square root.** v · v is the *squared* length. ‖(3, 4)‖ is 5, not 25.
- **Reading cos θ = 0 as "opposite".** Zero means orthogonal. Opposite directions give −1.
- **Degrees versus radians.** \`math.acos\` returns radians; convert with \`math.degrees\`.
- **Rounding pushing cos θ past 1.** For nearly parallel vectors, floating-point error can give 1.0000000002, and \`acos\` then raises an error. Clamp the value to [−1, 1] first.
- **Treating cosine similarity as a distance.** It ignores length: (1, 1) and (100, 100) have cosine similarity 1. Whether that is what you want depends on the data.

## Practice problems

1. For a = (2, −1, 3) and b = (1, 4, 1), compute a · b and ‖a‖.
2. Find k so that (k, 2, −1) is orthogonal to (3, k, 4).
3. Find the angle between (1, 0, 1) and (0, 1, 1).
4. Prove the parallelogram law ‖u + v‖² + ‖u − v‖² = 2‖u‖² + 2‖v‖².

## Solutions

1. a · b = 2 − 4 + 3 = 1, and ‖a‖ = √(4 + 1 + 9) = √14 ≈ 3.742.
2. The dot product is 3k + 2k − 4 = 5k − 4. Setting it to zero gives k = 4/5 = 0.8.
3. The dot product is 0 + 0 + 1 = 1 and both norms are √2, so cos θ = 1/2 and θ = 60°.
4. Expand both squares: ‖u + v‖² = ‖u‖² + 2u · v + ‖v‖² and ‖u − v‖² = ‖u‖² − 2u · v + ‖v‖². Adding them, the 2u · v terms cancel, leaving 2‖u‖² + 2‖v‖². ∎`,
          keyTerms: [
            { term: "Unit vector", definition: "A vector of norm 1; v / ‖v‖ is the unit vector in the direction of v." },
            { term: "Orthogonal", definition: "Vectors u and v with u · v = 0." },
            { term: "Cosine similarity", definition: "(u · v)/(‖u‖‖v‖), the cosine of the angle between two non-zero vectors." },
          ],
          check: [
            {
              type: "single",
              prompt: "What is the cosine similarity of (2, 0) and (5, 0)?",
              options: ["10", "0", "0.4", "1"],
              answer: 3,
              feedback: [
                "That is the dot product. Divide by the product of the norms, 2 × 5.",
                "Zero would mean the vectors are orthogonal, but these lie along the same axis.",
                "That is the ratio of the lengths, 2/5, which cosine similarity ignores.",
                "Correct. The vectors point the same way; cosine similarity ignores their different lengths.",
              ],
              explain: "The dot product is 10 and the norms are 2 and 5, so the cosine similarity is 10/10 = 1.",
            },
            {
              type: "fill",
              prompt: "The dot product of (1, −2, 3) and (4, 0, −1) is ____ (an integer).",
              accept: ["1", "1.0"],
              explain: "1 × 4 + (−2) × 0 + 3 × (−1) = 4 + 0 − 3 = 1.",
            },
            {
              type: "single",
              prompt: "In the proof of Cauchy–Schwarz, which fact is applied to the vector u − tv?",
              options: ["It is orthogonal to v for any real t", "Its norm equals ‖u‖ − t‖v‖", "Its squared norm is at least zero for any real t", "It is the zero vector for one t"],
              answer: 2,
              feedback: [
                "It is orthogonal to v for one special t only, not for any t.",
                "Norms do not subtract like that; that would need u and v to be parallel.",
                "Correct. A squared length is never negative, so the quadratic in t is non-negative everywhere.",
                "That happens only in the equality case, when u is a multiple of v.",
              ],
              explain: "The proof uses ‖u − tv‖² ≥ 0 for every t and then picks the t that minimises the quadratic.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Cosine similarity from scratch",
            prompt: `Write \`cosine_similarity(u, v)\` using only the standard library. Return the cosine of the angle between u and v as a float. If either vector is the zero vector, the angle is undefined: return \`None\`.`,
            starter: `import math


def cosine_similarity(u, v):
    pass
`,
            solution: `import math


def cosine_similarity(u, v):
    dot = sum(x * y for x, y in zip(u, v))
    nu = math.sqrt(sum(x * x for x in u))
    nv = math.sqrt(sum(y * y for y in v))
    if nu == 0 or nv == 0:
        return None
    return dot / (nu * nv)
`,
            tests: [
              { name: "worked example gives 2/3", check: "abs(cosine_similarity([1, 2, 2], [4, 0, 3]) - 2 / 3) < 1e-9" },
              { name: "orthogonal vectors give 0", check: "abs(cosine_similarity([1, 0], [0, 5])) < 1e-12" },
              { name: "opposite vectors give -1", check: "abs(cosine_similarity([1, 1], [-2, -2]) + 1) < 1e-9" },
              { name: "length is ignored", check: "abs(cosine_similarity([3, 4], [30, 40]) - 1) < 1e-9" },
              { name: "zero vector gives None", check: "cosine_similarity([0, 0], [1, 2]) is None" },
            ],
            hints: ["Compute the dot product and both norms separately.", "Check for a zero norm before dividing."],
          },
          takeaways: [
            "u · v = Σ uᵢvᵢ, ‖v‖ = √(v · v), and u · v = ‖u‖‖v‖ cos θ defines angles in any dimension.",
            "Cauchy–Schwarz, |u · v| ≤ ‖u‖‖v‖, follows from ‖u − tv‖² ≥ 0 and implies the triangle inequality.",
            "For unit vectors, ‖u − v‖² = 2 − 2 cos θ, so cosine and distance rankings agree.",
          ],
        },
        {
          id: "linear-combinations-span-independence",
          title: "Linear combinations, span and independence",
          objectives: [
            "Decide whether a vector is a linear combination of given vectors",
            "Describe the span of one, two or three vectors geometrically",
            "Test small sets of vectors for linear independence",
          ],
          body: `**Builds on:** Vectors as data (addition, scaling); solving two simultaneous equations from school algebra.

## Linear combinations

A **linear combination** of vectors v₁, …, vₖ is any vector of the form

\`\`\`text
c₁v₁ + c₂v₂ + … + cₖvₖ
\`\`\`

where the cᵢ are scalars, the **coefficients**. Every colour on a screen is a linear combination of the red, green and blue unit vectors; a blended image is a linear combination of two images; a prediction from a linear model is a linear combination of feature values.

The natural question is the reverse one: *given* a target vector b, can it be written as a combination of v₁, …, vₖ, and with which coefficients? Writing out the components turns this into a set of simultaneous equations, one per component.

## Span

The **span** of v₁, …, vₖ, written span{v₁, …, vₖ}, is the set of **all** their linear combinations. Some facts follow straight from the definition:

- The span always contains **0** (take every coefficient zero).
- The span of a single non-zero vector in ℝ² or ℝ³ is the line through the origin in its direction.
- The span of two non-parallel vectors in ℝ³ is a plane through the origin. If they are parallel, the span is only a line.
- Adding a vector that is already in the span does not make the span bigger.

## Linear independence

Vectors v₁, …, vₖ are **linearly independent** if the only solution of

\`\`\`text
c₁v₁ + c₂v₂ + … + cₖvₖ = 0
\`\`\`

is c₁ = c₂ = … = cₖ = 0. Otherwise they are **linearly dependent**: some non-trivial combination vanishes.

**Claim.** A list of two or more vectors is dependent exactly when one of them is a linear combination of the others.

**Proof.** If, say, v₁ = a₂v₂ + … + aₖvₖ, then 1·v₁ − a₂v₂ − … − aₖvₖ = **0** is a combination with a non-zero coefficient, so the list is dependent. Conversely, suppose c₁v₁ + … + cₖvₖ = **0** with some cⱼ ≠ 0. Move every other term to the right and divide by cⱼ: vⱼ = −(1/cⱼ) Σᵢ≠ⱼ cᵢvᵢ, so vⱼ is a combination of the others. ∎

So dependence means **redundancy**: at least one vector adds nothing to the span. In data, dependent features carry duplicated information. A dataset with height in centimetres and height in inches has two columns where one is 2.54 times the other; a column "total = part A + part B" next to columns A and B is another example. Module 4 shows that such redundancy makes some calculations, such as regression, break down.

Two quick tests cover small cases. Two vectors are dependent exactly when one is a scalar multiple of the other. Any list containing **0** is dependent, since 1·**0** = **0** is a non-trivial combination. Module 3 proves a third fact we will use now and then: more than n vectors in ℝⁿ are always dependent.

## Worked example

Let v₁ = (1, 0, 1) and v₂ = (2, 1, 0).

**Is b = (7, 2, 3) in span{v₁, v₂}?** We need c₁(1, 0, 1) + c₂(2, 1, 0) = (7, 2, 3), that is

\`\`\`text
first component:   c₁ + 2c₂ = 7
second component:        c₂ = 2
third component:   c₁       = 3
\`\`\`

The second and third equations give c₂ = 2 and c₁ = 3. The first is then 3 + 4 = 7, which holds. So b = 3v₁ + 2v₂ is in the span.

**Is (1, 1, 1) in the span?** Now c₂ = 1 and c₁ = 1, but the first equation needs 1 + 2 = 1, which is false. No coefficients work, so (1, 1, 1) is not in the span: it lies off the plane spanned by v₁ and v₂.

**Is {v₁, v₂, b} independent?** No. From the first part, 3v₁ + 2v₂ − b = **0**, a non-trivial combination.

## In code

The text plot below marks the points c₁v₁ + c₂v₂ for whole-number coefficients from −3 to 3. With v₁ = (2, 1) and v₂ = (1, 2), the marks form a tilted grid that spreads over the plane; allowing every real coefficient fills the plane completely. With the dependent pair (1, 2) and (2, 4) every mark lands on one line.

\`\`\`python
def plot(v1, v2, size=6):
    hits = set()
    for c1 in range(-3, 4):
        for c2 in range(-3, 4):
            x = c1 * v1[0] + c2 * v2[0]
            y = c1 * v1[1] + c2 * v2[1]
            hits.add((x, y))
    for y in range(size, -size - 1, -1):
        row = ""
        for x in range(-size, size + 1):
            row += "o" if (x, y) in hits else ("+" if x == 0 and y == 0 else ".")
        print(row)

plot((2, 1), (1, 2))
print()
plot((1, 2), (2, 4))
\`\`\`

\`\`\`text
.........o..o
.......o..o..
.....o..o..o.
...o..o..o..o
....o..o..o..
..o..o..o..o.
...o..o..o...
.o..o..o..o..
..o..o..o....
o..o..o..o...
.o..o..o.....
..o..o.......
o..o.........

.........o...
.............
........o....
.............
.......o.....
.............
......o......
.............
.....o.......
.............
....o........
.............
...o.........
\`\`\`

NumPy confirms the combination from the worked example:

\`\`\`python
import numpy as np

v1, v2, b = np.array([1, 0, 1]), np.array([2, 1, 0]), np.array([7, 2, 3])
print(3 * v1 + 2 * v2)
print(np.array_equal(3 * v1 + 2 * v2 - b, np.zeros(3)))
\`\`\`

\`\`\`text
[7 2 3]
True
\`\`\`

## Common mistakes

- **Checking only some equations.** In the worked example two equations fixed c₁ and c₂; the third decided the answer. Always substitute back into every component.
- **Assuming pairwise non-parallel means independent.** (1, 0), (0, 1) and (1, 1) are pairwise non-parallel, yet (1, 1) = (1, 0) + (0, 1), so the three are dependent.
- **Forgetting the zero vector.** Any list containing **0** is dependent.
- **Treating span as a finite list.** The span of a non-zero vector contains infinitely many vectors.

## Practice problems

1. Write (5, 1) as a linear combination of (1, 1) and (1, −1).
2. Are (2, −4, 6) and (−3, 6, −9) linearly independent?
3. For which h is (1, h, 5) in span{(1, 0, 2), (0, 1, 3)}?
4. Show that (1, 0, 0), (1, 1, 0) and (1, 1, 1) are linearly independent.

## Solutions

1. Solve c₁ + c₂ = 5 and c₁ − c₂ = 1. Adding gives 2c₁ = 6, so c₁ = 3 and c₂ = 2. Check: 3(1, 1) + 2(1, −1) = (5, 1).
2. (−3, 6, −9) = −1.5 × (2, −4, 6), so one is a multiple of the other: they are dependent.
3. The first two components force c₁ = 1 and c₂ = h. The third component is then 2 + 3h, which must equal 5, so h = 1.
4. Suppose c₁(1, 0, 0) + c₂(1, 1, 0) + c₃(1, 1, 1) = **0**. The third component gives c₃ = 0, the second gives c₂ + c₃ = 0 so c₂ = 0, and the first gives c₁ + c₂ + c₃ = 0 so c₁ = 0. Only the trivial combination works, so the vectors are independent.`,
          keyTerms: [
            { term: "Coefficient", definition: "A scalar multiplying a vector in a linear combination." },
            { term: "Linearly dependent", definition: "Having a linear combination equal to 0 in which some coefficient is non-zero." },
          ],
          check: [
            {
              type: "single",
              prompt: "Which list of vectors in ℝ² is linearly **dependent**?",
              options: ["(2, 4), (1, 2)", "(1, 3), (−2, 1)", "(5, −1), (2, 4)", "(3, 1)"],
              answer: 0,
              feedback: [
                "Correct. (2, 4) = 2(1, 2), so 1·(2, 4) − 2·(1, 2) = 0 is a non-trivial combination.",
                "Neither vector is a multiple of the other, so the pair is independent.",
                "(2, 4) is not a multiple of (5, −1): the ratios of the components differ. The pair is independent.",
                "A single non-zero vector is independent: c(3, 1) = 0 forces c = 0.",
              ],
              explain: "Two vectors are dependent exactly when one is a multiple of the other, and (2, 4) is twice (1, 2).",
            },
            {
              type: "single",
              prompt: "Vectors v₁ and v₂ in ℝ³ are not parallel. What is span{v₁, v₂}?",
              options: ["A line through the origin", "All of ℝ³", "A plane through the origin", "Two separate lines"],
              answer: 2,
              feedback: [
                "A line would need the vectors to be parallel.",
                "Two vectors cannot reach every point of ℝ³; you need three independent ones.",
                "Correct. Two independent directions sweep out a plane, and the span always contains 0.",
                "The span also contains every sum c₁v₁ + c₂v₂, which fills the plane between the lines.",
              ],
              explain: "The combinations c₁v₁ + c₂v₂ form the plane through 0 containing both vectors.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Independent or dependent?",
            prompt: "Sort each list of vectors.",
            categories: ["Linearly independent", "Linearly dependent"],
            items: [
              { text: "(1, 2), (2, 4)", category: "Linearly dependent" },
              { text: "(1, 0), (0, 1)", category: "Linearly independent" },
              { text: "(1, 0), (0, 1), (1, 1)", category: "Linearly dependent" },
              { text: "(0, 0, 0), (1, 2, 3)", category: "Linearly dependent" },
              { text: "(1, 0, 0), (1, 1, 0), (1, 1, 1)", category: "Linearly independent" },
              { text: "(3, 1)", category: "Linearly independent" },
              { text: "(1, 2, 3), (4, 5, 6), (7, 8, 9)", category: "Linearly dependent" },
              { text: "(1, 0, 1), (2, 1, 0)", category: "Linearly independent" },
            ],
            explain: "(2, 4) = 2(1, 2); three vectors in ℝ² are dependent; any list with 0 is dependent; (7, 8, 9) = 2(4, 5, 6) − (1, 2, 3). The independent lists pass the test that only the zero combination gives 0, and two vectors that are not multiples of each other are independent.",
          },
          takeaways: [
            "A linear combination is Σ cᵢvᵢ; the span is the set of all of them and always contains 0.",
            "Vectors are dependent exactly when one is a combination of the others: it is redundant.",
            "To test membership in a span, set up one equation per component and check every equation.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which of these is the Cauchy–Schwarz inequality for vectors u, v in ℝⁿ?",
            options: ["‖u + v‖ ≤ ‖u‖ + ‖v‖", "|u · v| ≤ ‖u‖ ‖v‖", "|u · v| ≥ ‖u‖ ‖v‖", "u · v ≤ ‖u‖ + ‖v‖"],
            answer: 1,
            feedback: [
              "That is the triangle inequality, a consequence of Cauchy–Schwarz rather than the inequality itself.",
              "Correct. The size of the dot product is at most the product of the lengths.",
              "The inequality runs the other way: (1, 0) · (0, 1) = 0 is smaller than 1 × 1.",
              "Lengths multiply, not add, and this version is false: for u = v = (3, 0) the dot product is 9 but the sum of the norms is only 6.",
            ],
            explain: "Cauchy–Schwarz states |u · v| ≤ ‖u‖‖v‖, which is what makes cos θ = (u · v)/(‖u‖‖v‖) lie between −1 and 1.",
          },
          {
            type: "fill",
            prompt: "Compute the norm ‖(2, −3, 6)‖. Give an exact integer: ____",
            accept: ["7", "7.0"],
            explain: "‖(2, −3, 6)‖ = √(4 + 9 + 36) = √49 = 7.",
          },
          {
            type: "scenario",
            scenario: "A search service compares a query vector q = (2, 2) with two documents, a = (9, 9) and b = (2, 1). It can rank documents by cosine similarity (higher is closer) or by Euclidean distance ‖q − x‖ (lower is closer).",
            prompt: "Which statement about the two rankings is correct?",
            options: [
              "Both measures rank a first",
              "Both measures rank b first",
              "Cosine ranks b first; Euclidean distance ranks a first",
              "Cosine ranks a first, Euclidean ranks b first",
            ],
            answer: 3,
            feedback: [
              "Euclidean distance prefers b: ‖q − b‖ = 1 while ‖q − a‖ = √98.",
              "Cosine prefers a: it points in exactly the same direction as q, giving cosine 1.",
              "This swaps the two measures. Cosine ignores length, which favours a.",
              "Correct. a points exactly along q (cosine 1) but is far away (distance √98 ≈ 9.90); b is close (distance 1) but at a slight angle (cosine ≈ 0.949).",
            ],
            explain: "cos(q, a) = 1 and cos(q, b) = 6/(√8 · √5) ≈ 0.949, while ‖q − a‖ ≈ 9.90 and ‖q − b‖ = 1. The measures disagree because the vectors are not normalised.",
          },
          {
            type: "multi",
            prompt: "Let u and v be non-zero vectors in ℝⁿ. Select every true statement.",
            options: [
              "If u · v = 0, the vectors are orthogonal",
              "‖2v‖ = 2‖v‖",
              "‖u + v‖ = ‖u‖ + ‖v‖ for any u and v",
              "u · v = −1 means u and v point in exactly opposite directions",
              "v / ‖v‖ has norm 1",
            ],
            answers: [0, 1, 4],
            feedback: [
              "True. That is the definition of orthogonal.",
              "True. ‖cv‖ = |c|‖v‖, and here c = 2.",
              "False. That is the equality case of the triangle inequality, which needs one vector to be a non-negative multiple of the other.",
              "False. Opposite directions means cos θ = −1. The dot product −1 alone says nothing about direction unless both vectors have norm 1.",
              "True. Dividing by the norm gives a unit vector.",
            ],
            explain: "Orthogonality is u · v = 0, scaling multiplies the norm by |c|, and normalising gives norm 1. The triangle inequality is usually strict, and a dot product of −1 depends on the lengths too.",
          },
          {
            type: "order",
            prompt: "Put the steps of the Cauchy–Schwarz proof in order.",
            items: [
              "Settle v = 0, where both sides are zero, and assume v ≠ 0 in every later step",
              "Note that ‖u − tv‖² ≥ 0 for every real t",
              "Expand to ‖u‖² − 2t(u · v) + t²‖v‖² ≥ 0",
              "Substitute the minimising value t = (u · v)/‖v‖²",
              "Simplify to (u · v)² ≤ ‖u‖²‖v‖² and take square roots",
            ],
            explain: "The proof applies non-negativity of a squared length to a quadratic in t, chooses the t that minimises it, and simplifies.",
          },
          {
            type: "fill",
            prompt: "Find the value of k for which (1, k, 2) is orthogonal to (3, −1, k). k = ____ (an integer)",
            accept: ["-3", "−3", "-3.0"],
            explain: "The dot product is 3 − k + 2k = 3 + k. Setting it to zero gives k = −3.",
          },
          {
            type: "single",
            prompt: "Which vector lies in span{(1, 0, 1), (0, 1, 1)}?",
            options: ["(2, 3, 5)", "(2, 3, 6)", "(1, −1, 2)", "(−1, 2, 3)"],
            answer: 0,
            feedback: [
              "Correct. 2(1, 0, 1) + 3(0, 1, 1) = (2, 3, 5).",
              "The first two components force coefficients 2 and 3, which give third component 5, not 6.",
              "Coefficients 1 and −1 give (1, −1, 0), not (1, −1, 2).",
              "Coefficients −1 and 2 give (−1, 2, 1), not (−1, 2, 3).",
            ],
            explain: "A combination c₁(1, 0, 1) + c₂(0, 1, 1) equals (c₁, c₂, c₁ + c₂), so the third component must be the sum of the first two.",
          },
          {
            type: "short",
            prompt: "Explain why any list of vectors that contains the zero vector is linearly dependent.",
            modelAnswer: "Give the zero vector coefficient 1 and every other vector coefficient 0. The combination equals 0, yet not every coefficient is zero, so by definition the list is dependent.",
            keyPoints: ["Uses the definition: a non-trivial combination equal to 0", "Coefficient 1 on the zero vector and 0 elsewhere", "That combination is non-trivial yet equals 0"],
          },
        ],
      },
    },
    {
      id: "matrices-and-linear-maps",
      title: "Matrices and linear maps",
      summary: "Read matrices as functions on vectors, compose them by multiplication, undo them with inverses and use them to transform shapes.",
      lessons: [
        {
          id: "matrix-vector-products",
          title: "Matrix–vector products",
          objectives: [
            "Compute Ax using both the row view and the column view",
            "Explain why every matrix defines a linear map and every linear map is a matrix",
            "Use matrix–vector products for batch predictions in a linear model",
          ],
          body: `**Builds on:** Dot products (lesson 2) and linear combinations (lesson 3).

## Matrices

An **m × n matrix** is a rectangular array of numbers with m rows and n columns. The entry in row i and column j is written aᵢⱼ. For example

\`\`\`text
A = [  2   1   0 ]
    [ −1   3   4 ]
\`\`\`

is 2 × 3, with a₁₂ = 1 and a₂₃ = 4. A greyscale image is a matrix of pixel intensities; a spreadsheet of houses with one row per house and one column per feature is a matrix; the weights of one layer of a neural network form a matrix.

## The product Ax, two ways

If A is m × n and x ∈ ℝⁿ, the product Ax is a vector in ℝᵐ. There are two equivalent ways to compute it, and you need both.

**Row view.** Entry i of Ax is the dot product of row i of A with x:

\`\`\`text
(Ax)ᵢ = aᵢ₁x₁ + aᵢ₂x₂ + … + aᵢₙxₙ
\`\`\`

**Column view.** Write a₁, …, aₙ for the columns of A. Then Ax is the linear combination of the columns with the entries of x as coefficients:

\`\`\`text
Ax = x₁a₁ + x₂a₂ + … + xₙaₙ
\`\`\`

The two agree because both produce the same sum aᵢ₁x₁ + … + aᵢₙxₙ in position i; they just group the arithmetic differently. The row view is how you compute by hand. The column view explains *what* Ax can be: exactly the vectors in the span of the columns. So the equation Ax = b has a solution exactly when b is a linear combination of the columns of A, which turns the span questions of lesson 3 into matrix questions.

The shapes must fit: A needs as many columns as x has entries.

## Matrices are linear maps

A function T from ℝⁿ to ℝᵐ is **linear** if T(u + v) = T(u) + T(v) and T(cv) = cT(v) for all vectors u, v and scalars c.

**Every matrix gives a linear map.** Each entry of A(u + v) is a dot product row · (u + v) = row · u + row · v, so A(u + v) = Au + Av, and the same argument gives A(cv) = cAv.

**Every linear map is a matrix.** Let e₁, …, eₙ be the **standard basis vectors**: eⱼ has a 1 in position j and zeros elsewhere. Any x equals x₁e₁ + … + xₙeₙ, so linearity gives

\`\`\`text
T(x) = x₁T(e₁) + … + xₙT(eₙ)
\`\`\`

By the column view, that is Ax for the matrix A whose j-th column is T(eⱼ). The recipe "the columns are the images of the basis vectors" is the most useful fact in this module. One consequence: a linear map always sends **0** to **0**, since T(**0**) = T(0·**0**) = 0·T(**0**) = **0**.

## Batch predictions

A linear model predicts y = w₁x₁ + … + wₙxₙ from features x. Stack many records as the rows of a data matrix X, and every prediction at once is the single product Xw. Suppose a toy price model (in thousands) is 3 × area − 1 × age + 20 × bedrooms, with features ordered (area, bedrooms, age). Then w = (3, 20, −1), and

\`\`\`text
X = [  85   3   40 ]        Xw = (255 + 60 − 40, 360 + 80 − 10, 180 + 40 − 25)
    [ 120   4   10 ]           = (275, 430, 195)
    [  60   2   25 ]
\`\`\`

This is why libraries store data as matrices: one product replaces a loop.

## Worked example

Compute Ax for the 2 × 3 matrix A above and x = (1, 2, −1).

1. Shapes: A has 3 columns and x has 3 entries, so the product exists and lies in ℝ².
2. Row view, row 1: (2, 1, 0) · (1, 2, −1) = 2 + 2 + 0 = 4.
3. Row view, row 2: (−1, 3, 4) · (1, 2, −1) = −1 + 6 − 4 = 1.
4. Column view as a check: 1·(2, −1) + 2·(1, 3) + (−1)·(0, 4) = (2 + 2 + 0, −1 + 6 − 4) = (4, 1).

Both views give Ax = (4, 1).

## In code

\`\`\`python
def matvec(A, x):
    return [sum(a * b for a, b in zip(row, x)) for row in A]

A = [[2, 1, 0], [-1, 3, 4]]
print(matvec(A, [1, 2, -1]))

X = [[85, 3, 40], [120, 4, 10], [60, 2, 25]]
print(matvec(X, [3, 20, -1]))
\`\`\`

\`\`\`text
[4, 1]
[275, 430, 195]
\`\`\`

In NumPy the operator is \`@\`. The \`*\` operator does something else entirely, as the last line shows: it multiplies entry by entry, stretching x across every row.

\`\`\`python
import numpy as np

A = np.array([[2, 1, 0], [-1, 3, 4]])
x = np.array([1, 2, -1])
print(A @ x)
print(x[0] * A[:, 0] + x[1] * A[:, 1] + x[2] * A[:, 2])
print(A * x)
\`\`\`

\`\`\`text
[4 1]
[4 1]
[[ 2  2  0]
 [-1  6 -4]]
\`\`\`

## Common mistakes

- **Using elementwise multiplication instead of @ in NumPy.** \`A * x\` multiplies entry by entry and returns a matrix, not a vector.
- **Mismatched shapes.** An m × n matrix needs a vector with n entries. Count the columns, not the rows.
- **Mixing up aᵢⱼ.** The first index is the row, the second the column.
- **Thinking translation is linear.** T(x) = x + (1, 0) sends **0** to (1, 0), so it is not linear and has no matrix. Lesson 7 shows how graphics gets around this.

## Practice problems

1. Compute the product of the matrix with rows (1, 2) and (3, 4) with the vector (5, −1).
2. Let A have rows (1, 0, 2) and (0, 1, −1). Write Ax for x = (3, 4, 1) as a combination of columns and evaluate it.
3. Find the matrix of the linear map T(x, y) = (x + 2y, 3x, y − x).
4. Is T(x, y) = (x + y, xy) linear? Justify your answer.

## Solutions

1. Row 1: 1 × 5 + 2 × (−1) = 3. Row 2: 3 × 5 + 4 × (−1) = 11. The product is (3, 11).
2. Ax = 3(1, 0) + 4(0, 1) + 1(2, −1) = (3 + 0 + 2, 0 + 4 − 1) = (5, 3).
3. The columns are T(e₁) = T(1, 0) = (1, 3, −1) and T(e₂) = T(0, 1) = (2, 0, 1), so the matrix is 3 × 2 with rows (1, 2), (3, 0) and (−1, 1).
4. No. T(2(1, 1)) = T(2, 2) = (4, 4), but 2T(1, 1) = 2(2, 1) = (4, 2). Scaling is not preserved, because of the product xy.`,
          keyTerms: [
            { term: "Standard basis vector", definition: "eⱼ, the vector with 1 in position j and 0 elsewhere." },
            { term: "Column view", definition: "Reading Ax as the combination x₁a₁ + … + xₙaₙ of the columns of A." },
          ],
          check: [
            {
              type: "single",
              prompt: "A is a 3 × 2 matrix. For which vectors x is Ax defined, and where does the result live?",
              options: ["x ∈ ℝ³ and Ax ∈ ℝ²", "x ∈ ℝ² and Ax ∈ ℝ²", "x ∈ ℝ⁶ and Ax is a single number", "x ∈ ℝ² and Ax ∈ ℝ³"],
              answer: 3,
              feedback: [
                "This swaps rows and columns. A 3 × 2 matrix has 2 columns, so it accepts vectors with 2 entries.",
                "The output has one entry per row, and A has 3 rows.",
                "Matrices do not flatten like this; 3 × 2 = 6 counts entries, not the input length.",
                "Correct. The number of columns (2) must match x; the number of rows (3) is the length of the output.",
              ],
              explain: "An m × n matrix maps ℝⁿ to ℝᵐ; here n = 2 and m = 3.",
            },
            {
              type: "fill",
              prompt: "For the matrix with rows (2, −1) and (0, 3) and the vector x = (4, 5), the first entry of Ax is ____ (an integer).",
              accept: ["3", "3.0"],
              explain: "Row 1 dotted with x: 2 × 4 + (−1) × 5 = 8 − 5 = 3.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Matrix–vector product",
            prompt: `Write \`matvec(A, x)\`, where A is a list of rows. Return Ax as a list. If the number of columns of A does not match \`len(x)\`, raise \`ValueError\`. Then write \`predict(X, w)\` that returns the predictions of a linear model for every row of X (it should simply call \`matvec\`).`,
            starter: `def matvec(A, x):
    pass


def predict(X, w):
    pass
`,
            solution: `def matvec(A, x):
    for row in A:
        if len(row) != len(x):
            raise ValueError("shape mismatch")
    return [sum(a * b for a, b in zip(row, x)) for row in A]


def predict(X, w):
    return matvec(X, w)
`,
            tests: [
              { name: "worked example", check: "matvec([[2, 1, 0], [-1, 3, 4]], [1, 2, -1]) == [4, 1]" },
              { name: "identity leaves x unchanged", check: "matvec([[1, 0], [0, 1]], [7, -3]) == [7, -3]" },
              { name: "batch predictions", check: "predict([[85, 3, 40], [120, 4, 10], [60, 2, 25]], [3, 20, -1]) == [275, 430, 195]" },
              { name: "rejects mismatched shapes", check: "__import__('unittest').TestCase().assertRaises(ValueError, matvec, [[1, 2], [3, 4]], [1, 2, 3]) is None" },
              { name: "rejects a vector that is too short", check: "__import__('unittest').TestCase().assertRaises(ValueError, matvec, [[1, 2, 3]], [1, 2]) is None" },
            ],
            hints: ["Each output entry is the dot product of one row with x.", "Check every row's length before computing."],
          },
          takeaways: [
            "Row view: (Ax)ᵢ is row i dotted with x. Column view: Ax is a combination of the columns.",
            "Ax = b is solvable exactly when b is in the span of the columns of A.",
            "Linear maps and matrices are the same thing: the columns are the images of e₁, …, eₙ.",
          ],
        },
        {
          id: "matrix-multiplication-composition",
          title: "Matrix multiplication as composition",
          objectives: [
            "Multiply matrices and predict the shape of the product",
            "Explain matrix multiplication as composing linear maps",
            "Show that AB and BA usually differ and choose an efficient order for chained products",
          ],
          body: `**Builds on:** Matrix–vector products and linear maps (lesson 4).

## Composition defines the product

Suppose B is n × p and A is m × n. Then x ↦ Bx takes ℝᵖ to ℝⁿ, and y ↦ Ay takes ℝⁿ to ℝᵐ. Doing one after the other, x ↦ A(Bx), is again linear, so by lesson 4 it has a matrix. That matrix is **defined** to be the product AB:

\`\`\`text
(AB)x = A(Bx)   for every x
\`\`\`

To find its columns, apply the recipe "column j is the image of eⱼ": (AB)eⱼ = A(Beⱼ) = A × (column j of B). So **column j of AB is A times column j of B**. Writing that out with the row view gives the familiar entry formula:

\`\`\`text
(AB)ᵢⱼ = (row i of A) · (column j of B) = Σₖ aᵢₖ bₖⱼ
\`\`\`

The shapes chain like dominoes: (m × n)(n × p) = m × p. The inner sizes must match and the outer sizes give the result.

Notice the order. AB means **B acts first**, then A, just as f(g(x)) applies g first.

## Rules that hold, and one that does not

Because AB is composition, it inherits the properties of composing functions:

- **Associative:** (AB)C = A(BC). Both sides send x to A(B(Cx)), so they are the same map and hence the same matrix.
- **Distributive:** A(B + C) = AB + AC and (A + B)C = AC + BC, by linearity.
- **Not commutative:** in general AB ≠ BA. Often only one of them is even defined; when both are, "stretch then rotate" is usually different from "rotate then stretch".

Because AB ≠ BA, algebra you learned for numbers can fail. For example (A + B)² = A² + AB + BA + B², which equals A² + 2AB + B² only when AB = BA.

## Cost, and why order of evaluation matters

Each entry of an m × n by n × p product needs n multiplications, so the product costs m·n·p multiplications. Associativity says the bracketing does not change the answer, but it can change the cost enormously. For a chain A(Bx) with 1000 × 1000 matrices, computing Bx then A(Bx) costs 2 × 10⁶ multiplications, while forming AB first costs 10⁹. Python evaluates \`A @ B @ x\` from left to right, which is the slow order here, so write \`A @ (B @ x)\` or let NumPy's \`np.linalg.multi_dot\` choose the bracketing.

## Why neural networks need non-linearities

A neural network layer computes W₁x. Two layers without anything in between compute W₂(W₁x) = (W₂W₁)x, which is a single matrix. However many linear layers you stack, the result is one linear map, no more expressive than a single layer. This is why every real network applies a **non-linear activation** between layers; the course [Introduction to AI](#/course/intro-to-ai) describes neurons and activations informally.

## Worked example

Let A have rows (1, 2) and (0, 1), and B have rows (3, 0) and (1, −1).

1. (AB)₁₁ = row 1 of A · column 1 of B = (1, 2) · (3, 1) = 5.
2. (AB)₁₂ = (1, 2) · (0, −1) = −2.
3. (AB)₂₁ = (0, 1) · (3, 1) = 1, and (AB)₂₂ = (0, 1) · (0, −1) = −1.

\`\`\`text
AB = [ 5  −2 ]        BA = [ 3   6 ]
     [ 1  −1 ]             [ 1   1 ]
\`\`\`

4. Computing BA the same way gives a different matrix, so AB ≠ BA.
5. Check the composition rule with x = (1, 1): Bx = (3, 0) and A(3, 0) = (3, 0). Directly, (AB)x = (5 − 2, 1 − 1) = (3, 0). They agree.

## In code

\`\`\`python
def matmul(A, B):
    n, p = len(B), len(B[0])
    return [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(p)] for i in range(len(A))]

A = [[1, 2], [0, 1]]
B = [[3, 0], [1, -1]]
print(matmul(A, B))
print(matmul(B, A))
\`\`\`

\`\`\`text
[[5, -2], [1, -1]]
[[3, 6], [1, 1]]
\`\`\`

The NumPy version, plus a check that two stacked linear layers collapse into one matrix:

\`\`\`python
import numpy as np

A = np.array([[1, 2], [0, 1]])
B = np.array([[3, 0], [1, -1]])
print(A @ B)
print(np.array_equal(A @ B, B @ A))

rng = np.random.default_rng(0)
W1, W2 = rng.normal(size=(4, 3)), rng.normal(size=(2, 4))
x = rng.normal(size=3)
print((W2 @ W1).shape, np.allclose(W2 @ (W1 @ x), (W2 @ W1) @ x))
\`\`\`

\`\`\`text
[[ 5 -2]
 [ 1 -1]]
False
(2, 3) True
\`\`\`

## Common mistakes

- **Multiplying entry by entry.** In NumPy \`A * B\` is the entry-wise (Hadamard) product. Matrix multiplication is \`A @ B\`.
- **Assuming AB = BA.** Check by computing both, as in the worked example.
- **Reading the order backwards.** In AB, B acts first. "Rotate, then scale" is S·R, not R·S.
- **Expanding (AB)² as A²B².** (AB)² = ABAB, which equals A²B² only if B and A commute.

## Practice problems

1. Multiply the matrix with rows (2, 0), (1, 3) by the matrix with rows (1, 4), (−2, 1).
2. A is 3 × 4 and B is 4 × 2. What shape is AB? Is BA defined?
3. A is 10 × 100, B is 100 × 5 and C is 5 × 50. How many multiplications do (AB)C and A(BC) each need?
4. Let P swap the two coordinates (rows (0, 1) and (1, 0)) and S stretch the first coordinate by 2 (rows (2, 0) and (0, 1)). Compute PS and SP and describe each in words.

## Solutions

1. Entry by entry: (2·1 + 0·(−2), 2·4 + 0·1) = (2, 8) for row 1 and (1·1 + 3·(−2), 1·4 + 3·1) = (−5, 7) for row 2. The product has rows (2, 8) and (−5, 7).
2. AB is 3 × 2. BA would multiply 4 × 2 by 3 × 4; the inner sizes 2 and 3 differ, so it is undefined.
3. (AB)C: AB costs 10·100·5 = 5,000 and the result times C costs 10·5·50 = 2,500, a total of 7,500. A(BC): BC costs 100·5·50 = 25,000 and A times it costs 10·100·50 = 50,000, a total of 75,000. The first bracketing is ten times cheaper.
4. PS has rows (0, 1) and (2, 0): stretch the first coordinate, then swap. SP has rows (0, 2) and (1, 0): swap first, then stretch the new first coordinate. They differ.`,
          keyTerms: [
            { term: "Composition", definition: "Applying one function after another; the matrix of x ↦ A(Bx) is AB." },
            { term: "Commute", definition: "Matrices A and B commute when AB = BA." },
          ],
          check: [
            {
              type: "single",
              prompt: "A program first rotates every point with matrix R and then scales it with matrix S. Which single matrix does both?",
              options: ["RS", "SR", "S + R", "RᵀS"],
              answer: 1,
              feedback: [
                "RS scales first and then rotates, the opposite order.",
                "Correct. The matrix applied first sits on the right: S(Rx) = (SR)x.",
                "Adding matrices adds their outputs; it does not compose the maps.",
                "There is no transpose involved in composing two maps.",
              ],
              explain: "Composition reads right to left: S(Rx) = (SR)x.",
            },
            {
              type: "fill",
              prompt: "A is 5 × 3 and B is 3 × 7. How many multiplications does the standard algorithm use to compute AB? ____ (an integer)",
              accept: ["105", "105.0"],
              explain: "There are 5 × 7 = 35 entries, each a dot product of length 3, so 5 · 3 · 7 = 105 multiplications.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Matrix multiplication with lists",
            prompt: `Write \`matmul(A, B)\` for matrices stored as lists of rows. Raise \`ValueError\` if the number of columns of A differs from the number of rows of B. Return the product as a list of rows.`,
            starter: `def matmul(A, B):
    pass
`,
            solution: `def matmul(A, B):
    n = len(B)
    if any(len(row) != n for row in A):
        raise ValueError("inner dimensions differ")
    p = len(B[0])
    return [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(p)] for i in range(len(A))]
`,
            tests: [
              { name: "worked example AB", check: "matmul([[1, 2], [0, 1]], [[3, 0], [1, -1]]) == [[5, -2], [1, -1]]" },
              { name: "worked example BA differs", check: "matmul([[3, 0], [1, -1]], [[1, 2], [0, 1]]) == [[3, 6], [1, 1]]" },
              { name: "non-square shapes", check: "matmul([[1, 2, 3]], [[1], [0], [-1]]) == [[-2]]" },
              { name: "2 x 3 times 3 x 2", check: "matmul([[1, 0, 2], [0, 1, 1]], [[1, 1], [2, 0], [0, 3]]) == [[1, 7], [2, 3]]" },
              { name: "2 x 3 times 3 x 4", check: "matmul([[1, 2, 3], [4, 5, 6]], [[1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 1, 1]]) == [[1, 2, 3, 6], [4, 5, 6, 15]]" },
              { name: "rejects mismatched shapes", check: "__import__('unittest').TestCase().assertRaises(ValueError, matmul, [[1, 2]], [[1, 2]]) is None" },
            ],
            hints: ["Entry (i, j) is the dot product of row i of A with column j of B.", "Column j of B is [B[k][j] for k in range(len(B))]."],
          },
          takeaways: [
            "AB is the matrix of 'apply B, then A'; (AB)ᵢⱼ = row i of A · column j of B.",
            "Matrix multiplication is associative and distributive but not commutative.",
            "An m × n by n × p product costs m·n·p multiplications, so bracketing matters for speed.",
          ],
        },
        {
          id: "transpose-identity-inverse",
          title: "Transpose, identity and inverse",
          objectives: [
            "Transpose matrices and use (AB)ᵀ = BᵀAᵀ",
            "Invert 2 × 2 matrices and recognise when no inverse exists",
            "Solve square systems with an inverse and explain why software uses solve instead",
          ],
          body: `**Builds on:** Matrix multiplication as composition (lesson 5); the dot product (lesson 2).

## Transpose

The **transpose** Aᵀ of an m × n matrix A is the n × m matrix whose rows are the columns of A: (Aᵀ)ᵢⱼ = aⱼᵢ.

\`\`\`text
A = [ 1  2  3 ]          Aᵀ = [ 1  4 ]
    [ 4  5  6 ]               [ 2  5 ]
                              [ 3  6 ]
\`\`\`

Treating a vector in ℝⁿ as an n × 1 column, the dot product becomes a matrix product: u · v = uᵀv. Two rules are used constantly:

- (Aᵀ)ᵀ = A, since swapping rows and columns twice changes nothing.
- **(AB)ᵀ = BᵀAᵀ.** Proof: entry (i, j) of (AB)ᵀ is entry (j, i) of AB, which is Σₖ aⱼₖbₖᵢ. Entry (i, j) of BᵀAᵀ is Σₖ (Bᵀ)ᵢₖ(Aᵀ)ₖⱼ = Σₖ bₖᵢaⱼₖ. The sums are equal. ∎

A matrix with Aᵀ = A is **symmetric**. For any A, the matrix AᵀA is symmetric, because (AᵀA)ᵀ = Aᵀ(Aᵀ)ᵀ = AᵀA. Its entries are the dot products of the columns of A with each other, which is why it appears in least squares and PCA later on.

## Identity

The **identity** matrix I (or Iₙ) has 1s on the diagonal and 0s elsewhere. Its columns are e₁, …, eₙ, so it is the matrix of the map that changes nothing: Ix = x, and AI = IA = A whenever the shapes fit.

## Inverse

A square matrix A is **invertible** if there is a matrix A⁻¹ with

\`\`\`text
A A⁻¹ = A⁻¹ A = I
\`\`\`

As a map, A⁻¹ undoes A. The inverse, if it exists, is unique: if B and C are both inverses, then B = BI = B(AC) = (BA)C = IC = C.

**The 2 × 2 formula.** For A with rows (a, b) and (c, d), if ad − bc ≠ 0 then

\`\`\`text
A⁻¹ = 1/(ad − bc) × [  d  −b ]
                    [ −c   a ]
\`\`\`

Multiply it out to check: the product has diagonal entries (ad − bc)/(ad − bc) = 1 and off-diagonal entries (−ab + ab) and (cd − dc), which are 0. The number ad − bc is the **determinant** of A, the subject of lesson 10.

**When no inverse exists.** Suppose Ax = **0** for some x ≠ **0**. If A⁻¹ existed, x = A⁻¹Ax = A⁻¹**0** = **0**, a contradiction. So a matrix that sends a non-zero vector to zero cannot be inverted: it has squashed information that cannot be recovered. For example, the matrix with rows (1, 2) and (2, 4) sends (2, −1) to **0**, and here ad − bc = 4 − 4 = 0.

**Inverting a product.** (AB)⁻¹ = B⁻¹A⁻¹, in reverse order, because (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = AA⁻¹ = I. Undoing "B then A" means undoing A first. The same argument gives (Aᵀ)⁻¹ = (A⁻¹)ᵀ.

## Solving Ax = b

If A is invertible, multiplying Ax = b on the left by A⁻¹ gives the unique solution x = A⁻¹b. That is a fine statement of theory, but numerical software almost never forms A⁻¹. Lesson 8's elimination solves the system directly with about a third of the work of computing the inverse, and with smaller rounding errors. In NumPy, use \`np.linalg.solve(A, b)\`, not \`np.linalg.inv(A) @ b\`.

## Worked example

Let A have rows (3, 1) and (5, 2). Solve Ax = (4, 7).

1. ad − bc = 3 × 2 − 1 × 5 = 1, which is non-zero, so A is invertible.
2. By the formula, A⁻¹ has rows (2, −1) and (−5, 3).
3. Check: A A⁻¹ has rows (3·2 + 1·(−5), 3·(−1) + 1·3) = (1, 0) and (5·2 + 2·(−5), 5·(−1) + 2·3) = (0, 1). That is I.
4. x = A⁻¹b = (2·4 − 1·7, −5·4 + 3·7) = (1, 1).
5. Check in the original equations: 3 + 1 = 4 and 5 + 2 = 7.

## In code

\`\`\`python
from fractions import Fraction

def inverse_2x2(A):
    (a, b), (c, d) = A
    det = a * d - b * c
    if det == 0:
        raise ValueError("matrix is not invertible")
    return [[Fraction(d, det), Fraction(-b, det)], [Fraction(-c, det), Fraction(a, det)]]

for A in ([[3, 1], [5, 2]], [[2, 1], [1, 3]]):
    print([[str(x) for x in row] for row in inverse_2x2(A)])
\`\`\`

\`\`\`text
[['2', '-1'], ['-5', '3']]
[['3/5', '-1/5'], ['-1/5', '2/5']]
\`\`\`

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

A = np.array([[3.0, 1.0], [5.0, 2.0]])
B = np.array([[1.0, 2.0], [0.0, 1.0]])
print(np.linalg.solve(A, np.array([4.0, 7.0])))
print(np.allclose((A @ B).T, B.T @ A.T), np.allclose(np.linalg.inv(A @ B), np.linalg.inv(B) @ np.linalg.inv(A)))
try:
    np.linalg.inv(np.array([[1.0, 2.0], [2.0, 4.0]]))
except np.linalg.LinAlgError as err:
    print("LinAlgError:", err)
\`\`\`

\`\`\`text
[1. 1.]
True True
LinAlgError: Singular matrix
\`\`\`

## Common mistakes

- **Reversing the order wrongly.** (AB)⁻¹ is B⁻¹A⁻¹ and (AB)ᵀ is BᵀAᵀ.
- **"Dividing" by a matrix.** There is no A/B. Write A⁻¹ on the correct side: AX = C gives X = A⁻¹C, while XA = C gives X = CA⁻¹.
- **Assuming every square matrix is invertible.** Check that no non-zero x has Ax = **0**; for 2 × 2, check ad − bc ≠ 0.
- **Transposing a 1-D NumPy array.** \`v.T\` does nothing to a 1-D array; use \`v.reshape(-1, 1)\` when you need an explicit column.

## Practice problems

1. Write down the transpose of the 2 × 3 matrix with rows (1, 2, 3) and (4, 5, 6), and say what shape AᵀA has.
2. Invert the matrix with rows (2, 1) and (7, 4).
3. For which values of c is the matrix with rows (c, 2) and (3, 6) invertible?
4. Prove that if A is invertible then (Aᵀ)⁻¹ = (A⁻¹)ᵀ.

## Solutions

1. Aᵀ is 3 × 2 with rows (1, 4), (2, 5), (3, 6). AᵀA is (3 × 2)(2 × 3) = 3 × 3.
2. ad − bc = 8 − 7 = 1, so the inverse has rows (4, −1) and (−7, 2). Check: (2·4 + 1·(−7), 2·(−1) + 1·2) = (1, 0).
3. ad − bc = 6c − 6, which is zero only at c = 1. The matrix is invertible for every c ≠ 1.
4. Using (XY)ᵀ = YᵀXᵀ: Aᵀ(A⁻¹)ᵀ = (A⁻¹A)ᵀ = Iᵀ = I, and similarly (A⁻¹)ᵀAᵀ = (AA⁻¹)ᵀ = I. So (A⁻¹)ᵀ is the inverse of Aᵀ. ∎`,
          keyTerms: [
            { term: "Transpose", definition: "Aᵀ, the matrix with (Aᵀ)ᵢⱼ = aⱼᵢ." },
            { term: "Symmetric matrix", definition: "A square matrix equal to its own transpose." },
            { term: "Identity matrix", definition: "I, with 1s on the diagonal and 0s elsewhere; Ix = x." },
          ],
          check: [
            {
              type: "single",
              prompt: "Which expression equals (AB)⁻¹ for invertible square matrices A and B?",
              options: ["B⁻¹A⁻¹", "A⁻¹B⁻¹", "B⁻¹ + A⁻¹", "BᵀAᵀ"],
              answer: 0,
              feedback: [
                "Correct. A was applied last, so it is undone first: (AB)(B⁻¹A⁻¹) = I.",
                "That is the inverse of BA, which is usually a different matrix.",
                "Inverses do not add: the inverse of a product is a product of inverses.",
                "That is (AB)ᵀ. Transposes are not inverses, except for the orthogonal matrices of Module 4.",
              ],
              explain: "(AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = AA⁻¹ = I, so the inverse reverses the order.",
            },
            {
              type: "single",
              prompt: "The 2 × 2 matrix M sends the non-zero vector (1, −1) to (0, 0). What can you conclude?",
              options: ["M is the zero matrix", "M is symmetric", "M has no inverse", "M⁻¹ sends (0, 0) to (1, −1)"],
              answer: 2,
              feedback: [
                "Not necessarily: the matrix with rows (1, 1) and (2, 2) sends (1, −1) to zero but is not the zero matrix.",
                "Nothing about symmetry follows; plenty of non-symmetric matrices do this.",
                "Correct. If M⁻¹ existed, (1, −1) = M⁻¹M(1, −1) = M⁻¹(0, 0) = (0, 0), a contradiction.",
                "A linear map sends (0, 0) to (0, 0), and here M⁻¹ does not exist at all.",
              ],
              explain: "An invertible matrix only sends the zero vector to zero, so M is not invertible.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict the inverse",
            language: "python",
            code: `A = [[3, 1], [5, 2]]
a, b = A[0]
c, d = A[1]
det = a * d - b * c
inv = [[d / det, -b / det], [-c / det, a / det]]
print(inv[1])`,
            prompt: "What does this program print? Write the exact output.",
            accept: ["[-5.0, 3.0]"],
            explain: "det = 3·2 − 1·5 = 1. The second row of the inverse is (−c/det, a/det) = (−5/1, 3/1). Dividing with / gives floats, so Python prints [-5.0, 3.0].",
          },
          takeaways: [
            "(AB)ᵀ = BᵀAᵀ and (AB)⁻¹ = B⁻¹A⁻¹: both reverse the order.",
            "A 2 × 2 matrix is invertible exactly when ad − bc ≠ 0; a matrix sending a non-zero vector to 0 is never invertible.",
            "x = A⁻¹b is the theory; np.linalg.solve is the practice.",
          ],
        },
        {
          id: "geometric-transformations",
          title: "Geometric transformations",
          objectives: [
            "Build matrices for scaling, rotation, reflection, shear and projection",
            "Compose transformations and explain why the order matters",
            "Use homogeneous coordinates to include translation",
          ],
          body: `**Builds on:** Linear maps as matrices (lesson 4), composition (lesson 5) and inverses (lesson 6); sine and cosine from school.

Computer graphics, image processing and robotics move shapes around with matrices. The key recipe from lesson 4 does all the work: **the columns of the matrix are the images of e₁ = (1, 0) and e₂ = (0, 1)**. Decide where the two unit arrows should go, write them down as columns, and you have the matrix.

## The basic transformations

**Scaling** by s₁ horizontally and s₂ vertically sends e₁ to (s₁, 0) and e₂ to (0, s₂):

\`\`\`text
S = [ s₁  0  ]
    [ 0   s₂ ]
\`\`\`

**Rotation** anticlockwise by angle θ sends e₁ to (cos θ, sin θ), by the definition of cosine and sine, and e₂ to (−sin θ, cos θ), which is e₁'s image turned a further 90°:

\`\`\`text
R(θ) = [ cos θ  −sin θ ]
       [ sin θ   cos θ ]
\`\`\`

**Reflection** in the x-axis keeps e₁ and flips e₂, giving rows (1, 0) and (0, −1). Reflection in the line y = x swaps e₁ and e₂, giving rows (0, 1) and (1, 0).

**Shear** by k slides points sideways in proportion to their height: e₁ stays put and e₂ goes to (k, 1), so the rows are (1, k) and (0, 1). Italic text is a shear.

**Projection** onto the x-axis keeps e₁ and sends e₂ to **0**: rows (1, 0) and (0, 0). It flattens the plane onto a line, so it is not invertible.

Rotations, reflections and shears can be undone. The inverse of R(θ) is R(−θ), and the inverse of a shear by k is the shear by −k.

## Composition

Applying T₁ and then T₂ is the product T₂T₁ (lesson 5). Rotating by α and then by β is a rotation by α + β, so R(β)R(α) = R(α + β). Multiplying out the left-hand side and comparing entries gives

\`\`\`text
cos(α + β) = cos α cos β − sin α sin β
sin(α + β) = sin α cos β + cos α sin β
\`\`\`

the angle-addition formulas, derived from matrix multiplication.

## Translation and homogeneous coordinates

Moving every point by (t₁, t₂) is not linear, since it moves the origin. Graphics systems work around this by adding a third coordinate fixed at 1: the point (x, y) becomes (x, y, 1). Then

\`\`\`text
[ 1  0  t₁ ] [ x ]   [ x + t₁ ]
[ 0  1  t₂ ] [ y ] = [ y + t₂ ]
[ 0  0  1  ] [ 1 ]   [   1    ]
\`\`\`

and translation is a 3 × 3 matrix product. Any 2 × 2 transform M fits in the top-left corner, so a whole chain "rotate, scale, then move" becomes one matrix. 3D graphics uses 4 × 4 matrices in exactly the same way.

## Worked example

Take the point p = (2, 1). Compare "rotate 90° then reflect in the x-axis" with the reverse order.

1. R(90°) has columns (cos 90°, sin 90°) = (0, 1) and (−sin 90°, cos 90°) = (−1, 0), so its rows are (0, −1) and (1, 0).
2. Reflection F has rows (1, 0) and (0, −1).
3. Rotate first, then reflect: FR has rows (0, −1) and (−1, 0). Applied to p: (0·2 − 1·1, −1·2 + 0·1) = (−1, −2).
4. Reflect first, then rotate: RF has rows (0, 1) and (1, 0). Applied to p: (1, 2).

The results differ. Geometrically, FR is the reflection in the line y = −x and RF is the reflection in y = x.

## In code

A character plot of the unit square, then its image under the shear with k = 1. Each \`#\` is a grid point inside the shape, and the bottom-left corner is the origin.

\`\`\`python
def inside_square(x, y):
    return 0 <= x <= 4 and 0 <= y <= 4

def show(test):
    for y in range(4, -1, -1):
        print("".join("#" if test(x, y) else "." for x in range(0, 10)))

k = 1
def inside_sheared(x, y):
    # (x, y) is in the image if its pre-image under the shear is in the square
    return inside_square(x - k * y, y)

show(inside_square)
print()
show(inside_sheared)
\`\`\`

\`\`\`text
#####.....
#####.....
#####.....
#####.....
#####.....

....#####.
...#####..
..#####...
.#####....
#####.....
\`\`\`

The square (scaled to side 4 so it shows on the grid) becomes a parallelogram: the bottom edge stays put and the top edge slides right by 4. The second test works by applying the inverse shear, a standard trick in image warping. NumPy checks the rotation and homogeneous examples:

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

def R(deg):
    t = np.radians(deg)
    return np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]])

F = np.array([[1, 0], [0, -1]])
p = np.array([2, 1])
print(F @ R(90) @ p, R(90) @ F @ p)
print(np.allclose(R(60) @ R(30), R(90)))
T = np.array([[1, 0, 3], [0, 1, -2], [0, 0, 1]])
print(T @ np.array([1, 1, 1]))
\`\`\`

\`\`\`text
[-1. -2.] [1. 2.]
True
[ 4 -1  1]
\`\`\`

To draw the shapes, run this locally: it plots the unit square and its images under the shear and under R(30°).

\`\`\`python
# not-run
import matplotlib.pyplot as plt
square = np.array([[0, 1, 1, 0, 0], [0, 0, 1, 1, 0]])
shear = np.array([[1, 1], [0, 1]])
for M, style in [(np.eye(2), "k-"), (shear, "b--"), (R(30), "r:")]:
    pts = M @ square
    plt.plot(pts[0], pts[1], style)
plt.axis("equal")
plt.show()
\`\`\`

You will see the black square, a blue dashed parallelogram leaning right, and a red dotted square tilted 30° anticlockwise about the origin.

## Common mistakes

- **Swapping the sign in R(θ).** The −sin θ sits in the top-right for anticlockwise rotation. Check with θ = 90°: e₁ must go to (0, 1).
- **Composing in the wrong order.** "First T₁, then T₂" is T₂T₁.
- **Rotating about the wrong point.** R(θ) rotates about the origin. To rotate about a point c, translate c to the origin, rotate, translate back.
- **Expecting projections to be invertible.** They lose a dimension.

## Practice problems

1. Write down the matrix of rotation by 180°.
2. Where does the shear with rows (1, 2) and (0, 1) send (1, 1)?
3. Find the matrix that first doubles the x-coordinate and then rotates by 90° anticlockwise.
4. Write the homogeneous matrix that translates by (3, −2) and apply it to the point (1, 1).

## Solutions

1. cos 180° = −1 and sin 180° = 0, so the rows are (−1, 0) and (0, −1): it negates every vector.
2. (1 + 2·1, 1) = (3, 1).
3. The scaling S has rows (2, 0) and (0, 1); R(90°) has rows (0, −1) and (1, 0). Scaling acts first, so the matrix is R(90°)S, with rows (0, −1) and (2, 0). Check: e₁ ↦ (2, 0) ↦ (0, 2), which is the first column.
4. The matrix has rows (1, 0, 3), (0, 1, −2), (0, 0, 1). Applied to (1, 1, 1) it gives (4, −1, 1), the point (4, −1).`,
          keyTerms: [
            { term: "Rotation matrix", definition: "R(θ), with rows (cos θ, −sin θ) and (sin θ, cos θ), rotating anticlockwise by θ." },
            { term: "Shear", definition: "A map that shifts points parallel to an axis by an amount proportional to their distance from it." },
            { term: "Homogeneous coordinates", definition: "Writing (x, y) as (x, y, 1) so that translations become matrix products." },
          ],
          check: [
            {
              type: "single",
              prompt: "Which matrix rotates the plane 90° anticlockwise about the origin?",
              options: ["Rows (0, 1) and (−1, 0)", "Rows (0, −1) and (1, 0)", "Rows (−1, 0) and (0, −1)", "Rows (1, 0) and (0, −1)"],
              answer: 1,
              feedback: [
                "This sends e₁ to (0, −1): a clockwise quarter turn.",
                "Correct. Its columns are (0, 1) and (−1, 0), the images of e₁ and e₂ after a quarter turn anticlockwise.",
                "This is rotation by 180°.",
                "This is reflection in the x-axis.",
              ],
              explain: "Column 1 must be R(e₁) = (0, 1) and column 2 must be R(e₂) = (−1, 0).",
            },
            {
              type: "single",
              prompt: "Why do graphics systems use 3 × 3 matrices for 2D drawing?",
              options: [
                "To make projections and shears invertible",
                "To store a colour value with each point",
                "To speed up 2 × 2 multiplication",
                "To represent translation as a matrix product",
              ],
              answer: 3,
              feedback: [
                "Projections stay non-invertible in homogeneous form; shears were invertible already.",
                "The extra coordinate is fixed at 1; it is not colour data.",
                "3 × 3 products cost more, not less, than 2 × 2 ones.",
                "Correct. With homogeneous coordinates (x, y, 1), a translation becomes linear in three dimensions.",
              ],
              explain: "Translation is not linear in ℝ², but in homogeneous coordinates it is the matrix with the shift in its last column.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each transformation to its matrix",
            prompt: "Match each geometric transformation of the plane to the rows of its matrix.",
            pairs: [
              ["Rotate 90° anticlockwise", "(0, −1) and (1, 0)"],
              ["Reflect in the line y = x", "(0, 1) and (1, 0)"],
              ["Shear: slide right by k times the height", "(1, k) and (0, 1)"],
              ["Project onto the x-axis", "(1, 0) and (0, 0)"],
              ["Scale x by 2 and y by 3", "(2, 0) and (0, 3)"],
              ["Reflect in the x-axis", "(1, 0) and (0, −1)"],
            ],
            explain: "In each case the columns are the images of e₁ and e₂. For example, the shear keeps e₁ and sends e₂ to (k, 1), and the projection sends e₂ to 0.",
          },
          takeaways: [
            "Build any 2D linear transform by writing the images of e₁ and e₂ as columns.",
            "Composition is multiplication, read right to left, and order changes the result.",
            "Homogeneous coordinates turn translation into a matrix, so whole graphics pipelines are matrix products.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A is 2 × 3 and B is 3 × 4. Which statement is correct?",
            options: ["AB is 3 × 3 and BA is 4 × 2", "AB and BA are both 2 × 4", "AB is 2 × 4 and BA is undefined", "AB is undefined and BA is 4 × 2"],
            answer: 2,
            feedback: [
              "The product of m × n and n × p is m × p; the shared size disappears rather than surviving.",
              "BA would need B's column count (4) to equal A's row count (2).",
              "Correct. The inner sizes of AB match (3 and 3); for BA the inner sizes are 4 and 2, which differ.",
              "AB is defined: A has 3 columns and B has 3 rows.",
            ],
            explain: "(2 × 3)(3 × 4) = 2 × 4. BA would be (3 × 4)(2 × 3), whose inner sizes 4 and 2 do not match.",
          },
          {
            type: "fill",
            prompt: "Let A have rows (1, 2) and (3, 4), and B have rows (0, 1) and (5, −2). Entry (2, 1) of AB (row 2, column 1) is ____ (an integer).",
            accept: ["20", "20.0"],
            explain: "Row 2 of A is (3, 4) and column 1 of B is (0, 5). Their dot product is 0 + 20 = 20.",
          },
          {
            type: "debug",
            prompt: "This matrix multiplication returns wrong answers for non-symmetric matrices. Click the line with the bug.",
            language: "python",
            code: `def matmul(A, B):
    n, p = len(B), len(B[0])
    C = [[0] * p for _ in A]
    for i in range(len(A)):
        for j in range(p):
            for k in range(n):
                C[i][j] += A[i][k] * B[j][k]
    return C`,
            answerLine: 7,
            fix: "                C[i][j] += A[i][k] * B[k][j]",
            explain: "Entry (i, j) needs row i of A dotted with column j of B, that is `A[i][k] * B[k][j]`. Using `B[j][k]` reads a row of B, which computes ABᵀ.",
          },
          {
            type: "multi",
            prompt: "Which of these maps from ℝ² to ℝ² are linear?",
            options: ["T(x, y) = (2x, x + y)", "T(x, y) = (x + 1, y)", "T(x, y) = (y, −x)", "T(x, y) = (x², y)", "T(x, y) = (xy, 0)"],
            answers: [0, 2],
            feedback: [
              "Linear: it is the matrix with rows (2, 0) and (1, 1).",
              "Not linear: it sends (0, 0) to (1, 0), and a linear map must fix the origin.",
              "Linear: it is rotation by 90° clockwise, the matrix with rows (0, 1) and (−1, 0).",
              "Not linear: doubling the input quadruples the first output, since (2x)² = 4x².",
              "Not linear: scaling the input by c scales xy by c².",
            ],
            explain: "A map is linear when each output is a fixed combination of x and y with no constants, powers or products. (2x, x + y) and (y, −x) have matrices; the maps with a constant, a square or a product fail T(cv) = cT(v) or T(0) = 0.",
          },
          {
            type: "scenario",
            scenario: "A colleague builds a 'deep' model with three layers, y = W₃(W₂(W₁x)), where W₁ is 64 × 10, W₂ is 64 × 64 and W₃ is 1 × 64. There are no activation functions between the layers.",
            prompt: "What is the most accurate description of this model?",
            options: [
              "It equals one linear model y = wᵀx with a single 1 × 10 matrix",
              "It can represent curves that a single layer cannot",
              "Its output is a 64 × 64 matrix for each input",
              "It cannot be computed: the shapes do not chain",
            ],
            answer: 0,
            feedback: [
              "Correct. W₃W₂W₁ is a single 1 × 10 matrix, so the three layers collapse into one linear map.",
              "Without non-linear activations the composition is still linear, so no curves appear.",
              "The output is (1 × 64)(64 × 64)(64 × 10)x, a single number for each input x.",
              "The shapes chain: 1 × 64, 64 × 64 and 64 × 10 give 1 × 10.",
            ],
            explain: "Composition of linear maps is linear: W₃W₂W₁ is 1 × 10. Depth only adds expressive power with non-linear activations between layers.",
          },
          {
            type: "fill",
            prompt: "The matrix A has rows (4, 3) and (1, 1). Its inverse has rows (a, b) and (c, d). What is c? ____ (an integer)",
            accept: ["-1", "−1", "-1.0"],
            explain: "ad − bc = 4 − 3 = 1, so A⁻¹ has rows (1, −3) and (−1, 4). The entry c is −1.",
          },
          {
            type: "code",
            prompt: "Complete the NumPy rotation matrix for an anticlockwise rotation by t radians.",
            language: "python",
            code: "R = np.array([[np.cos(t), ____], [np.sin(t), np.cos(t)]])",
            accept: ["-np.sin(t)", "- np.sin(t)", "-1 * np.sin(t)", "np.sin(-t)"],
            explain: "The second column is the image of e₂, which is (−sin t, cos t), so the top-right entry is −sin t.",
          },
          {
            type: "single",
            prompt: "Which expression equals (ABC)ᵀ?",
            options: ["AᵀBᵀCᵀ", "CᵀAᵀBᵀ", "CᵀBᵀAᵀ", "(CBA)⁻¹"],
            answer: 2,
            feedback: [
              "This keeps the original order, but the transpose of a product reverses it.",
              "Only part of the order has been reversed.",
              "Correct. Apply (XY)ᵀ = YᵀXᵀ twice: (A(BC))ᵀ = (BC)ᵀAᵀ = CᵀBᵀAᵀ.",
              "Inverses and transposes are different operations.",
            ],
            explain: "(ABC)ᵀ = ((AB)C)ᵀ = Cᵀ(AB)ᵀ = CᵀBᵀAᵀ.",
          },
        ],
      },
    },
    {
      id: "linear-systems",
      title: "Linear systems",
      summary: "Solve systems by elimination, describe every solution with rank and null space, and measure invertibility with the determinant.",
      lessons: [
        {
          id: "gaussian-elimination",
          title: "Gaussian elimination",
          objectives: [
            "Reduce an augmented matrix to row echelon form with the three row operations",
            "Solve square systems by back substitution and invert matrices with Gauss–Jordan elimination",
            "Explain why software pivots on the largest available entry",
          ],
          body: `**Builds on:** Matrix–vector products (lesson 4) and inverses (lesson 6).

A system of m linear equations in n unknowns is a single matrix equation Ax = b. For example

\`\`\`text
 x +  y +  z = 6          [ 1   1   1 ] [x]   [ 6 ]
2x +  y −  z = 1    ⟺     [ 2   1  −1 ] [y] = [ 1 ]
 x −  y + 2z = 5          [ 1  −1   2 ] [z]   [ 5 ]
\`\`\`

**Gaussian elimination** is the standard algorithm for solving it, and it underlies \`np.linalg.solve\`, rank calculations and determinants.

## The augmented matrix and row operations

Write the coefficients and right-hand side together as the **augmented matrix** [A ∣ b]. Each row is one equation. Three **row operations** change the equations without changing the set of solutions:

1. **Swap** two rows.
2. **Scale** a row by a non-zero number.
3. **Replace** a row by itself plus a multiple of another row.

Why is the solution set unchanged? Any x satisfying the old equations satisfies the new ones, because each new equation is a combination of old ones. And each operation can be undone by another row operation (swap back, scale by the reciprocal, subtract the same multiple), so any solution of the new system also solves the old one. Scaling by zero is forbidden precisely because it cannot be undone: it throws an equation away.

## Row echelon form and back substitution

The goal is **row echelon form**: the first non-zero entry of each row, its **pivot**, lies to the right of the pivot in the row above, and any all-zero rows are at the bottom. Working column by column:

1. Choose a row with a non-zero entry in the current column and swap it to the top of the remaining rows. That entry is the pivot.
2. Subtract multiples of the pivot row to make every entry below the pivot zero.
3. Move to the next row and column, and repeat.

Then solve from the bottom up: the last equation has one unknown, and each equation above adds one more. This is **back substitution**.

If you continue, scaling each pivot to 1 and also clearing the entries **above** each pivot, you reach **reduced row echelon form** (RREF), from which the solution can be read off directly. This is **Gauss–Jordan elimination**. Applied to [A ∣ I], it turns the left half into I and the right half into A⁻¹, because the row operations together amount to multiplying by A⁻¹.

## Cost and pivoting

For an n × n system, eliminating below the pivots takes about (2/3)n³ arithmetic operations, and back substitution only about n².

By hand, any non-zero pivot will do. In floating point, a tiny pivot is dangerous: dividing by it creates huge multipliers that swamp the other numbers in rounding error. **Partial pivoting** always swaps up the row whose entry in the pivot column has the largest absolute value. The code below shows why.

## Worked example

Solve the system above.

1. Augmented matrix, rows R1 = (1, 1, 1 ∣ 6), R2 = (2, 1, −1 ∣ 1), R3 = (1, −1, 2 ∣ 5).
2. Clear column 1: R2 ← R2 − 2R1 gives (0, −1, −3 ∣ −11). R3 ← R3 − R1 gives (0, −2, 1 ∣ −1).
3. Clear column 2 below the pivot −1: R3 ← R3 − 2R2 gives (0, 0, 7 ∣ 21).
4. The matrix is now in row echelon form with pivots 1, −1 and 7.
5. Back substitution: 7z = 21 gives z = 3. Then −y − 3z = −11 gives −y = −2, so y = 2. Then x + y + z = 6 gives x = 1.
6. Check in the original equations: 1 + 2 + 3 = 6, 2 + 2 − 3 = 1 and 1 − 2 + 6 = 5.

## In code

NumPy's \`solve\` performs elimination with partial pivoting (through the LAPACK library):

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

A = np.array([[1.0, 1, 1], [2, 1, -1], [1, -1, 2]])
b = np.array([6.0, 1, 5])
x = np.linalg.solve(A, b)
print(x)
print(np.allclose(A @ x, b))
\`\`\`

\`\`\`text
[1. 2. 3.]
True
\`\`\`

The next block solves the 2 × 2 system with rows (10⁻²⁰, 1 ∣ 1) and (1, 1 ∣ 2), whose true solution is extremely close to x = 1, y = 1. Eliminating with the tiny pivot destroys x completely; swapping the rows first does not.

\`\`\`python
def solve2(rows):
    (a, b, e), (c, d, f) = rows
    m = c / a                 # multiplier
    d2, f2 = d - m * b, f - m * e
    y = f2 / d2
    x = (e - b * y) / a
    return x, y

system = [(1e-20, 1.0, 1.0), (1.0, 1.0, 2.0)]
print("no pivoting:  ", solve2(system))
print("with pivoting:", solve2(system[::-1]))
\`\`\`

\`\`\`text
no pivoting:   (0.0, 1.0)
with pivoting: (1.0, 1.0)
\`\`\`

Without pivoting, the multiplier 10²⁰ wipes out the information in the second equation: 1 − 10²⁰ rounds to −10²⁰. In the exercise you write an exact solver with \`fractions.Fraction\`, where rounding cannot happen at all.

## Common mistakes

- **Changing only the left-hand side.** A row operation acts on the whole augmented row, including the entry after the bar.
- **Using the updated row too early.** In R3 ← R3 − 2R2, use the current R2, not the original one, and keep careful track of which is which.
- **Multiplying a row by zero.** It is not a valid row operation.
- **Dividing by a zero pivot.** If the pivot position holds 0, swap with a lower row that has a non-zero entry there. If there is none, that column has no pivot (lesson 9 explains what that means).

## Practice problems

1. Solve 2x + y = 5 and x − y = 1.
2. Solve x + 2y − z = 3, 2x − y + z = 4 and −x + y + 2z = 1.
3. Use Gauss–Jordan elimination on [A ∣ I] to invert the matrix with rows (1, 2) and (3, 7).
4. Show that the system x + y + z = 1, x + 2y + 3z = 2, 2x + 3y + 4z = 4 has no solution.

## Solutions

1. R2 ← R2 − ½R1 gives (0, −3/2 ∣ −3/2), so y = 1. Then 2x + 1 = 5, so x = 2.
2. R2 ← R2 − 2R1 gives (0, −5, 3 ∣ −2); R3 ← R3 + R1 gives (0, 3, 1 ∣ 4). Then R3 ← R3 + (3/5)R2 gives (0, 0, 14/5 ∣ 14/5), so z = 1. Back substitution: −5y + 3 = −2 gives y = 1, and x + 2 − 1 = 3 gives x = 2. The solution is (2, 1, 1).
3. Start from rows (1, 2 ∣ 1, 0) and (3, 7 ∣ 0, 1). R2 ← R2 − 3R1 gives (0, 1 ∣ −3, 1). R1 ← R1 − 2R2 gives (1, 0 ∣ 7, −2). So A⁻¹ has rows (7, −2) and (−3, 1).
4. R2 ← R2 − R1 gives (0, 1, 2 ∣ 1); R3 ← R3 − 2R1 gives (0, 1, 2 ∣ 2); R3 ← R3 − R2 gives (0, 0, 0 ∣ 1). That row says 0 = 1, which no x satisfies, so the system is **inconsistent**.`,
          keyTerms: [
            { term: "Augmented matrix", definition: "[A ∣ b], the coefficients of a system with the right-hand side attached as a final column." },
            { term: "Pivot", definition: "The first non-zero entry of a row in row echelon form." },
            { term: "Partial pivoting", definition: "Choosing the entry of largest absolute value in the current column as the pivot, to limit rounding error." },
          ],
          check: [
            {
              type: "single",
              prompt: "Which of these is **not** a valid row operation for solving Ax = b?",
              options: ["Swap rows 1 and 3", "Multiply a row by 0", "Add 5 × row 2 to row 1", "Multiply a row by −1/2"],
              answer: 1,
              feedback: [
                "Swapping rows only reorders the equations.",
                "Correct. Scaling by zero cannot be undone and discards an equation, which can add false solutions.",
                "Adding a multiple of another row is the main elimination step; it is reversible.",
                "Scaling by any non-zero number is allowed, negative or fractional.",
              ],
              explain: "Row operations must be reversible. Scaling by a non-zero number, swapping and adding multiples are; scaling by 0 is not.",
            },
            {
              type: "fill",
              prompt: "After R2 ← R2 − 3R1 on rows R1 = (1, 2 ∣ 5) and R2 = (3, 4 ∣ 6), the new right-hand entry of R2 is ____ (an integer).",
              accept: ["-9", "−9", "-9.0"],
              explain: "6 − 3 × 5 = −9. The operation applies to the whole row, including the right-hand side.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Exact Gaussian elimination with fractions",
            prompt: `Write \`solve(A, b)\` that solves the square system Ax = b exactly using \`fractions.Fraction\`. Use forward elimination (swap in a row with a non-zero pivot when needed) and back substitution, and return the solution as a list of \`Fraction\`s. If some column has no non-zero pivot, the matrix is singular: raise \`ValueError\`. Do not modify the caller's lists.`,
            starter: `from fractions import Fraction


def solve(A, b):
    pass
`,
            solution: `from fractions import Fraction


def solve(A, b):
    n = len(A)
    M = [[Fraction(v) for v in row] + [Fraction(rhs)] for row, rhs in zip(A, b)]
    for col in range(n):
        pivot = next((r for r in range(col, n) if M[r][col] != 0), None)
        if pivot is None:
            raise ValueError("matrix is singular")
        M[col], M[pivot] = M[pivot], M[col]
        for r in range(col + 1, n):
            factor = M[r][col] / M[col][col]
            M[r] = [x - factor * y for x, y in zip(M[r], M[col])]
    x = [Fraction(0)] * n
    for i in range(n - 1, -1, -1):
        s = sum(M[i][j] * x[j] for j in range(i + 1, n))
        x[i] = (M[i][n] - s) / M[i][i]
    return x
`,
            tests: [
              { name: "worked example", check: "solve([[1, 1, 1], [2, 1, -1], [1, -1, 2]], [6, 1, 5]) == [1, 2, 3]" },
              { name: "needs a row swap", check: "solve([[0, 1], [1, 1]], [2, 5]) == [3, 2]" },
              { name: "exact fractions", check: "solve([[2, 1], [1, 3]], [1, 0]) == [Fraction(3, 5), Fraction(-1, 5)]" },
              { name: "practice problem 2", check: "solve([[1, 2, -1], [2, -1, 1], [-1, 1, 2]], [3, 4, 1]) == [2, 1, 1]" },
              { name: "singular matrix raises ValueError", check: "__import__('unittest').TestCase().assertRaises(ValueError, solve, [[1, 2], [2, 4]], [3, 6]) is None" },
              { name: "pivot two rows down", check: "solve([[0, 0, 1], [0, 1, 0], [1, 0, 0]], [1, 2, 3]) == [3, 2, 1]" },
              { name: "leaves the caller's lists unchanged", check: "(lambda A, b: (solve(A, b), A, b)[1:] == ([[0, 1], [1, 1]], [2, 5]))([[0, 1], [1, 1]], [2, 5])" },
            ],
            hints: [
              "Build the augmented rows as Fractions first, so every later division is exact.",
              "For each column, look for a non-zero entry at or below the diagonal and swap it up.",
              "Back substitution runs i from n − 1 down to 0.",
            ],
          },
          takeaways: [
            "Swapping, non-zero scaling and adding multiples of rows never change the solution set.",
            "Elimination to row echelon form plus back substitution solves n × n systems in about (2/3)n³ operations.",
            "In floating point, pivot on the largest entry; exact Fractions avoid rounding entirely.",
          ],
        },
        {
          id: "rank-null-space-solution-sets",
          title: "Rank, null space and solution sets",
          objectives: [
            "Find the rank, pivot columns and free variables of a matrix from its RREF",
            "Describe every solution of Ax = b as a particular solution plus the null space",
            "State and use the rank–nullity theorem",
          ],
          body: `**Builds on:** Gaussian elimination and RREF (lesson 8); span and independence (lesson 3).

A system can have no solution, one, or infinitely many. The RREF tells you which and describes them all.

## Pivot columns and free variables

In the RREF of A, each column either contains a pivot (a **pivot column**) or does not. The variables of non-pivot columns are **free variables**: you may give them any values, and each pivot equation then fixes its pivot variable.

The **rank** of A is its number of pivots. Each row and column holds at most one pivot, so rank(A) ≤ min(m, n) for an m × n matrix. The RREF of a matrix is unique (a standard fact we quote), so the rank does not depend on choices made during elimination.

## Two subspaces

A **subspace** of ℝⁿ is a set that contains **0** and is closed under addition and scalar multiplication: lines and planes through the origin, for example.

- The **column space** C(A) is the span of the columns of A, a subspace of ℝᵐ. By the column view of lesson 4, Ax = b has a solution exactly when b ∈ C(A).
- The **null space** N(A) = {x : Ax = **0**} is a subspace of ℝⁿ. If Au = **0** and Av = **0**, then A(u + v) = **0** and A(cu) = **0**.

The number of free variables is the **nullity** of A. Setting one free variable to 1 and the others to 0, and solving for the pivot variables, gives one null-space vector per free variable. Every null-space vector is a combination of these, with the free-variable values as coefficients, and they are independent because each has a 1 where the others have 0. Lesson 11 calls such a list a basis and the count a dimension.

## The structure of every solution set

**Theorem.** If xₚ is any one solution of Ax = b, then the full solution set is

\`\`\`text
{ xₚ + n : n ∈ N(A) }
\`\`\`

**Proof.** If An = **0** then A(xₚ + n) = b + **0** = b. Conversely, if Ax = b then A(x − xₚ) = b − b = **0**, so x − xₚ ∈ N(A). ∎

So there are three possibilities. If elimination produces a row (0 … 0 ∣ c) with c ≠ 0, there is no solution. Otherwise there is a solution, and it is unique exactly when N(A) = {**0**}, that is when there are no free variables; with any free variable there are infinitely many.

## Rank–nullity

Every column is either a pivot column or a free column, so counting gives the **rank–nullity theorem** for an m × n matrix:

\`\`\`text
rank(A) + nullity(A) = n   (the number of columns)
\`\`\`

Consequences you will use repeatedly:

- **More than n vectors in ℝⁿ are dependent** (promised in lesson 3). Put k > n vectors as the columns of an n × k matrix. Its rank is at most n < k, so there is a free variable, hence a non-zero x with Ax = **0**, which is a non-trivial dependence.
- **A square n × n matrix is invertible exactly when its rank is n.** Rank n means no free variables, so N(A) = {**0**}, and the RREF is I, so Gauss–Jordan produces A⁻¹. If the rank is less than n, some non-zero x has Ax = **0** and lesson 6 showed no inverse exists.
- **Redundant data columns lower the rank.** A feature equal to 2.54 times another gives a non-zero null vector; Module 4 shows that least squares then has many best fits.

## Worked example

Solve Ax = b for

\`\`\`text
A = [ 1  2  0  3 ]      b = (4, 11, 7)
    [ 2  4  1  8 ]
    [ 1  2  1  5 ]
\`\`\`

1. Eliminate on [A ∣ b]: R2 ← R2 − 2R1 gives (0, 0, 1, 2 ∣ 3); R3 ← R3 − R1 gives (0, 0, 1, 2 ∣ 3); R3 ← R3 − R2 gives (0, 0, 0, 0 ∣ 0).
2. RREF: rows (1, 2, 0, 3 ∣ 4) and (0, 0, 1, 2 ∣ 3), plus a zero row. No row says 0 = c ≠ 0, so the system is consistent.
3. Pivot columns are 1 and 3, so rank(A) = 2. Free variables are x₂ and x₄, so nullity = 2, and 2 + 2 = 4 columns as rank–nullity requires.
4. With x₂ = s and x₄ = t: x₃ = 3 − 2t and x₁ = 4 − 2s − 3t.
5. In vector form, x = (4, 0, 3, 0) + s(−2, 1, 0, 0) + t(−3, 0, −2, 1). The first vector is a particular solution; the other two span N(A).

## In code

A pure-Python RREF with exact fractions, then NumPy checks:

\`\`\`python
from fractions import Fraction

def rref(A):
    M = [[Fraction(v) for v in row] for row in A]
    pivots, r = [], 0
    for c in range(len(M[0])):
        p = next((i for i in range(r, len(M)) if M[i][c] != 0), None)
        if p is None:
            continue
        M[r], M[p] = M[p], M[r]
        M[r] = [v / M[r][c] for v in M[r]]
        for i in range(len(M)):
            if i != r and M[i][c] != 0:
                M[i] = [a - M[i][c] * b for a, b in zip(M[i], M[r])]
        pivots.append(c)
        r += 1
    return M, pivots

R, piv = rref([[1, 2, 0, 3, 4], [2, 4, 1, 8, 11], [1, 2, 1, 5, 7]])
for row in R:
    print([str(v) for v in row])
print("pivot columns (0-based):", piv)
\`\`\`

\`\`\`text
['1', '2', '0', '3', '4']
['0', '0', '1', '2', '3']
['0', '0', '0', '0', '0']
pivot columns (0-based): [0, 2]
\`\`\`

\`\`\`python
import numpy as np

A = np.array([[1, 2, 0, 3], [2, 4, 1, 8], [1, 2, 1, 5]])
b = np.array([4, 11, 7])
print(np.linalg.matrix_rank(A), np.linalg.matrix_rank(np.column_stack([A, b])))
for n in ([-2, 1, 0, 0], [-3, 0, -2, 1]):
    print(A @ np.array(n))
print(A @ (np.array([4, 0, 3, 0]) + 5 * np.array([-2, 1, 0, 0]) - 2 * np.array([-3, 0, -2, 1])))
\`\`\`

\`\`\`text
2 2
[0 0 0]
[0 0 0]
[ 4 11  7]
\`\`\`

Equal ranks for A and [A ∣ b] confirm consistency, and shifting the particular solution along N(A) still gives b.

## Common mistakes

- **Forgetting the particular solution.** N(A) solves Ax = **0**, not Ax = b. The solution set of Ax = b is a shifted copy of N(A) and is not a subspace when b ≠ **0**.
- **Counting rows instead of columns in rank–nullity.** Nullity is n − rank, with n the number of columns (unknowns).

## Practice problems

1. Find the rank and a vector spanning the null space of the matrix with rows (1, 2) and (2, 4).
2. Find the RREF, rank and null space of the matrix with rows (1, 1, 2) and (2, 3, 5).
3. A 5 × 8 matrix has rank 5. What is its nullity? Does Ax = b have a solution for every b ∈ ℝ⁵?
4. Show that if xₚ and y both solve Ax = b, then xₚ − y ∈ N(A).

## Solutions

1. R2 ← R2 − 2R1 leaves one pivot, so the rank is 1 and the nullity is 2 − 1 = 1. The equation x₁ + 2x₂ = 0 with x₂ = 1 gives (−2, 1).
2. R2 ← R2 − 2R1 gives (0, 1, 1); R1 ← R1 − R2 gives (1, 0, 1). The RREF has rows (1, 0, 1) and (0, 1, 1), rank 2, free variable x₃. With x₃ = 1: x₁ = −1 and x₂ = −1, so N(A) = span{(−1, −1, 1)}.
3. Nullity = 8 − 5 = 3. Rank 5 means a pivot in every one of the 5 rows, so elimination never produces a row (0 … 0 ∣ c) with c ≠ 0. Hence Ax = b is solvable for every b.
4. A(xₚ − y) = Axₚ − Ay = b − b = **0**. ∎`,
          keyTerms: [
            { term: "Free variable", definition: "A variable whose column in the RREF has no pivot; it can take any value." },
            { term: "Column space", definition: "C(A), the span of the columns of A; Ax = b is solvable exactly when b ∈ C(A)." },
            { term: "Nullity", definition: "The number of free variables of A, equal to n − rank(A)." },
            { term: "Rank–nullity theorem", definition: "For an m × n matrix, rank(A) + nullity(A) = n." },
          ],
          check: [
            {
              type: "fill",
              prompt: "A 3 × 5 matrix has rank 3. Its nullity is ____ (an integer).",
              accept: ["2", "2.0"],
              explain: "Rank–nullity counts columns: nullity = 5 − 3 = 2.",
            },
            {
              type: "single",
              prompt: "Elimination on [A ∣ b] produces the row (0, 0, 0 ∣ 4). What does that tell you?",
              options: ["The third unknown equals 4", "There are infinitely many solutions", "A has full rank", "Ax = b has no solution"],
              answer: 3,
              feedback: [
                "All three coefficients are zero, so the row says nothing about any unknown; it says 0 = 4.",
                "A zero row with a zero right-hand side allows free variables; a non-zero right-hand side rules out every x.",
                "A zero row of coefficients means a missing pivot, so A does not have full row rank.",
                "Correct. The row reads 0 = 4, which no x satisfies.",
              ],
              explain: "The equation 0x₁ + 0x₂ + 0x₃ = 4 is impossible, so the system is inconsistent.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Compute the rank exactly",
            prompt: `Write \`rank(A)\` that returns the rank of a matrix (a list of rows, any shape) by forward elimination with \`fractions.Fraction\`. Count the pivots. Remember that a column may have no pivot: then move on to the next column without moving to the next row.`,
            starter: `from fractions import Fraction


def rank(A):
    pass
`,
            solution: `from fractions import Fraction


def rank(A):
    M = [[Fraction(v) for v in row] for row in A]
    rows, cols = len(M), len(M[0])
    r = 0
    for c in range(cols):
        p = next((i for i in range(r, rows) if M[i][c] != 0), None)
        if p is None:
            continue
        M[r], M[p] = M[p], M[r]
        for i in range(r + 1, rows):
            f = M[i][c] / M[r][c]
            M[i] = [a - f * b for a, b in zip(M[i], M[r])]
        r += 1
        if r == rows:
            break
    return r
`,
            tests: [
              { name: "worked example has rank 2", check: "rank([[1, 2, 0, 3], [2, 4, 1, 8], [1, 2, 1, 5]]) == 2" },
              { name: "rank-one matrix", check: "rank([[1, 2], [2, 4]]) == 1" },
              { name: "identity has full rank", check: "rank([[1, 0, 0], [0, 1, 0], [0, 0, 1]]) == 3" },
              { name: "column with no pivot", check: "rank([[0, 1, 2], [0, 2, 5]]) == 2" },
              { name: "dependent rows 1..9", check: "rank([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == 2" },
              { name: "zero matrix", check: "rank([[0, 0], [0, 0]]) == 0" },
              { name: "needs a row swap", check: "rank([[0, 1], [1, 0]]) == 2" },
            ],
            hints: ["Keep two counters: the column c you are scanning and the row r where the next pivot goes.", "If no entry at or below row r in column c is non-zero, skip the column."],
          },
          takeaways: [
            "Rank = number of pivots; free variables = columns without pivots.",
            "Every solution of Ax = b is one particular solution plus a vector of N(A).",
            "rank(A) + nullity(A) = number of columns; a square matrix is invertible exactly when it has full rank.",
          ],
        },
        {
          id: "determinants",
          title: "Determinants",
          objectives: [
            "Compute 2 × 2 and 3 × 3 determinants by formula, cofactor expansion and elimination",
            "Interpret the determinant as a signed area or volume scaling factor",
            "Use determinant rules to decide invertibility and predict det(AB), det(cA) and det(A⁻¹)",
          ],
          body: `**Builds on:** Inverses and ad − bc (lesson 6), geometric transformations (lesson 7), elimination and rank (lessons 8 and 9).

## Area and the 2 × 2 determinant

The **determinant** of the 2 × 2 matrix with rows (a, b) and (c, d) is

\`\`\`text
det(A) = ad − bc
\`\`\`

Its geometric meaning: A sends the unit square to the parallelogram spanned by its columns (a, c) and (b, d), and det(A) is the **signed area** of that parallelogram. A shear keeps area (det = 1·1 − k·0 = 1), scaling by 2 and 3 multiplies area by 6, a reflection has det −1, and the sign records that orientation has flipped: the image is a mirror copy. A projection squashes the square flat, and its determinant is 0.

Since every shape can be approximated by small squares, the rule extends: A multiplies **every** area by |det A|.

## Larger determinants

For a 3 × 3 matrix, **cofactor expansion** along the first row is

\`\`\`text
det(A) = a₁₁ det(M₁₁) − a₁₂ det(M₁₂) + a₁₃ det(M₁₃)
\`\`\`

where Mᵢⱼ is the 2 × 2 matrix left after deleting row i and column j. The signs follow a chessboard pattern, (−1)ⁱ⁺ʲ, and you may expand along any row or column; choose one with zeros. The value is the signed volume of the parallelepiped spanned by the columns. The same recursion defines n × n determinants, but it needs about n! multiplications, which is hopeless beyond n ≈ 10.

## Rules, and computing by elimination

The determinant obeys these rules, which in the formal development are used to define it:

1. det(I) = 1.
2. **Swapping** two rows multiplies det by −1.
3. **Scaling** one row by c multiplies det by c.
4. **Adding** a multiple of one row to another leaves det unchanged.

You can check each for 2 × 2 matrices directly from ad − bc; we quote them for n × n. Rule 4 is the algebraic version of "a shear preserves volume". Together they give the practical method: eliminate to an upper triangular matrix U, keeping track of row swaps. A triangular matrix's determinant is the product of its diagonal entries (expand down the first column repeatedly), so

\`\`\`text
det(A) = (−1)^(number of swaps) × (product of the pivots)
\`\`\`

This costs about (2/3)n³ operations, the same as solving a system.

## Invertibility and the product rule

The elimination formula shows that det(A) ≠ 0 exactly when all n pivots are non-zero, that is when rank(A) = n. By lesson 9:

\`\`\`text
A is invertible  ⟺  det(A) ≠ 0  ⟺  rank(A) = n  ⟺  N(A) = {0}
\`\`\`

Two more facts are quoted here without proof. The **product rule** det(AB) = det(A) det(B) matches the geometric picture: scaling volume by det B and then by det A scales it by the product. And det(Aᵀ) = det(A), so everything said about rows also holds for columns. From the product rule, det(A) det(A⁻¹) = det(I) = 1, so det(A⁻¹) = 1/det(A). Also det(cA) = cⁿ det(A) for an n × n matrix, since each of the n rows is scaled by c.

In graphics, a negative determinant warns that a transform mirrors the model, which flips which side of each triangle faces the camera. In the [Calculus for Machine Learning](#/course/calculus-for-machine-learning) course, the determinant of a Jacobian matrix measures how a non-linear map stretches volume locally.

## Worked example

Find det(A) for A with rows (2, 1, 3), (0, −1, 4) and (1, 2, 0), in two ways.

1. **Cofactor expansion down column 1**, which contains a zero: det(A) = 2 × det(rows (−1, 4), (2, 0)) − 0 + 1 × det(rows (1, 3), (−1, 4)).
2. The minors: (−1)(0) − (4)(2) = −8 and (1)(4) − (3)(−1) = 7.
3. So det(A) = 2 × (−8) + 1 × 7 = −9. (The third entry of column 1 sits at position (3, 1), whose sign is (−1)⁴ = +.)
4. **Elimination:** R3 ← R3 − ½R1 gives (0, 3/2, −3/2). Then R3 ← R3 + (3/2)R2 gives (0, 0, −3/2 + 6) = (0, 0, 9/2).
5. No swaps were used, so det(A) = 2 × (−1) × 9/2 = −9. Both methods agree, and since −9 ≠ 0, A is invertible and reverses orientation.

## In code

\`\`\`python
from fractions import Fraction

def det(A):
    M = [[Fraction(v) for v in row] for row in A]
    n, sign, result = len(M), 1, Fraction(1)
    for c in range(n):
        p = next((r for r in range(c, n) if M[r][c] != 0), None)
        if p is None:
            return Fraction(0)
        if p != c:
            M[c], M[p] = M[p], M[c]
            sign = -sign
        result *= M[c][c]
        for r in range(c + 1, n):
            f = M[r][c] / M[c][c]
            M[r] = [a - f * b for a, b in zip(M[r], M[c])]
    return sign * result

print(det([[2, 1, 3], [0, -1, 4], [1, 2, 0]]))
print(det([[0, 1], [1, 0]]), det([[1, 2], [2, 4]]))
\`\`\`

\`\`\`text
-9
-1 0
\`\`\`

NumPy's \`det\` also uses elimination, in floating point, so expect values like −9.000000000000002 rather than exact integers; round before comparing.

\`\`\`python
import numpy as np

A = np.array([[2, 1, 3], [0, -1, 4], [1, 2, 0]])
B = np.array([[1, 0, 2], [0, 3, 0], [1, 0, 1]])
dA, dB = np.linalg.det(A), np.linalg.det(B)
print(round(dA, 6), round(dB, 6), round(np.linalg.det(A @ B), 6), round(dA * dB, 6))
print(round(np.linalg.det(2 * A), 6), round(np.linalg.det(np.linalg.inv(A)), 6))
\`\`\`

\`\`\`text
-9.0 -3.0 27.0 27.0
-72.0 -0.111111
\`\`\`

## Common mistakes

- **Forgetting the chessboard signs** in cofactor expansion, especially the − on the middle term of the first row.
- **det(A + B) = det A + det B.** False in general: with A = B = I (2 × 2), det(2I) = 4, not 2.
- **det(cA) = c det A.** For n × n matrices it is cⁿ det A.
- **Forgetting row swaps** when computing by elimination; each one flips the sign.
- **Testing invertibility with a floating-point det.** A tiny determinant such as 10⁻¹² does not prove near-singularity, and scaling a matrix changes det a lot without changing how well-conditioned it is. Use rank or solve-and-check instead.

## Practice problems

1. Compute det of the matrix with rows (4, 3) and (2, 5), and the area of the parallelogram spanned by (4, 2) and (3, 5).
2. Compute det of the upper triangular matrix with rows (2, 7, −1), (0, 3, 5) and (0, 0, −4).
3. A is 3 × 3 with det(A) = 3. Find det(2A), det(A⁻¹) and det(Aᵀ).
4. For which t is the matrix with rows (1, t) and (t, 4) singular?

## Solutions

1. 4 × 5 − 3 × 2 = 14. The columns are (4, 2) and (3, 5), so the area is |14| = 14.
2. Triangular, so multiply the diagonal: 2 × 3 × (−4) = −24.
3. det(2A) = 2³ × 3 = 24; det(A⁻¹) = 1/3; det(Aᵀ) = 3.
4. det = 4 − t², which is zero for t = 2 and t = −2.`,
          keyTerms: [
            { term: "Cofactor expansion", definition: "Computing a determinant as an alternating sum of entries times the determinants of smaller minors." },
            { term: "Singular matrix", definition: "A square matrix with determinant 0; it has no inverse." },
          ],
          check: [
            {
              type: "single",
              prompt: "A 2 × 2 matrix has determinant −3. What does it do to the unit square?",
              options: ["Triples its area and flips its orientation", "Shrinks its area to a third", "Triples its area and keeps orientation", "Collapses it onto a line"],
              answer: 0,
              feedback: [
                "Correct. |det| = 3 is the area factor and the negative sign means a mirror image.",
                "That would be det = ±1/3.",
                "Keeping orientation needs a positive determinant.",
                "Collapsing onto a line gives det = 0.",
              ],
              explain: "|det A| scales areas and a negative determinant reverses orientation.",
            },
            {
              type: "fill",
              prompt: "A is 4 × 4 with det(A) = 2. Then det(3A) = ____ (an integer).",
              accept: ["162", "162.0"],
              explain: "Each of the 4 rows is scaled by 3, so det(3A) = 3⁴ × 2 = 81 × 2 = 162.",
            },
          ],
          exercise: {
            type: "order",
            title: "Determinant by elimination",
            prompt: "Put the steps for computing det(A) by elimination in order.",
            items: [
              "Set a sign counter to +1",
              "In each column, find a non-zero pivot and swap it up, flipping the sign for each swap",
              "Subtract multiples of the pivot row to clear the entries below the pivot",
              "Repeat until the matrix is upper triangular",
              "Multiply the diagonal entries together",
              "Multiply that product by the sign counter",
            ],
            explain: "Row replacements do not change det, swaps flip its sign, and the determinant of a triangular matrix is the product of its diagonal. If some column has no non-zero pivot, det(A) = 0.",
          },
          takeaways: [
            "det(A) is the signed factor by which A scales area or volume; negative means orientation flips.",
            "Compute it by elimination: (−1)^swaps × product of pivots, in about (2/3)n³ operations.",
            "det(A) ≠ 0 ⟺ A invertible ⟺ rank n; det(AB) = det A det B and det(cA) = cⁿ det A.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A housing dataset has 500 rows and three columns: floor area in m², floor area in square feet (exactly 10.7639 times the first column) and number of bedrooms. Bedrooms are not a fixed combination of the two area columns.",
            prompt: "What is the rank of the 500 × 3 data matrix?",
            options: ["3", "500", "1", "2"],
            answer: 3,
            feedback: [
              "Full column rank would need three independent columns, but one area column is 10.7639 times the other.",
              "Rank is at most the number of columns, here 3, however many rows there are.",
              "Bedrooms are independent of the area columns, which gives a second independent direction.",
              "Correct. The two area columns are multiples of each other, so only two columns are independent.",
            ],
            explain: "The column space is spanned by one area column and the bedroom column, so the rank is 2 and the null space contains (10.7639, −1, 0).",
          },
          {
            type: "fill",
            prompt: "Find the rank of the matrix with rows (1, 2, 3), (2, 4, 6) and (1, 0, 1). Rank = ____ (an integer)",
            accept: ["2", "2.0"],
            explain: "Row 2 is twice row 1, which leaves rows (1, 2, 3) and (1, 0, 1). Neither is a multiple of the other, so the rank is 2.",
          },
          {
            type: "multi",
            prompt: "A is a 4 × 4 matrix with det(A) = 0. Select every statement that must be true.",
            options: [
              "Ax = 0 has a non-zero solution",
              "The columns of A are linearly dependent",
              "A has an inverse",
              "rank(A) = 4",
              "Ax = b has exactly one solution for each b",
            ],
            answers: [0, 1],
            feedback: [
              "True. det = 0 means rank < 4, so there is a free variable and a non-zero null vector.",
              "True. A non-zero null vector x gives the dependence x₁a₁ + … + x₄a₄ = 0.",
              "False. A square matrix is invertible exactly when its determinant is non-zero.",
              "False. Rank 4 would give four non-zero pivots and a non-zero determinant.",
              "False. With a non-trivial null space, solutions are never unique, and some b have none.",
            ],
            explain: "A zero determinant is equivalent to rank < n, to a non-trivial null space and to dependent columns, and rules out invertibility and unique solutions.",
          },
          {
            type: "fill",
            prompt: "Compute det of the matrix with rows (1, 2, 0), (3, 1, 1) and (0, 2, 1). det = ____ (an integer)",
            accept: ["-7", "−7", "-7.0"],
            explain: "Expanding along the first row: 1 × (1·1 − 1·2) − 2 × (3·1 − 1·0) + 0 = −1 − 6 = −7.",
          },
          {
            type: "order",
            prompt: "Put the steps for describing every solution of Ax = b in order.",
            items: [
              "Form the augmented matrix [A ∣ b]",
              "Row reduce to reduced row echelon form",
              "Check for a row (0 … 0 ∣ c) with c ≠ 0, and stop if one exists",
              "If the system is consistent, name the free variables as parameters",
              "Solve each pivot equation for its pivot variable",
              "Write x as a particular solution plus a combination of null-space vectors",
            ],
            explain: "Elimination first, then the consistency check, then parameters for the free variables, and finally the vector form: a particular solution plus the null space.",
          },
          {
            type: "single",
            prompt: "A consistent system has 3 equations and 5 unknowns, and its coefficient matrix has rank 3. How many solutions does it have?",
            options: ["Exactly one, found by back substitution", "Infinitely many: a 2-parameter family", "Infinitely many: a 3-parameter family", "None"],
            answer: 1,
            feedback: [
              "A unique solution needs nullity 0, but there are more unknowns than pivots.",
              "Correct. Nullity = 5 − 3 = 2, so the solutions form a 2-parameter family.",
              "The number of free parameters is columns minus rank, 5 − 3, not the rank itself.",
              "The system is stated to be consistent, so at least one solution exists.",
            ],
            explain: "Rank–nullity gives nullity 2, so the solution set is xₚ plus a 2-parameter null space.",
          },
          {
            type: "single",
            prompt: "Matrix B is obtained from A by swapping two rows and then adding 4 × row 1 to row 3. If det(A) = 5, what is det(B)?",
            options: ["−5", "5", "−20", "20"],
            answer: 0,
            feedback: [
              "Correct. The swap flips the sign; adding a multiple of a row changes nothing.",
              "The row swap changes the sign of the determinant.",
              "Adding a multiple of one row to another does not scale the determinant.",
              "Neither operation multiplies det by 4, and the swap introduces a minus sign.",
            ],
            explain: "Swap: det becomes −5. Row replacement: det unchanged. So det B = −5.",
          },
          {
            type: "fill",
            prompt: "A 4 × 7 matrix has rank 3. What is the dimension of its null space (its nullity)? ____ (an integer)",
            accept: ["4", "4.0"],
            explain: "Nullity = number of columns − rank = 7 − 3 = 4.",
          },
        ],
      },
    },
    {
      id: "bases-orthogonality-least-squares",
      title: "Bases, orthogonality and least squares",
      summary: "Describe subspaces with bases and coordinates, project onto them, fit models by least squares and orthonormalise with Gram–Schmidt and QR.",
      lessons: [
        {
          id: "basis-dimension-coordinates",
          title: "Basis, dimension and coordinates",
          objectives: [
            "Decide whether a list of vectors is a basis of a subspace",
            "Prove that coordinates in a basis are unique and that all bases have the same size",
            "Compute coordinates in a new basis by solving a linear system",
          ],
          body: `**Builds on:** Span and independence (lesson 3), inverses (lesson 6), rank, null space and subspaces (lesson 9).

## Basis

A **basis** of a subspace V is a list of vectors in V that is linearly independent and spans V. Spanning means every vector of V can be built; independence means nothing is redundant. The **standard basis** e₁, …, eₙ is a basis of ℝⁿ, but there are infinitely many others, and choosing a good one is often the whole trick. JPEG compression, for instance, stores each 8 × 8 block of pixels in a basis of cosine patterns rather than in the pixel basis, because in that basis most coordinates of a natural image are tiny and can be discarded.

## Coordinates are unique

**Theorem.** If b₁, …, bₖ is a basis of V, every v ∈ V can be written as v = c₁b₁ + … + cₖbₖ in exactly one way.

**Proof.** Spanning gives at least one way. If v = Σ cᵢbᵢ = Σ dᵢbᵢ, subtracting gives Σ (cᵢ − dᵢ)bᵢ = **0**, and independence forces every cᵢ − dᵢ = 0. ∎

The numbers (c₁, …, cₖ) are the **coordinates** of v in the basis. If the basis vectors are the columns of an invertible n × n matrix B, then v = Bc, so the coordinates are c = B⁻¹v, found in practice by solving Bc = v.

## Dimension

**Theorem.** All bases of a subspace V have the same number of vectors. That number is the **dimension** of V, written dim V.

**Proof.** It is enough to show: if v₁, …, vₖ span V, then any m > k vectors w₁, …, wₘ in V are dependent. (Applied both ways to two bases, this shows neither can be longer than the other.) Let S be the matrix with columns v₁, …, vₖ and W the matrix with columns w₁, …, wₘ. Each wⱼ is a combination of the vᵢ, so W = SC for some k × m matrix C. C has more columns than rows, so by lesson 9 it has a non-zero null vector c. Then Wc = SCc = S**0** = **0**, a non-trivial dependence among the w's. ∎

So dim ℝⁿ = n, a line through the origin has dimension 1 and a plane has dimension 2. Two facts from lesson 9 now read as dimension statements:

- The pivot columns **of A itself** (not of its RREF) form a basis of the column space, so dim C(A) = rank(A). (The RREF shows how each non-pivot column is a combination of the pivot columns; we quote the general argument.)
- The special null-space vectors from the free variables form a basis of N(A), so dim N(A) = nullity, and rank–nullity becomes **dim C(A) + dim N(A) = n**.

In ℝⁿ, a list of exactly n vectors is a basis as soon as it is independent **or** spans: either property forces the other, because the n × n matrix with those columns then has rank n.

## Worked example

**Coordinates in a new basis.** Let b₁ = (2, 1) and b₂ = (1, 1), and find the coordinates of v = (4, 3).

1. Independence: neither vector is a multiple of the other, so they form a basis of ℝ² (two independent vectors in a 2-dimensional space).
2. Solve c₁(2, 1) + c₂(1, 1) = (4, 3): 2c₁ + c₂ = 4 and c₁ + c₂ = 3.
3. Subtracting, c₁ = 1, and then c₂ = 2.
4. Check: 1·(2, 1) + 2·(1, 1) = (4, 3). The coordinates are (1, 2).
5. Equivalently, B has columns b₁ and b₂, det(B) = 2 − 1 = 1, B⁻¹ has rows (1, −1) and (−1, 2), and B⁻¹v = (4 − 3, −4 + 6) = (1, 2).

**A basis for a plane.** V = {x ∈ ℝ³ : x₁ + x₂ + x₃ = 0} is the null space of the 1 × 3 matrix [1 1 1]. Its rank is 1, so dim V = 3 − 1 = 2. The free variables x₂, x₃ give the basis (−1, 1, 0), (−1, 0, 1).

## In code

A four-sample signal in the standard basis and in a **Haar basis**, made of an average pattern and three difference patterns:

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

H = np.array([[1, 1, 1, 1], [1, 1, -1, -1], [1, -1, 0, 0], [0, 0, 1, -1]]).T
signal = np.array([9, 7, 3, 5])
c = np.linalg.solve(H, signal)
print("Haar coordinates:", c)
print("rank of H:", np.linalg.matrix_rank(H))
approx = H[:, :2] @ c[:2]          # keep the two largest coordinates
print("two-coordinate approximation:", approx)
\`\`\`

\`\`\`text
Haar coordinates: [ 6.  2.  1. -1.]
rank of H: 4
two-coordinate approximation: [8. 8. 4. 4.]
\`\`\`

The first coordinate, 6, is the mean of the signal; the second, 2, says the first half is higher than the second. Keeping only those two numbers out of four still gives a recognisable version of the signal, which is the idea behind wavelet and JPEG-style compression.

## Common mistakes

- **Calling a spanning list a basis without checking independence.** (1, 0), (0, 1), (1, 1) span ℝ² but are not a basis.
- **Using the RREF's columns as a basis for C(A).** Row operations change the column space. Use the pivot columns of the original A.
- **Mixing up a vector and its coordinates.** (1, 2) above is the coordinate vector of (4, 3); the two are different lists describing the same vector.
- **Thinking dimension counts entries.** A plane in ℝ³ has 3 entries per vector but dimension 2.

## Practice problems

1. Is (1, 2), (3, 6) a basis of ℝ²?
2. Find the coordinates of (7, 4) in the basis (1, 1), (2, −1).
3. Find a basis and the dimension of the null space of the 1 × 3 matrix [1 2 −1].
4. Show that if b₁, …, bₙ is a basis of ℝⁿ, the matrix B with these columns is invertible.

## Solutions

1. No: (3, 6) = 3(1, 2), so they are dependent and span only a line.
2. Solve c₁ + 2c₂ = 7 and c₁ − c₂ = 4. Subtracting gives 3c₂ = 3, so c₂ = 1 and c₁ = 5. Check: 5(1, 1) + (2, −1) = (7, 4).
3. The equation x₁ + 2x₂ − x₃ = 0 has free variables x₂ and x₃. Setting (x₂, x₃) = (1, 0) gives (−2, 1, 0) and (0, 1) gives (1, 0, 1). These form a basis, and the dimension is 2 = 3 − rank 1.
4. Independence of the columns means N(B) = {**0**}, so rank(B) = n by rank–nullity, and lesson 9 showed that a square matrix of full rank is invertible.`,
          keyTerms: [
            { term: "Coordinates", definition: "The unique coefficients that express a vector as a combination of basis vectors." },
            { term: "Dimension", definition: "The number of vectors in any basis of a subspace." },
            { term: "Subspace", definition: "A set of vectors containing 0 that is closed under addition and scalar multiplication." },
          ],
          check: [
            {
              type: "single",
              prompt: "Which list is a basis of ℝ³?",
              options: ["(1, 0, 0), (0, 1, 0)", "(1, 2, 3), (2, 4, 6), (0, 0, 1)", "(1, 0, 0), (1, 1, 0), (1, 1, 1)", "(1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1)"],
              answer: 2,
              feedback: [
                "Two vectors span at most a plane, so they cannot span ℝ³.",
                "(2, 4, 6) = 2(1, 2, 3), so this list is dependent.",
                "Correct. Three independent vectors in a 3-dimensional space form a basis.",
                "Four vectors in ℝ³ are always dependent, so this spanning list is not a basis.",
              ],
              explain: "A basis of ℝ³ has exactly three independent vectors; (1, 0, 0), (1, 1, 0), (1, 1, 1) passes the independence test from lesson 3 (its matrix is triangular with non-zero diagonal).",
            },
            {
              type: "fill",
              prompt: "The column space of a 6 × 4 matrix of rank 3 has dimension ____ (an integer).",
              accept: ["3", "3.0"],
              explain: "The dimension of the column space equals the rank, here 3.",
            },
          ],
          exercise: {
            type: "match",
            title: "Bases, dimensions and coordinates",
            prompt: "Match each description to the correct answer.",
            pairs: [
              ["Dimension of the plane x₁ + x₂ + x₃ = 0 in ℝ³", "2"],
              ["Coordinates of (4, 3) in the basis (2, 1), (1, 1)", "(1, 2)"],
              ["Coordinates of (7, 4) in the basis (1, 1), (2, −1)", "(5, 1)"],
              ["Dimension of the null space of a 5 × 9 matrix of rank 5", "4"],
              ["Number of vectors in any basis of ℝ⁶", "6"],
            ],
            explain: "The plane is a null space of rank 1 in ℝ³, so 3 − 1 = 2. Coordinates come from solving Bc = v. Nullity is 9 − 5 = 4, and every basis of ℝⁿ has n vectors.",
          },
          takeaways: [
            "A basis is independent and spanning; coordinates in a basis are unique.",
            "All bases of a subspace have the same size, its dimension; dim C(A) = rank and dim N(A) = nullity.",
            "To change to the basis in the columns of B, solve Bc = v.",
          ],
        },
        {
          id: "orthogonal-projections",
          title: "Orthogonal projections",
          objectives: [
            "Derive and apply the formula for projecting onto a line",
            "Project onto the column space of a matrix with the normal equations",
            "Prove that the projection is the closest point and that P² = P",
          ],
          body: `**Builds on:** Dot products and orthogonality (lesson 2), transpose and inverse (lesson 6), column space (lessons 9 and 11).

You have already met the idea in [Large Language Models Explained](#/course/llms-explained): the dot product measures how much one vector points along another. A **projection** makes that precise. It splits a vector into a part inside a subspace and a part orthogonal to it, and the part inside is the closest point of the subspace. Least squares, PCA and much of signal processing are projections.

## Projecting onto a line

Let a ≠ **0** and let b be any vector. We want the point p = t·a on the line through a that is closest to b. The guiding picture is a right angle: the error e = b − p should be orthogonal to a. So

\`\`\`text
(b − t a) · a = 0   ⟹   t = (a · b) / (a · a)   ⟹   p = ((a · b) / (a · a)) a
\`\`\`

Here is the picture, turned so that the line through a is horizontal:

\`\`\`text
            b
           /|
          / |
         /  |
        /   |  e = b − p
       /    |
      /    _|
     /    | |
    0-------p---------> line through a
\`\`\`

The slanted side runs from the origin 0 to b. The point p lies on the line directly below b, and the vertical side e meets the line at a right angle. Any other point of the line is further from b.

**Why the orthogonal choice is closest.** For any other point y = s·a on the line, b − y = (b − p) + (p − y). The first part is orthogonal to a and the second is a multiple of a, so they are orthogonal to each other and Pythagoras gives

\`\`\`text
‖b − y‖² = ‖b − p‖² + ‖p − y‖² ≥ ‖b − p‖²
\`\`\`

with equality only when y = p. ∎

Writing p = a(aᵀb)/(aᵀa) = (aaᵀ/(aᵀa)) b shows that projection is a linear map with **projection matrix** P = aaᵀ/(aᵀa). This is an n × n matrix of rank 1.

## Projecting onto a subspace

Now let the subspace be the column space of an m × n matrix A with independent columns. The projection of b is p = Ax̂ for some coefficient vector x̂, and the error b − Ax̂ must be orthogonal to **every** column of A. Stacking those n dot products into one equation:

\`\`\`text
Aᵀ(b − A x̂) = 0   ⟹   AᵀA x̂ = Aᵀb
\`\`\`

These are the **normal equations**. To solve them we need AᵀA to be invertible.

**Claim.** If A has independent columns, AᵀA is invertible.

**Proof.** Suppose AᵀAx = **0**. Then xᵀAᵀAx = (Ax) · (Ax) = ‖Ax‖² = 0, so Ax = **0**, and independence of the columns gives x = **0**. So N(AᵀA) = {**0**} and the square matrix AᵀA is invertible (lesson 9). ∎

Hence x̂ = (AᵀA)⁻¹Aᵀb, p = Ax̂, and the projection matrix is

\`\`\`text
P = A (AᵀA)⁻¹ Aᵀ
\`\`\`

The same Pythagoras argument as for the line shows p is the closest point of C(A) to b. Two algebraic facts characterise projection matrices: **P² = P** (projecting twice changes nothing) and **Pᵀ = P**. Indeed P² = A(AᵀA)⁻¹(AᵀA)(AᵀA)⁻¹Aᵀ = A(AᵀA)⁻¹Aᵀ = P, and Pᵀ = P follows from (XY)ᵀ = YᵀXᵀ and the symmetry of AᵀA. Also I − P projects onto the **orthogonal complement**, the set of vectors orthogonal to C(A), and b = Pb + (I − P)b splits b into its two perpendicular parts.

## Removing a direction

A technique proposed for reducing bias in word embeddings works by projection: choose a unit direction u (for example, the difference between the embeddings of two gendered words) and replace each embedding x by x − (u · x)u, which deletes its component along u. The result is orthogonal to u. This shows the method, not its effectiveness, which researchers continue to debate.

## Worked example

**Onto a line.** Project b = (2, 3, 4) onto a = (1, 1, 1).

1. a · b = 9 and a · a = 3, so t = 3 and p = (3, 3, 3).
2. The error is e = b − p = (−1, 0, 1), and e · a = −1 + 0 + 1 = 0, as required.

**Onto a plane.** Project b = (6, 0, 0) onto the column space of A with columns (1, 1, 1) and (0, 1, 2).

1. AᵀA has rows (3, 3) and (3, 5), and Aᵀb = (6, 0).
2. Solve 3x̂₁ + 3x̂₂ = 6 and 3x̂₁ + 5x̂₂ = 0: subtracting gives 2x̂₂ = −6, so x̂₂ = −3 and x̂₁ = 5.
3. p = 5(1, 1, 1) − 3(0, 1, 2) = (5, 2, −1).
4. e = b − p = (1, −2, 1). Check orthogonality to both columns: 1 − 2 + 1 = 0 and 0 − 2 + 2 = 0.
5. The distance from b to the plane is ‖e‖ = √6 ≈ 2.449.

## In code

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

A = np.array([[1.0, 0], [1, 1], [1, 2]])
b = np.array([6.0, 0, 0])
x_hat = np.linalg.solve(A.T @ A, A.T @ b)
P = A @ np.linalg.inv(A.T @ A) @ A.T
print(x_hat, P @ b)
print(np.allclose(P @ P, P), np.allclose(P, P.T))
print(np.allclose(A.T @ (b - P @ b), 0))
print(round(np.linalg.matrix_rank(P)), round(np.trace(P), 6))
\`\`\`

\`\`\`text
[ 5. -3.] [ 5.  2. -1.]
True True
True
2 2.0
\`\`\`

The trace of P (the sum of its diagonal) equals 2, the dimension of the plane; that is true of every projection matrix, as Module 5 explains. To draw the same picture for a = (3, 1) and b = (1, 2), run this locally:

\`\`\`python
# not-run
import matplotlib.pyplot as plt
a, b = np.array([3.0, 1.0]), np.array([1.0, 2.0])
p = (a @ b) / (a @ a) * a
plt.plot([0, 3], [0, 1], "k-")
plt.annotate("", b, (0, 0), arrowprops=dict(arrowstyle="->", color="b"))
plt.annotate("", p, (0, 0), arrowprops=dict(arrowstyle="->", color="r"))
plt.plot([b[0], p[0]], [b[1], p[1]], "g--")
plt.axis("equal")
plt.show()
\`\`\`

You will see the line through (3, 1), the blue arrow b, its red projection p along the line, and a green dashed segment from b to p that meets the line at a right angle.

## Common mistakes

- **Dividing by ‖a‖ instead of ‖a‖².** The coefficient is (a · b)/(a · a). With a unit vector, a · a = 1 and it reduces to a · b.
- **Projecting onto each column separately and adding.** That works only when the columns are orthogonal. For general columns, solve the normal equations (or orthogonalise first, lesson 14).
- **Expecting P to be invertible.** P sends the whole orthogonal complement to **0**; unless the subspace is all of ℝᵐ, P is singular.
- **Writing (AᵀA)⁻¹ = A⁻¹(Aᵀ)⁻¹.** A is usually not square, so A⁻¹ does not exist.

## Practice problems

1. Project (4, 2) onto (1, 1) and give the error vector.
2. Write down the projection matrix onto the line through the origin in the direction of (1, 2).
3. Find the distance from (1, 2, 3) to the line through the origin in the direction of (1, 1, 0), to 3 decimal places.
4. Show that I − P is also a projection matrix, that is (I − P)² = I − P.

## Solutions

1. a · b = 6 and a · a = 2, so p = 3(1, 1) = (3, 3) and e = (1, −1). Check: e · a = 0.
2. aaᵀ has rows (1, 2) and (2, 4), and aᵀa = 5, so P = (1/5) × that matrix, with rows (0.2, 0.4) and (0.4, 0.8).
3. p = (3/2)(1, 1, 0) = (1.5, 1.5, 0), so e = (−0.5, 0.5, 3) and ‖e‖ = √9.5 ≈ 3.082.
4. (I − P)² = I − 2P + P² = I − 2P + P = I − P. ∎`,
          keyTerms: [
            { term: "Projection matrix", definition: "P = A(AᵀA)⁻¹Aᵀ; it sends b to the closest point of C(A) and satisfies P² = P = Pᵀ." },
            { term: "Normal equations", definition: "AᵀAx̂ = Aᵀb, the condition that b − Ax̂ is orthogonal to every column of A." },
            { term: "Orthogonal complement", definition: "The set of all vectors orthogonal to every vector of a subspace." },
          ],
          check: [
            {
              type: "fill",
              prompt: "Project b = (3, 1) onto a = (1, 1). The first component of the projection is ____ (an exact number).",
              accept: ["2", "2.0"],
              explain: "a · b = 4 and a · a = 2, so p = 2(1, 1) = (2, 2).",
            },
            {
              type: "single",
              prompt: "In the proof that p is the closest point, why is ‖b − y‖² = ‖b − p‖² + ‖p − y‖²?",
              options: [
                "b − p and p − y point in parallel directions",
                "b − p is orthogonal to p − y",
                "‖b − y‖ is no larger than ‖b − p‖",
                "y is the zero vector of the subspace",
              ],
              answer: 1,
              feedback: [
                "Parallel vectors would give the triangle-inequality equality case, not Pythagoras.",
                "Correct. p − y lies in the subspace and b − p is orthogonal to it, so Pythagoras applies.",
                "That is the conclusion reversed: the proof shows ‖b − y‖ is at least ‖b − p‖.",
                "y is an arbitrary point of the subspace, not necessarily 0.",
              ],
              explain: "Pythagoras ‖u + v‖² = ‖u‖² + ‖v‖² holds exactly when u · v = 0, here with u = b − p and v = p − y.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Project onto a line",
            prompt: `Write \`project(b, a)\` returning the projection of b onto the line through a (a list of floats), and \`residual(b, a)\` returning b minus that projection. Use only the standard library. If a is the zero vector, raise \`ValueError\`.`,
            starter: `def project(b, a):
    pass


def residual(b, a):
    pass
`,
            solution: `def project(b, a):
    aa = sum(x * x for x in a)
    if aa == 0:
        raise ValueError("cannot project onto the zero vector")
    t = sum(x * y for x, y in zip(a, b)) / aa
    return [t * x for x in a]


def residual(b, a):
    return [x - y for x, y in zip(b, project(b, a))]
`,
            tests: [
              { name: "worked example onto (1, 1, 1)", check: "len(project([2, 3, 4], [1, 1, 1])) == 3 and all(abs(x - y) < 1e-9 for x, y in zip(project([2, 3, 4], [1, 1, 1]), [3, 3, 3]))" },
              { name: "practice problem 1", check: "len(residual([4, 2], [1, 1])) == 2 and all(abs(x - y) < 1e-9 for x, y in zip(project([4, 2], [1, 1]) + residual([4, 2], [1, 1]), [3, 3, 1, -1]))" },
              { name: "residual is orthogonal to a", check: "abs(sum(x * y for x, y in zip(residual([1, 2, 3], [1, 1, 0]), [1, 1, 0]))) < 1e-12" },
              { name: "scaling a does not change the projection", check: "all(abs(x - y) < 1e-12 for x, y in zip(project([1, 2, 3], [2, 2, 0]), project([1, 2, 3], [1, 1, 0])))" },
              { name: "zero vector raises ValueError", check: "__import__('unittest').TestCase().assertRaises(ValueError, project, [1, 2], [0, 0]) is None" },
            ],
            hints: ["The coefficient is (a · b)/(a · a).", "residual can call project."],
          },
          takeaways: [
            "Projection onto a line: p = ((a · b)/(a · a)) a, with error orthogonal to a.",
            "Projection onto C(A): solve AᵀAx̂ = Aᵀb; P = A(AᵀA)⁻¹Aᵀ satisfies P² = P = Pᵀ.",
            "The projection is the closest point, by Pythagoras, because the error is orthogonal to the subspace.",
          ],
        },
        {
          id: "least-squares-linear-regression",
          title: "Least squares and linear regression",
          objectives: [
            "Derive the normal equations as the solution of a least squares problem",
            "Fit straight lines, multiple regressions and polynomials by least squares",
            "Interpret residuals and explain when the solution is not unique",
          ],
          body: `**Builds on:** Orthogonal projections and the normal equations (lesson 12); rank (lesson 9).

## When Ax = b has no solution

Real data rarely fits a model exactly. Suppose you measure y at three times t = 0, 1, 2 and get y = 6, 0, 0, and you want a straight line y = c₀ + c₁t. Each data point gives one equation:

\`\`\`text
c₀ + 0·c₁ = 6          [ 1  0 ]          [ 6 ]
c₀ + 1·c₁ = 0    ⟺    [ 1  1 ] [c₀] =   [ 0 ]
c₀ + 2·c₁ = 0          [ 1  2 ] [c₁]     [ 0 ]
\`\`\`

Three equations, two unknowns, and no exact solution: the points are not on a line. The matrix A here is the **design matrix**: a column of ones for the intercept and a column of t values for the slope.

## The least squares solution

The **least squares** solution x̂ minimises the total squared error

\`\`\`text
‖Ax − b‖² = Σᵢ (row i of A · x − bᵢ)²
\`\`\`

As x varies, Ax runs over the column space C(A), so we want the point of C(A) closest to b. Lesson 12 found it: the projection p = Ax̂ where

\`\`\`text
AᵀA x̂ = Aᵀb
\`\`\`

**Theorem.** Any x̂ satisfying the normal equations minimises ‖Ax − b‖².

**Proof.** Let r = b − Ax̂. The normal equations say Aᵀr = **0**, so r is orthogonal to every vector Az in C(A). For any x,

\`\`\`text
Ax − b = A(x − x̂) − r     and     ‖Ax − b‖² = ‖A(x − x̂)‖² + ‖r‖² ≥ ‖r‖²
\`\`\`

using Pythagoras, because A(x − x̂) ∈ C(A) is orthogonal to r. ∎

If A has independent columns, AᵀA is invertible and x̂ is unique. If the columns are dependent, for example because one feature is a rescaled copy of another, every x̂ + n with n ∈ N(A) fits equally well, and the "best" coefficients are not determined by the data. Libraries such as \`np.linalg.lstsq\` then return the solution of smallest norm.

## Linear regression

In **linear regression** each row of A is one observation's features (with a leading 1 for the intercept), b holds the observed outputs, and x̂ holds the fitted coefficients. The vector r = b − Ax̂ holds the **residuals**. Two consequences of Aᵀr = **0** are worth knowing:

- With an intercept column of ones, (1, …, 1) · r = 0: **the residuals sum to zero**.
- For a straight line, solving the two normal equations by hand gives the familiar formulas, with t̄ and ȳ the means:

\`\`\`text
slope c₁ = Σ (tᵢ − t̄)(yᵢ − ȳ) / Σ (tᵢ − t̄)²        intercept c₀ = ȳ − c₁ t̄
\`\`\`

"Linear" refers to the coefficients, not the curve. Fitting y = c₀ + c₁t + c₂t² is still linear least squares: the design matrix just gains a column of t² values.

The [Calculus for Machine Learning](#/course/calculus-for-machine-learning) course reaches the same normal equations by setting the gradient of the squared error to zero and then solves them iteratively with gradient descent, which scales to problems too large to solve directly.

## Worked example

Fit y = c₀ + c₁t to (0, 6), (1, 0), (2, 0).

1. AᵀA has rows (3, 3) and (3, 5): the entries are n = 3, Σt = 3 and Σt² = 5.
2. Aᵀb = (Σy, Σty) = (6, 0).
3. Solve 3c₀ + 3c₁ = 6 and 3c₀ + 5c₁ = 0: c₁ = −3 and c₀ = 5. The best line is y = 5 − 3t.
4. Fitted values Ax̂ = (5, 2, −1); residuals r = (6, 0, 0) − (5, 2, −1) = (1, −2, 1).
5. Checks: the residuals sum to 0, r · (0, 1, 2) = 0 − 2 + 2 = 0, and the minimum squared error is 1 + 4 + 1 = 6.

This is exactly the projection computed in lesson 12: fitting a line is projecting the data vector onto the plane spanned by the columns of the design matrix.

## In code

Study hours and exam scores for five students:

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

t = np.array([1, 2, 3, 4, 5.0])
y = np.array([52, 55, 61, 64, 68.0])
A = np.column_stack([np.ones_like(t), t])
coef_normal = np.linalg.solve(A.T @ A, A.T @ y)
coef_lstsq, sse, rank, sv = np.linalg.lstsq(A, y, rcond=None)
print(coef_normal, coef_lstsq)
r = y - A @ coef_lstsq
print(r, abs(round(r.sum(), 10)), round(sse[0], 4))
\`\`\`

\`\`\`text
[47.7  4.1] [47.7  4.1]
[ 0.2 -0.9  1.  -0.1 -0.2] 0.0 1.9
\`\`\`

So score ≈ 47.7 + 4.1 × hours. The by-hand formulas agree: t̄ = 3, ȳ = 60, Σ(t − t̄)(y − ȳ) = 41 and Σ(t − t̄)² = 10. To see the fit, run locally:

\`\`\`python
# not-run
import matplotlib.pyplot as plt
plt.scatter(t, y)
tt = np.linspace(0.5, 5.5, 50)
plt.plot(tt, coef_lstsq[0] + coef_lstsq[1] * tt)
for ti, yi, fi in zip(t, y, A @ coef_lstsq):
    plt.plot([ti, ti], [yi, fi], "r:")
plt.show()
\`\`\`

You will see five points rising to the right, the fitted line through them, and short red dotted residuals, some above and some below the line.

## Common mistakes

- **Forgetting the column of ones.** Without it the line is forced through the origin.
- **Minimising vertical distances and calling them perpendicular.** Least squares measures errors in y only; PCA (lesson 18) measures perpendicular distances.
- **Inverting AᵀA explicitly.** Forming AᵀA squares the sensitivity of the problem to rounding. For serious work use \`lstsq\` or QR (lesson 14).
- **Assuming a unique answer with duplicated features.** Dependent columns make AᵀA singular, but do not count on an error message: rounding often hides the dependence, and \`inv\` or \`solve\` then returns meaningless coefficients silently. First check that \`np.linalg.matrix_rank(A)\` equals the number of columns.

## Practice problems

1. Fit y = ct (a line through the origin) to the points (1, 2), (2, 3), (3, 7).
2. Fit y = c₀ + c₁t to (−1, 1), (0, 2), (1, 4).
3. Show that with an intercept column, the fitted line passes through the point (t̄, ȳ).
4. Fit y = c₀ + c₁t + c₂t² to the points (0, 1), (1, 2), (2, 5), (3, 10).

## Solutions

1. A is the single column (1, 2, 3), so AᵀA = 14 and Aᵀb = 2 + 6 + 21 = 29. Hence c = 29/14 ≈ 2.071.
2. AᵀA has rows (3, 0) and (0, 2) and Aᵀb = (7, 3), so c₀ = 7/3 ≈ 2.333 and c₁ = 3/2.
3. The first normal equation, from the column of ones, is Σ(c₀ + c₁tᵢ) = Σyᵢ. Divide by n: c₀ + c₁t̄ = ȳ. ∎
4. The design matrix has rows (1, 0, 0), (1, 1, 1), (1, 2, 4), (1, 3, 9). The data satisfy y = 1 + t² exactly, so x̂ = (1, 0, 1) with zero residual; since the columns are independent this is the unique least squares solution.`,
          keyTerms: [
            { term: "Design matrix", definition: "The matrix whose rows hold each observation's features, including a 1 for the intercept." },
            { term: "Residual", definition: "The difference between an observed value and the fitted value, r = b − Ax̂." },
          ],
          check: [
            {
              type: "single",
              prompt: "Which equations does the least squares solution x̂ of Ax ≈ b satisfy?",
              options: ["A x̂ = b", "AAᵀ x̂ = Ab", "AᵀA x̂ = b", "AᵀA x̂ = Aᵀb"],
              answer: 3,
              feedback: [
                "This usually has no solution; that is why we use least squares.",
                "AAᵀ is m × m and Ab is not even defined when A is not square.",
                "The right-hand side must be Aᵀb, so that both sides live in ℝⁿ.",
                "Correct. These are the normal equations: the residual is orthogonal to the columns.",
              ],
              explain: "Setting Aᵀ(b − Ax̂) = 0 gives AᵀAx̂ = Aᵀb.",
            },
            {
              type: "fill",
              prompt: "A least squares line with an intercept is fitted to 20 points. The sum of the 20 residuals is ____ (up to rounding).",
              accept: ["0", "0.0", "-0", "zero"],
              explain: "The column of ones is orthogonal to the residual vector, so the residuals sum to 0.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Fit a line by least squares",
            prompt: `Write \`fit_line(ts, ys)\` that returns the tuple \`(c0, c1)\` of the least squares line y = c0 + c1·t, using the formulas from the lesson (means, then slope, then intercept). Then write \`sse(ts, ys, c0, c1)\` returning the sum of squared residuals. Standard library only.`,
            starter: `def fit_line(ts, ys):
    pass


def sse(ts, ys, c0, c1):
    pass
`,
            solution: `def fit_line(ts, ys):
    n = len(ts)
    tbar = sum(ts) / n
    ybar = sum(ys) / n
    sxy = sum((t - tbar) * (y - ybar) for t, y in zip(ts, ys))
    sxx = sum((t - tbar) ** 2 for t in ts)
    c1 = sxy / sxx
    c0 = ybar - c1 * tbar
    return (c0, c1)


def sse(ts, ys, c0, c1):
    return sum((y - (c0 + c1 * t)) ** 2 for t, y in zip(ts, ys))
`,
            tests: [
              { name: "worked example: y = 5 - 3t", check: "all(abs(a - b) < 1e-9 for a, b in zip(fit_line([0, 1, 2], [6, 0, 0]), (5, -3)))" },
              { name: "study hours data", check: "all(abs(a - b) < 1e-9 for a, b in zip(fit_line([1, 2, 3, 4, 5], [52, 55, 61, 64, 68]), (47.7, 4.1)))" },
              { name: "minimum error is 6 in the worked example", check: "abs(sse([0, 1, 2], [6, 0, 0], 5, -3) - 6) < 1e-9" },
              { name: "perfect data has zero error", check: "abs(sse([0, 1, 2, 3], [1, 3, 5, 7], *fit_line([0, 1, 2, 3], [1, 3, 5, 7]))) < 1e-12" },
            ],
            hints: ["Compute the means first.", "c1 = Σ(t − t̄)(y − ȳ) / Σ(t − t̄)², then c0 = ȳ − c1·t̄."],
          },
          takeaways: [
            "Least squares picks x̂ so that Ax̂ is the projection of b onto C(A); it solves AᵀAx̂ = Aᵀb.",
            "Regression is least squares with a design matrix; residuals are orthogonal to every column.",
            "Dependent feature columns make the coefficients non-unique even though the fit is still best.",
          ],
        },
        {
          id: "gram-schmidt-and-qr",
          title: "Gram–Schmidt and QR",
          objectives: [
            "Use orthonormal bases to compute coordinates and projections with dot products alone",
            "Orthonormalise a list of vectors with the Gram–Schmidt process",
            "Factor A = QR and use it to solve least squares problems stably",
          ],
          body: `**Builds on:** Orthogonal projections (lesson 12), least squares (lesson 13), bases and coordinates (lesson 11).

## Why orthonormal bases are convenient

Vectors q₁, …, qₖ are **orthonormal** if each has norm 1 and each pair is orthogonal: qᵢ · qⱼ = 0 for i ≠ j and qᵢ · qᵢ = 1. Put them as the columns of a matrix Q, and those conditions say exactly

\`\`\`text
QᵀQ = I
\`\`\`

because entry (i, j) of QᵀQ is qᵢ · qⱼ. Everything becomes easy in such a basis:

- **Coordinates are dot products.** If v = c₁q₁ + … + cₖqₖ, dot both sides with qᵢ: every term vanishes except cᵢ, so cᵢ = qᵢ · v. No system to solve.
- **Projection is a sum.** The projection of b onto span{q₁, …, qₖ} is (q₁ · b)q₁ + … + (qₖ · b)qₖ = QQᵀb. This is the general formula A(AᵀA)⁻¹Aᵀ with AᵀA = I.
- **Lengths and angles are preserved.** ‖Qx‖² = xᵀQᵀQx = xᵀx = ‖x‖², and similarly (Qx) · (Qy) = x · y.

A square matrix with orthonormal columns is an **orthogonal matrix**; then Q⁻¹ = Qᵀ. Rotations and reflections are orthogonal matrices, which is why they never distort shapes.

## The Gram–Schmidt process

Given independent vectors a₁, …, aₙ, Gram–Schmidt builds orthonormal q₁, …, qₙ with the same span at every stage:

\`\`\`text
v₁ = a₁                                       q₁ = v₁ / ‖v₁‖
v₂ = a₂ − (q₁ · a₂) q₁                         q₂ = v₂ / ‖v₂‖
v₃ = a₃ − (q₁ · a₃) q₁ − (q₂ · a₃) q₂           q₃ = v₃ / ‖v₃‖
…
\`\`\`

Each step subtracts from aⱼ its projection onto the span of the earlier q's, leaving the part orthogonal to all of them, and then normalises. By induction: if q₁, …, qⱼ₋₁ are orthonormal, then for i < j, qᵢ · vⱼ = qᵢ · aⱼ − (qᵢ · aⱼ)(qᵢ · qᵢ) = 0 (the other terms vanish by orthogonality). And vⱼ ≠ **0**, since otherwise aⱼ would be a combination of q₁, …, qⱼ₋₁, hence of a₁, …, aⱼ₋₁, contradicting independence. So dividing by ‖vⱼ‖ is safe.

## QR factorisation

Rearranging the Gram–Schmidt equations expresses each aⱼ as a combination of q₁, …, qⱼ only:

\`\`\`text
aⱼ = (q₁ · aⱼ) q₁ + … + (qⱼ₋₁ · aⱼ) qⱼ₋₁ + ‖vⱼ‖ qⱼ
\`\`\`

In matrix form, **A = QR**, where Q has orthonormal columns and R is upper triangular with rᵢⱼ = qᵢ · aⱼ for i < j and rⱼⱼ = ‖vⱼ‖ > 0.

**Least squares with QR.** Substitute A = QR into the normal equations: RᵀQᵀQRx̂ = RᵀQᵀb, that is RᵀRx̂ = RᵀQᵀb. R is invertible (positive diagonal), so

\`\`\`text
R x̂ = Qᵀ b
\`\`\`

which is solved by back substitution. This avoids forming AᵀA, whose rounding behaviour is much worse. Library routines such as \`np.linalg.qr\` compute QR with Householder reflections, a more stable method than the classical Gram–Schmidt above, and may return Q and R with some signs flipped (a column of Q negated together with the matching row of R). The product QR is the same.

## Worked example

Orthonormalise a₁ = (1, 1, 0) and a₂ = (1, 0, 1), and write A = QR.

1. ‖a₁‖ = √2, so q₁ = (1, 1, 0)/√2.
2. q₁ · a₂ = 1/√2. Subtract the projection: v₂ = (1, 0, 1) − (1/√2)(1, 1, 0)/√2 = (1, 0, 1) − (1/2, 1/2, 0) = (1/2, −1/2, 1).
3. Check: v₂ · a₁ = 1/2 − 1/2 + 0 = 0.
4. ‖v₂‖ = √(1/4 + 1/4 + 1) = √(3/2), so q₂ = (1, −1, 2)/√6.
5. R has r₁₁ = √2 ≈ 1.4142, r₁₂ = 1/√2 ≈ 0.7071 and r₂₂ = √(3/2) ≈ 1.2247.

## In code

\`\`\`python
import math

def gram_schmidt(vectors):
    qs = []
    for a in vectors:
        v = list(a)
        for q in qs:
            c = sum(x * y for x, y in zip(q, a))
            v = [vi - c * qi for vi, qi in zip(v, q)]
        n = math.sqrt(sum(x * x for x in v))
        qs.append([x / n for x in v])
    return qs

q1, q2 = gram_schmidt([[1, 1, 0], [1, 0, 1]])
print([round(x, 4) for x in q1], [round(x, 4) for x in q2])
print(round(sum(x * y for x, y in zip(q1, q2)), 12))
\`\`\`

\`\`\`text
[0.7071, 0.7071, 0.0] [0.4082, -0.4082, 0.8165]
0.0
\`\`\`

NumPy's QR, with signs normalised so that R has a positive diagonal, then the least squares line of lesson 13 solved through R x̂ = Qᵀb:

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

A = np.array([[1.0, 1], [1, 0], [0, 1]])
Q, R = np.linalg.qr(A)
s = np.sign(np.diag(R))
Q, R = Q * s, (R.T * s).T
print(R)
print(np.allclose(Q @ R, A), np.allclose(Q.T @ Q, np.eye(2)))

D = np.array([[1.0, 0], [1, 1], [1, 2]])
b = np.array([6.0, 0, 0])
Qd, Rd = np.linalg.qr(D)
print(np.linalg.solve(Rd, Qd.T @ b))
\`\`\`

\`\`\`text
[[1.4142 0.7071]
 [0.     1.2247]]
True True
[ 5. -3.]
\`\`\`

The last line recovers y = 5 − 3t without ever forming DᵀD.

## Common mistakes

- **Subtracting projections onto the original a's.** Project onto the new q's, which are orthogonal; the a's are not.
- **Forgetting to normalise.** Orthogonal but not unit vectors break cᵢ = qᵢ · v; you would need to divide by qᵢ · qᵢ.
- **Thinking QᵀQ = I implies QQᵀ = I.** For a tall Q (more rows than columns), QQᵀ is the projection onto the column space, not I.
- **Comparing Q from two programs entry by entry.** Signs can differ; compare QR, or normalise the signs first.

## Practice problems

1. Apply Gram–Schmidt to (3, 4) and (1, 0).
2. Is the matrix with rows (0.6, −0.8) and (0.8, 0.6) orthogonal? What is its inverse?
3. Find the coordinates of (1, 3) in the orthonormal basis q₁ = (0.6, 0.8), q₂ = (0.8, −0.6).
4. Show that if Q has orthonormal columns, ‖Qx‖ = ‖x‖ for every x.

## Solutions

1. ‖(3, 4)‖ = 5, so q₁ = (0.6, 0.8). Then q₁ · (1, 0) = 0.6 and v₂ = (1, 0) − 0.6(0.6, 0.8) = (0.64, −0.48), with norm 0.8. So q₂ = (0.8, −0.6).
2. Its columns (0.6, 0.8) and (−0.8, 0.6) have norm 1 and dot product 0, so yes. The inverse is the transpose, with rows (0.6, 0.8) and (−0.8, 0.6). It is the rotation by about 53.13°.
3. c₁ = q₁ · (1, 3) = 0.6 + 2.4 = 3 and c₂ = q₂ · (1, 3) = 0.8 − 1.8 = −1. Check: 3(0.6, 0.8) − (0.8, −0.6) = (1, 3).
4. ‖Qx‖² = (Qx)ᵀ(Qx) = xᵀQᵀQx = xᵀx = ‖x‖², and norms are non-negative. ∎`,
          keyTerms: [
            { term: "Orthonormal", definition: "Vectors of norm 1 that are pairwise orthogonal; as columns of Q they satisfy QᵀQ = I." },
            { term: "Orthogonal matrix", definition: "A square matrix Q with QᵀQ = I, so Q⁻¹ = Qᵀ." },
            { term: "QR factorisation", definition: "A = QR with orthonormal columns in Q and an upper triangular R." },
          ],
          check: [
            {
              type: "single",
              prompt: "Q is a square matrix with orthonormal columns. What is Q⁻¹?",
              options: ["Q", "−Q", "Qᵀ", "QQᵀ"],
              answer: 2,
              feedback: [
                "That holds only for special Q such as reflections, where Q is also symmetric.",
                "Negating Q does not invert it in general.",
                "Correct. QᵀQ = I says exactly that Qᵀ is the inverse.",
                "For square orthogonal Q, QQᵀ = I, which is not the inverse of Q unless Q = I.",
              ],
              explain: "The entries of QᵀQ are the dot products of columns, which are 1 on the diagonal and 0 elsewhere.",
            },
            {
              type: "fill",
              prompt: "In Gram–Schmidt with q₁ = (0.6, 0.8) and a₂ = (2, 1), the coefficient q₁ · a₂ that is subtracted is ____ (to 1 decimal place).",
              accept: ["2.0", "2"],
              explain: "q₁ · a₂ = 0.6 × 2 + 0.8 × 1 = 1.2 + 0.8 = 2.0.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "QR by Gram–Schmidt",
            prompt: `Write \`qr(columns)\` where \`columns\` is a list of linearly independent vectors a₁, …, aₙ (each a list of numbers). Return a pair \`(qs, R)\`: \`qs\` is the list of orthonormal vectors from classical Gram–Schmidt, and \`R\` is the n × n upper triangular matrix (a list of rows) with R[i][j] = qᵢ · aⱼ for i < j, R[j][j] = ‖vⱼ‖ and zeros below the diagonal (Python indices from 0). Use only the standard library. The lesson's \`gram_schmidt\` is a good starting point, but it does not record R.`,
            starter: `import math


def qr(columns):
    pass
`,
            solution: `import math


def qr(columns):
    n = len(columns)
    qs = []
    R = [[0.0] * n for _ in range(n)]
    for j, a in enumerate(columns):
        v = [float(x) for x in a]
        for i, q in enumerate(qs):
            R[i][j] = sum(x * y for x, y in zip(q, a))
            v = [vi - R[i][j] * qi for vi, qi in zip(v, q)]
        R[j][j] = math.sqrt(sum(x * x for x in v))
        qs.append([x / R[j][j] for x in v])
    return qs, R
`,
            tests: [
              { name: "worked example R", check: "all(abs(x - y) < 1e-9 for x, y in zip(sum(qr([[1, 1, 0], [1, 0, 1]])[1], []), [2 ** 0.5, 2 ** -0.5, 0, 1.5 ** 0.5]))" },
              { name: "practice problem 1 Q", check: "all(abs(x - y) < 1e-9 for x, y in zip(sum(qr([[3, 4], [1, 0]])[0], []), [0.6, 0.8, 0.8, -0.6]))" },
              { name: "columns of Q are orthonormal", check: "(lambda Q: all(abs(sum(a * b for a, b in zip(Q[i], Q[j])) - (i == j)) < 1e-9 for i in range(3) for j in range(3)))(qr([[1, 1, 0], [1, 0, 1], [0, 1, 1]])[0])" },
              { name: "QR reproduces the columns", check: "(lambda A, QR: all(abs(sum(QR[0][i][k] * QR[1][i][j] for i in range(3)) - A[j][k]) < 1e-9 for j in range(3) for k in range(3)))([[1, 1, 0], [1, 0, 1], [0, 1, 1]], qr([[1, 1, 0], [1, 0, 1], [0, 1, 1]]))" },
              { name: "R is zero below the diagonal", check: "qr([[1, 2], [3, 4]])[1][1][0] == 0" },
            ],
            hints: ["Record each dot product qᵢ · aⱼ in R[i][j] as you subtract the projection.", "R[j][j] is the norm of what is left, just before you normalise."],
          },
          takeaways: [
            "With orthonormal columns, QᵀQ = I: coordinates are dot products and projection is QQᵀb.",
            "Gram–Schmidt subtracts projections onto earlier q's, then normalises.",
            "A = QR turns least squares into Rx̂ = Qᵀb, avoiding the poorly conditioned AᵀA.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "Find the slope of the least squares line through (0, 1), (1, 3) and (2, 4). Give an exact value or a decimal: ____",
            accept: ["1.5", "3/2", "1.50", "1½"],
            explain: "t̄ = 1 and ȳ = 8/3. Σ(t − t̄)(y − ȳ) = (−1)(−5/3) + 0 + (1)(4/3) = 3 and Σ(t − t̄)² = 2, so the slope is 3/2.",
          },
          {
            type: "multi",
            prompt: "P = A(AᵀA)⁻¹Aᵀ projects ℝ⁵ onto the column space of a 5 × 2 matrix A with independent columns. Select every true statement.",
            options: ["P² = P", "Pᵀ = P", "P is invertible", "Pb = b for every b in C(A)", "‖Pb‖ ≥ ‖b‖ for every b"],
            answers: [0, 1, 3],
            feedback: [
              "True. Projecting a second time changes nothing.",
              "True. Orthogonal projection matrices are symmetric.",
              "False. P sends the 3-dimensional orthogonal complement to 0, so it has a non-trivial null space.",
              "True. A vector already in the subspace is its own closest point.",
              "False. Projection never lengthens: ‖b‖² = ‖Pb‖² + ‖b − Pb‖², so ‖Pb‖ ≤ ‖b‖.",
            ],
            explain: "Orthogonal projections are symmetric and idempotent, fix the subspace and kill its orthogonal complement, so they are singular and never increase length.",
          },
          {
            type: "scenario",
            scenario: "An analyst fits a regression with an intercept, a 'price in pounds' column and a 'price in pence' column (exactly 100 times the first), using `np.linalg.inv(A.T @ A) @ A.T @ y`. On this data NumPy raises a singular-matrix error.",
            prompt: "What is the best explanation and fix?",
            options: [
              "The columns are dependent; drop one price column",
              "The data are too noisy; collect more rows",
              "The intercept column is the culprit; remove it",
              "AᵀA is too large; switch to float32",
            ],
            answer: 0,
            feedback: [
              "Correct. One column is a multiple of another, so AᵀA is singular and the coefficients are not determined. Dropping the duplicate restores independence.",
              "More rows do not help: the pence column is still exactly 100 times the pounds column in every row.",
              "The intercept is independent of the price columns; the dependence is between the two price columns.",
              "Precision does not create independence; a lower precision makes rounding worse.",
            ],
            explain: "Dependent columns give A a non-trivial null space, so AᵀA is singular. Remove the redundant column (or use lstsq, which returns the minimum-norm solution). Do not rely on the error: rounding often hides exact dependence, and inv then returns meaningless coefficients silently. Check the rank of the design matrix with np.linalg.matrix_rank first.",
          },
          {
            type: "fill",
            prompt: "Project b = (1, 2, 2) onto the unit vector q = (0, 0.6, 0.8). The projection is c·q. What is c? ____ (to 1 decimal place)",
            accept: ["2.8", "2.80"],
            explain: "For a unit vector the coefficient is just q · b = 0 + 1.2 + 1.6 = 2.8.",
          },
          {
            type: "order",
            prompt: "Put one step of the Gram–Schmidt process (producing qⱼ from aⱼ) in order.",
            items: [
              "Start with v = aⱼ",
              "Compute the dot product of aⱼ with each earlier qᵢ",
              "Subtract each of those multiples of qᵢ from v",
              "Compute the norm of v",
              "Divide v by its norm to get qⱼ",
            ],
            explain: "Gram–Schmidt removes the components along the earlier orthonormal vectors and then normalises what is left.",
          },
          {
            type: "single",
            prompt: "Which statement correctly describes the residual r = b − Ax̂ of a least squares fit?",
            options: [
              "r is the zero vector",
              "r lies in the column space of A",
              "r is orthogonal to every column of A",
              "r is parallel to the fitted vector Ax̂",
            ],
            answer: 2,
            feedback: [
              "Only when b happens to lie in the column space exactly.",
              "The residual lies in the orthogonal complement of the column space, not in the column space.",
              "Correct. The normal equations say Aᵀr = 0.",
              "The residual is orthogonal to Ax̂, not parallel to it.",
            ],
            explain: "AᵀAx̂ = Aᵀb is the same as Aᵀ(b − Ax̂) = 0: the residual is orthogonal to every column of A.",
          },
          {
            type: "fill",
            prompt: "Fit y = ct (no intercept) to the points (1, 1), (2, 3). Give c as an exact fraction or a decimal to 2 places: c = ____",
            accept: ["7/5", "1.4", "1.40"],
            explain: "AᵀA = 1 + 4 = 5 and Aᵀb = 1 + 6 = 7, so c = 7/5 = 1.4.",
          },
          {
            type: "short",
            prompt: "Explain why the least squares problem is easier to solve when the columns of A are orthonormal.",
            modelAnswer: "If the columns are orthonormal, AᵀA = I, so the normal equations reduce to x̂ = Aᵀb: each coefficient is a single dot product. No system needs to be solved, and the computation has no amplification of rounding error.",
            keyPoints: ["AᵀA = I for orthonormal columns", "So x̂ = Aᵀb: coefficients are dot products", "No linear system or matrix inverse is needed"],
          },
        ],
      },
    },
    {
      id: "eigenvalues-and-decompositions",
      title: "Eigenvalues and decompositions",
      summary: "Find the directions a matrix only stretches, use them to compute powers and Markov chains, and decompose any matrix with the SVD for compression and PCA.",
      lessons: [
        {
          id: "eigenvalues-and-eigenvectors",
          title: "Eigenvalues and eigenvectors",
          objectives: [
            "Find eigenvalues from the characteristic polynomial and eigenvectors from null spaces",
            "Recognise eigenvalues of triangular, projection and rotation matrices",
            "Prove that eigenvectors for distinct eigenvalues are linearly independent",
          ],
          body: `**Builds on:** Null spaces (lesson 9), determinants (lesson 10), bases (lesson 11), projections (lesson 12).

Most vectors change direction when a matrix acts on them. A few special directions are only stretched, shrunk or reversed. Those directions explain what repeated multiplication does, which is the key to Markov chains, PageRank, the stability of iterative algorithms and principal component analysis.

## Definition

A non-zero vector v is an **eigenvector** of the square matrix A, with **eigenvalue** λ, if

\`\`\`text
A v = λ v
\`\`\`

The zero vector is excluded, since A**0** = λ**0** for every λ. Any non-zero multiple of an eigenvector is again an eigenvector for the same λ, so what really matters is the direction. All eigenvectors for λ, together with **0**, form the **eigenspace** of λ.

## Finding them

Rewrite Av = λv as (A − λI)v = **0**. A non-zero solution exists exactly when A − λI is singular, that is when

\`\`\`text
det(A − λI) = 0
\`\`\`

This is the **characteristic equation**; its left side is a polynomial of degree n in λ, the **characteristic polynomial**. So the recipe is: find the roots λ, then for each one find the null space N(A − λI) by elimination.

For a 2 × 2 matrix with rows (a, b) and (c, d), expanding the determinant gives

\`\`\`text
λ² − (a + d) λ + (ad − bc) = λ² − tr(A) λ + det(A) = 0
\`\`\`

where the **trace** tr(A) = a + d is the sum of the diagonal. Comparing with (λ − λ₁)(λ − λ₂) = λ² − (λ₁ + λ₂)λ + λ₁λ₂ shows that **the eigenvalues add up to the trace and multiply to the determinant**. Both facts hold for n × n matrices too (counting repeated and complex eigenvalues); we quote that.

## Three instructive cases

- **Triangular matrices.** det(A − λI) is the product of the diagonal entries (aᵢᵢ − λ), so the eigenvalues are the diagonal entries.
- **Projections.** If P projects onto a k-dimensional subspace, every vector in the subspace has Pv = v (eigenvalue 1) and every vector in the orthogonal complement has Pv = **0** (eigenvalue 0). The eigenvalues are k ones and n − k zeros, so tr(P) = k, which explains the trace of 2 seen in lesson 12.
- **Rotations.** R(90°) turns every non-zero vector, so it has no real eigenvector. Its characteristic polynomial λ² + 1 has the complex roots ±i. Real matrices can have complex eigenvalues; in this course they appear only as a warning.

## Independence of eigenvectors

**Theorem.** Eigenvectors v₁, …, vₖ with distinct eigenvalues λ₁, …, λₖ are linearly independent.

**Proof.** Suppose not, and take the smallest m for which v₁, …, vₘ are dependent. Then m ≥ 2 (an eigenvector is non-zero), v₁, …, vₘ₋₁ are independent, and there is a relation

\`\`\`text
c₁v₁ + … + cₘvₘ = 0   with cₘ ≠ 0   (otherwise v₁, …, vₘ₋₁ would be dependent)
\`\`\`

Apply A, and separately multiply by λₘ:

\`\`\`text
c₁λ₁v₁ + … + cₘλₘvₘ = 0
c₁λₘv₁ + … + cₘλₘvₘ = 0
\`\`\`

Subtracting removes vₘ: c₁(λ₁ − λₘ)v₁ + … + cₘ₋₁(λₘ₋₁ − λₘ)vₘ₋₁ = **0**. By independence of v₁, …, vₘ₋₁, each cᵢ(λᵢ − λₘ) = 0, and since the eigenvalues are distinct, c₁ = … = cₘ₋₁ = 0. Then cₘvₘ = **0** with vₘ ≠ **0** forces cₘ = 0, a contradiction. ∎

A consequence used in the next lesson: an n × n matrix with n distinct eigenvalues has a basis of eigenvectors.

## Worked example

Find the eigenvalues and eigenvectors of A with rows (4, 1) and (2, 3).

1. tr(A) = 7 and det(A) = 12 − 2 = 10, so the characteristic equation is λ² − 7λ + 10 = 0, which factors as (λ − 5)(λ − 2) = 0.
2. λ = 5: A − 5I has rows (−1, 1) and (2, −2). Its null space is spanned by v₁ = (1, 1).
3. λ = 2: A − 2I has rows (2, 1) and (2, 1). Its null space is spanned by v₂ = (1, −2).
4. Check: A(1, 1) = (5, 5) = 5(1, 1) and A(1, −2) = (4 − 2, 2 − 6) = (2, −4) = 2(1, −2).
5. Consistency: 5 + 2 = 7 = tr(A) and 5 × 2 = 10 = det(A).

## In code

\`np.linalg.eig\` returns eigenvalues and unit eigenvectors in no guaranteed order, and each eigenvector's sign is arbitrary. Normalising, here by dividing by the first entry, makes the output reproducible:

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

A = np.array([[4.0, 1], [2, 3]])
vals, vecs = np.linalg.eig(A)
vals, vecs = vals.real, vecs.real     # eig may use complex types; these values are real
order = np.argsort(vals)[::-1]
for lam, v in zip(vals[order], vecs[:, order].T):
    print(round(lam, 6), v / v[0], np.allclose(A @ v, lam * v))

P = np.array([[0.5, 0.5], [0.5, 0.5]])          # projection onto the line y = x
print(np.sort(np.linalg.eigvals(P).real).round(6) + 0.0)
print(np.linalg.eigvals(np.array([[0.0, -1], [1, 0]])))   # rotation by 90 degrees
\`\`\`

\`\`\`text
5.0 [1. 1.] True
2.0 [ 1. -2.] True
[0. 1.]
[0.+1.j 0.-1.j]
\`\`\`

## Common mistakes

- **Accepting v = 0.** The zero vector is never an eigenvector, even though A**0** = λ**0**.
- **Row-reducing A instead of A − λI.** Row operations change eigenvalues; eigenvalues come from det(A − λI) = 0.
- **Expecting a unique eigenvector.** Every non-zero multiple works, and software may return any sign.
- **Assuming real eigenvalues.** Rotations have complex ones.
- **Confusing eigenvalues with pivots.** The pivots after elimination are not the eigenvalues, except for triangular matrices before any row operations.

## Practice problems

1. Find the eigenvalues and eigenvectors of the diagonal matrix with entries 3 and −1.
2. Find the eigenvalues and eigenvectors of the matrix with rows (2, 1) and (1, 2).
3. What are the eigenvalues of the triangular matrix with rows (1, 5, 7), (0, 2, 3) and (0, 0, −4)?
4. Show that if Av = λv then A²v = λ²v, and that if A is invertible then A⁻¹v = (1/λ)v.

## Solutions

1. Diagonal, so the eigenvalues are 3 and −1, with eigenvectors e₁ = (1, 0) and e₂ = (0, 1).
2. tr = 4 and det = 3, so λ² − 4λ + 3 = (λ − 3)(λ − 1). For λ = 3, A − 3I has rows (−1, 1), (1, −1), giving (1, 1). For λ = 1, A − I has rows (1, 1), (1, 1), giving (1, −1).
3. Triangular, so the eigenvalues are the diagonal entries 1, 2 and −4.
4. A²v = A(λv) = λAv = λ²v. If A is invertible then λ ≠ 0 (otherwise Av = **0** with v ≠ **0**), and applying A⁻¹ to Av = λv gives v = λA⁻¹v, so A⁻¹v = (1/λ)v.`,
          keyTerms: [
            { term: "Eigenvalue", definition: "A scalar λ for which Av = λv has a non-zero solution v." },
            { term: "Characteristic polynomial", definition: "det(A − λI), whose roots are the eigenvalues of A." },
            { term: "Trace", definition: "The sum of the diagonal entries of a square matrix; it equals the sum of the eigenvalues." },
          ],
          check: [
            {
              type: "single",
              prompt: "A 2 × 2 matrix has trace 6 and determinant 8. What are its eigenvalues?",
              options: ["6 and 8", "4 and 2", "3 and 3", "8 and −2"],
              answer: 1,
              feedback: [
                "The trace and determinant are the sum and product of the eigenvalues, not the eigenvalues themselves.",
                "Correct. λ² − 6λ + 8 = (λ − 4)(λ − 2).",
                "These add to 6 but multiply to 9, not 8.",
                "These multiply to −16 and add to 6; the product must be 8.",
              ],
              explain: "The eigenvalues are the roots of λ² − (trace)λ + (determinant) = λ² − 6λ + 8, which are 4 and 2.",
            },
            {
              type: "fill",
              prompt: "The matrix with rows (1, 2) and (2, 1) has eigenvector (1, 1). Its eigenvalue is ____ (an integer).",
              accept: ["3", "3.0"],
              explain: "A(1, 1) = (3, 3) = 3(1, 1).",
            },
          ],
          exercise: {
            type: "predict",
            title: "Eigenvalues from trace and determinant",
            language: "python",
            code: `import math
a, b, c, d = 4, 1, 2, 3
tr, det = a + d, a * d - b * c
disc = math.sqrt(tr * tr - 4 * det)
print((tr + disc) / 2, (tr - disc) / 2)`,
            prompt: "What does this program print? Write the exact output.",
            accept: ["5.0 2.0"],
            explain: "tr = 7 and det = 10, so the discriminant is √(49 − 40) = 3.0. The quadratic formula gives (7 + 3)/2 = 5.0 and (7 − 3)/2 = 2.0, printed as floats.",
          },
          takeaways: [
            "Av = λv with v ≠ 0; eigenvalues solve det(A − λI) = 0 and eigenvectors span N(A − λI).",
            "For 2 × 2 matrices, λ² − tr(A)λ + det(A) = 0; eigenvalues sum to the trace and multiply to the determinant.",
            "Eigenvectors with distinct eigenvalues are independent.",
          ],
        },
        {
          id: "diagonalisation-and-markov-chains",
          title: "Diagonalisation, matrix powers and Markov chains",
          objectives: [
            "Diagonalise a matrix as A = PDP⁻¹ and use it to compute powers",
            "Model a Markov chain with a stochastic matrix and find its steady state",
            "Compute PageRank by power iteration",
          ],
          body: `**Builds on:** Eigenvalues and eigenvectors (lesson 15), inverses (lesson 6), coordinates in a basis (lesson 11).

## Diagonalisation

Suppose the n × n matrix A has n independent eigenvectors v₁, …, vₙ with eigenvalues λ₁, …, λₙ. Put the eigenvectors in the columns of P and the eigenvalues on the diagonal of D. Column j of AP is Avⱼ = λⱼvⱼ, which is also column j of PD, so AP = PD. P is invertible (its columns are independent), hence

\`\`\`text
A = P D P⁻¹
\`\`\`

Read right to left, this says: convert x to eigenvector coordinates (P⁻¹), stretch each coordinate by its eigenvalue (D), convert back (P). In the eigenvector basis, A is just a diagonal scaling.

By lesson 15, n distinct eigenvalues guarantee n independent eigenvectors. With repeated eigenvalues there may be too few: the shear with rows (1, 1) and (0, 1) has only the eigenvalue 1, and N(A − I) is the single line through (1, 0), so it **cannot** be diagonalised.

## Powers

Diagonalisation makes powers cheap, because the inner P⁻¹P pairs cancel:

\`\`\`text
Aᵏ = (PDP⁻¹)(PDP⁻¹)…(PDP⁻¹) = P Dᵏ P⁻¹
\`\`\`

and Dᵏ just raises each diagonal entry to the k-th power. Equivalently, writing x = c₁v₁ + … + cₙvₙ,

\`\`\`text
Aᵏx = c₁λ₁ᵏv₁ + c₂λ₂ᵏv₂ + … + cₙλₙᵏvₙ
\`\`\`

The term with the largest |λ| grows fastest. If |λ₁| is strictly the largest and c₁ ≠ 0, then Aᵏx, rescaled at each step, lines up with v₁. Repeatedly multiplying and normalising is **power iteration**, the simplest eigenvector algorithm, and it needs only matrix–vector products: ideal for huge sparse matrices.

## Markov chains

A **Markov chain** moves between n states at random, with fixed probabilities. Collect them in a **column-stochastic** matrix M: entry mᵢⱼ is the probability of moving from state j to state i, so each column is non-negative and sums to 1. If xₖ holds the probabilities of each state at step k, then

\`\`\`text
xₖ₊₁ = M xₖ     and so     xₖ = Mᵏ x₀
\`\`\`

A **steady state** is a probability vector with Mx = x: an eigenvector for eigenvalue 1.

**Why 1 is always an eigenvalue.** Each column of M sums to 1, so Mᵀ(1, …, 1) = (1, …, 1), and 1 is an eigenvalue of Mᵀ. Since det(Mᵀ − λI) = det((M − λI)ᵀ) = det(M − λI), M and Mᵀ have the same characteristic polynomial, so 1 is an eigenvalue of M. That every other eigenvalue has |λ| ≤ 1, and that a matrix with all entries positive has a unique steady state that every starting distribution approaches, is the Perron–Frobenius theorem, which we quote.

## PageRank

PageRank, the idea behind Google's original ranking, imagines a surfer who follows a random outgoing link with probability d (typically 0.85) and otherwise jumps to a random page. The surfer's long-run share of time on each page is its rank. With link matrix M and n pages, the chain is

\`\`\`text
G = d M + ((1 − d)/n) J        (J is the all-ones matrix)
\`\`\`

G has all entries positive, so Perron–Frobenius gives a unique steady state, found by power iteration. This assumes every page has at least one outgoing link. For a page with none, fill its column of M with 1/n, as if the surfer jumps to a random page; otherwise that column sums to 0 and the ranks no longer sum to 1.

## Worked example

Weather: a sunny day is followed by sun with probability 0.9; a rainy day by sun with probability 0.5. With states (sunny, rainy),

\`\`\`text
M = [ 0.9  0.5 ]
    [ 0.1  0.5 ]
\`\`\`

1. tr(M) = 1.4 and det(M) = 0.45 − 0.05 = 0.4, so λ² − 1.4λ + 0.4 = (λ − 1)(λ − 0.4): eigenvalues 1 and 0.4.
2. λ = 1: M − I has rows (−0.1, 0.5) and (0.1, −0.5), so −0.1v₁ + 0.5v₂ = 0 and v = (5, 1). As probabilities, the steady state is (5/6, 1/6) ≈ (0.8333, 0.1667).
3. λ = 0.4: M − 0.4I has rows (0.5, 0.5) and (0.1, 0.1), giving w = (1, −1).
4. Start on a rainy day, x₀ = (0, 1) = (5/6, 1/6) − (5/6)(1, −1). Then xₖ = (5/6, 1/6) − (5/6)(0.4)ᵏ(1, −1).
5. For k = 3: (0.4)³ = 0.064, so x₃ = (5/6 − 0.0533, 1/6 + 0.0533) ≈ (0.78, 0.22). Direct multiplication agrees: x₁ = (0.5, 0.5), x₂ = (0.7, 0.3), x₃ = (0.78, 0.22).

The gap shrinks by the factor 0.4 every day: the second-largest eigenvalue sets the speed of convergence.

## In code

PageRank for four pages, with links A → B, A → C, B → C, C → A and D → C:

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

M = np.array([[0, 0, 1, 0],
              [0.5, 0, 0, 0],
              [0.5, 1, 0, 1],
              [0, 0, 0, 0]])
n, d = 4, 0.85
G = d * M + (1 - d) / n * np.ones((n, n))
x = np.full(n, 1 / n)
for _ in range(100):
    x = G @ x
print("power iteration:", x)

vals, vecs = np.linalg.eig(G)
v = vecs[:, np.argmax(vals.real)].real
print("eigenvector:    ", v / v.sum())
print("largest eigenvalue:", round(vals.real.max(), 6))
\`\`\`

\`\`\`text
power iteration: [0.3725 0.1958 0.3941 0.0375]
eigenvector:     [0.3725 0.1958 0.3941 0.0375]
largest eigenvalue: 1.0
\`\`\`

C ranks highest: three pages link to it. A is close behind because C's only link goes to A. D, with no incoming links, gets only the random-jump share 0.15/4 = 0.0375.

## Common mistakes

- **Mixing row and column conventions.** Here columns sum to 1 and x is a column. Some texts use rows that sum to 1 and multiply a row vector on the left; then the steady state is a left eigenvector.
- **Forgetting to normalise the steady state.** Any multiple of (5, 1) is an eigenvector; probabilities must sum to 1.
- **Writing Aᵏ = PᵏDᵏP⁻ᵏ.** The middle factors cancel, leaving PDᵏP⁻¹.
- **Assuming every matrix is diagonalisable.** Check that you have n independent eigenvectors.

## Practice problems

1. Diagonalise the matrix A with rows (2, 1) and (1, 2), then compute A⁵.
2. Is the shear with rows (1, 1) and (0, 1) diagonalisable?
3. Find the steady state of the chain with columns (0.7, 0.3) and (0.2, 0.8).
4. Show that if M is column-stochastic and x has entries summing to 1, then the entries of Mx also sum to 1.

## Solutions

1. From lesson 15, λ = 3 with (1, 1) and λ = 1 with (1, −1). So P has columns (1, 1) and (1, −1), D = diag(3, 1), and P⁻¹ = ½ × P. Then A⁵ = PD⁵P⁻¹ has rows ((243 + 1)/2, (243 − 1)/2) = (122, 121) and (121, 122).
2. No. Its only eigenvalue is 1 and N(A − I) is one-dimensional, so there is no basis of eigenvectors.
3. M − I has first row (−0.3, 0.2), so 0.3v₁ = 0.2v₂ and v = (2, 3). Normalised: (0.4, 0.6).
4. The sum of the entries of Mx is (1, …, 1)ᵀMx = (Mᵀ(1, …, 1))ᵀx = (1, …, 1)ᵀx = 1, using the column sums. ∎`,
          keyTerms: [
            { term: "Diagonalisation", definition: "Writing A = PDP⁻¹ with eigenvectors in P and eigenvalues on the diagonal of D." },
            { term: "Column-stochastic matrix", definition: "A non-negative matrix whose columns each sum to 1; it describes a Markov chain." },
            { term: "Steady state", definition: "A probability vector x with Mx = x: an eigenvector of M for eigenvalue 1." },
            { term: "Power iteration", definition: "Repeatedly multiplying a vector by A and normalising, which converges to the dominant eigenvector." },
          ],
          check: [
            {
              type: "single",
              prompt: "A = PDP⁻¹ with D = diag(2, 0.5). What is A¹⁰?",
              options: ["P¹⁰ D¹⁰ P⁻¹⁰", "diag(1024, 0.5¹⁰)", "P⁻¹ D¹⁰ P", "P D¹⁰ P⁻¹"],
              answer: 3,
              feedback: [
                "Only the diagonal factor is raised to the power; the P⁻¹P pairs in between cancel.",
                "That is D¹⁰, which is A¹⁰ only in the eigenvector basis, not in standard coordinates.",
                "The order of P and P⁻¹ is reversed: A = PDP⁻¹, so its powers keep P on the left.",
                "Correct. The inner P⁻¹P pairs cancel, so A¹⁰ = PD¹⁰P⁻¹ with D¹⁰ = diag(1024, 0.5¹⁰).",
              ],
              explain: "Aᵏ = PDᵏP⁻¹, and Dᵏ raises each diagonal entry to the k-th power.",
            },
            {
              type: "fill",
              prompt: "A two-state chain has columns (0.6, 0.4) and (0.2, 0.8). In its steady state, the probability of the first state is ____ (as a fraction or a decimal to 4 places).",
              accept: ["1/3", "0.3333", "0.333", ".3333", "0.33333"],
              explain: "M − I has first row (−0.4, 0.2), so 0.4v₁ = 0.2v₂ and v = (1, 2). Normalised: (1/3, 2/3).",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "PageRank by power iteration",
            prompt: `Write \`pagerank(M, d=0.85, iters=100)\`. M is a column-stochastic link matrix (list of rows, n × n). Build the step x ↦ d·Mx + (1 − d)/n, start from the uniform vector, apply it \`iters\` times and return the result as a list. Use only the standard library. (Because x always sums to 1, adding (1 − d)/n to every entry is the same as multiplying by the matrix ((1 − d)/n)J.)`,
            starter: `def pagerank(M, d=0.85, iters=100):
    pass
`,
            solution: `def pagerank(M, d=0.85, iters=100):
    n = len(M)
    x = [1 / n] * n
    for _ in range(iters):
        x = [d * sum(M[i][j] * x[j] for j in range(n)) + (1 - d) / n for i in range(n)]
    return x
`,
            tests: [
              { name: "lesson example", check: "all(abs(a - b) < 1e-4 for a, b in zip(pagerank([[0, 0, 1, 0], [0.5, 0, 0, 0], [0.5, 1, 0, 1], [0, 0, 0, 0]]), [0.3725, 0.1958, 0.3941, 0.0375]))" },
              { name: "ranks sum to 1", check: "abs(sum(pagerank([[0, 0, 1, 0], [0.5, 0, 0, 0], [0.5, 1, 0, 1], [0, 0, 0, 0]])) - 1) < 1e-9" },
              { name: "weather chain steady state with d = 1", check: "all(abs(a - b) < 1e-9 for a, b in zip(pagerank([[0.9, 0.5], [0.1, 0.5]], d=1), [5 / 6, 1 / 6]))" },
              { name: "symmetric cycle gives equal ranks", check: "all(abs(r - 1 / 3) < 1e-9 for r in pagerank([[0, 0, 1], [1, 0, 0], [0, 1, 0]]))" },
              { name: "one step when iters = 1", check: "all(abs(a - b) < 1e-12 for a, b in zip(pagerank([[0.9, 0.5], [0.1, 0.5]], d=1, iters=1), [0.7, 0.3]))" },
            ],
            hints: ["Each new entry is d times row i of M dotted with x, plus (1 − d)/n.", "Rebuild the whole list x on every iteration."],
          },
          takeaways: [
            "With n independent eigenvectors, A = PDP⁻¹ and Aᵏ = PDᵏP⁻¹.",
            "Aᵏx is dominated by the eigenvector with the largest |λ|: that is power iteration.",
            "A Markov chain's steady state is the eigenvector for λ = 1; PageRank is the steady state of a damped random surfer.",
          ],
        },
        {
          id: "symmetric-matrices-spectral-theorem",
          title: "Symmetric matrices and the spectral theorem",
          objectives: [
            "Prove that eigenvectors of a symmetric matrix for distinct eigenvalues are orthogonal",
            "Write a symmetric matrix as QΛQᵀ and as a sum of rank-one projections",
            "Classify quadratic forms as positive definite, semidefinite or indefinite",
          ],
          body: `**Builds on:** Eigenvalues (lesson 15), diagonalisation (lesson 16), orthogonal matrices and projections (lessons 12 and 14), transpose rules (lesson 6).

Symmetric matrices, with A = Aᵀ, are everywhere in data work: AᵀA from least squares, covariance matrices in statistics and PCA, Hessians of loss functions in optimisation, and graph Laplacians. They have the best possible eigenvalue theory.

## Orthogonal eigenvectors

The key identity is that a symmetric matrix can move from one side of a dot product to the other. For any matrix, (Ax) · y = (Ax)ᵀy = xᵀAᵀy = x · (Aᵀy), so if A = Aᵀ then (Ax) · y = x · (Ay).

**Theorem.** If A is symmetric, Av = λv and Aw = μw with λ ≠ μ, then v · w = 0.

**Proof.** λ(v · w) = (Av) · w = v · (Aw) = μ(v · w). So (λ − μ)(v · w) = 0, and since λ ≠ μ, v · w = 0. ∎

Two further facts are quoted here. The proofs use complex numbers or an induction on dimension, beyond this course.

1. **The eigenvalues of a real symmetric matrix are real.**
2. **The spectral theorem.** Every real symmetric n × n matrix has an orthonormal basis of eigenvectors, even when eigenvalues repeat.

When the eigenvalues are distinct, fact 2 follows from the theorem above: normalise one eigenvector for each eigenvalue and they are automatically orthonormal.

## The spectral decomposition

Put the orthonormal eigenvectors q₁, …, qₙ in an orthogonal matrix Q and the eigenvalues in Λ = diag(λ₁, …, λₙ). Diagonalisation (lesson 16) with P = Q and P⁻¹ = Qᵀ gives

\`\`\`text
A = Q Λ Qᵀ = λ₁ q₁q₁ᵀ + λ₂ q₂q₂ᵀ + … + λₙ qₙqₙᵀ
\`\`\`

Each qᵢqᵢᵀ is the projection matrix onto the line through qᵢ (lesson 12 with a unit vector). So a symmetric matrix is a weighted sum of projections onto perpendicular directions: it stretches space by λᵢ along each axis qᵢ, with no shearing.

## Quadratic forms and definiteness

The **quadratic form** of a symmetric A is the number xᵀAx. For A with rows (5, 2) and (2, 2), xᵀAx = 5x₁² + 4x₁x₂ + 2x₂². Using the decomposition, with yᵢ = qᵢ · x,

\`\`\`text
xᵀAx = λ₁ y₁² + λ₂ y₂² + … + λₙ yₙ²
\`\`\`

so the signs of the eigenvalues control the signs of the form:

- **Positive definite**: xᵀAx > 0 for every x ≠ **0** ⟺ every λᵢ > 0.
- **Positive semidefinite**: xᵀAx ≥ 0 for every x ⟺ every λᵢ ≥ 0.
- **Indefinite**: some eigenvalues positive and some negative.

For example AᵀA is always positive semidefinite, since xᵀAᵀAx = ‖Ax‖² ≥ 0, and it is positive definite exactly when A has independent columns. Where the gradient is zero, a positive definite Hessian marks a local minimum of a loss function, a link developed in [Calculus for Machine Learning](#/course/calculus-for-machine-learning).

The same formula answers an optimisation question. Over unit vectors (y₁² + … + yₙ² = 1, because Q preserves length), xᵀAx is a weighted average of the eigenvalues, so **its maximum is the largest eigenvalue**, reached at its eigenvector, and its minimum is the smallest. PCA in the next lesson is this fact applied to a covariance matrix.

## Worked example

Let A have rows (5, 2) and (2, 2).

1. tr(A) = 7 and det(A) = 6, so λ² − 7λ + 6 = (λ − 6)(λ − 1): eigenvalues 6 and 1.
2. λ = 6: A − 6I has rows (−1, 2), (2, −4), giving (2, 1). Normalised: q₁ = (2, 1)/√5.
3. λ = 1: A − I has rows (4, 2), (2, 1), giving (1, −2). Normalised: q₂ = (1, −2)/√5.
4. Orthogonality: (2, 1) · (1, −2) = 0, as the theorem predicts.
5. Both eigenvalues are positive, so 5x₁² + 4x₁x₂ + 2x₂² > 0 for every x ≠ **0**. On the unit circle the form ranges from 1 to 6, with maximum 6 at ±(2, 1)/√5.

## In code

For symmetric matrices use \`np.linalg.eigh\`: it returns real eigenvalues in ascending order and orthonormal eigenvectors.

\`\`\`python
import numpy as np
np.set_printoptions(precision=4, suppress=True)

A = np.array([[5.0, 2], [2, 2]])
lam, Q = np.linalg.eigh(A)
Q = Q * np.sign(Q[0])            # make the first entry of each eigenvector positive
print(lam)
print(Q * np.sqrt(5))             # columns (1, −2) and (2, 1), scaled by √5
print(np.allclose(Q @ np.diag(lam) @ Q.T, A), np.allclose(Q.T @ Q, np.eye(2)))

angles = np.linspace(0, 2 * np.pi, 3601)
X = np.stack([np.cos(angles), np.sin(angles)])   # puts the two arrays in as rows
forms = (X * (A @ X)).sum(axis=0)   # xᵀAx for each column x of X
print(round(forms.max(), 4), round(forms.min(), 4))
\`\`\`

\`\`\`text
[1. 6.]
[[ 1.  2.]
 [-2.  1.]]
True True
6.0 1.0
\`\`\`

Sampling 3,601 unit vectors confirms that the quadratic form ranges exactly between the smallest and largest eigenvalues.

## Common mistakes

- **Using eig on symmetric matrices.** It works, but \`eigh\` is faster, guarantees real output and orthonormal vectors, and sorts the eigenvalues.
- **Assuming any matrix has orthogonal eigenvectors.** The matrix with rows (4, 1), (2, 3) from lesson 15 has eigenvectors (1, 1) and (1, −2), which are not orthogonal: it is not symmetric.
- **Testing definiteness by the signs of the entries.** The matrix with rows (1, 2), (2, 1) has positive entries but eigenvalues 3 and −1, so it is indefinite.
- **Forgetting the ordering.** \`eigh\` returns eigenvalues from smallest to largest; PCA wants the largest first.

## Practice problems

1. Orthogonally diagonalise the matrix with rows (1, 2) and (2, 1).
2. Is the matrix with rows (2, −1) and (−1, 2) positive definite?
3. Find the maximum and minimum of 5x² + 4xy + 2y² on the unit circle x² + y² = 1.
4. Prove that AᵀA is positive semidefinite for any matrix A.

## Solutions

1. tr = 2 and det = −3, so λ² − 2λ − 3 = (λ − 3)(λ + 1). λ = 3 gives (1, 1)/√2 and λ = −1 gives (1, −1)/√2. So Q has these columns and Λ = diag(3, −1).
2. tr = 4 and det = 3, so the eigenvalues are 3 and 1. Both are positive: yes.
3. This is the worked example's form: maximum 6 and minimum 1, the extreme eigenvalues.
4. xᵀ(AᵀA)x = (Ax)ᵀ(Ax) = ‖Ax‖² ≥ 0 for every x. ∎`,
          keyTerms: [
            { term: "Spectral theorem", definition: "Every real symmetric matrix can be written QΛQᵀ with Q orthogonal and Λ diagonal and real." },
            { term: "Quadratic form", definition: "The number xᵀAx for a symmetric matrix A." },
            { term: "Positive definite", definition: "A symmetric matrix with xᵀAx > 0 for every non-zero x; equivalently, all eigenvalues positive." },
          ],
          check: [
            {
              type: "single",
              prompt: "In the proof that eigenvectors of a symmetric matrix are orthogonal, which identity uses A = Aᵀ?",
              options: ["(Av) · w = v · (Aw)", "Av = λv", "(λ − μ)(v · w) = 0", "v · w = w · v for any v, w"],
              answer: 0,
              feedback: [
                "Correct. In general (Av) · w = v · (Aᵀw); symmetry turns Aᵀ into A.",
                "That is the definition of an eigenvector, true for any matrix.",
                "That follows from the identity once it is established; it is not where symmetry enters.",
                "The dot product is always symmetric, whatever A is.",
              ],
              explain: "(Av) · w = vᵀAᵀw, which equals v · (Aw) only because Aᵀ = A.",
            },
            {
              type: "single",
              prompt: "A symmetric 3 × 3 matrix has eigenvalues 4, 0 and 2. Which description is correct?",
              options: ["Positive definite", "Indefinite (mixed signs)", "Negative definite", "Positive semidefinite"],
              answer: 3,
              feedback: [
                "Definite needs every eigenvalue strictly positive; the 0 gives a non-zero x with xᵀAx = 0.",
                "Indefinite needs a negative eigenvalue.",
                "Negative definite needs every eigenvalue negative.",
                "Correct. All eigenvalues are at least 0 and one equals 0, so xᵀAx ≥ 0 with equality along the null eigenvector.",
              ],
              explain: "xᵀAx = 4y₁² + 0y₂² + 2y₃² ≥ 0, with zero for x along the eigenvector of 0.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Classify the quadratic forms",
            prompt: "Classify each symmetric matrix (given by its rows) by the sign of its quadratic form.",
            categories: ["Positive definite", "Positive semidefinite, not definite", "Indefinite"],
            items: [
              { text: "(2, 0), (0, 3)", category: "Positive definite" },
              { text: "(1, 0), (0, 0)", category: "Positive semidefinite, not definite" },
              { text: "(1, 0), (0, −1)", category: "Indefinite" },
              { text: "(5, 2), (2, 2)", category: "Positive definite" },
              { text: "(1, 1), (1, 1)", category: "Positive semidefinite, not definite" },
              { text: "(1, 2), (2, 1)", category: "Indefinite" },
              { text: "(1, 2), (2, 4)", category: "Positive semidefinite, not definite" },
              { text: "(2, −1), (−1, 2)", category: "Positive definite" },
            ],
            explain: "Use the eigenvalues, or for 2 × 2 the trace and determinant: det > 0 with tr > 0 means definite; det = 0 with tr > 0 means semidefinite; det < 0 means indefinite. For example (1, 2), (2, 4) has eigenvalues 5 and 0, and (1, 2), (2, 1) has eigenvalues 3 and −1.",
          },
          takeaways: [
            "For symmetric A, (Ax) · y = x · (Ay), so eigenvectors for different eigenvalues are orthogonal.",
            "Spectral theorem (quoted): A = QΛQᵀ = Σ λᵢqᵢqᵢᵀ with real eigenvalues and orthonormal eigenvectors.",
            "The signs of the eigenvalues classify xᵀAx; over unit vectors it ranges from the smallest to the largest eigenvalue.",
          ],
        },
        {
          id: "svd-and-pca",
          title: "The SVD and principal component analysis",
          objectives: [
            "Construct the SVD of a matrix from the eigen-decomposition of AᵀA",
            "Use truncated SVDs for low-rank approximation and image compression",
            "Perform PCA on centred data and read a scree table of explained variance",
          ],
          body: `**Builds on:** The spectral theorem (lesson 17), orthogonal matrices (lesson 14), rank (lesson 9), projections and least squares (lessons 12 and 13).

Eigenvectors need a square matrix, and a good basis of them needs a symmetric one. The **singular value decomposition** works for every matrix, of any shape, and it is the workhorse behind compression and PCA.

## The decomposition

**Theorem (SVD).** Every real m × n matrix A can be written

\`\`\`text
A = U Σ Vᵀ
\`\`\`

where U (m × m) and V (n × n) are orthogonal and Σ (m × n) is zero except for the **singular values** σ₁ ≥ σ₂ ≥ … ≥ 0 on its diagonal.

**Where it comes from.** AᵀA is symmetric and positive semidefinite (lesson 17), so by the spectral theorem it has orthonormal eigenvectors v₁, …, vₙ with eigenvalues λ₁ ≥ … ≥ λₙ ≥ 0. Set σᵢ = √λᵢ. For each σᵢ > 0 define uᵢ = Avᵢ / σᵢ. These are orthonormal:

\`\`\`text
uᵢ · uⱼ = (Avᵢ)ᵀ(Avⱼ) / (σᵢσⱼ) = vᵢᵀ(AᵀA vⱼ) / (σᵢσⱼ) = λⱼ (vᵢ · vⱼ) / (σᵢσⱼ)
\`\`\`

which is 1 when i = j and 0 otherwise. By construction Avᵢ = σᵢuᵢ, which is the SVD written column by column. Extending the u's to a full orthonormal basis of ℝᵐ, and handling σᵢ = 0, completes the proof; we quote that last step. So the singular values are the square roots of the eigenvalues of AᵀA, and the number of non-zero singular values is rank(A).

Geometrically, every matrix rotates or reflects (Vᵀ), stretches along the axes (Σ), and rotates or reflects again (U). An invertible 2 × 2 matrix maps the unit circle to an ellipse whose semi-axes have lengths σ₁ and σ₂.

## Low-rank approximation

Multiplying out gives A as a sum of rank-one pieces, ordered by importance:

\`\`\`text
A = σ₁u₁v₁ᵀ + σ₂u₂v₂ᵀ + … + σᵣuᵣvᵣᵀ
\`\`\`

Keeping the first k terms gives Aₖ. The **Eckart–Young theorem** (quoted) says Aₖ is the best rank-k approximation of A, and the squared error, summed over all entries, is σₖ₊₁² + … + σᵣ². For an m × n greyscale image, Aₖ needs k(m + n + 1) numbers instead of mn, which saves space only while k < mn/(m + n + 1). When the singular values decay quickly, a small k keeps most of the picture.

## Principal component analysis

PCA finds the directions along which a dataset varies most. Put n data points as the rows of a matrix and **centre** it by subtracting each column's mean, giving X. The sample covariance matrix is C = XᵀX/(n − 1), symmetric and positive semidefinite. The variance of the data along a unit direction w is wᵀCw, so by lesson 17 the direction of greatest variance is the top eigenvector of C, the next is the top eigenvector orthogonal to it, and so on: these are the **principal components**.

The SVD of X gives them directly: if X = UΣVᵀ, then C = VΣᵀΣVᵀ/(n − 1), so the principal components are the columns of V and the variance along component i is σᵢ²/(n − 1). The **explained variance ratio** of component i is σᵢ² / Σⱼ σⱼ². To reduce the data to k dimensions, keep the scores XVₖ, the coordinates along the first k components.

Working from the SVD of X is more accurate than forming C, for the same reason that QR beats the normal equations. Libraries trade accuracy against speed: by default, scikit-learn's PCA forms the covariance matrix when there are fewer than 1,000 features and more than 10 times as many rows, and uses an SVD otherwise. PCA's first component minimises squared **perpendicular** distances to a line, unlike least squares.

## Worked example

**SVD by hand.** A has rows (3, 0) and (4, 5).

1. AᵀA has rows (25, 20) and (20, 25): trace 50, determinant 625 − 400 = 225, so λ² − 50λ + 225 = (λ − 45)(λ − 5).
2. σ₁ = √45 = 3√5 ≈ 6.708 and σ₂ = √5 ≈ 2.236. Check: σ₁σ₂ = 15 = |det A|.
3. Eigenvectors of AᵀA: v₁ = (1, 1)/√2 and v₂ = (1, −1)/√2.
4. u₁ = Av₁/σ₁ = (3, 9)/(√2 × 3√5) = (1, 3)/√10, and u₂ = Av₂/σ₂ = (3, −1)/(√2 × √5) = (3, −1)/√10. They are orthogonal.

**PCA by hand.** Five points (1, 1), (2, 1), (3, 2), (4, 3), (5, 3) have mean (3, 2). Centring gives rows (−2, −1), (−1, −1), (0, 0), (1, 1), (2, 1).

1. XᵀX has rows (10, 6) and (6, 4), so C = XᵀX/4 has rows (2.5, 1.5) and (1.5, 1).
2. tr(C) = 3.5 and det(C) = 0.25, so λ = (3.5 ± √11.25)/2 ≈ 3.4271 and 0.0729.
3. The first component explains 3.4271/3.5 ≈ 97.92% of the variance: the points lie close to one line, with direction ≈ (0.8507, 0.5257).

## In code

Low-rank compression of a synthetic 60 × 60 "image". The code builds each Aₖ, measures its relative error directly, and compares that with the error predicted from the discarded singular values:

\`\`\`python
import numpy as np

x = np.linspace(-1, 1, 60)
X, Y = np.meshgrid(x, x)          # the x and y value of every pixel
# (X > 0.3) counts as 1 where true and 0 elsewhere
img = np.exp(-4 * (X ** 2 + Y ** 2)) + 0.5 * (X > 0.3) + 0.3 * np.sin(6 * Y)
U, s, Vt = np.linalg.svd(img, full_matrices=False)
print(" k  storage  measured  predicted")
for k in (1, 2, 3):
    A_k = U[:, :k] * s[:k] @ Vt[:k]
    measured = np.linalg.norm(img - A_k) / np.linalg.norm(img)
    predicted = np.sqrt((s[k:] ** 2).sum() / (s ** 2).sum())
    print(f"{k:2d}  {k * (60 + 60 + 1):7d}  {measured:8.4f}  {predicted:9.4f}")
print("full storage:", 60 * 60)
\`\`\`

\`\`\`text
 k  storage  measured  predicted
 1      121    0.3031     0.3031
 2      242    0.1729     0.1729
 3      363    0.0000     0.0000
full storage: 3600
\`\`\`

\`U[:, :k] * s[:k]\` scales column i of U by σᵢ, so the product is UₖΣₖVₖᵀ. The image is three separable pieces (a blob, a step and stripes), each of rank one, so its rank is 3 and k = 3 is exact. Photographs are not exactly low-rank, but their singular values decay quickly.

Next, PCA on 200 points with 5 features driven by 2 hidden factors. The last lines repeat it on standardised columns (each divided by its standard deviation), which is what you need when units differ:

\`\`\`python
rng = np.random.default_rng(42)
factors = rng.normal(size=(200, 2))
data = factors @ np.array([[2, 1, 0, 1, 3], [0, 1, 2, -1, 1]]) + 0.3 * rng.normal(size=(200, 5))
Xc = data - data.mean(axis=0)
sv, Vt_pca = np.linalg.svd(Xc, full_matrices=False)[1:]
ratio = sv ** 2 / (sv ** 2).sum()
print("PC  explained  cumulative")
for i, (r, c) in enumerate(zip(ratio, np.cumsum(ratio)), start=1):
    print(f"{i:2d}  {r:9.4f}  {c:10.4f}  " + "#" * int(round(40 * r)))

scores = Xc @ Vt_pca[:2].T
C = Xc.T @ Xc / (len(Xc) - 1)
top = np.linalg.eigh(C)[1][:, -1]
print(scores.shape, np.allclose(scores.var(axis=0, ddof=1), sv[:2] ** 2 / 199))
print("same direction as eigh:", np.isclose(abs(top @ Vt_pca[0]), 1))

Z = Xc / data.std(axis=0, ddof=1)
sz = np.linalg.svd(Z, compute_uv=False)
print("standardised ratios:", np.round(sz ** 2 / (sz ** 2).sum(), 4))
\`\`\`

\`\`\`text
PC  explained  cumulative
 1     0.7538      0.7538  ##############################
 2     0.2338      0.9875  #########
 3     0.0046      0.9921
 4     0.0042      0.9963
 5     0.0037      1.0000
(200, 2) True
same direction as eigh: True
standardised ratios: [0.6106 0.372  0.0076 0.0068 0.003 ]
\`\`\`

The scree table shows the elbow after two components, matching the two hidden factors; the remaining components are noise. Each row of \`scores\` places one data point in the plane of the first two components, and the first component matches the top eigenvector of C up to sign.

\`\`\`python
# not-run
import matplotlib.pyplot as plt
fig, axes = plt.subplots(1, 5, figsize=(15, 3))
for ax, k in zip(axes, (1, 2, 3, 60)):
    ax.imshow(U[:, :k] * s[:k] @ Vt[:k], cmap="gray")
    ax.set_title(f"k = {k}")
axes[4].scatter(scores[:, 0], scores[:, 1])
axes[4].set_xlabel(f"PC1 ({ratio[0]:.0%})")
axes[4].set_ylabel(f"PC2 ({ratio[1]:.0%})")
plt.show()
\`\`\`

Run locally, this shows the pieces of the image appearing one at a time; k = 3 already matches the original. The last panel plots the first two scores, with each axis labelled by its share of the variance.

## Common mistakes

- **Forgetting to centre the data.** Without centring, the first "component" mostly points at the mean.
- **Confusing singular values with eigenvalues.** σᵢ = √λᵢ(AᵀA); the variance along a component is σᵢ²/(n − 1).
- **Comparing components across runs entry by entry.** Each uᵢ, vᵢ pair may come back with both signs flipped.
- **Ignoring units.** A feature in millimetres dominates one in metres. Standardise features when units differ.

## Practice problems

1. Find the singular values of the diagonal matrix with entries 3 and −4.
2. A matrix has singular values 10, 5, 2 and 1. What fraction of the total squared size Σσᵢ² does the rank-2 approximation keep?
3. How many numbers does a rank-20 approximation of a 500 × 400 image need?
4. Show that the singular values of an orthogonal matrix Q are all 1.

## Solutions

1. AᵀA = diag(9, 16), so the singular values, sorted, are 4 and 3. Signs go into U and V, never into Σ.
2. Σσᵢ² = 100 + 25 + 4 + 1 = 130, and the first two give 125, so 125/130 ≈ 96.15%.
3. 20 × (500 + 400 + 1) = 18,020 numbers, against 200,000 for the full image.
4. QᵀQ = I, whose eigenvalues are all 1, so every σᵢ = √1 = 1. ∎`,
          keyTerms: [
            { term: "Singular values", definition: "The square roots of the eigenvalues of AᵀA, listed σ₁ ≥ σ₂ ≥ … ≥ 0." },
            { term: "Low-rank approximation", definition: "Aₖ = Σᵢ≤ₖ σᵢuᵢvᵢᵀ, the best rank-k approximation of A (Eckart–Young)." },
            { term: "Explained variance ratio", definition: "σᵢ² / Σⱼ σⱼ², the share of the total variance along principal component i." },
          ],
          check: [
            {
              type: "single",
              prompt: "How are the singular values of A related to the matrix AᵀA?",
              options: ["They are its eigenvalues", "They are the square roots of its eigenvalues", "They are its diagonal entries", "They are the squares of its eigenvalues"],
              answer: 1,
              feedback: [
                "The eigenvalues of AᵀA are the squared singular values.",
                "Correct. AᵀAvᵢ = σᵢ²vᵢ, so σᵢ = √λᵢ.",
                "Diagonal entries of AᵀA are squared column norms, not singular values.",
                "This squares in the wrong direction.",
              ],
              explain: "From Avᵢ = σᵢuᵢ, AᵀAvᵢ = σᵢAᵀuᵢ = σᵢ²vᵢ, so λᵢ(AᵀA) = σᵢ².",
            },
            {
              type: "single",
              prompt: "Before running PCA, why do you subtract the mean of each feature?",
              options: [
                "Principal components describe spread about the mean",
                "It makes the singular values integers",
                "It turns the covariance matrix into the identity",
                "It removes outliers from the data",
              ],
              answer: 0,
              feedback: [
                "Correct. Variance is measured about the mean; without centring, the first direction largely points at the mean itself.",
                "Centring does not make singular values integers.",
                "Centring leaves correlations in place; whitening, a different step, makes the covariance the identity.",
                "Outliers stay outliers after shifting every point by the same amount.",
              ],
              explain: "The covariance C = XᵀX/(n − 1) is only correct for centred X, so the components describe variation around the mean.",
            },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "PCA and rank-one approximation from scratch",
            prompt: `Write the core of PCA with the standard library only. Matrices are lists of rows, one row per observation.

- \`standardise(rows)\` subtracts each column's mean and divides by its sample standard deviation (divide the sum of squares by n − 1). Assume no column is constant.
- \`scores(X, v)\` returns the list of dot products of each row of X with v, that is Xv.
- \`first_component(X, iters=500)\` returns the unit eigenvector of XᵀX with the largest eigenvalue, for X already centred. Use power iteration (lesson 16): compute w = Xv, then Xᵀw, then normalise. Start from v = (1, 2, …, n), not from all ones: for negatively correlated columns, all ones can be orthogonal to the answer. Any fixed start can fail in this way, for example this one when the answer is along (2, −1). Real code starts from a random vector.
- \`rank_one(X, v)\` returns (Xv)vᵀ as a list of rows. When v is the first component, Xv = σ₁u₁, so this is the best rank-one approximation of X.`,
            starter: `import math


def standardise(rows):
    pass


def scores(X, v):
    pass


def first_component(X, iters=500):
    pass


def rank_one(X, v):
    pass
`,
            solution: `import math


def standardise(rows):
    n = len(rows)
    cols = list(zip(*rows))
    means = [sum(c) / n for c in cols]
    sds = [math.sqrt(sum((x - m) ** 2 for x in c) / (n - 1)) for c, m in zip(cols, means)]
    return [[(x - m) / s for x, m, s in zip(row, means, sds)] for row in rows]


def scores(X, v):
    return [sum(x * y for x, y in zip(row, v)) for row in X]


def first_component(X, iters=500):
    v = [float(j + 1) for j in range(len(X[0]))]
    for _ in range(iters):
        w = scores(X, v)
        v = [sum(wi * row[j] for wi, row in zip(w, X)) for j in range(len(v))]
        length = math.sqrt(sum(x * x for x in v))
        v = [x / length for x in v]
    return v


def rank_one(X, v):
    return [[s * x for x in v] for s in scores(X, v)]
`,
            tests: [
              { name: "standardises with n − 1", check: "all(abs(x - y) < 1e-9 for x, y in zip(sum(standardise([[1, 10], [2, 30], [3, 20]]), []), [-1, -1, 0, 1, 1, 0]))" },
              { name: "scores are the products Xv", check: "scores([[1, 2, 3], [4, 5, 6]], [1, 0, -1]) == [-2, -2]" },
              { name: "worked example direction, up to sign", check: "(lambda v: abs(sum(x * x for x in v) - 1) < 1e-9 and abs(abs(v[0]) - 0.8507) < 1e-4 and abs(v[0] * v[1] - 0.4472) < 1e-4)(first_component([[-2, -1], [-1, -1], [0, 0], [1, 1], [2, 1]]))" },
              { name: "negatively correlated columns", check: "(lambda v: abs(v[0] * v[1] + 0.5) < 1e-9 and abs(v[0] ** 2 - 0.5) < 1e-9)(first_component([[-1, 1], [0, 0], [1, -1]]))" },
              { name: "three columns", check: "(lambda v: len(v) == 3 and all(abs(x * y - p * q) < 1e-9 for x, p in zip(v, [1 / 3, 2 / 3, 2 / 3]) for y, q in zip(v, [1 / 3, 2 / 3, 2 / 3])))(first_component([[1, 2, 2], [-1, -2, -2]]))" },
              { name: "keeps iterating when convergence is slow", check: "(lambda v: abs(v[0]) < 1e-9 and abs(abs(v[1]) - 1) < 1e-9)(first_component([[0.9, 0], [-0.9, 0], [0, 1], [0, -1]]))" },
              { name: "scores carry the top variance 3.4271", check: "(lambda X: abs(sum(t * t for t in scores(X, first_component(X))) / 4 - 3.4271) < 1e-4)([[-2, -1], [-1, -1], [0, 0], [1, 1], [2, 1]])" },
              { name: "rank-one squared error is the discarded σ₂²", check: "(lambda X: abs(sum((x - y) ** 2 for p, q in zip(X, rank_one(X, first_component(X))) for x, y in zip(p, q)) - (7 - 45 ** 0.5)) < 1e-9)([[-2, -1], [-1, -1], [0, 0], [1, 1], [2, 1]])" },
              { name: "rebuilds a 2 × 3 matrix of rank one", check: "(lambda X, Y: [len(row) for row in Y] == [3, 3] and all(abs(x - y) < 1e-9 for p, q in zip(X, Y) for x, y in zip(p, q)))([[1, 2, 2], [-1, -2, -2]], rank_one([[1, 2, 2], [-1, -2, -2]], [1 / 3, 2 / 3, 2 / 3]))" },
            ],
            hints: [
              "zip(*rows) gives the columns of a list of rows.",
              "Entry j of Xᵀw is the sum over rows of w[i] × X[i][j].",
              "Row i of (Xv)vᵀ is v multiplied by the i-th score.",
            ],
          },
          takeaways: [
            "Every matrix factors as A = UΣVᵀ; σᵢ = √λᵢ(AᵀA) and the number of non-zero σᵢ is the rank.",
            "Truncating the SVD gives the best rank-k approximation (Eckart–Young), the basis of SVD compression.",
            "PCA = SVD of centred data: components are the columns of V, variances σᵢ²/(n − 1).",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "The symmetric matrix with rows (6, 2) and (2, 3) has two eigenvalues. The larger one is ____ (an integer).",
            accept: ["7", "7.0"],
            explain: "tr = 9 and det = 18 − 4 = 14, so λ² − 9λ + 14 = (λ − 7)(λ − 2).",
          },
          {
            type: "scenario",
            scenario: "A data team runs PCA on centred sensor data. The singular values of the centred data matrix are 8, 6, 3 and 1. Their rule is to keep the fewest components that explain at least 95% of the variance.",
            prompt: "How many components do they keep?",
            options: ["1", "2", "3", "All 4"],
            answer: 2,
            feedback: [
              "One component explains 64/110 ≈ 58.2%, below 95%.",
              "Two components explain 100/110 ≈ 90.9%, which would pass a 90% rule but not 95%.",
              "Correct. The squares are 64, 36, 9 and 1 (total 110); three components explain 109/110 ≈ 99.1%, and two are not enough.",
              "You get this by adding the singular values themselves (17/18 ≈ 94.4% for three). Variance uses their squares, and three components already pass.",
            ],
            explain: "Variance is proportional to σᵢ², not σᵢ. Cumulative shares: 58.2%, 90.9%, 99.1%, 100%.",
          },
          {
            type: "multi",
            prompt: "A is a real symmetric matrix. Select every statement that must be true.",
            options: [
              "Its eigenvalues are real numbers",
              "Eigenvectors for different eigenvalues are orthogonal",
              "All its eigenvalues are positive",
              "It is invertible",
              "It can be written as QΛQᵀ with Q orthogonal",
            ],
            answers: [0, 1, 4],
            feedback: [
              "True: quoted in lesson 17 for every real symmetric matrix.",
              "True: proved using (Av) · w = v · (Aw).",
              "False: the matrix with rows (1, 2), (2, 1) has eigenvalue −1.",
              "False: the symmetric matrix with rows (1, 1), (1, 1) has eigenvalue 0 and is singular.",
              "True: this is the spectral theorem.",
            ],
            explain: "Symmetry gives real eigenvalues, orthogonal eigenvectors and the spectral decomposition, but says nothing about signs or invertibility.",
          },
          {
            type: "fill",
            prompt: "A rank-50 SVD approximation of a 1000 × 800 greyscale image stores k(m + n + 1) numbers. How many numbers is that? ____ (an integer, with or without a thousands separator)",
            accept: ["90050", "90,050", "90 050"],
            explain: "50 × (1000 + 800 + 1) = 50 × 1801 = 90,050, against 800,000 for the full image.",
          },
          {
            type: "single",
            prompt: "Power iteration repeatedly computes x ← Ax / ‖Ax‖ from a random start. For a diagonalisable A with eigenvalues 3, −2 and 0.5, what does x approach?",
            options: ["The eigenvector for 0.5", "The eigenvector for 3", "The eigenvector for −2", "The zero vector"],
            answer: 1,
            feedback: [
              "That component shrinks fastest, so it disappears first.",
              "Correct. The component along the eigenvector with the largest |λ| grows fastest, as 3ᵏ against 2ᵏ and 0.5ᵏ.",
              "|−2| = 2 is smaller than 3, so this component loses out, decaying relative to the first as (2/3)ᵏ.",
              "The normalisation keeps ‖x‖ = 1, so x never approaches zero.",
            ],
            explain: "Aᵏx = Σ cᵢλᵢᵏvᵢ; after normalising, the term with the largest |λ| dominates.",
          },
          {
            type: "order",
            prompt: "Put the steps for computing A¹⁰⁰x by diagonalisation in order.",
            items: [
              "Find the eigenvalues from det(A − λI) = 0",
              "Find an eigenvector for each eigenvalue",
              "Check that the eigenvectors are independent",
              "Write x in eigenvector coordinates, x = Σ cᵢvᵢ",
              "Compute Σ cᵢλᵢ¹⁰⁰vᵢ",
            ],
            explain: "Eigenvalues first, then eigenvectors, then confirm they form a basis, then expand x and raise each eigenvalue to the power.",
          },
          {
            type: "single",
            prompt: "Which matrix is **not** diagonalisable over the real numbers?",
            options: ["Rows (−2, 0) and (0, −2)", "Rows (1, 2) and (2, 1)", "Rows (4, 1) and (2, 3)", "Rows (1, 1) and (0, 1)"],
            answer: 3,
            feedback: [
              "This is already diagonal: −2I.",
              "This is symmetric, so the spectral theorem diagonalises it.",
              "Its eigenvalues 5 and 2 are distinct, which guarantees two independent eigenvectors.",
              "Correct. This shear has the single eigenvalue 1 and only a one-dimensional eigenspace.",
            ],
            explain: "A 2 × 2 matrix is diagonalisable when it has two independent eigenvectors; the shear has only multiples of (1, 0).",
          },
          {
            type: "short",
            prompt: "A Markov chain's transition matrix has columns that each sum to 1. Explain why 1 must be an eigenvalue.",
            modelAnswer: "Because each column sums to 1, Mᵀ times the all-ones vector equals the all-ones vector, so 1 is an eigenvalue of Mᵀ. M and Mᵀ have the same characteristic polynomial, since det(Mᵀ − λI) = det((M − λI)ᵀ) = det(M − λI). So 1 is an eigenvalue of M too.",
            keyPoints: ["Column sums of 1 mean Mᵀ(1, …, 1) = (1, …, 1)", "M and Mᵀ share their characteristic polynomial", "det of a transpose equals det of the matrix"],
          },
        ],
      },
    },
  ],
  project: {
    title: "Compress, analyse and model a dataset with the SVD, PCA and least squares",
    brief: `You are the analyst for a small research group. They have handed you two things: a greyscale image (a photograph or scan of your choice, at least 64 × 64 pixels, or a synthetic image you generate) and a table of measurements with at least 4 numeric columns and at least 30 rows (for example a public dataset such as the iris measurements, or data you collect yourself). They want three answers, each backed by linear algebra you can explain:

1. **How far can the image be compressed** with a truncated SVD before it stops being useful?
2. **How many directions really vary** in the table? Use PCA to find out and to draw the data in two dimensions.
3. **How well does a linear model predict** one column of the table from the others? Fit it by least squares and check the fit three different ways.

Work in Python with NumPy (and matplotlib for figures). To show you understand the algorithms, you also implement matrix multiplication, exact Gaussian elimination with \`fractions.Fraction\`, and Gram–Schmidt in plain Python, and check them against NumPy on your own data. Finish with a short written report (600–1,000 words) that explains every result in the language of this course: projections, orthogonality, eigenvalues and singular values.

The Academy cannot inspect your files; use the milestones' checks and the test cases to verify your own work.`,
    requirements: [
      "Compute the SVD of the image matrix and, for k = 1, 5, 20 and 50 (or up to the rank), report the storage k(m + n + 1), the break-even mn/(m + n + 1) above which truncation saves nothing, the relative error ‖A − Aₖ‖/‖A‖ computed directly (here ‖·‖ is the square root of the sum of the squared entries), and the same error predicted from the discarded singular values",
      "Implement matmul, exact Gaussian elimination (with Fractions and row swaps) and Gram–Schmidt in the standard library only, and show that each agrees with NumPy on your standardised data to within 1e-9 (for Gram–Schmidt, up to the sign of each column)",
      "Run PCA on the centred (and, if units differ, standardised) table: print a scree table of explained variance ratios, choose the smallest k explaining at least 90% of the variance, and plot the first two principal component scores",
      "Fit a least squares linear regression predicting one column from the others with an intercept. Standardise every column first (subtract its mean, divide by its standard deviation, and leave out constant columns), then fit using the normal equations, QR (solving Rx̂ = Qᵀb) and np.linalg.lstsq, and show the three coefficient vectors agree to within 1e-8. Report the fit in the original units as well",
      "Verify the geometry of the regression: the residual vector is orthogonal to every column of the design matrix and the residuals sum to zero",
      "Write a report that interprets each result, names one limitation (for example outliers, units or a rank-deficient design) and states which numbers were checked and how",
    ],
    milestones: [
      {
        id: "data-and-tools",
        title: "Data loaded and plain-Python tools verified",
        description: "Load the image as a 2-D float array and the table as a 2-D array. Write matmul, Gaussian elimination with Fractions and Gram–Schmidt, and test them before using them on real data. Convert NumPy arrays with .tolist() before passing them to your plain-Python functions: a Fraction built from a NumPy integer keeps a 64-bit numerator, which can overflow and give wrong answers.",
        checks: [
          "matmul on two random integer matrices equals NumPy's @ exactly",
          "Your elimination solver returns the exact Fraction solution of a 3 × 3 system you can check by substitution, and raises an error on a singular matrix",
          "Gram–Schmidt on three random vectors returns vectors whose pairwise dot products are below 1e-12 in absolute value and whose norms differ from 1 by less than 1e-12",
        ],
      },
      {
        id: "svd-compression",
        title: "SVD compression of the image",
        description: "Compute U, Σ and Vᵀ, form rank-k approximations, and compare storage with quality.",
        checks: [
          "Reconstructing with every singular value reproduces the image with maximum absolute error below 1e-8",
          "For each k, the directly computed relative error matches √(Σᵢ>ₖ σᵢ²)/√(Σᵢ σᵢ²) to within 1e-10",
          "A figure shows the original and the rank-k images side by side, and a short table lists k, storage and error",
        ],
      },
      {
        id: "pca",
        title: "Principal component analysis of the table",
        description: "Centre (and standardise if needed) the table, compute its SVD, and read off principal components and explained variance.",
        checks: [
          "Each column mean of the centred matrix is zero to within 1e-12 times the largest absolute value in the original column",
          "The variances σᵢ²/(n − 1) add up to the trace of the covariance matrix",
          "The first principal direction equals the top eigenvector of the covariance matrix up to sign (absolute dot product above 0.999999)",
          "A scatter plot of the first two scores is labelled with the percentage of variance each component explains",
        ],
      },
      {
        id: "regression",
        title: "Least squares regression three ways",
        description: "Build the design matrix with a column of ones, fit the model three ways and check the geometry of the solution. Standardise the columns first: raw columns on very different scales make AᵀA ill-conditioned, and correct code can then miss these tolerances. To return to original units, multiply each slope by (standard deviation of the output) / (standard deviation of that input), then set the intercept to ȳ minus the sum of slope × input mean.",
        checks: [
          "On the standardised columns, normal equations, QR and lstsq coefficients agree to within 1e-8. A larger gap signals nearly dependent columns: check the rank and discuss it in the report",
          "The maximum absolute entry of Aᵀr is below 1e-8 times the largest entry of AᵀA",
          "Your own Gaussian elimination solves the same normal equations exactly in Fractions and matches the floating-point answer to 1e-9",
        ],
      },
      {
        id: "report",
        title: "Written report",
        description: "Explain each result in terms of the course's ideas and state how every number was checked.",
        checks: [
          "Each of the three questions in the brief has a direct answer backed by a number from your code",
          "The report explains why truncating the SVD is optimal (Eckart–Young, quoted), why PCA uses centred data, and why the least squares residual is orthogonal to the columns",
          "At least one limitation is described with evidence from your data",
        ],
      },
    ],
    testCases: [
      {
        name: "Full-rank reconstruction is exact",
        steps: "Compute `U, s, Vt = np.linalg.svd(A, full_matrices=False)` and rebuild `U @ np.diag(s) @ Vt`.",
        expected: "`np.abs(rebuilt - A).max()` is below 1e-8.",
      },
      {
        name: "Eckart–Young error formula",
        steps: "For k = 5, compute `np.linalg.norm(A - A_k) / np.linalg.norm(A)` and compare with `np.sqrt((s[5:] ** 2).sum() / (s ** 2).sum())`.",
        expected: "The two numbers agree to within 1e-10.",
      },
      {
        name: "Residuals are orthogonal to the design matrix",
        steps: "After fitting, compute `r = b - A @ x_hat` and `A.T @ r`.",
        expected: "Every entry of `A.T @ r` is effectively zero (below 1e-8 relative to the scale of `A.T @ A`), and `r.sum()` is effectively zero because of the intercept column.",
      },
      {
        name: "PCA variance accounting",
        steps: "Compute the explained variance ratios from the singular values of the centred table and sum them.",
        expected: "The ratios are in decreasing order and sum to 1 within 1e-12.",
      },
      {
        name: "Plain-Python elimination matches NumPy",
        steps: "For the standardised regression, pass `(A.T @ A).tolist()` and `(A.T @ b).tolist()` to your Fraction-based solver, convert the solution to float, and compare with `np.linalg.solve(A.T @ A, A.T @ b)`.",
        expected: "The largest absolute difference is below 1e-9.",
      },
    ],
    rubric: [
      {
        criterion: "Mathematical correctness",
        levels: {
          excellent: "Every computed quantity is correct and cross-checked; the report's derivations (projection, normal equations, PCA via SVD) are accurate and complete.",
          proficient: "Results are correct with minor slips in explanation; most quantities are cross-checked.",
          developing: "Some results are wrong or unchecked, or the explanation confuses key ideas such as singular values and eigenvalues.",
        },
      },
      {
        criterion: "Verification and code quality",
        levels: {
          excellent: "All test cases pass with printed evidence; the plain-Python tools are clear, tested on edge cases (row swaps, singular input) and reused.",
          proficient: "Most test cases pass with evidence; the plain-Python tools work on the project data.",
          developing: "Few checks are shown, or the plain-Python tools are missing or untested.",
        },
      },
      {
        criterion: "Interpretation of results",
        levels: {
          excellent: "Chooses k for compression and PCA with a clear, justified criterion, and relates the regression coefficients and residuals to the data's meaning.",
          proficient: "Makes reasonable choices of k and describes the regression, with limited justification.",
          developing: "Reports numbers without interpreting them or choosing between options.",
        },
      },
      {
        criterion: "Communication and figures",
        levels: {
          excellent: "Figures are labelled and support the argument; the report is concise, uses correct notation and names a real limitation with evidence.",
          proficient: "Figures and report are clear but miss some labels or a limitation.",
          developing: "Figures are missing or unlabelled, or the report is hard to follow.",
        },
      },
    ],
    estimatedMinutes: 360,
    stretch: [
      "Implement a randomised SVD (multiply by a random matrix, orthonormalise with your Gram–Schmidt, then take a small SVD) and compare its error and speed with the full SVD",
      "Add ridge regression, minimising ‖Ax − b‖² + α‖x‖², by solving (AᵀA + αI)x = Aᵀb, and explain why the matrix is always invertible for α > 0",
      "Compute PageRank for a small link graph you build from your own bookmarks or a wiki, using your power iteration code (fill the column of any page with no outgoing links with 1/n first)",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which pair of vectors is orthogonal?",
        options: ["(1, 2, 3) and (3, 2, 1)", "(1, 1, 1) and (1, −1, 1)", "(1, 2, −1) and (3, −1, 1)", "(2, 0, 1) and (1, 3, 2)"],
        answer: 2,
        feedback: [
          "The dot product is 3 + 4 + 3 = 10.",
          "The dot product is 1 − 1 + 1 = 1, close to zero but not zero.",
          "Correct. 3 − 2 − 1 = 0.",
          "The dot product is 2 + 0 + 2 = 4.",
        ],
        explain: "Orthogonal means a zero dot product; (1, 2, −1) · (3, −1, 1) = 3 − 2 − 1 = 0, while the other pairs give non-zero products.",
      },
      {
        type: "fill",
        prompt: "Find the angle between (1, 0) and (1, √3), in whole degrees: ____",
        accept: ["60", "60°", "60.0", "60 degrees"],
        explain: "The dot product is 1 and the norms are 1 and 2, so cos θ = 1/2 and θ = 60°.",
      },
      {
        type: "single",
        prompt: "X is a 100 × 5 data matrix. What is the shape of XᵀX?",
        options: ["5 × 5", "100 × 100", "100 × 5", "5 × 100"],
        answer: 0,
        feedback: [
          "Correct. (5 × 100)(100 × 5) = 5 × 5: one entry per pair of columns.",
          "That is XXᵀ, with one entry per pair of rows.",
          "That is the shape of X itself.",
          "That is the shape of Xᵀ.",
        ],
        explain: "Xᵀ is 5 × 100, so XᵀX is (5 × 100)(100 × 5) = 5 × 5.",
      },
      {
        type: "fill",
        prompt: "The matrix A has rows (2, 5) and (1, 3). The top-right entry of A⁻¹ is ____ (an integer).",
        accept: ["-5", "−5", "-5.0"],
        explain: "ad − bc = 6 − 5 = 1, so A⁻¹ has rows (3, −5) and (−1, 2).",
      },
      {
        type: "scenario",
        scenario: "Elimination on a system of 3 equations in 3 unknowns gives the RREF rows (1, 0, 2 ∣ 4), (0, 1, −1 ∣ 1) and (0, 0, 0 ∣ 0).",
        prompt: "What is the solution set?",
        options: [
          "The single point (4, 1, 0)",
          "No solution: the last row is all zeros",
          "A line: (4, 1, 0) + t(−2, 1, 1)",
          "A plane: (4, 1, 0) + s(−2, 1, 1) + t(1, 0, 0)",
        ],
        answer: 2,
        feedback: [
          "That is one particular solution, but x₃ is free, so there are infinitely many.",
          "A zero row with zero on the right is harmless; only (0 … 0 ∣ c) with c ≠ 0 means no solution.",
          "Correct. x₃ = t is free; x₁ = 4 − 2t and x₂ = 1 + t.",
          "There is one free variable, so the null space is a line, not a plane.",
        ],
        explain: "Rank 2 with 3 unknowns leaves one free variable: x = (4, 1, 0) + t(−2, 1, 1).",
      },
      {
        type: "fill",
        prompt: "Compute det of the lower triangular matrix with rows (2, 0, 0), (5, 3, 0) and (1, 4, −1). det = ____ (an integer)",
        accept: ["-6", "−6", "-6.0"],
        explain: "For a triangular matrix the determinant is the product of the diagonal: 2 × 3 × (−1) = −6.",
      },
      {
        type: "multi",
        prompt: "For a square n × n matrix A, which conditions are each equivalent to A being invertible?",
        options: ["det(A) ≠ 0", "rank(A) = n", "N(A) = {0}", "A is symmetric", "No entry of A is zero", "tr(A) ≠ 0"],
        answers: [0, 1, 2],
        feedback: [
          "Equivalent: lesson 10.",
          "Equivalent: full rank means n pivots and an RREF equal to I.",
          "Equivalent: a trivial null space means no information is lost.",
          "Not equivalent: the zero matrix is symmetric, and many invertible matrices are not symmetric.",
          "Not equivalent: the matrix with rows (1, 2), (2, 4) has no zero entries but is singular.",
          "Not equivalent: the matrix with rows (1, 0), (0, −1) has trace 0 and is invertible.",
        ],
        explain: "Invertibility, non-zero determinant, full rank and a trivial null space are all the same condition for square matrices. Symmetry, non-zero entries and trace are unrelated.",
      },
      {
        type: "fill",
        prompt: "Project b = (1, 2, 3) onto the line through a = (1, 0, 1). The projection is t·a with t = ____ (an integer).",
        accept: ["2", "2.0"],
        explain: "t = (a · b)/(a · a) = (1 + 0 + 3)/2 = 2, so the projection is (2, 0, 2).",
      },
      {
        type: "single",
        prompt: "After computing A = QR, which system gives the least squares solution of Ax ≈ b?",
        options: ["Rᵀ x̂ = Qᵀb", "R x̂ = Qᵀb", "R x̂ = b", "QᵀR x̂ = b"],
        answer: 1,
        feedback: [
          "The transpose belongs on Q only; Rᵀ is lower triangular and the equation is not equivalent.",
          "Correct. Substituting A = QR into AᵀAx̂ = Aᵀb and using QᵀQ = I gives Rx̂ = Qᵀb.",
          "b must first be expressed in the basis of Q's columns, which is what Qᵀb does.",
          "QᵀR is not even defined when Q is tall; the factor to cancel is QᵀQ = I.",
        ],
        explain: "RᵀQᵀQRx̂ = RᵀQᵀb simplifies to RᵀRx̂ = RᵀQᵀb, and R is invertible, so Rx̂ = Qᵀb.",
      },
      {
        type: "order",
        prompt: "Put the steps of fitting y ≈ c₀ + c₁t₁ + c₂t₂ by least squares in order.",
        items: [
          "Build the design matrix with a column of ones and columns t₁ and t₂",
          "Check that the columns are linearly independent, before computing any products",
          "Form AᵀA and Aᵀy",
          "Solve AᵀAx̂ = Aᵀy",
          "Compute the residuals y − Ax̂ and check they are orthogonal to the columns",
        ],
        explain: "Design matrix first, independence so the solution is unique, then the normal equations, then the residual check.",
      },
      {
        type: "fill",
        prompt: "A two-state Markov chain has columns (0.8, 0.2) and (0.4, 0.6). In the steady state, the probability of the first state is ____ (a fraction or a decimal to 4 places).",
        accept: ["2/3", "0.6667", "0.667", ".6667", "0.66667"],
        explain: "M − I has first row (−0.2, 0.4), so v = (2, 1). Normalised: (2/3, 1/3).",
      },
      {
        type: "fill",
        prompt: "A matrix has singular values 6, 3 and 2. The best rank-1 approximation has squared error (sum of squared entry errors) equal to ____ (an integer).",
        accept: ["13", "13.0"],
        explain: "By Eckart–Young, the squared error is the sum of the discarded σᵢ²: 3² + 2² = 13.",
      },
      {
        type: "scenario",
        scenario: "A robotics team has 2,000 centred 3-D points from a scanned wall and wants the direction in which the points spread the most, to align the wall with an axis. They have the SVD X = UΣVᵀ of the 2000 × 3 data matrix.",
        prompt: "Which vector gives that direction?",
        options: [
          "The first column of U",
          "The mean of the points",
          "The least squares solution of Xw = 0",
          "The first column of V",
        ],
        answer: 3,
        feedback: [
          "Columns of U live in ℝ²⁰⁰⁰ and hold scores for each point, not directions in space.",
          "The data are centred, so the mean is the zero vector and has no direction.",
          "w = 0 solves Xw = 0 exactly, so this gives no direction at all.",
          "Correct. The right singular vectors are the principal components; the first has the largest variance σ₁²/(n − 1).",
        ],
        explain: "PCA via the SVD: principal directions are the columns of V, ordered by singular value.",
      },
      {
        type: "single",
        prompt: "A symmetric matrix has eigenvalues 5 and −1. How is it (and its quadratic form xᵀAx) classified?",
        options: ["Indefinite", "Positive definite", "Positive semidefinite", "Negative definite"],
        answer: 0,
        feedback: [
          "Correct. Along the eigenvector for 5 it is positive; along the one for −1 it is negative: the matrix is indefinite.",
          "Positive definite needs both eigenvalues positive, but one is −1.",
          "Semidefinite needs both eigenvalues non-negative; along the eigenvector for −1 the form equals −‖x‖² < 0.",
          "Negative definite needs both eigenvalues negative, but one is 5.",
        ],
        explain: "xᵀAx = 5y₁² − y₂² in eigenvector coordinates, which can be positive or negative.",
      },
      {
        type: "short",
        prompt: "Explain in your own words why fitting a straight line by least squares is the same as projecting a vector onto a subspace. Name the vector and the subspace.",
        modelAnswer: "The observed outputs form a vector b in ℝⁿ. Every choice of intercept and slope gives a vector of fitted values Ax, and these fitted vectors make up the column space of the design matrix (a plane spanned by the all-ones column and the column of inputs). Minimising the sum of squared residuals ‖Ax − b‖² means finding the point of that plane closest to b, which is the orthogonal projection of b onto the column space. The residual is orthogonal to the plane, which is exactly the normal equations Aᵀ(b − Ax̂) = 0.",
        keyPoints: [
          "The vector is the data vector b of observed outputs",
          "The subspace is the column space of the design matrix (ones and inputs)",
          "Least squares finds the closest point, which is the orthogonal projection",
          "Orthogonality of the residual gives the normal equations",
        ],
      },
    ],
  },
};
