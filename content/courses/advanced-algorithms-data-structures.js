export default {
  id: "advanced-algorithms-data-structures",
  version: 1,
  status: "published",
  title: "Advanced Data Structures and Algorithms",
  subtitle: "Prove costs, engineer faster structures and design new algorithms",
  summary:
    "Go beyond the classic toolkit: analyse recursive and amortised costs, build heaps, balanced trees, union-find, tries and range-query trees, and design greedy, dynamic-programming, flow and graph algorithms with proofs of their cost.",
  description: `You already know how to search, sort, hash and walk a graph. This course asks the next questions. How do you *prove* what a recursive algorithm costs? Why is an occasional slow operation fine when the average is fast? Which structure answers "sum of this range" after every update in logarithmic time? When does a greedy choice give the best answer, and when do you need dynamic programming instead?

Each lesson opens up a mechanism step by step, states its cost with the exact conditions (worst case, expected, amortised), names a real system that depends on it, and corrects a common misconception. You will verify claims by counting operations in code rather than by trusting a formula.

The five modules cover the analysis toolkit, advanced data structures, strings and range queries, algorithm design paradigms, and advanced graph algorithms with a first look at intractability. The capstone is an algorithm engineering portfolio: a logistics planner that combines several of these algorithms and a benchmark that compares measured operation counts with predicted complexity.`,
  school: "cs",
  track: "Core Computer Science",
  level: "advanced",
  audience: "Learners who have finished an introductory algorithms course and want university-level depth in analysis, data structures and algorithm design.",
  updated: "2026-12",
  tags: ["algorithms", "data structures", "complexity analysis", "dynamic programming", "graph algorithms", "heaps", "balanced trees", "python"],
  skills: [
    "Solve divide-and-conquer recurrences and verify them by counting operations",
    "Analyse amortised and expected running times",
    "Implement heaps, union-find, tries, segment trees and Fenwick trees",
    "Design greedy and dynamic-programming algorithms and argue their correctness",
    "Apply topological sort, minimum spanning trees, Bellman-Ford, Floyd-Warshall and maximum flow",
    "Recognise NP-hard problems and choose a practical coping strategy",
  ],
  objectives: [
    "Solve recurrences with the master theorem and recursion trees, and check the result empirically",
    "Explain amortised, expected and worst-case costs and the lower bound for comparison sorting",
    "Implement heaps and union-find, and explain how AVL trees and B-trees stay balanced",
    "Answer prefix, range and pattern-matching queries with tries, segment trees, Fenwick trees, KMP and Rabin-Karp",
    "Design greedy, dynamic-programming and divide-and-conquer algorithms with correctness arguments",
    "Implement topological order, minimum spanning trees, Bellman-Ford and maximum flow, and trace strongly connected components and Floyd-Warshall",
    "Explain P, NP and NP-completeness and choose between approximation, heuristics and exact exponential search",
  ],
  prerequisites: {
    courses: ["algorithms-data-structures"],
    knowledge: [
      "Comfortable writing Python functions, classes, loops, lists and dictionaries",
      "Comfortable with recursion and Big-O notation",
      "School algebra including powers and logarithms",
    ],
  },
  resources: [
    { title: "heapq: Heap queue algorithm (Python docs)", url: "https://docs.python.org/3/library/heapq.html", note: "Python's binary min-heap, with notes on priority-queue implementation" },
    { title: "bisect: Array bisection algorithm (Python docs)", url: "https://docs.python.org/3/library/bisect.html", note: "Binary search over sorted lists in the standard library" },
    { title: "PostgreSQL: Index Types", url: "https://www.postgresql.org/docs/current/indexes-types.html", note: "B-tree, hash and other index types in a production database" },
    { title: "SQLite Database File Format", url: "https://www.sqlite.org/fileformat.html", note: "How SQLite stores tables and indexes as B-tree pages" },
    { title: "Master theorem (Wikipedia)", url: "https://en.wikipedia.org/wiki/Master_theorem_(analysis_of_algorithms)", note: "Statement and cases of the master theorem" },
    { title: "NP-completeness (Wikipedia)", url: "https://en.wikipedia.org/wiki/NP-completeness", note: "Definitions, reductions and classic NP-complete problems" },
  ],
  glossary: [
    { term: "Recurrence", definition: "An equation that defines the cost of a problem of size n in terms of the cost of smaller instances." },
    { term: "Master theorem", definition: "A rule that solves recurrences of the form T(n) = aT(n/b) + f(n) by comparing f(n) with n to the power log_b a." },
    { term: "Amortised cost", definition: "The cost per operation averaged over a worst-case sequence of operations, with no probability involved." },
    { term: "Expected running time", definition: "The average running time over the algorithm's own random choices, for the worst possible input." },
    { term: "Lower bound", definition: "A proof that every algorithm in a given model must use at least a certain amount of work on some input." },
    { term: "Binary heap", definition: "A complete binary tree stored in an array in which every parent is no larger (min-heap) than its children." },
    { term: "Rotation", definition: "A constant-time restructuring of a binary search tree that changes heights while keeping the in-order sequence of keys." },
    { term: "B-tree", definition: "A balanced search tree whose nodes hold many keys, designed so that each node fills one disk or memory page." },
    { term: "Union-find", definition: "A disjoint-set structure that merges sets and answers whether two items are in the same set." },
    { term: "Trie", definition: "A tree that stores strings character by character, so that all strings with a common prefix share a path." },
    { term: "Segment tree", definition: "A binary tree over array ranges that answers range queries and point updates in O(log n) time." },
    { term: "Fenwick tree", definition: "An array-based structure that keeps prefix sums using the lowest set bit of each index." },
    { term: "Dynamic programming", definition: "Solving a problem by combining stored answers to overlapping subproblems in a dependency order." },
    { term: "Greedy algorithm", definition: "An algorithm that builds a solution by making the locally best choice at each step and never undoing it." },
    { term: "Minimum spanning tree", definition: "A set of edges connecting all vertices of a weighted graph with the smallest possible total weight and no cycles." },
    { term: "Maximum flow", definition: "The largest total rate that can be sent from a source to a sink in a network without exceeding edge capacities." },
    { term: "NP-complete", definition: "A problem in NP to which every problem in NP can be reduced in polynomial time." },
    { term: "Pseudo-polynomial time", definition: "Running time polynomial in the numeric value of the input, but exponential in the number of bits used to write it." },
  ],
  modules: [
    {
      id: "analysis-toolkit",
      title: "The analysis toolkit",
      summary: "Solve recurrences, analyse amortised and expected costs, and prove the lower bound for comparison sorting.",
      lessons: [
        {
          id: "recurrences-master-theorem",
          title: "Recurrences, recursion trees and the master theorem",
          objectives: [
            "Write a recurrence for a divide-and-conquer algorithm",
            "Solve a recurrence with a recursion tree and with the master theorem",
            "Check a solved recurrence by counting operations in code",
          ],
          keyTerms: [
            { term: "Recurrence", definition: "An equation such as T(n) = 2T(n/2) + n that defines a cost in terms of smaller costs." },
            { term: "Recursion tree", definition: "A drawing of every recursive call, labelled with the non-recursive work done at that call." },
            { term: "Critical exponent", definition: "The number log_b a, which sets how fast the number of subproblems grows level by level." },
            { term: "Doubling test", definition: "Running a cost function at n and 2n and reading the growth class from the ratio." },
          ],
          body: `In [Algorithms and Data Structures](#/course/algorithms-data-structures) you saw that merge sort costs O(n log n) by noticing that it halves the list about log n times and does linear work per level. That argument works, but it is informal. A **recurrence** turns it into an equation you can solve for any divide-and-conquer algorithm.

## From code to a recurrence

A divide-and-conquer algorithm on an input of size n usually does three things: splits the input, solves **a** subproblems of size n/b recursively, and combines the answers. If splitting and combining cost f(n), the total cost T(n) obeys:

\`\`\`text
T(n) = a * T(n / b) + f(n)        T(1) = constant
\`\`\`

Merge sort makes 2 calls on halves and merges in linear time, so a = 2, b = 2, f(n) = n. Binary search makes 1 call on a half and does constant work: a = 1, b = 2, f(n) = 1.

The recurrence does not care what the algorithm computes. It only records the *shape* of the recursion. That is why one theorem can solve many algorithms at once.

## The recursion-tree method

Draw every call as a node and write the non-recursive work beside it. For T(n) = 2T(n/2) + n:

\`\`\`text
level 0:            n                      work n
                  /   \\
level 1:       n/2     n/2                 work 2 * n/2 = n
              /  \\     /  \\
level 2:   n/4  n/4  n/4  n/4              work 4 * n/4 = n
            ...  (log2 n levels in all)
leaves:   1 1 1 1 ... 1  (n leaves)        work n
\`\`\`

Each level does n work and there are log2 n levels, so the total is n log2 n. The tree also explains the other outcomes. At level i there are a^i nodes, each of size n / b^i. If the work *per level* shrinks as you go down, the root dominates. If it grows, the leaves dominate. If it stays level, you pay the per-level cost times the number of levels.

## The master theorem

The master theorem packages those three outcomes. The number of leaves is a^(log_b n) = n^(log_b a), so the key quantity is the **critical exponent** log_b a. For the common case where f(n) = n^d:

| Compare | Who dominates | Result |
|---|---|---|
| d < log_b a (that is, a > b^d) | the leaves | Θ(n^(log_b a)) |
| d = log_b a (a = b^d) | every level equally | Θ(n^d log n) |
| d > log_b a (a < b^d) | the root | Θ(n^d) |

Comparing a with b^d avoids floating-point logarithms entirely, which is handy in code. For a general f(n) the third case also needs a **regularity condition**: a f(n/b) ≤ k f(n) for some constant k < 1. Polynomial f(n) = n^d with a < b^d always satisfies it, so you only need to check it for unusual functions.

:::warning Misconception: "more recursive calls always means slower"
The number of calls alone does not decide the cost. T(n) = 4T(n/4) + n makes four calls but is still Θ(n log n), because a = 4 = 4^1 = b^d. What matters is how a compares with b^d, not a on its own.
:::

The theorem has limits. It does not apply when subproblems have unequal sizes, as in T(n) = T(n/3) + T(2n/3) + n. For that, draw the recursion tree: every full level still sums to n and the deepest path has log base 3/2 of n levels, which gives the upper bound O(n log n). The shallowest leaf is about log3 n levels down and every level above it is full, which gives the matching lower bound, so the answer is Θ(n log n).

It also has gaps between its cases. In T(n) = 2T(n/2) + n log n, f(n) is larger than n but not by a polynomial factor such as n^0.1, so the basic theorem does not apply. The recursion tree gives Θ(n log² n).

## Worked example

Suppose a naive algorithm multiplies two n-digit numbers by splitting each into halves and making four half-size multiplications, plus linear work to add the pieces: T(n) = 4T(n/2) + n.

1. Read off a = 4, b = 2, d = 1.
2. Compare a with b^d: 4 > 2^1, so the leaves dominate.
3. Critical exponent: log2 4 = 2, so T(n) = Θ(n^2).

Now verify it by counting. The program below computes the exact cost of four recurrences at n = 1024 and n = 2048. If T(n) = Θ(n^p), doubling n multiplies the cost by about 2^p. This is the **doubling test**.

\`\`\`python
def work(n, a, b, d):
    """Exact cost of T(n) = a*T(n // b) + n**d with T(1) = 1."""
    if n <= 1:
        return 1
    return a * work(n // b, a, b, d) + n ** d

for a, b, d in [(2, 2, 1), (4, 2, 1), (1, 2, 1), (3, 2, 1)]:
    w = [work(n, a, b, d) for n in (2**10, 2**11)]
    print(a, b, d, w, round(w[1] / w[0], 3))
\`\`\`

\`\`\`output
2 2 1 [11264, 24576] 2.182
4 2 1 [2096128, 8386560] 4.001
1 2 1 [2047, 4095] 2.0
3 2 1 [175099, 527345] 3.012
\`\`\`

Read the ratios line by line:

- **2T(n/2) + n**: ratio 2.182. A pure n log n cost gives 2 × 11/10 = 2.2 at this size, so this matches Θ(n log n).
- **4T(n/2) + n**: ratio 4.001, which is 2^2. That confirms Θ(n^2) from step 3.
- **T(n/2) + n**: ratio 2.0. Here a = 1 < 2, so the root dominates and the cost is Θ(n).
- **3T(n/2) + n**: ratio 3.012, which is 2^1.585 because log2 3 ≈ 1.585. This is Karatsuba's recurrence, which you will meet in module 4.

## Cost and trade-offs

Solving a recurrence costs nothing at run time, but it tells you where to optimise. When the leaves dominate, as with 4T(n/2) + n, speeding up the combine step barely helps: you must reduce a, the number of subproblems. When the root dominates, the combine step is everything. Real libraries act on this. CPython's integer multiplication switches from the schoolbook method to Karatsuba once numbers are large enough, because cutting a from 4 to 3 lowers the exponent.

The trade-off is that asymptotic wins hide constant factors. An algorithm with fewer subproblems often does more additions per call, so for small inputs the simpler method is faster. That is why practical implementations use a cut-off size below which they fall back to the simple version.`,
          exercise: {
            type: "code",
            language: "python",
            title: "Which level dominates?",
            prompt: `Write \`dominant(a, b, d)\` for recurrences of the form T(n) = a·T(n/b) + n^d, with integers a ≥ 1, b ≥ 2 and d ≥ 0.

Return:
- \`"leaves"\` when a > b^d (result Θ(n^(log_b a))),
- \`"balanced"\` when a == b^d (result Θ(n^d log n)),
- \`"root"\` when a < b^d (result Θ(n^d)).

Use exact integer comparison, not floating-point logarithms. The starter compares the wrong quantities.`,
            starter: `def dominant(a, b, d):
    if a > d:
        return "leaves"
    if a == d:
        return "balanced"
    return "root"
`,
            solution: `def dominant(a, b, d):
    threshold = b ** d
    if a > threshold:
        return "leaves"
    if a == threshold:
        return "balanced"
    return "root"
`,
            tests: [
              { name: "merge sort is balanced", check: "dominant(2, 2, 1) == 'balanced'" },
              { name: "binary search (d = 0) is balanced", check: "dominant(1, 2, 0) == 'balanced'" },
              { name: "four half-size calls with linear work: leaves", check: "dominant(4, 2, 1) == 'leaves'" },
              { name: "one half-size call with linear work: root", check: "dominant(1, 2, 1) == 'root'" },
              { name: "four quarter-size calls with linear work: balanced", check: "dominant(4, 4, 1) == 'balanced'" },
              { name: "Strassen-like 7 calls on halves with quadratic work: leaves", check: "dominant(7, 2, 2) == 'leaves'" },
              { name: "exact where a floating-point logarithm is not", check: "dominant(125, 5, 3) == 'balanced' and dominant(5**40 + 1, 5, 40) == 'leaves' and dominant(5**40 - 1, 5, 40) == 'root'" },
            ],
            hints: [
              "The comparison is between a and b to the power d.",
              "Compute threshold = b ** d once, then compare a with it using integers.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Using the master theorem, what is the solution of T(n) = 8T(n/2) + n^2?",
              options: ["Θ(n^2 log n)", "Θ(n^3)", "Θ(n^2)", "Θ(n log n)"],
              answer: 1,
              feedback: [
                "That would need a = b^d, but 8 is larger than 2^2 = 4.",
                "Correct: a = 8 > b^d = 4, so the leaves dominate and the cost is n^(log2 8) = n^3.",
                "The root does not dominate here because 8 > 4; the number of subproblems grows faster than the work shrinks.",
                "This ignores both the eight calls and the quadratic combine step.",
              ],
              explain: "a = 8, b = 2, d = 2. Since 8 > 2^2, the leaves dominate and T(n) = Θ(n^(log2 8)) = Θ(n^3).",
            },
            {
              type: "scenario",
              scenario: "A teammate runs an exact cost function for a recursive algorithm at n = 1024 and n = 2048. The cost goes from 175,099 to 527,345.",
              prompt: "Which growth class does this doubling ratio suggest?",
              options: [
                "Θ(n^1.585), because the ratio is close to 3 = 2^1.585",
                "Θ(n log n), because the ratio is a little above 2",
                "Θ(n^2), as any ratio above 2 means quadratic",
                "Θ(n^3), because the cost has grown by hundreds of thousands",
              ],
              answer: 0,
              feedback: [
                "Correct: 527,345 / 175,099 ≈ 3.01, and doubling n multiplies n^p by 2^p, so p ≈ log2 3 ≈ 1.585.",
                "n log n gives a ratio near 2.2 at this size; 3.01 is far above that.",
                "Quadratic growth would multiply the cost by 4 when n doubles, not by 3.",
                "The absolute increase says little; the ratio is what reveals the exponent, and cubic growth would give 8.",
              ],
              explain: "The doubling test reads the exponent p from ratio = 2^p. A ratio of about 3 means p ≈ 1.585, the Karatsuba recurrence 3T(n/2) + n.",
            },
          ],
          takeaways: [
            "A recurrence T(n) = aT(n/b) + f(n) records only the shape of a divide-and-conquer algorithm.",
            "Compare a with b^d: leaves dominate, levels balance, or the root dominates.",
            "Recursion trees handle cases the master theorem cannot, such as unequal splits.",
            "The doubling test checks a solved recurrence against real operation counts.",
          ],
        },
        {
          id: "amortised-analysis",
          title: "Amortised analysis: aggregate, accounting and potential",
          objectives: [
            "Distinguish amortised cost from average-case and worst-case cost",
            "Apply the aggregate, accounting and potential methods to a dynamic array and a binary counter",
            "Explain why geometric growth gives O(1) amortised append but fixed-step growth does not",
          ],
          keyTerms: [
            { term: "Amortised cost", definition: "Total cost of a worst-case sequence of n operations divided by n." },
            { term: "Aggregate method", definition: "Bounding the total cost of n operations directly, then dividing by n." },
            { term: "Accounting method", definition: "Charging each operation a fixed fee and storing the surplus as credit for later expensive work." },
            { term: "Potential function", definition: "A number computed from the data structure's state that measures stored-up work, written Φ." },
          ],
          body: `Python's \`list.append\` is described as O(1), yet now and then an append has to allocate a larger block and copy every element. Copying a million references is not constant time. Both statements are true because the O(1) is **amortised**: averaged over any sequence of operations, not over random inputs.

## What amortised means and what it does not

Amortised cost is the total worst-case cost of a sequence of n operations, divided by n. There is no probability in it. If appends are amortised O(1), then *any* sequence of n appends costs O(n) in total, guaranteed.

:::warning Misconception: "amortised O(1) means usually O(1)"
Amortised cost is not average-case cost. Average-case analysis assumes a distribution of inputs and can be wrong for unlucky inputs. An amortised bound holds for every sequence. What it does not promise is that each *single* operation is fast. A real-time system that cannot tolerate one slow append, such as an audio callback, needs worst-case bounds instead.
:::

You will use two running examples:

- A **dynamic array** that starts with capacity 1 and doubles when full. A resize copies all current elements.
- A **binary counter** stored as a list of bits. Increment flips trailing 1s to 0 and then one 0 to 1. Cost = number of bit flips.

## Method 1: aggregate

Bound the total directly. For the counter, bit 0 flips on every increment, bit 1 on every second, bit 2 on every fourth, and so on. Over n increments the total is at most n + n/2 + n/4 + ... < 2n. So the amortised cost is below 2 flips, even though a single increment from 0111...1 flips every bit.

For the doubling array, the copies happen when the size reaches 1, 2, 4, ..., so n appends copy at most 1 + 2 + 4 + ... up to n elements, a geometric series whose sum is below 2n. Add the n writes and the total is below 3n.

## Method 2: accounting

Charge every operation a fixed amortised fee. When the real cost is lower, store the difference as **credit** on specific parts of the structure. When it is higher, pay from the credit. The method is valid as long as credit never goes negative.

For the counter, charge 2 per increment. Setting a bit from 0 to 1 costs 1, and the other 1 is left as credit on that bit. Later, when the bit flips back to 0, its stored credit pays for it. Every 1-bit always carries one credit, so the balance never goes negative.

\`\`\`text
bits (low to high)   op         real  fee  credit after
0 0 0 0              start       -     -    0
1 0 0 0              inc         1     2    1  (on bit 0)
0 1 0 0              inc         2     2    1  (on bit 1)
1 1 0 0              inc         1     2    2
0 0 1 0              inc         3     2    1  (credit paid 2 resets)
\`\`\`

## Method 3: potential

Define a **potential** Φ from the state, with Φ ≥ 0 and Φ = 0 at the start. The amortised cost of an operation is its real cost plus the change in potential: real + Φ_after − Φ_before. Summing over a sequence, the potential terms telescope, so total real cost ≤ total amortised cost.

For the counter, let Φ be the number of 1-bits. An increment that resets t ones and sets one zero has real cost t + 1 and changes Φ by 1 − t, so its amortised cost is (t + 1) + (1 − t) = 2. Exactly 2, every time.

For the doubling array, a standard choice is Φ = 2·size − capacity. After the first append the array is always at least half full, so Φ ≥ 0 from then on. (An empty array of capacity 1 starts at Φ = −1. Starting below zero does not break the bound: the total real cost is still at most the total amortised cost.) An append without a resize costs 1 and raises Φ by 2: amortised 3. An append that triggers a resize from capacity k copies k elements and writes one: real cost k + 1. Before it, Φ = 2k − k = k. After it, size is k + 1 and capacity 2k, so Φ = 2. The change is 2 − k, and the amortised cost is (k + 1) + (2 − k) = 3. Constant either way.

## Worked example

Count it rather than trusting the algebra. The program increments a counter n times and records total and worst flips, then appends n items with two growth policies.

\`\`\`python
def count_flips(n):
    bits = [0] * 16
    total = 0
    worst = 0
    for _ in range(n):
        i = 0
        flips = 0
        while bits[i] == 1:
            bits[i] = 0
            i += 1
            flips += 1
        bits[i] = 1
        flips += 1
        total += flips
        worst = max(worst, flips)
    return total, worst

for n in [8, 16, 1000]:
    total, worst = count_flips(n)
    print(n, total, worst, round(total / n, 3))

def append_copies(n, grow):
    capacity, size, copies = 1, 0, 0
    for _ in range(n):
        if size == capacity:
            copies += size
            capacity = grow(capacity)
        size += 1
    return copies

for n in [1000, 100000]:
    print(n, append_copies(n, lambda c: 2 * c), append_copies(n, lambda c: c + 10))
\`\`\`

\`\`\`output
8 15 4 1.875
16 31 5 1.938
1000 1994 10 1.994
1000 1023 49600
100000 131071 499960000
\`\`\`

Line by line:

1. After 1000 increments the counter made 1994 flips: 1.994 per increment, under the bound of 2, although one increment flipped 10 bits.
2. Doubling copies 1023 elements for 1000 appends and 131,071 for 100,000: always under 2n.
3. Growing by a fixed 10 slots copies 49,600 elements for 1000 appends and almost 500 million for 100,000. That is Θ(n²) in total, so each append is Θ(n) amortised.

## Cost and trade-offs

Geometric growth buys O(1) amortised appends at the price of wasted memory: right after a doubling, half the block is empty. A smaller factor such as 1.5 wastes less memory but resizes more often; the amortised cost is still O(1), with a larger constant. CPython's list over-allocates in proportion to the current size, which is what makes \`append\` amortised O(1). C++'s \`std::vector\` and Java's \`ArrayList\` use the same geometric idea with their own factors.`,
          exercise: {
            type: "code",
            language: "python",
            title: "A dynamic array that counts its copies",
            prompt: `Complete the class \`DynArray\`. It starts with \`capacity = 1\`, \`size = 0\` and \`copies = 0\`.

\`append(x)\` must:
1. If \`size == capacity\`, grow the capacity to **double** its current value and add \`size\` to \`copies\` (every existing element is copied).
2. Store \`x\` and increase \`size\`.

Keep the items in \`self.items\` (a Python list is fine for storage; the point is to count what a real array would copy). The starter grows by one slot at a time, which makes copies quadratic.`,
            starter: `class DynArray:
    def __init__(self):
        self.capacity = 1
        self.size = 0
        self.copies = 0
        self.items = []

    def append(self, x):
        if self.size == self.capacity:
            self.copies += self.size
            self.capacity += 1
        self.items.append(x)
        self.size += 1
`,
            solution: `class DynArray:
    def __init__(self):
        self.capacity = 1
        self.size = 0
        self.copies = 0
        self.items = []

    def append(self, x):
        if self.size == self.capacity:
            self.copies += self.size
            self.capacity *= 2
        self.items.append(x)
        self.size += 1
`,
            tests: [
              { name: "an empty array has copied nothing", check: "DynArray().copies == 0 and DynArray().capacity == 1" },
              { name: "one append needs no resize", check: "(lambda d: (d.append(5), d.copies, d.capacity)[1:])(DynArray()) == (0, 1)" },
              { name: "nine appends: copies 1 + 2 + 4 + 8 = 15, capacity 16", check: "(lambda d: ([d.append(i) for i in range(9)], d.copies, d.capacity)[1:])(DynArray()) == (15, 16)" },
              { name: "1000 appends copy fewer than 2n elements", check: "(lambda d: ([d.append(i) for i in range(1000)], d.copies)[1])(DynArray()) == 1023" },
              { name: "items are stored in order", check: "(lambda d: ([d.append(c) for c in 'abc'], d.items)[1])(DynArray()) == ['a', 'b', 'c']" },
            ],
            hints: [
              "Only one line of the starter needs to change.",
              "Replace the +1 growth with multiplication by 2.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A binary counter has been incremented 1000 times from zero. What does the potential method guarantee about the total number of bit flips?",
              options: [
                "At most 2000, since each increment's amortised cost is 2",
                "About 1000 × log2 1000, because one increment can flip about log n bits",
                "Exactly 1000, because each increment flips exactly one bit of the counter",
                "Nothing, because the potential method only bounds averages over random inputs",
              ],
              answer: 0,
              feedback: [
                "Correct: with Φ = number of 1-bits, each increment's amortised cost is 2, and total real cost ≤ total amortised cost.",
                "That is a valid upper bound but a loose one; it charges every increment the worst case.",
                "Increments that carry flip several bits; the measured total for 1000 increments is 1994.",
                "Amortised analysis involves no probability; the bound holds for every sequence of operations.",
              ],
              explain: "Each increment has amortised cost 2 under Φ = number of 1s, and Φ starts at 0 and stays non-negative, so 1000 increments flip at most 2000 bits (1994 when counted).",
            },
            {
              type: "fill",
              prompt: "A dynamic array starting at capacity 1 doubles when full. Appending 9 items copies a total of ____ elements.",
              accept: ["15"],
              explain: "Resizes happen when size reaches 1, 2, 4 and 8, copying 1 + 2 + 4 + 8 = 15 elements; the capacity ends at 16.",
            },
          ],
          takeaways: [
            "Amortised cost bounds the total cost of every sequence; it involves no probability.",
            "Aggregate, accounting and potential methods are three ways to prove the same kind of bound.",
            "Geometric growth gives O(1) amortised append; fixed-step growth gives Θ(n) amortised append.",
          ],
        },
        {
          id: "randomised-algorithms",
          title: "Randomised algorithms and expected running time",
          objectives: [
            "Explain why a random pivot gives quicksort expected O(n log n) time on every input",
            "Implement quickselect and state its expected and worst-case costs",
            "Distinguish Las Vegas from Monte Carlo algorithms with examples",
          ],
          keyTerms: [
            { term: "Expected running time", definition: "The mean running time over the algorithm's random choices, for a fixed input." },
            { term: "Las Vegas algorithm", definition: "A randomised algorithm that is always correct but whose running time is random." },
            { term: "Monte Carlo algorithm", definition: "A randomised algorithm with bounded running time that may return a wrong answer with small probability." },
            { term: "Seed", definition: "The starting value of a pseudo-random generator; the same seed reproduces the same sequence." },
          ],
          body: `The [intermediate course](#/course/algorithms-data-structures) showed that quicksort with a fixed pivot can degrade to O(n²) on already sorted data. One fix is to choose the pivot at random. That small change moves the risk from the *input*, which an adversary or an unlucky dataset controls, to the algorithm's own coin flips, which nobody controls.

## Expected time versus average-case time

These sound alike but promise different things.

- **Average-case** time averages over a *distribution of inputs*. Deterministic quicksort is O(n log n) on average over random permutations, but a sorted list, which is common in practice, still costs Θ(n²) every time.
- **Expected** time fixes the input, even the worst one, and averages over the algorithm's random choices. Randomised quicksort makes an expected 2(n+1)H_n − 4n comparisons on *every* input of n distinct keys, where H_n = 1 + 1/2 + ... + 1/n ≈ ln n. That is about 1.39 n log2 n, so expected O(n log n).

Its worst case is still Θ(n²): if every random pivot happens to be the minimum, you get the bad split each time. The point is that this needs bad luck, not a bad input, and the probability falls off very fast as n grows.

:::warning Misconception: "a randomised algorithm gives a random answer"
Randomised quicksort always returns the correctly sorted list. Only its running time is random. Algorithms like that are called **Las Vegas** algorithms. The ones that can be wrong are **Monte Carlo** algorithms, and they bound the error probability instead.
:::

## Las Vegas versus Monte Carlo

\`\`\`text
               correct?            running time
Las Vegas      always              random (bound its expectation)
Monte Carlo    with high prob.     bounded (fixed number of rounds)
\`\`\`

Randomised quicksort and quickselect are Las Vegas. The Miller–Rabin primality test is Monte Carlo: each round picks a random base, and a composite number survives one round with probability at most 1/4. After k independent rounds the chance of wrongly saying "prime" is at most 4^(−k). Cryptographic libraries use probabilistic tests of this kind when they generate the large primes for RSA keys. A "composite" answer is always right; only "prime" can be wrong.

## Quickselect

Often you need the k-th smallest item, such as a median, without sorting everything. **Quickselect** partitions around a random pivot like quicksort, but recurses into *one* side only.

\`\`\`text
items = [71 45 98 62 88 45 30 77 59]   k = 4 (0-based)
pivot 62 -> less [45 45 30 59] | equal [62] | greater [71 98 88 77]
k = 4 equals len(less) = 4, so the answer is the pivot: 62
\`\`\`

With a random pivot the expected work is n + 3n/4 + (3/4)²n + ..., a geometric series bounded by a constant times n. So quickselect runs in expected O(n) time, with a Θ(n²) worst case. A deterministic linear-time method exists (median of medians), but its constant factor is large, so libraries usually prefer the randomised or introspective versions. The C++ standard requires \`std::nth_element\` to run in linear time on average.

\`\`\`python
import random

def quickselect(items, k, rng):
    """Return the k-th smallest item (k = 0 is the minimum)."""
    while True:
        pivot = items[rng.randrange(len(items))]
        less = [x for x in items if x < pivot]
        equal = [x for x in items if x == pivot]
        if k < len(less):
            items = less
        elif k < len(less) + len(equal):
            return pivot
        else:
            k -= len(less) + len(equal)
            items = [x for x in items if x > pivot]

rng = random.Random(7)
scores = [71, 45, 98, 62, 88, 45, 30, 77, 59]
print(quickselect(scores, 0, rng), quickselect(scores, 4, rng), quickselect(scores, 8, rng))
print(sorted(scores))
\`\`\`

\`\`\`output
30 62 98
[30, 45, 45, 59, 62, 71, 77, 88, 98]
\`\`\`

Notice \`random.Random(7)\`. A **seeded** generator makes a randomised program reproducible, which you need for tests and bug reports. Python's \`random\` module uses the Mersenne Twister generator. It is fine for algorithms but not for security, where you should use the \`secrets\` module.

## Where 2n ln n comes from

There is a neat argument for the expected count. Name the keys in sorted order z1 < z2 < ... < zn. Two keys zi and zj are compared at most once, and only if one of them is the pivot while both are still in the same sublist. They stay together until some pivot from the range zi..zj is chosen. If that first pivot is zi or zj, they are compared; if it is anything strictly between them, they are split apart and never meet.

Each of the j − i + 1 keys in that range is equally likely to be picked first, so the probability that zi and zj are compared is 2 / (j − i + 1). Adding this up over all pairs gives exactly 2(n+1)H_n − 4n. Nearby keys are almost certainly compared, and far-apart keys almost never are. Nothing in the argument depends on the input order, which is why the bound holds for sorted, reversed or adversarial inputs alike.

## Worked example

Count comparisons for quicksort on a sorted list of n = 500 numbers, first with the first element as pivot, then with random pivots over five seeded runs. Each partition of m items costs m − 1 comparisons.

\`\`\`python
import random
from fractions import Fraction

def quicksort(items, rng, counter):
    if len(items) <= 1:
        return items
    pivot = items[rng.randrange(len(items))] if rng else items[0]
    counter[0] += len(items) - 1
    less = [x for x in items if x < pivot]
    equal = [x for x in items if x == pivot]
    greater = [x for x in items if x > pivot]
    return quicksort(less, rng, counter) + equal + quicksort(greater, rng, counter)

n = 500
data = list(range(n))
fixed = [0]
quicksort(data, None, fixed)
print("first-element pivot:", fixed[0])
rng = random.Random(42)
runs = []
for _ in range(5):
    c = [0]
    quicksort(data, rng, c)
    runs.append(c[0])
print("random pivot, 5 runs:", runs)
harmonic = sum(Fraction(1, k) for k in range(1, n + 1))
print("expected:", round(float(2 * (n + 1) * harmonic - 4 * n), 1))
\`\`\`

\`\`\`output
first-element pivot: 124750
random pivot, 5 runs: [4611, 4567, 5005, 5606, 4698]
expected: 4806.4
\`\`\`

1. The fixed pivot makes 499 + 498 + ... + 1 = 124,750 comparisons: n(n − 1)/2, the quadratic worst case.
2. The random pivot makes between 4,567 and 5,606 comparisons, about 25 times fewer.
3. The runs scatter around the exact expectation of 4,806.4. The scatter is small relative to the mean, which is typical: large deviations are very unlikely.

## Cost and trade-offs

Randomisation costs a call to the generator per step and makes timing vary between runs, which can complicate performance testing. In return, no fixed input can force the worst case. CPython uses the same idea defensively elsewhere: string hashes are salted with a random value per process, so an attacker cannot precompute keys that all collide in a dict.`,
          exercise: {
            type: "code",
            language: "python",
            title: "The k smallest items with quickselect",
            prompt: `Adapt quickselect. Write \`k_smallest(items, k, rng)\` that returns a list of the k smallest values in \`items\`, in **any order**, where 0 ≤ k ≤ len(items). Duplicates count separately: the 2 smallest of [5, 1, 1] are [1, 1].

Choose each pivot with \`rng\`, a \`random.Random\` object. Partition around it, then continue on **one side only**, keeping the values you already know belong in the answer. Do not sort, and do not change \`items\`. The tests check the answer and that you used \`rng\`; they do not measure the running time. The starter returns the first k items, whatever their size.`,
            starter: `import random


def k_smallest(items, k, rng):
    return items[:k]
`,
            solution: `import random


def k_smallest(items, k, rng):
    kept = []
    while k > 0:
        pivot = items[rng.randrange(len(items))]
        less = [x for x in items if x < pivot]
        equal = [x for x in items if x == pivot]
        if k < len(less):
            items = less
        elif k <= len(less) + len(equal):
            return kept + less + equal[:k - len(less)]
        else:
            kept += less + equal
            k -= len(less) + len(equal)
            items = [x for x in items if x > pivot]
    return kept
`,
            tests: [
              { name: "four smallest of an unsorted list", check: "sorted(k_smallest([71, 45, 98, 62, 88, 45, 30, 77, 59], 4, random.Random(1))) == [30, 45, 45, 59]" },
              { name: "k = 0 gives an empty list", check: "k_smallest([4, 2], 0, random.Random(2)) == [] and k_smallest([], 0, random.Random(2)) == []" },
              { name: "k = len(items) gives everything", check: "sorted(k_smallest([5, 1, 1], 3, random.Random(3))) == [1, 1, 5]" },
              { name: "duplicates count separately", check: "k_smallest([5, 1, 1], 2, random.Random(3)) == [1, 1] and k_smallest([7, 7, 7, 7], 3, random.Random(4)) == [7, 7, 7]" },
              { name: "agrees with sorting for every k and several seeds", check: "all(sorted(k_smallest([9, 3, 7, 3, 1, 8, 2], k, random.Random(s))) == sorted([9, 3, 7, 3, 1, 8, 2])[:k] for k in range(8) for s in range(10))" },
              { name: "leaves the input list unchanged", check: "(lambda a: (k_smallest(a, 3, random.Random(5)), a)[1])([9, 3, 7, 3, 1]) == [9, 3, 7, 3, 1]" },
              { name: "pivots come from rng", check: "(lambda r: (sorted(k_smallest(list(range(50, 0, -1)), 10, r)), r.getstate() != random.Random(9).getstate()))(random.Random(9)) == (list(range(1, 11)), True)" },
            ],
            hints: [
              "Partition into less, equal and greater lists around a random pivot, as quickselect does.",
              "If k is smaller than len(less), every answer is in less: continue there and keep nothing yet.",
              "If k goes past less and equal, all of both belong in the answer. Keep them, reduce k by their number, and continue in greater.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which statements about randomised quicksort on n distinct keys are true? Select all that apply.",
              options: [
                "Its expected running time is O(n log n) for every input, including sorted input",
                "Its worst-case running time is O(n log n), as pivots are random",
                "It always returns a correctly sorted list",
                "It compares any two given keys with each other at most once",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct: the expectation is over the pivot choices, so it holds for any fixed input.",
                "The worst case is still Θ(n²) if every pivot happens to be extreme; it is just very unlikely.",
                "Correct: randomness affects only the running time, which makes it a Las Vegas algorithm.",
                "Correct: two keys meet only when one of them is the pivot, and the pivot is not in either sublist afterwards.",
              ],
              explain: "Randomised quicksort is a Las Vegas algorithm: always correct, expected O(n log n) on every input, worst case Θ(n²). The expected count comes from the fact that each pair of keys is compared at most once.",
            },
            {
              type: "single",
              prompt: "A Miller–Rabin test runs 10 independent rounds on a composite number. What is the best bound on the probability that it wrongly reports \"prime\"?",
              options: ["At most 1/10 after ten rounds", "At most 1/4, as for a single round", "At most 4^-10", "Exactly 0 once several rounds pass"],
              answer: 2,
              feedback: [
                "The error does not shrink linearly with rounds; each round independently multiplies it by at most 1/4.",
                "That is the bound for a single round, not ten.",
                "Correct: each round lets a composite slip through with probability at most 1/4, and rounds are independent.",
                "A Monte Carlo test can be fooled; the error is tiny but not zero.",
              ],
              explain: "One round errs with probability ≤ 1/4. Ten independent rounds give ≤ (1/4)^10 = 4^-10, about one in a million.",
            },
          ],
          takeaways: [
            "Expected time averages over the algorithm's coin flips for a fixed input; average-case time averages over inputs.",
            "Randomised quicksort and quickselect are Las Vegas: always correct, with expected O(n log n) and O(n) time.",
            "Monte Carlo algorithms such as Miller–Rabin trade a small, controllable error probability for bounded time.",
            "Seed the generator to make randomised code reproducible.",
          ],
        },
        {
          id: "sorting-lower-bound",
          title: "Lower bounds: why comparison sorting needs n log n",
          objectives: [
            "Model a comparison sort as a decision tree",
            "Derive the Ω(n log n) worst-case lower bound for comparison sorting",
            "Explain how counting sort and radix sort avoid the bound and what they cost instead",
          ],
          keyTerms: [
            { term: "Lower bound", definition: "A proof that no algorithm in a model can beat a certain cost on its worst input." },
            { term: "Decision tree", definition: "A tree whose internal nodes are comparisons and whose leaves are the possible outputs." },
            { term: "Counting sort", definition: "A non-comparison sort that counts occurrences of each key in a small integer range." },
            { term: "Radix sort", definition: "A sort that processes keys digit by digit with a stable sort on each digit." },
          ],
          body: `So far you have proved **upper bounds**: this algorithm costs at most so much. A **lower bound** goes the other way. It says that *no* algorithm of a certain kind can do better on its worst input. Lower bounds tell you when to stop trying to optimise.

## The comparison model

A **comparison sort** learns about the input only by comparing two elements: is a[i] < a[j]? Merge sort, quicksort, heapsort, insertion sort and Python's built-in Timsort are all comparison sorts. They can sort strings, tuples or any objects with an ordering, because they never look inside the keys.

## Decision trees

Fix n and an algorithm. Trace every possible run: each comparison is a node with two branches (yes/no), and each finished run ends at a leaf that names the permutation the algorithm applies. Here is insertion sort on three items a, b, c:

\`\`\`text
                      a<b?
               yes /        \\ no
                b<c?          a<c?
             /      \\       /     \\
         [a b c]    a<c?  [b a c]   b<c?
                   /   \\           /    \\
             [a c b] [c a b]   [b c a] [c b a]
\`\`\`

There are 3! = 6 leaves, one for each ordering. The **height** of the tree, the longest root-to-leaf path, is the worst-case number of comparisons. Here it is 3.

## The argument

1. A correct sort must be able to produce every one of the n! orderings, because any of them could be the sorted order of some input. So the tree has at least n! leaves.
2. A binary tree of height h has at most 2^h leaves.
3. So 2^h ≥ n!, which gives h ≥ log2(n!).
4. Because n! has at least n/2 factors that are each at least n/2, log2(n!) ≥ (n/2) log2(n/2), which is Ω(n log n).

Therefore every comparison sort makes Ω(n log n) comparisons in the worst case. Merge sort and heapsort meet that bound, so they are **asymptotically optimal** among comparison sorts.

:::warning Misconception: "Timsort is O(n) on sorted data, so the lower bound is wrong"
The bound is about the *worst* input. An algorithm can be very fast on some inputs, such as Timsort on data that is already sorted or made of a few long runs, and still need Ω(n log n) comparisons on others. The decision tree has some short branches and at least one long one.
:::

## Worked example

What lower bound does the decision tree give for small n? The height must be at least the smallest whole number h with 2^h ≥ n!, which is ⌈log2 n!⌉. The program below computes it next to n log2 n.

\`\`\`python
import math

for n in [3, 4, 5, 10, 12, 100]:
    leaves = math.factorial(n)
    print(n, leaves if n <= 12 else "...", math.ceil(math.log2(leaves)), round(n * math.log2(n)))
\`\`\`

\`\`\`output
3 6 3 5
4 24 5 8
5 120 7 12
10 3628800 22 33
12 479001600 29 43
100 ... 525 664
\`\`\`

Reading it line by line: sorting 3 items needs at least 3 comparisons on some input (the insertion-sort tree above is optimal). Sorting 4 needs at least 5, and 5 is achievable. For 12 the bound says at least 29, but the true minimum is known to be 30: a lower bound is not always reachable. For n = 100 the bound is 525 comparisons, and n log2 n = 664 is a fair estimate of the same order, because log2(n!) ≈ n log2 n − 1.44n.

## The bound holds on average, too

The argument above is about the deepest leaf. A stronger fact is also true: in any binary tree with N leaves, the *average* leaf depth is at least log2 N. So even averaged over all n! input orders, equally likely, any comparison sort makes at least log2(n!) comparisons, which is still Ω(n log n). Randomisation cannot beat it either, since a randomised comparison sort is just a random choice among decision trees. The only way out is to leave the comparison model altogether.

## Escaping the bound: counting and radix sort

The bound only applies to algorithms that learn by comparing. If keys are small integers, you can look at them directly.

**Counting sort** for keys in 0..k−1: count each key, turn counts into starting positions with a prefix sum, then place every item. That is O(n + k) time and O(n + k) extra space. It is stable if you place items in input order.

\`\`\`text
input     [3 1 3 0 2]       k = 4
counts    key: 0 1 2 3   -> 1 1 1 2
starts    prefix sums    -> 0 1 2 3
output    [0 1 2 3 3]
\`\`\`

**Radix sort** applies a stable counting sort to one digit at a time, least significant first. With d digits in base b, it costs O(d (n + b)). For 32-bit integers with b = 256 that is 4 passes, each linear in n.

Neither contradicts the lower bound. They are outside the comparison model: they use the key's value as an array index, which a comparison sort cannot do.

## Cost and trade-offs

Counting sort is only practical when k is not much larger than n. Sorting 10 numbers in the range 0 to 10^9 would need a billion counters. Radix sort needs fixed-length keys split into digits, so it suits integers and fixed-width strings, not arbitrary objects with a custom ordering. That is why general-purpose library sorts such as Python's \`sorted\` are comparison sorts: they work on anything comparable, and they accept the n log n bound as the price of generality.`,
          exercise: {
            type: "predict",
            title: "Decision-tree heights",
            language: "python",
            code: `import math

for n in [2, 6, 8]:
    print(n, math.ceil(math.log2(math.factorial(n))))`,
            prompt: "Predict the exact output: the decision-tree lower bound on worst-case comparisons for sorting 2, 6 and 8 items.",
            accept: ["2 1\n6 10\n8 16"],
            explain: "2! = 2 so one comparison suffices. 6! = 720 and 2^10 = 1024 ≥ 720 > 512, so h = 10. 8! = 40320 and 2^16 = 65536 ≥ 40320 > 32768, so h = 16.",
          },
          check: [
            {
              type: "single",
              prompt: "Which step is essential to the decision-tree lower bound for comparison sorting?",
              options: [
                "Merge sort already uses about n log n comparisons on every input",
                "At least n! leaves are needed, and height h allows at most 2^h",
                "Every comparison takes the same amount of time on real hardware",
                "Most inputs that programs sort are close to random permutations",
              ],
              answer: 1,
              feedback: [
                "That is an upper bound for one algorithm; it says nothing about every possible algorithm.",
                "Correct: combining these gives h ≥ log2(n!) = Ω(n log n).",
                "The bound counts comparisons, so their time cost is irrelevant to the argument.",
                "The bound is about the worst case, so no assumption about input distribution is used.",
              ],
              explain: "Every ordering must be a reachable leaf, so 2^h ≥ n!, giving h ≥ log2 n! = Ω(n log n).",
            },
            {
              type: "scenario",
              scenario: "You must sort 5 million exam scores, each an integer from 0 to 100. A colleague says nothing can beat O(n log n) for sorting.",
              prompt: "What is the best response?",
              options: [
                "Correct: it is a theorem that every sort needs Ω(n log n)",
                "Use counting sort: O(n + k) with k = 101",
                "Use quicksort, which is O(n) on integers",
                "Use binary search to place each score",
              ],
              answer: 1,
              feedback: [
                "The theorem only covers comparison sorts; counting sort reads key values directly.",
                "Correct: with only 101 possible keys, counting sort is linear in n and uses 101 counters.",
                "Quicksort is a comparison sort; integer keys do not change its comparison count.",
                "Binary insertion still moves elements and does Ω(n log n) comparisons overall.",
              ],
              explain: "The Ω(n log n) bound applies to comparison sorts. Counting sort is outside that model and costs O(n + k), which is linear here.",
            },
          ],
          takeaways: [
            "Any comparison sort is a decision tree with at least n! leaves, so it needs at least log2(n!) = Ω(n log n) comparisons on some input.",
            "Merge sort and heapsort are worst-case optimal among comparison sorts.",
            "Counting sort (O(n + k)) and radix sort (O(d(n + b))) avoid the bound by using key values, not comparisons.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What does the master theorem give for T(n) = 2T(n/4) + n?",
            options: ["Θ(n)", "Θ(n log n)", "Θ(√n)", "Θ(n^2)"],
            answer: 0,
            feedback: [
              "Correct: a = 2 < b^d = 4, so the root dominates and T(n) = Θ(n).",
              "That needs a = b^d; here 2 is less than 4.",
              "√n = n^(log4 2) would be the answer only if the leaves dominated, which needs a > b^d.",
              "Nothing in this recurrence does quadratic work.",
            ],
            explain: "a = 2, b = 4, d = 1. Since 2 < 4^1, the root's linear work dominates: Θ(n).",
          },
          {
            type: "scenario",
            scenario: "A logging service appends events to a dynamic array that grows by 1,000 slots each time it fills. Under heavy load, the team sees total append time grow much faster than the number of events.",
            prompt: "What is the cause, and the fix?",
            options: [
              "Fixed-step growth copies Θ(n²) in total; grow geometrically instead",
              "The array should shrink after each resize so that copies are smaller",
              "Appends are O(1) amortised whatever the growth step, so the cause is elsewhere",
              "Use a larger fixed step such as 10,000 to make the total linear",
            ],
            answer: 0,
            feedback: [
              "Correct: with a fixed step c, resizes happen every c appends and copy c, 2c, 3c, ... elements, which sums to Θ(n²/c).",
              "Shrinking would cause even more copying when the array grows again.",
              "Only geometric growth gives O(1) amortised append; fixed-step growth gives Θ(n) amortised.",
              "A larger step divides the constant but keeps the total quadratic.",
            ],
            explain: "Fixed-step growth makes total copying quadratic. Growing by a constant factor makes the copies a geometric series, so n appends cost O(n).",
          },
          {
            type: "multi",
            prompt: "Which of these are Las Vegas algorithms? Select all that apply.",
            options: [
              "Randomised quicksort",
              "Quickselect with random pivots",
              "Miller–Rabin primality testing with a fixed number of rounds",
              "Estimating π by throwing 10,000 random points at a square",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: always sorted correctly; only the time is random.",
              "Correct: always returns the true k-th smallest; only the time is random.",
              "It may report a composite as prime with small probability, so it is Monte Carlo.",
              "Its answer is an estimate that varies with the random points, so it is Monte Carlo.",
            ],
            explain: "Las Vegas algorithms are always correct with random running time. Fixed-round tests and random estimates can be wrong, so they are Monte Carlo.",
          },
          {
            type: "fill",
            prompt: "The minimum worst-case number of comparisons needed by any comparison sort on 5 items is ____.",
            accept: ["7"],
            explain: "5! = 120. 2^6 = 64 < 120 ≤ 128 = 2^7, so the decision tree needs height at least 7. For 5 items this bound is achievable.",
          },
          {
            type: "code",
            prompt: "Complete the potential-method calculation for one binary-counter increment that resets t trailing ones. Real cost is t + 1 and Φ is the number of 1-bits.",
            language: "python",
            code: "def amortised(t):\n    real = t + 1\n    delta_phi = ____\n    return real + delta_phi",
            accept: ["1 - t", "-t + 1", "(1 - t)", "(-t + 1)", "-(t - 1)"],
            explain: "The increment clears t ones and sets one zero, so the number of 1-bits changes by 1 − t, and the amortised cost is (t + 1) + (1 − t) = 2.",
          },
          {
            type: "order",
            prompt: "Put the steps of the comparison-sorting lower-bound proof in order.",
            items: [
              "Model any comparison sort as a binary decision tree",
              "Note that all n! orderings need their own leaf, while a tree of height h has at most 2^h leaves",
              "Conclude h ≥ log2(n!), which is Ω(n log n)",
            ],
            explain: "Decision tree, then compare the n! leaves needed with the 2^h leaf limit, then take logarithms.",
          },
        ],
      },
    },
    {
      id: "advanced-data-structures",
      title: "Advanced data structures",
      summary: "Build heaps and priority queues, keep search trees balanced, design for disk pages with B-trees, and merge sets with union-find.",
      lessons: [
        {
          id: "binary-heaps",
          title: "Binary heaps and priority queues",
          objectives: [
            "Store a complete binary tree in an array and navigate it with index arithmetic",
            "Implement sift-up and sift-down and state their O(log n) cost",
            "Explain why building a heap bottom-up costs O(n), and use Python's heapq",
          ],
          keyTerms: [
            { term: "Priority queue", definition: "A collection where you can insert items and remove the one with the smallest (or largest) priority." },
            { term: "Heap property", definition: "In a min-heap, every parent is less than or equal to its children." },
            { term: "Sift-down", definition: "Swapping an item with its smaller child until the heap property holds below it." },
            { term: "Heapify", definition: "Turning an arbitrary array into a heap in place, in O(n) time." },
          ],
          body: `A **priority queue** answers one question fast: which item is most urgent? An operating system picks the next timer to fire, Dijkstra's algorithm picks the closest unvisited vertex, and an event simulator picks the earliest event. A sorted list makes the minimum easy to find but costs O(n) per insert. A **binary heap** makes both insert and remove-minimum O(log n).

## The shape: a complete tree in an array

A binary heap is a binary tree that is **complete**: every level is full except possibly the last, which fills from the left. That shape fits perfectly in an array with no pointers. For the node at index i:

\`\`\`text
index:     0    1    2    3    4    5
value:   [ 1 ,  4 ,  2 ,  9 ,  8 ,  7 ]

                 1 (0)
               /       \\
           4 (1)        2 (2)
          /    \\        /
      9 (3)   8 (4)  7 (5)

left = 2i + 1    right = 2i + 2    parent = (i - 1) // 2
\`\`\`

The **heap property** for a min-heap says every parent is ≤ its children. So the minimum is always at index 0. Note what the property does *not* say: siblings are in no particular order, and the array is not sorted.

## Sift-up and sift-down

**Insert** (push): append the new item at the end, which keeps the shape complete, then **sift up**: while it is smaller than its parent, swap them. Each swap moves up one level, and a complete tree with n nodes has height ⌊log2 n⌋, so push is O(log n) in the worst case.

**Remove the minimum** (pop): take the root, move the last item into its place, then **sift down**: while it is larger than its smaller child, swap with that child. Also O(log n).

Peeking at the minimum is O(1). Searching for an arbitrary value is still O(n), because the heap property gives no left-or-right guidance.

## Heapify in O(n)

To build a heap from n items you could push them one by one in O(n log n). The bottom-up **heapify** is faster: call sift-down on every non-leaf, from the last one (index n//2 − 1) back to the root.

Why is that O(n)? About half the nodes are leaves and need no work. A quarter sit one level above and sift down at most 1 level, an eighth at most 2 levels, and so on. The total is at most

\`\`\`text
n/4 * 1  +  n/8 * 2  +  n/16 * 3  +  ...
     =  n * (1/4 + 2/8 + 3/16 + ...)
    <=  n * 1
\`\`\`

The series sums to 1, so heapify does fewer than n swaps. The trick is that most nodes are near the bottom, where sift-down is short. Pushing one at a time is slower because most nodes would sift *up* through a tall path.

:::warning Misconception: "a heap is a sorted array"
Only the root is guaranteed to be the minimum. In [1, 4, 2, 9, 8, 7], 4 comes before 2. To get sorted output you must pop repeatedly. That is **heapsort**: heapify in O(n), then n pops at O(log n) each, so O(n log n) worst case with O(1) extra space. It is not stable.
:::

## Worked example

Heapify [9, 4, 7, 1, 8, 2] into a min-heap. There are 6 items, so the last non-leaf is index 6 // 2 − 1 = 2.

\`\`\`python
heap = [9, 4, 7, 1, 8, 2]

def sift_down(heap, i):
    n = len(heap)
    while True:
        smallest = i
        for child in (2 * i + 1, 2 * i + 2):
            if child < n and heap[child] < heap[smallest]:
                smallest = child
        if smallest == i:
            return
        heap[i], heap[smallest] = heap[smallest], heap[i]
        i = smallest

for i in range(len(heap) // 2 - 1, -1, -1):
    sift_down(heap, i)
    print("after sift_down at", i, heap)
\`\`\`

\`\`\`output
after sift_down at 2 [9, 4, 2, 1, 8, 7]
after sift_down at 1 [9, 1, 2, 4, 8, 7]
after sift_down at 0 [1, 4, 2, 9, 8, 7]
\`\`\`

1. Index 2 holds 7; its only child (index 5) holds 2. Swap: 2 moves up.
2. Index 1 holds 4; children 1 and 8. Swap with 1.
3. Index 0 holds 9; children 1 and 2. Swap with 1, then 9 at index 1 has children 4 and 8, so swap with 4. Done: three levels fixed with four swaps.

To check the O(n) claim, the same heapify on descending lists of size 1023 and 65,535 makes 1013 and 65,519 swaps: both below n, while n log2 n would be about 10,229 and 1,048,559.

## Python's heapq

\`heapq\` implements a binary **min-heap** on a plain list. Store tuples to attach priorities; ties are broken by comparing the next tuple field.

\`\`\`python
import heapq

tasks = [(3, "write report"), (1, "fix outage"), (2, "review PR"), (1, "call client")]
heapq.heapify(tasks)
print(tasks[0])
heapq.heappush(tasks, (0, "security patch"))
order = [heapq.heappop(tasks)[1] for _ in range(len(tasks))]
print(order)
print(heapq.nsmallest(3, [42, 7, 19, 3, 88, 7, 51]))
\`\`\`

\`\`\`output
(1, 'call client')
['security patch', 'call client', 'fix outage', 'review PR', 'write report']
[3, 7, 7]
\`\`\`

The two priority-1 tasks came out alphabetically because the strings broke the tie. If the second field cannot be compared, or you want first-in-first-out among equals, insert a running counter as the middle field, as the heapq documentation recommends. For a max-heap, push negated numeric priorities, or use \`heappush_max\` and \`heappop_max\` in Python 3.14 or later.

## Cost and trade-offs

| Operation | Binary heap | Sorted list |
|---|---|---|
| peek minimum | O(1) | O(1) |
| push | O(log n) | O(n) |
| pop minimum | O(log n) | O(1) from the end |
| build from n items | O(n) | O(n log n) |

The heap wins when inserts and removals interleave. A sorted list wins if you build once and then read everything in order. The array layout is also cache-friendly, which is one reason binary heaps beat pointer-based alternatives in practice. Go's \`container/heap\` and Java's \`PriorityQueue\` use the same array-based binary heap.`,
          exercise: {
            type: "code",
            language: "javascript",
            title: "Pop the minimum from a heap",
            prompt: `\`heap\` is an array that already satisfies the **min-heap** property. Write \`heapPop(heap)\` that removes and returns the smallest value, leaving \`heap\` a valid min-heap. Return \`undefined\` for an empty array.

Steps: save \`heap[0]\`, move the last element to index 0, then sift it down by swapping with its **smaller** child while that child is smaller. The starter forgets to sift down.`,
            starter: `function heapPop(heap) {
  if (heap.length === 0) return undefined;
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) heap[0] = last;
  return top;
}
`,
            solution: `function heapPop(heap) {
  if (heap.length === 0) return undefined;
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  heap[0] = last;
  let i = 0;
  const n = heap.length;
  while (true) {
    let smallest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < n && heap[left] < heap[smallest]) smallest = left;
    if (right < n && heap[right] < heap[smallest]) smallest = right;
    if (smallest === i) break;
    const tmp = heap[i];
    heap[i] = heap[smallest];
    heap[smallest] = tmp;
    i = smallest;
  }
  return top;
}
`,
            tests: [
              { name: "empty heap returns undefined", check: "heapPop([]) === undefined" },
              { name: "single element", check: "(() => { const h = [5]; return heapPop(h) === 5 && h.length === 0; })()" },
              { name: "returns the minimum", check: "heapPop([1, 4, 2, 9, 8, 7]) === 1" },
              { name: "repeated pops come out sorted", check: "(() => { const h = [1, 4, 2, 9, 8, 7]; const out = []; while (h.length) out.push(heapPop(h)); return out.join(',') === '1,2,4,7,8,9'; })()" },
              { name: "handles duplicate values", check: "(() => { const h = [2, 2, 3, 5, 2]; const out = []; while (h.length) out.push(heapPop(h)); return out.join(',') === '2,2,2,3,5'; })()" },
              { name: "a deeper heap stays valid after every pop", check: "(() => { const h = [1, 2, 9, 3, 4, 10, 11, 5, 6, 7]; const out = []; while (h.length) { out.push(heapPop(h)); for (let i = 1; i < h.length; i++) if (h[(i - 1) >> 1] > h[i]) return false; } return out.join(',') === '1,2,3,4,5,6,7,9,10,11'; })()" },
              { name: "follows the steps instead of sorting the array", check: "(() => { const h = [1, 4, 2, 9, 8, 7]; heapPop(h); return h.join(',') === '2,4,7,9,8'; })()" },
            ],
            hints: [
              "After moving the last element to the root, compare it with children at 2i + 1 and 2i + 2.",
              "Pick the smaller child; swap only if that child is smaller than the current value, then continue from the child's index.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does bottom-up heapify run in O(n) rather than O(n log n)?",
              options: [
                "It skips sift-down on nodes that are already in heap order",
                "Most nodes sit low, where sift-down paths are short",
                "Each sift-down costs O(1) because the tree is complete",
                "It only needs to sort the first half of the array",
              ],
              answer: 1,
              feedback: [
                "Skipping some nodes is not enough on its own; the bound must hold for the worst input, such as a descending list.",
                "Correct: half the nodes are leaves and a quarter move at most one level, so the total is bounded by a series summing to n.",
                "A sift-down from the root can take log n swaps; only the total across all nodes is linear.",
                "Heapify does not sort; it only establishes the heap property.",
              ],
              explain: "The sum n/4·1 + n/8·2 + n/16·3 + ... is at most n, because the many low nodes have short paths and only a few high nodes have long ones.",
            },
            {
              type: "fill",
              prompt: "In an array-based binary heap, the parent of the node at index 11 is at index ____.",
              accept: ["5"],
              explain: "With the root at index 0, parent = (i − 1) // 2 = 10 // 2 = 5. Its children are 2·5 + 1 = 11 and 12.",
            },
          ],
          takeaways: [
            "A binary heap is a complete tree stored in an array: children at 2i + 1 and 2i + 2.",
            "Push and pop are O(log n) worst case; peek is O(1); bottom-up heapify is O(n).",
            "heapq is a min-heap on a list; use tuples with a counter for ties, and negated numbers (or the _max functions from Python 3.14) for a max-heap.",
          ],
        },
        {
          id: "balanced-search-trees",
          title: "Self-balancing search trees: AVL and red-black",
          objectives: [
            "Perform left, right and double rotations on a binary search tree",
            "Rebalance an AVL tree after insertion using balance factors",
            "Explain why bounded height gives O(log n) search, insert and delete, and outline red-black rules",
          ],
          keyTerms: [
            { term: "Balance factor", definition: "Height of a node's left subtree minus the height of its right subtree." },
            { term: "AVL tree", definition: "A binary search tree in which every node's balance factor is -1, 0 or 1." },
            { term: "Rotation", definition: "An O(1) pointer change that lifts one child above its parent while keeping keys in order." },
            { term: "Red-black tree", definition: "A binary search tree with coloured nodes whose rules keep every root-to-leaf path within a factor of two of the shortest." },
          ],
          body: `A [binary search tree](#/course/algorithms-data-structures) gives O(h) search, where h is its height. If you insert keys in sorted order, every new key goes to the right and the tree becomes a linked list with h = n. A **self-balancing** tree repairs itself after each change so that h stays O(log n) whatever the insertion order.

## Rotations: the basic repair

A **rotation** lifts a child above its parent. A right rotation at y looks like this, where A, B and C are subtrees:

\`\`\`text
        y                       x
       / \\     rotate right    / \\
      x   C    ----------->   A   y
     / \\                         / \\
    A   B                       B   C

in-order before:  A x B y C      in-order after:  A x B y C
\`\`\`

Only three pointers change, so a rotation is O(1). The in-order sequence is unchanged, so the tree is still a valid BST. But the heights change: A moves up one level and C moves down one. A left rotation is the mirror image.

## AVL trees

An **AVL tree** (named after Adelson-Velsky and Landis) stores each node's height and requires every node's **balance factor**, height(left) − height(right), to be −1, 0 or 1.

After a normal BST insert, walk back up the path to the root, updating heights. At the first node whose balance factor becomes +2 or −2, fix it with one of four cases:

| Case | Where the new key went | Fix |
|---|---|---|
| left-left | left child's left subtree | rotate right at the node |
| right-right | right child's right subtree | rotate left at the node |
| left-right | left child's right subtree | rotate left at the child, then right at the node |
| right-left | right child's left subtree | rotate right at the child, then left at the node |

After an insertion, one single or double rotation restores balance for the whole tree, because the repaired subtree returns to its old height. Deletion may need a rotation at each level, which is still O(log n).

## Why balance gives O(log n)

Let N(h) be the fewest nodes an AVL tree of height h can have. The sparsest tree has one subtree of height h − 1 and one of height h − 2, so N(h) = N(h − 1) + N(h − 2) + 1. That grows like the Fibonacci numbers, exponentially in h. Turned around, the height of an AVL tree with n nodes is at most about 1.44 log2 n. So search, insert and delete are all O(log n) in the **worst case**, not just on average.

:::warning Misconception: "balanced means every level is full"
Balanced trees are not perfect trees. An AVL tree allows one subtree to be taller by one at *every* node, so the overall height can be up to about 44% more than log2 n. That slack is what makes repairs cheap. Demanding perfect balance would force O(n) rebuilding work after some insertions.
:::

## Red-black trees in outline

A **red-black tree** colours each node red or black and keeps these rules:

1. The root is black, and the empty leaves (null children) count as black.
2. A red node never has a red child.
3. Every path from a node down to an empty leaf passes through the same number of black nodes.

Rules 2 and 3 mean the longest path (alternating red and black) is at most twice the shortest (all black), so the height is at most 2 log2(n + 1). Insert and delete fix violations with recolouring and at most a few rotations. Red-black trees are a little less strictly balanced than AVL trees, so lookups may visit slightly more nodes, but updates do fewer rotations. Java's \`TreeMap\` is documented as a red-black tree, and the Linux kernel ships a red-black tree library used by many subsystems.

## Worked example

Insert 30, 10, 20 into an empty AVL tree.

\`\`\`text
insert 30, 10:      30 (bf +1)
                   /
                 10

insert 20:          30 (bf +2)        20 went into the left child's
                   /                  RIGHT subtree: left-right case
                 10 (bf -1)
                   \\
                    20

rotate left at 10:  30               rotate right at 30:      20
                   /                                         /  \\
                 20                                        10    30
                /
              10
\`\`\`

The result has height 2 instead of 3, and the in-order sequence 10, 20, 30 is preserved at every step.

Now measure the payoff. The program inserts 1, 2, ..., n in sorted order, which is the worst case for a plain BST.

\`\`\`python
class Node:
    def __init__(self, key):
        self.key, self.left, self.right, self.height = key, None, None, 1

def h(node):
    return node.height if node else 0

def update(node):
    node.height = 1 + max(h(node.left), h(node.right))

def rotate_right(y):
    x = y.left
    y.left, x.right = x.right, y
    update(y)
    update(x)
    return x

def rotate_left(x):
    y = x.right
    x.right, y.left = y.left, x
    update(x)
    update(y)
    return y

def insert(node, key):
    if node is None:
        return Node(key)
    if key < node.key:
        node.left = insert(node.left, key)
    else:
        node.right = insert(node.right, key)
    update(node)
    balance = h(node.left) - h(node.right)
    if balance > 1:
        if key >= node.left.key:
            node.left = rotate_left(node.left)
        return rotate_right(node)
    if balance < -1:
        if key < node.right.key:
            node.right = rotate_right(node.right)
        return rotate_left(node)
    return node

for n in [7, 1000, 100000]:
    root = None
    for k in range(1, n + 1):
        root = insert(root, k)
    print(n, "AVL height", h(root), "plain BST height", n)
\`\`\`

\`\`\`output
7 AVL height 3 plain BST height 7
1000 AVL height 10 plain BST height 1000
100000 AVL height 17 plain BST height 100000
\`\`\`

For 100,000 sorted keys the AVL tree has height 17, the minimum possible, since 2^17 = 131,072. A plain BST would need up to 100,000 comparisons for one lookup; the AVL tree needs at most 17.

## Cost and trade-offs

Each node stores an extra height (or colour bit), and every update pays O(log n) bookkeeping on the way back up. In exchange, worst-case search drops from O(n) to O(log n). If you only need lookups by exact key, a hash table is usually faster on average. Balanced trees earn their place when you also need ordered operations: the next larger key or the minimum in O(log n), or all k keys in a range in O(log n + k).`,
          exercise: {
            type: "code",
            language: "python",
            title: "Is this tree a valid AVL tree?",
            prompt: `A tree is \`None\` (empty) or a tuple \`(key, left, right)\`. Write \`is_avl(tree)\` that returns \`True\` only if:

1. it is a valid binary search tree with **distinct** keys: every key in a left subtree is smaller than the node, every key in a right subtree is larger (check the whole subtree, not just the child), and
2. every node's balance factor (left height − right height) is −1, 0 or 1. The empty tree has height 0.

The starter checks only the immediate children, which misses deeper problems.`,
            starter: `def is_avl(tree):
    if tree is None:
        return True
    key, left, right = tree
    if left is not None and left[0] >= key:
        return False
    if right is not None and right[0] <= key:
        return False
    return is_avl(left) and is_avl(right)
`,
            solution: `def is_avl(tree):
    def check(node, low, high):
        # returns height, or -1 if the subtree is invalid
        if node is None:
            return 0
        key, left, right = node
        if (low is not None and key <= low) or (high is not None and key >= high):
            return -1
        hl = check(left, low, key)
        hr = check(right, key, high)
        if hl < 0 or hr < 0 or abs(hl - hr) > 1:
            return -1
        return 1 + max(hl, hr)

    return check(tree, None, None) >= 0
`,
            tests: [
              { name: "empty tree is valid", check: "is_avl(None) is True" },
              { name: "single node is valid", check: "is_avl((5, None, None)) is True" },
              { name: "balanced tree from the worked example", check: "is_avl((20, (10, None, None), (30, None, None))) is True" },
              { name: "a three-node chain is unbalanced", check: "is_avl((10, None, (20, None, (30, None, None)))) is False" },
              { name: "detects a BST violation deeper than one level", check: "is_avl((20, (10, None, (25, None, None)), (30, None, None))) is False" },
              { name: "rejects duplicate keys", check: "is_avl((10, (10, None, None), None)) is False" },
              { name: "a small key deep in the right subtree is invalid", check: "is_avl((10, (5, None, None), (20, (7, None, None), None))) is False" },
              { name: "balanced at the root but not at every node", check: "is_avl((10, (5, (3, (1, None, None), None), None), (15, (12, None, None), (20, None, (25, None, None))))) is False" },
              { name: "balance factors of 1 and -1 are allowed", check: "is_avl((10, (5, (3, None, None), None), (20, (15, None, None), (30, None, (40, None, None))))) is True" },
            ],
            hints: [
              "Pass the allowed range (low, high) down the recursion so that deep nodes are checked against every ancestor.",
              "Return the subtree height from the helper, and a special value such as -1 when the subtree is invalid.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "In an AVL tree, node 50 has a left child 30. You insert 40, which becomes the right child of 30. Node 50's balance factor is now +2.",
              prompt: "Which repair restores balance?",
              options: [
                "Rotate right at 50 once, as in the left-left case",
                "Rotate left at 30, then rotate right at 50",
                "Rotate left at 50 to move weight to the right",
                "Recolour 30 and 50 as in a red-black tree",
              ],
              answer: 1,
              feedback: [
                "A single right rotation fixes the left-left case; here the key went into the left child's right subtree, so the tree would stay unbalanced.",
                "Correct: this is the left-right case, which needs a double rotation and puts 40 at the top.",
                "50 has no right child here, so it cannot be rotated left; the weight has to move from left to right.",
                "Recolouring is a red-black tree operation; AVL trees fix imbalance with rotations.",
              ],
              explain: "The new key is in the left child's right subtree (left-right case): rotate left at 30, then right at 50, giving 40 with children 30 and 50.",
            },
            {
              type: "single",
              prompt: "What is the worst-case height bound for a red-black tree with n keys?",
              options: [
                "At most log2 n",
                "At most n / 2",
                "At most 2 log2(n + 1)",
                "Unbounded, since only the average is logarithmic",
              ],
              answer: 2,
              feedback: [
                "Only a perfectly balanced tree achieves that; red-black trees allow more slack.",
                "That would be linear height, which the colour rules prevent.",
                "Correct: no red node has a red child and all paths share the black count, so the longest path is at most twice the shortest.",
                "The bound is worst case: it holds after every operation, not just on average.",
              ],
              explain: "Rules 2 and 3 force the longest root-to-leaf path to be at most twice the shortest, giving height ≤ 2 log2(n + 1).",
            },
          ],
          takeaways: [
            "Rotations are O(1), keep the in-order sequence, and change subtree heights.",
            "AVL trees keep balance factors in {−1, 0, 1}, so height ≤ about 1.44 log2 n and every operation is O(log n) worst case.",
            "Red-black trees allow height up to 2 log2(n + 1) but rebalance with fewer rotations.",
          ],
        },
        {
          id: "b-trees",
          title: "B-trees and designing for disks and caches",
          objectives: [
            "Explain why node fan-out matters when memory is read in pages",
            "Trace an insertion into a B-tree, including splitting a full node",
            "Estimate B-tree height from page size, entry size and number of keys",
          ],
          keyTerms: [
            { term: "Page", definition: "The fixed-size block (often a few kilobytes) that storage and databases read and write as a unit." },
            { term: "Fan-out", definition: "The number of children per node; in a B-tree, typically hundreds." },
            { term: "Node split", definition: "Dividing a full B-tree node in two and moving its median key up to the parent." },
            { term: "B+ tree", definition: "A B-tree variant that keeps all records in the leaves and links the leaves for fast range scans." },
          ],
          body: `Big-O counts operations as if every memory access cost the same. Real hardware disagrees. Reading one byte from an SSD costs about as much as reading the whole page around it, and even in RAM, a cache miss costs far more than the arithmetic around it. When the cost is "how many pages did you touch", a binary tree is wasteful: each node holds one key, but you pay for a whole page to read it.

## The idea: many keys per node

A **B-tree** makes each node fill one page. A node holds up to m − 1 sorted keys and up to m children, where m, the **fan-out**, is in the hundreds. Searching reads a node (one page), finds the right gap among its keys with binary search in memory, and follows one child pointer.

\`\`\`text
                      [ 40 | 80 ]
              /            |             \\
   [ 10 | 20 | 30 ]   [ 50 | 60 ]   [ 90 | 95 | 99 ]

search 60: read root (60 is between 40 and 80) -> middle child -> found
pages read: 2
\`\`\`

The rules keep it balanced:

1. All leaves are at the same depth.
2. Every node except the root is at least half full.
3. A node with k keys has k + 1 children, and the keys separate the children's ranges.

With fan-out m and at least m/2 children per internal node, the height is O(log_m n). Search touches O(log_m n) pages and spends O(log m) CPU time per page on binary search, so O(log n) comparisons overall but far fewer page reads.

## Insertion and splitting

Insert into the correct leaf. If the leaf has room, done. If it is full, **split** it: the median key moves up into the parent and the leaf becomes two half-full leaves. If the parent overflows, it splits too. If the root splits, a new root appears and the tree grows one level, *at the top*. That is how every leaf stays at the same depth.

\`\`\`text
max 3 keys per node; insert 25 into the full leaf [10 20 30]

before:        [ 40 ]                after:       [ 20 | 40 ]
              /      \\                          /     |      \\
      [10 20 30]   [50 60]               [10]  [25 30]   [50 60]

the leaf would hold 10 20 25 30: split around 20, which moves up
\`\`\`

## Worked example

How tall is a B-tree index over one billion keys? Suppose 8 KiB pages (8192 bytes, PostgreSQL's default block size) and 16 bytes per entry: an 8-byte key and an 8-byte child pointer.

1. Fan-out = 8192 / 16 = 512 children per node.
2. Each level multiplies the reachable keys by 512: 512, 262,144, about 134 million, about 69 billion.
3. So 4 levels cover a billion keys. A binary tree would need about 30.

\`\`\`python
def levels(n_keys, fanout):
    """Levels needed so that fanout**levels >= n_keys + 1 (full tree)."""
    level, reach = 0, 1
    while reach < n_keys + 1:
        reach *= fanout
        level += 1
    return level

page = 8192
entry = 16
fanout = page // entry
print("fanout", fanout)
for n in [10**6, 10**9, 10**12]:
    print(n, "binary:", levels(n, 2), "B-tree:", levels(n, fanout), "half-full B-tree:", levels(n, fanout // 2))
\`\`\`

\`\`\`output
fanout 512
1000000 binary: 20 B-tree: 3 half-full B-tree: 3
1000000000 binary: 30 B-tree: 4 half-full B-tree: 4
1000000000000 binary: 40 B-tree: 5 half-full B-tree: 5
\`\`\`

Even when nodes are only half full (fan-out 256), a billion keys need just 4 levels. In practice the root and the next level are almost always cached in memory, so a lookup often costs only one or two real page reads. That is the whole reason databases index with B-trees.

## B-trees in real systems

PostgreSQL creates a B-tree index by default when you run \`CREATE INDEX\` without naming a type. SQLite stores every table and every index in its database file as a B-tree. Both use variants of the basic design. The most common variant is the **B+ tree**: internal nodes hold only separator keys, all records live in the leaves, and the leaves are linked in key order. A range query such as \`WHERE price BETWEEN 10 AND 20\` finds the first leaf, then walks sideways along the links without going back up the tree. File systems such as NTFS, Btrfs and XFS also use B-tree variants for their metadata.

:::warning Misconception: "a B-tree is a binary tree"
The B does not stand for binary. A B-tree node has many children, and that is its entire point. A binary search tree over a billion keys is about 30 levels deep, and each level could be a separate page read. A B-tree with fan-out in the hundreds is 3 to 5 levels deep.
:::

## Cost and trade-offs

| Structure | Height for 10^9 keys | Page reads per lookup | Range scan |
|---|---|---|---|
| balanced binary tree | about 30 | up to 30 | in-order walk |
| B-tree, fan-out 512 | 4 | up to 4 | leaf walk in B+ tree |
| hash index | n/a | about 1 | not supported |

Large nodes make each node read and each insert into a node more expensive in CPU, since keys shift within the page. Splits occasionally cost extra writes. Hash indexes can beat B-trees for exact-match lookups, but they cannot answer range or ordering queries. The same reasoning applies in memory: cache-friendly B-tree layouts often beat binary trees in RAM too, because a cache line holds several keys.`,
          exercise: {
            type: "predict",
            title: "Fan-out and height",
            language: "python",
            code: `def levels(n_keys, fanout):
    level, reach = 0, 1
    while reach < n_keys + 1:
        reach *= fanout
        level += 1
    return level

for f in [4, 100, 1000]:
    print(f, levels(10**6, f))`,
            prompt: "Predict the exact output: how many levels does a full tree with fan-out 4, 100 and 1000 need to hold one million keys?",
            accept: ["4 10\n100 4\n1000 3"],
            explain: "4^10 = 1,048,576 ≥ 1,000,001 but 4^9 = 262,144 is too small, so 10. 100^3 = 10^6 is one short of 10^6 + 1, so 100 needs 4 levels. 1000^2 = 10^6 is also one short, so 1000 needs 3.",
          },
          check: [
            {
              type: "single",
              prompt: "Why do databases prefer B-trees over balanced binary search trees for on-disk indexes?",
              options: [
                "B-trees need fewer key comparisons per lookup than binary trees",
                "B-trees are easier to keep balanced when they live in memory",
                "High fan-out means far fewer page reads per lookup",
                "B-trees do not need their keys to be kept in sorted order",
              ],
              answer: 2,
              feedback: [
                "The comparison count is still about log2 n, because each node is binary-searched; the saving is in page reads.",
                "Balance is not the issue; AVL and red-black trees are also balanced.",
                "Correct: with hundreds of keys per page, a billion keys fit in about 4 levels instead of 30.",
                "B-tree keys are kept sorted within and across nodes; that is what makes range scans possible.",
              ],
              explain: "The cost that matters on disk is pages touched. Fan-out m gives height log_m n, which is tiny compared with log2 n.",
            },
            {
              type: "scenario",
              scenario: "A query asks for every order with a total between 100 and 200. The table has a B+ tree index on the total column.",
              prompt: "How does the index answer this efficiently?",
              options: [
                "It hashes 100 and 200, then reads every bucket between the two hashes",
                "Descend to the first leaf ≥ 100, then follow leaf links past 200",
                "It reads every leaf page in the index and filters the totals one by one",
                "It runs a separate tree search for every integer from 100 up to 200",
              ],
              answer: 1,
              feedback: [
                "Hashing scatters nearby keys, so a hash index cannot answer range queries.",
                "Correct: one O(log n) descent, then a sequential walk along linked leaves that touches only matching entries.",
                "That would be a full scan and would ignore the index's ordering.",
                "Repeated searches would work only for integer keys and waste many page reads.",
              ],
              explain: "B+ tree leaves are linked in key order, so a range query is one descent plus a sideways walk proportional to the number of results.",
            },
          ],
          takeaways: [
            "B-tree nodes fill a page and have fan-out in the hundreds, so height is O(log_m n): about 4 levels for a billion keys.",
            "Inserts split full nodes and push the median up; the tree grows at the root, so all leaves stay at the same depth.",
            "PostgreSQL's default index and SQLite's tables and indexes are B-tree variants; B+ trees link leaves for range scans.",
          ],
        },
        {
          id: "union-find",
          title: "Disjoint sets: union-find",
          objectives: [
            "Represent disjoint sets as a forest of parent pointers",
            "Implement find with path compression and union by rank",
            "State the inverse-Ackermann amortised bound and its conditions",
          ],
          keyTerms: [
            { term: "Disjoint sets", definition: "A partition of items into groups where every item belongs to exactly one group." },
            { term: "Representative", definition: "The root of a set's tree, used as that set's name." },
            { term: "Path compression", definition: "Making every node visited by find point directly at the root." },
            { term: "Union by rank", definition: "Attaching the root with smaller rank (an upper bound on tree height) under the larger one." },
            { term: "Inverse Ackermann function", definition: "α(n), a function that grows so slowly that it is at most 4 for any n that could arise in practice." },
          ],
          body: `Suppose cables are laid between computers one at a time, and after each cable someone asks: "can A reach B yet?" Running BFS after every cable costs O(V + E) per question. A **union-find** structure (also called a disjoint-set forest) answers it in effectively constant amortised time. It supports two operations:

- **find(x)**: return the representative (name) of the set containing x.
- **union(x, y)**: merge the sets containing x and y.

Two items are connected exactly when find returns the same representative for both.

## The forest representation

Each set is a tree. Every item stores a parent pointer; a root points to itself and acts as the representative. Union links one root under the other.

\`\`\`text
items 0..5 after union(0,1), union(2,3), union(1,3), union(4,5):

        0               4
       / \\              |
      1   2             5
          |
          3

parent = [0, 0, 0, 2, 4, 4]      find(3): 3 -> 2 -> 0
\`\`\`

With no care, unions can build a long chain, and find becomes O(n). Two independent fixes stop that.

## Union by rank

Give every root a **rank**, an upper bound on its tree's height, starting at 0. When linking two roots, put the lower-rank root under the higher-rank one. Only when ranks are equal does the new root's rank grow by 1. A rank-r root therefore has at least 2^r nodes, so ranks, and heights, never exceed log2 n. With union by rank alone, find is O(log n) in the worst case.

## Path compression

During find(x), once you know the root, make every node on the path point straight at it. The next find from any of those nodes takes one step. Path compression alone gives logarithmic amortised cost.

## Both together

Robert Tarjan proved that with both union by rank and path compression, any sequence of m operations on n items takes O(m α(n)) time, where α is the **inverse Ackermann function**. So the amortised cost per operation is O(α(n)). α(n) grows so slowly that it is at most 4 for any n you could store in a computer, so in practice each operation is constant time. It is not literally O(1): Fredman and Saks later proved that Ω(α(n)) amortised time per operation is necessary in a standard model of computation.

:::warning Misconception: "path compression makes every find O(1)"
A single find can still walk a long path, for example the first find after a series of unions. The guarantee is amortised: the long walk flattens the path, which pays for many cheap finds later. And the near-constant bound needs both techniques; either one alone gives logarithmic bounds.
:::

## Worked example

Run the four unions from the diagram with both optimisations and watch the arrays.

\`\`\`python
class DisjointSet:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:
            self.parent[x], x = root, self.parent[x]
        return root

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True

ds = DisjointSet(6)
for a, b in [(0, 1), (2, 3), (1, 3), (4, 5)]:
    ds.union(a, b)
    print("union", a, b, "parent", ds.parent, "rank", ds.rank)
print(ds.find(3) == ds.find(0), ds.find(4) == ds.find(0))
print("parent after finds", ds.parent)
\`\`\`

\`\`\`output
union 0 1 parent [0, 0, 2, 3, 4, 5] rank [1, 0, 0, 0, 0, 0]
union 2 3 parent [0, 0, 2, 2, 4, 5] rank [1, 0, 1, 0, 0, 0]
union 1 3 parent [0, 0, 0, 2, 4, 5] rank [2, 0, 1, 0, 0, 0]
union 4 5 parent [0, 0, 0, 2, 4, 4] rank [2, 0, 1, 0, 1, 0]
True False
parent after finds [0, 0, 0, 0, 4, 4]
\`\`\`

1. union(0, 1): both ranks 0, so 1 goes under 0 and rank[0] becomes 1.
2. union(2, 3): same pattern, with 2 as the root.
3. union(1, 3): find(1) = 0 and find(3) = 2. Both ranks are 1, so root 2 goes under 0 and rank[0] becomes 2.
4. find(3) walks 3 → 2 → 0, then compresses: parent[3] becomes 0. The last line shows 3 now points directly at the root.

How much does this matter? In a test that links 2000 items into a chain and then does 2000 random finds, naive unions (no rank, no compression) follow about 2 million parent links in total. With union by rank and path compression the same operations follow only a few thousand.

## Variants you will meet

- **Union by size** stores the number of items in each tree and attaches the smaller tree under the larger. It gives the same O(log n) height bound as union by rank, and the sizes are often useful in their own right, for example to report the largest group.
- **Path halving** makes every other node on the find path point to its grandparent in a single pass, without a second loop. It keeps the same O(m α(n)) bound when combined with union by rank or size, and it is the version used in the MST lesson later in this course.

After path compression a rank is no longer the exact height of its tree. It stays an upper bound, which is all the analysis needs, so you never update ranks during find.

## Cost and trade-offs

The structure needs two integer arrays, O(n) space. Its weakness is that it only merges: it cannot split a set or delete an edge cheaply. If connections can be removed, you need heavier dynamic-connectivity structures. Union-find is the engine of Kruskal's minimum spanning tree algorithm (module 5), of connected-component labelling in image processing, and of cycle detection when edges arrive one at a time: an edge whose endpoints already share a root closes a cycle.`,
          exercise: {
            type: "code",
            language: "python",
            title: "Count connected groups as links arrive",
            prompt: `Write \`count_groups(n, links)\` where items are 0..n−1 and \`links\` is a list of pairs \`(a, b)\`. Return a list with the number of separate groups **after each link** is applied.

Use union-find with path compression and union by rank (or size). A link inside an existing group does not change the count. With no links, return an empty list. The last test uses 20,000 items in a chain, so plain parent links with neither improvement will run out of time. The starter decrements the count for every link, even redundant ones.`,
            starter: `def count_groups(n, links):
    groups = n
    result = []
    for a, b in links:
        groups -= 1
        result.append(groups)
    return result
`,
            solution: `def count_groups(n, links):
    parent = list(range(n))
    rank = [0] * n

    def find(x):
        root = x
        while parent[root] != root:
            root = parent[root]
        while parent[x] != root:
            parent[x], x = root, parent[x]
        return root

    groups = n
    result = []
    for a, b in links:
        ra, rb = find(a), find(b)
        if ra != rb:
            if rank[ra] < rank[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            if rank[ra] == rank[rb]:
                rank[ra] += 1
            groups -= 1
        result.append(groups)
    return result
`,
            tests: [
              { name: "no links gives an empty list", check: "count_groups(4, []) == []" },
              { name: "single item linked to itself", check: "count_groups(1, [(0, 0)]) == [1]" },
              { name: "redundant link does not merge", check: "count_groups(3, [(0, 1), (1, 0), (1, 2)]) == [2, 2, 1]" },
              { name: "two separate components stay separate", check: "count_groups(6, [(0, 1), (2, 3), (1, 3), (4, 5)]) == [5, 4, 3, 2]" },
              { name: "a cycle-closing edge is ignored", check: "count_groups(4, [(0, 1), (1, 2), (2, 0), (2, 3)]) == [3, 2, 2, 1]" },
              { name: "a long chain is correct", check: "count_groups(5000, [(i, i + 1) for i in range(4999)])[-1] == 1" },
              { name: "stays fast on 20,000 linked items", check: "all(count_groups(20000, chain + [(0, 19999), (19999, 0)] * 10000)[-1] == 1 for chain in ([(i, i + 1) for i in range(19999)], [(i + 1, i) for i in range(19999)]))" },
            ],
            hints: [
              "Keep parent and rank lists, and a find function that compresses the path.",
              "Only decrement the count when the two roots differ.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "With both union by rank and path compression, what is the cost of m operations on n items?",
              options: ["O(m log n) worst case", "O(m α(n)) total", "O(m) exactly", "O(m + n log n)"],
              answer: 1,
              feedback: [
                "That is the bound with union by rank alone; adding path compression improves it.",
                "Correct: Tarjan's bound, which makes the amortised cost per operation O(α(n)).",
                "α(n) is at most 4 in practice, but a lower bound shows it cannot be removed entirely in general.",
                "This is not the standard bound; the per-operation cost is near-constant, not logarithmic.",
              ],
              explain: "Tarjan proved O(m α(n)) for m operations with both techniques; α(n) ≤ 4 for all practical n.",
            },
            {
              type: "scenario",
              scenario: "A game map generator adds corridors between rooms one at a time and must never create a loop. It uses union-find over the rooms.",
              prompt: "How should it decide whether a new corridor from room u to room v would create a loop?",
              options: [
                "Check whether u and v already have a corridor between them",
                "Reject it if find(u) equals find(v)",
                "Reject it if rank[u] equals rank[v]",
                "Run union(u, v) and reject if the count of groups does not grow",
              ],
              answer: 1,
              feedback: [
                "A loop can form through other rooms even without a direct corridor between u and v.",
                "Correct: equal roots mean u and v are already connected, so another path between them closes a cycle.",
                "Rank only bounds tree height; it says nothing about connectivity.",
                "Union never increases the number of groups; it either merges two or leaves the count unchanged.",
              ],
              explain: "If u and v are already in the same set, a path joins them, and the new corridor would close a cycle.",
            },
          ],
          takeaways: [
            "Union-find stores each set as a tree of parent pointers; the root names the set.",
            "Union by rank bounds height by log2 n; path compression flattens paths during find.",
            "Together they give O(m α(n)) for m operations: near-constant amortised time, since α(n) ≤ 4 in practice.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "You need a structure that supports frequent inserts and frequent removal of the smallest item. Which gives O(log n) for both?",
            options: ["A sorted Python list", "A binary min-heap", "A hash set", "An unsorted list"],
            answer: 1,
            feedback: [
              "Removing the smallest from a sorted list can be cheap, but inserting into the middle costs O(n) shifts.",
              "Correct: push and pop are O(log n) worst case.",
              "Hash sets have no notion of order, so finding the minimum takes O(n).",
              "Insert is O(1), but finding the minimum is O(n).",
            ],
            explain: "A binary heap does both in O(log n) because each operation follows one root-to-leaf path in a complete tree.",
          },
          {
            type: "debug",
            prompt: "This sift-down for a min-heap sometimes leaves the heap invalid. Click the faulty line.",
            language: "python",
            code: "def sift_down(heap, i):\n    n = len(heap)\n    while 2 * i + 1 < n:\n        child = 2 * i + 1\n        if child + 1 < n and heap[child + 1] > heap[child]:\n            child += 1\n        if heap[i] <= heap[child]:\n            return\n        heap[i], heap[child] = heap[child], heap[i]\n        i = child",
            answerLine: 5,
            fix: "        if child + 1 < n and heap[child + 1] < heap[child]:",
            explain: "A min-heap must swap with the smaller child. Choosing the larger child can move a large value above a smaller sibling.",
          },
          {
            type: "multi",
            prompt: "Which statements about AVL and red-black trees are correct? Select all that apply.",
            options: [
              "A rotation changes subtree heights but keeps the in-order sequence of keys",
              "An AVL tree must keep every level full except the last one",
              "Both guarantee O(log n) search in the worst case",
              "A red-black tree can be taller than an AVL tree holding the same keys",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: that is why rotations are safe repairs.",
              "Balance factors of ±1 leave room for gaps higher up: an AVL tree of height 4 can have only 7 nodes, with a gap above its last level.",
              "Correct: AVL height is at most about 1.44 log2 n, red-black height at most 2 log2(n + 1).",
              "Correct: the red-black height bound is looser, 2 log2(n + 1) against about 1.44 log2 n.",
            ],
            explain: "Rotations preserve order; both trees have logarithmic worst-case height; neither requires perfect balance; AVL is the more strictly balanced of the two.",
          },
          {
            type: "fill",
            prompt: "A B-tree page holds 4096 bytes and each entry (key plus child pointer) takes 16 bytes. The fan-out is ____.",
            accept: ["256"],
            explain: "4096 / 16 = 256 children per node.",
          },
          {
            type: "scenario",
            scenario: "A team stores 50 million customer records on disk and needs both exact lookups by ID and queries like \"all IDs between X and Y\".",
            prompt: "Which index structure fits best?",
            options: [
              "A hash index, as hash lookups are O(1)",
              "A red-black tree with one key per disk page",
              "A B+ tree with leaves linked in key order",
              "An unsorted heap file scanned for every query",
            ],
            answer: 2,
            feedback: [
              "Hash indexes cannot answer range queries because hashing scatters neighbouring keys.",
              "One key per page means about 26 page reads per lookup instead of 3 or 4.",
              "Correct: high fan-out keeps lookups to a few page reads, and linked leaves make range scans sequential.",
              "A full scan reads every page for every query.",
            ],
            explain: "B+ trees give few page reads per lookup and efficient range scans, which is why databases use them as their default index.",
          },
          {
            type: "order",
            prompt: "Put the steps of union(a, b) with union by rank in order.",
            items: [
              "Find the root of a and the root of b",
              "If the roots are equal, stop: they are already in one set",
              "Attach the root with smaller rank under the root with larger rank",
              "If the ranks were equal, increase the new root's rank by one",
            ],
            explain: "Find both roots, return early if they match, link lower rank under higher, and bump the rank only on a tie.",
          },
        ],
      },
    },
    {
      id: "strings-and-range-queries",
      title: "Strings and range queries",
      summary: "Search by prefix with tries, answer range queries under updates with segment and Fenwick trees, and match patterns with KMP and Rabin-Karp.",
      lessons: [
        {
          id: "tries",
          title: "Tries and prefix search",
          objectives: [
            "Build a trie and trace insert, lookup and prefix enumeration",
            "State the cost of trie operations in terms of key length rather than the number of keys",
            "Compare the memory and query trade-offs of a trie and a hash set",
          ],
          keyTerms: [
            { term: "Trie", definition: "A tree in which each edge is labelled with a character and each path from the root spells a prefix." },
            { term: "End-of-word marker", definition: "A flag on a trie node saying that the path to it spells a complete stored word." },
            { term: "Prefix query", definition: "A request for every stored key that starts with a given string." },
            { term: "Radix tree", definition: "A compressed trie that merges chains of single-child nodes into one edge labelled with a string." },
          ],
          body: `Type "car" into a search box and suggestions appear: card, care, careful, cart. A hash set can tell you whether "car" is a stored word, but it has no idea which words *start* with "car". To answer that you would have to check every key. A **trie** (pronounced "try", from re*trie*val) is built for exactly this question.

## How a trie stores strings

Each node has a map from characters to child nodes. A word is stored as a path from the root, one character per edge, and the node at the end carries an **end-of-word** marker. Words that share a prefix share the start of their path.

\`\`\`text
words: car card care careful cart cat do dog

(root)
 +- c
 |  +- a
 |     +- r *
 |     |  +- d *
 |     |  +- e *
 |     |  |  +- f - u - l *
 |     |  +- t *
 |     +- t *
 +- d
    +- o *
       +- g *
                         * = end-of-word marker
\`\`\`

Notice that "car" ends at an internal node. Without the marker you could not tell that "car" is a word while "ca" is not.

## Operations and their cost

Let L be the length of the key and n the number of stored keys.

- **Insert**: walk down, creating missing children, then set the marker. O(L) dictionary steps.
- **Lookup**: walk down; fail if a child is missing; succeed only if the final node is marked. O(L).
- **Prefix query**: walk down the prefix in O(P), then collect every marked node in that subtree. The second part costs time proportional to the size of the subtree, which is at most the total length of the matching words, because every node in it lies on the path to one of them.

Insert and lookup do not depend on n, and a prefix query depends only on the prefix and the words that match. Looking up a 4-letter word costs 4 steps whether the trie holds ten words or ten million. A hash set lookup also costs O(L) on average, because hashing must read the whole key, so the trie does not beat a hash set for exact lookups. It wins on prefix queries, sorted iteration (visit children in order) and longest-prefix matching.

:::warning Misconception: "a trie always saves memory because prefixes are shared"
Sharing prefixes saves characters, but every node is an object with its own child map. In Python, each node's dict costs far more memory than the single character it represents. For a few thousand short words, a trie typically uses several times the memory of a set of strings. Tries save memory only with heavy prefix sharing and a compact node layout, such as arrays indexed by letter or a compressed **radix tree** that merges single-child chains into one edge.
:::

## Worked example

Build the trie above and run three prefix queries.

\`\`\`python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
        self.nodes = 1

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
                self.nodes += 1
            node = node.children[ch]
        node.is_word = True

    def with_prefix(self, prefix):
        node = self.root
        for ch in prefix:
            node = node.children.get(ch)
            if node is None:
                return []
        found = []
        stack = [(node, prefix)]
        while stack:
            node, text = stack.pop()
            if node.is_word:
                found.append(text)
            for ch in sorted(node.children, reverse=True):
                stack.append((node.children[ch], text + ch))
        return found

words = ["car", "card", "care", "careful", "cart", "cat", "dog", "do"]
trie = Trie()
for w in words:
    trie.insert(w)
print("nodes:", trie.nodes, "letters stored separately:", sum(len(w) for w in words))
print(trie.with_prefix("car"))
print(trie.with_prefix("do"))
print(trie.with_prefix("cow"))
\`\`\`

\`\`\`output
nodes: 14 letters stored separately: 30
['car', 'card', 'care', 'careful', 'cart']
['do', 'dog']
[]
\`\`\`

1. The 8 words contain 30 letters, but the trie has only 14 nodes (13 letters plus the root), because "car", "card", "care", "careful" and "cart" share "car".
2. \`with_prefix("car")\` walks c, a, r in three steps, then explores that subtree. Pushing children in reverse sorted order makes the stack pop them alphabetically, so results come out sorted.
3. "cow" fails at the second step because node c has no child o. The query costs 2 steps no matter how many words are stored.

## Deleting a word

Deletion is lookup followed by clean-up. Walk to the last node of the word; if it is missing or unmarked, the word was never stored. Otherwise clear its end-of-word marker. Then walk back up the path and remove any node that now has no children and no marker, stopping at the first node that is still needed, either because another word ends there or because it has another child. Deleting "careful" from the example removes the nodes for f, u and l but keeps "care". Deleting "car" only clears a marker, because "card", "care" and "cart" still pass through that node. Like insert, deletion costs O(L).

## Real systems

Routers forward a packet by finding the **longest** stored prefix that matches its destination address, and tries answer that directly by walking as deep as the address allows. The Linux kernel's IPv4 routing table uses a compressed trie (an LC-trie) for this lookup. Spell checkers and input-method editors use tries or their compressed cousins for completion.

## Cost and trade-offs

| Need | Hash set | Trie |
|---|---|---|
| exact lookup | O(L) average | O(L) worst case |
| all keys with prefix P | O(n · L) scan | O(P + size of answer subtree) |
| keys in sorted order | sort first, O(n log n) comparisons | walk in order |
| memory | one object per key | one node per distinct prefix, plus maps |

Choose a trie when prefix structure is part of the question. Choose a set when you only ever ask "is this exact key present?".`,
          exercise: {
            type: "code",
            language: "python",
            title: "Count words by prefix",
            prompt: `Implement a \`Trie\` class with:

- \`insert(word)\`: store a word. Inserting the same word twice stores it once.
- \`count_prefix(prefix)\`: return how many **distinct** stored words start with \`prefix\`. The empty prefix matches every word, and a word counts as a prefix of itself.

To make \`count_prefix\` O(len(prefix)), keep a counter on each node of how many distinct words pass through it, and only increase the counters when a word is genuinely new. One test checks that \`count_prefix\` never goes back to read the stored words. The starter counts words by scanning a list, and it double-counts duplicates.`,
            starter: `class Trie:
    def __init__(self):
        self.words = []

    def insert(self, word):
        self.words.append(word)

    def count_prefix(self, prefix):
        return sum(1 for w in self.words if w.startswith(prefix))
`,
            solution: `class Trie:
    def __init__(self):
        self.root = {"children": {}, "count": 0, "end": False}

    def _find(self, word):
        node = self.root
        for ch in word:
            node = node["children"].get(ch)
            if node is None:
                return None
        return node

    def insert(self, word):
        existing = self._find(word)
        if existing is not None and existing["end"]:
            return
        node = self.root
        node["count"] += 1
        for ch in word:
            if ch not in node["children"]:
                node["children"][ch] = {"children": {}, "count": 0, "end": False}
            node = node["children"][ch]
            node["count"] += 1
        node["end"] = True

    def count_prefix(self, prefix):
        node = self._find(prefix)
        return 0 if node is None else node["count"]
`,
            tests: [
              { name: "empty trie has no matches", check: "Trie().count_prefix('a') == 0 and Trie().count_prefix('') == 0" },
              { name: "counts words sharing a prefix", check: "(lambda t: ([t.insert(w) for w in ['car', 'card', 'care', 'cat', 'dog']], t.count_prefix('car'))[1])(Trie()) == 3" },
              { name: "duplicates are stored once", check: "(lambda t: ([t.insert(w) for w in ['car', 'car', 'cart']], t.count_prefix('car'))[1])(Trie()) == 2" },
              { name: "empty prefix counts every distinct word", check: "(lambda t: ([t.insert(w) for w in ['a', 'ab', 'ab', 'b']], t.count_prefix(''))[1])(Trie()) == 3" },
              { name: "missing prefix returns 0", check: "(lambda t: ([t.insert(w) for w in ['dog', 'do']], t.count_prefix('cow'))[1])(Trie()) == 0" },
              { name: "a word is a prefix of itself; longer prefix narrows", check: "(lambda t: ([t.insert(w) for w in ['do', 'dog', 'dodge']], (t.count_prefix('do'), t.count_prefix('dog'), t.count_prefix('dogs')))[1])(Trie()) == (3, 1, 0)" },
              { name: "count_prefix does not scan the stored words", check: "(lambda log: (lambda W, t: ([t.insert(W(w)) for w in ['car', 'card', 'cat']], log.clear(), t.count_prefix('car'), len(log))[2:])(type('W', (str,), {m: (lambda f: lambda *a: (log.append(1), f(*a))[1])(getattr(str, m)) for m in ('startswith', 'find', 'index', '__getitem__', '__iter__')}), Trie()))([]) == (2, 0)" },
            ],
            hints: [
              "Store each node as a dict with children, a count and an end-of-word flag, or as a small class.",
              "Before inserting, walk the word: if it already ends at a marked node, return without changing any counts.",
              "count_prefix walks the prefix and returns the count stored on the node where it ends.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A trie and a hash set each hold one million English words. For an exact lookup of a 6-letter word, how do their costs compare?",
              options: [
                "The trie is faster, as it never hashes",
                "Both cost O(L) for a key of length L",
                "The hash set is O(1) whatever the key length, and the trie is O(log n)",
                "The trie is O(n) because it must check every stored word",
              ],
              answer: 1,
              feedback: [
                "The trie avoids hashing but still does one dictionary step per character, so it is not asymptotically faster.",
                "Correct: hashing reads the whole key, and the trie walks one node per character; neither depends on n.",
                "Hashing a string reads every character, and trie lookups do not depend on n at all.",
                "A trie lookup follows one path of length L; it never looks at other words.",
              ],
              explain: "Both structures pay O(L) for exact lookups. The trie's advantage is prefix queries and ordered iteration, not exact lookup speed.",
            },
            {
              type: "multi",
              prompt: "Which tasks does a trie handle better than a hash set? Select all that apply.",
              options: [
                "Listing every stored word that starts with \"pre\"",
                "Checking for one exact word with the least memory",
                "Finding the longest stored prefix of an IP address",
                "Listing all the stored words in alphabetical order",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct: walk to the prefix node and collect its subtree, without scanning other words.",
                "Plain tries usually use more memory per key than a hash set, and exact lookup is O(L) in both.",
                "Correct: walk as deep as the address matches; the last marked node passed is the longest prefix.",
                "Correct: visiting children in order gives sorted output, while a hash set has to be sorted first.",
              ],
              explain: "Tries shine when the question is about prefixes or order. For exact membership a hash set is simpler and usually smaller.",
            },
          ],
          takeaways: [
            "A trie stores strings as paths; shared prefixes share nodes, and an end-of-word marker records complete keys.",
            "Insert and lookup cost O(L), independent of the number of keys; prefix queries cost O(P) plus the size of the answer.",
            "Tries beat hash sets for prefix and longest-prefix queries, but plain tries usually cost more memory.",
          ],
        },
        {
          id: "segment-trees",
          title: "Segment trees: range queries with point updates",
          objectives: [
            "Explain why prefix sums fail when the array changes",
            "Build a segment tree and trace a range query and a point update",
            "State the O(log n) costs and adapt the tree from sums to minimums",
          ],
          keyTerms: [
            { term: "Range query", definition: "A question about a contiguous slice of an array, such as its sum or minimum." },
            { term: "Point update", definition: "Changing the value at one index of the array." },
            { term: "Segment tree", definition: "A binary tree where each node stores the answer for one segment of the array, and leaves are single elements." },
            { term: "Associative operation", definition: "An operation where (a op b) op c = a op (b op c), such as +, min, max or gcd." },
          ],
          body: `A shop records sales for each day. Managers ask "what were total sales from day 2 to day 5?" and, at the same time, late refunds keep changing individual days. You need range queries and point updates, interleaved, thousands of times a second.

## Two simple approaches and why they fail

1. **Loop over the range** for each query: updates are O(1), but a query over a large range is O(n).
2. **Prefix sums**: store P[i] = values[0] + ... + values[i − 1]. Any range sum is P[r] − P[l], which is O(1). But one update changes every later prefix, which is O(n).

Each approach makes one operation cheap and the other expensive. A **segment tree** makes both O(log n).

## The structure

Each node stores the sum of one segment of the array. The root covers everything, its children cover the two halves, and so on down to single elements. Here are 8 days of sales:

\`\`\`text
                    [0..7] 36
               /                 \\
        [0..3] 22               [4..7] 14
        /       \\               /       \\
   [0..1] 8  [2..3] 14     [4..5] 5   [6..7] 9
    /   \\     /    \\       /    \\     /    \\
   5     3   8      6     1      4   7      2
\`\`\`

A compact implementation stores the tree in one array of length 2n. Leaves live at indexes n to 2n − 1, and node i has children 2i and 2i + 1, so node i's value is tree[2i] + tree[2i + 1]. Building it fills the internal nodes from n − 1 down to 1: O(n).

## Query: cover the range with few nodes

To answer sum(2..5), you want a set of nodes whose segments exactly tile the range. [2..3] and [4..5] do it: 14 + 5 = 19. In general any range can be tiled with at most about 2 log2 n nodes, at most two per level, so a query is O(log n).

Why at most two per level? Suppose three nodes on the same level were all needed. They would be adjacent, since the range is contiguous, and two of them would be siblings sharing a parent. That parent's segment lies entirely inside the range, so the tiling would use the parent instead of its two children. So each level contributes at most one node at the left edge of the range and one at the right edge, and with about log2 n levels the query touches O(log n) nodes.

## Update: fix one path

To change day 3 from 6 to 10, set the leaf and recompute each ancestor on the way to the root: [2..3] becomes 18, [0..3] becomes 26, the root becomes 40. That is one node per level: O(log n).

## Worked example

The iterative version below starts with two pointers at the leaves for the ends of the half-open range [left, right) and climbs. When the left pointer is a right child (odd index), its node is fully inside the range: take it and step right. The right pointer is handled symmetrically. The function also returns how many nodes it summed.

\`\`\`python
class SumSegmentTree:
    def __init__(self, values):
        self.n = len(values)
        self.tree = [0] * self.n + list(values)
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def update(self, index, value):
        i = index + self.n
        self.tree[i] = value
        while i > 1:
            i //= 2
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def query(self, left, right):
        """Sum of values[left:right] and the number of nodes used."""
        total, used = 0, 0
        lo, hi = left + self.n, right + self.n
        while lo < hi:
            if lo % 2 == 1:
                total += self.tree[lo]
                lo += 1
                used += 1
            if hi % 2 == 1:
                hi -= 1
                total += self.tree[hi]
                used += 1
            lo //= 2
            hi //= 2
        return total, used

sales = [5, 3, 8, 6, 1, 4, 7, 2]
st = SumSegmentTree(sales)
print("tree:", st.tree[1:8])
print("sum of days 2..5:", st.query(2, 6))
st.update(3, 10)
print("after day 3 becomes 10:", st.query(2, 6))
print("whole range:", st.query(0, 8))
\`\`\`

\`\`\`output
tree: [36, 22, 14, 8, 14, 5, 9]
sum of days 2..5: (19, 2)
after day 3 becomes 10: (23, 2)
whole range: (40, 1)
\`\`\`

1. The internal nodes match the diagram: 36 at the root, then 22 and 14, then 8, 14, 5 and 9.
2. Days 2..5 sum to 19 using 2 nodes, [2..3] and [4..5], as predicted.
3. After the update the same query gives 23, because [2..3] changed from 14 to 18.
4. The whole range uses a single node, the root, whose value is now 40.

## Beyond sums

The same tree works for any **associative** operation: replace + with min, max or gcd and change the identity value (0 for sum, infinity for min). Associativity is what lets you combine the tiling nodes in any grouping. The loop above also adds nodes from the two ends in mixed order, which is fine for sum, min, max and gcd. For an operation where order matters, such as matrix multiplication, keep one partial result for the left end and one for the right, and join them last. Subtraction is not associative, so a segment tree cannot answer "alternating differences" directly without rephrasing the problem.

:::warning Misconception: "a segment tree needs 4n memory and recursion"
Recursive textbook versions allocate up to 4n nodes. The iterative layout above uses exactly 2n slots and no recursion. Recursive versions remain useful for advanced features, such as lazy propagation for range updates, but they are not required for point updates with range queries.
:::

## Cost and trade-offs

| Approach | Build | Point update | Range query | Extra space |
|---|---|---|---|---|
| plain array | none | O(1) | O(n) | none |
| prefix sums | O(n) | O(n) | O(1) | n |
| segment tree | O(n) | O(log n) | O(log n) | 2n to 4n |

Segment trees suit workloads with many interleaved updates and queries: leaderboards, monitoring dashboards over sliding windows, and competitive programming problems. If the array never changes, prefix sums are simpler and faster. For sums only, the Fenwick tree in the next lesson does the same job with less code and memory.`,
          exercise: {
            type: "code",
            language: "python",
            title: "A range-minimum segment tree",
            prompt: `Write a class \`MinSegmentTree(values)\` for a **non-empty** list of numbers, using the iterative layout: \`self.tree\` has length \`2 * n\`, leaves at indexes n..2n−1 and \`tree[i] = min(tree[2i], tree[2i+1])\`.

- \`update(index, value)\` sets \`values[index] = value\` in O(log n).
- \`query(left, right)\` returns the minimum of \`values[left:right]\` (half-open, \`left < right\`) in O(log n).

The starter stores the list but never updates it, and it has no \`tree\` attribute.`,
            starter: `class MinSegmentTree:
    def __init__(self, values):
        self.values = list(values)

    def update(self, index, value):
        pass

    def query(self, left, right):
        return min(self.values[left:right])
`,
            solution: `class MinSegmentTree:
    def __init__(self, values):
        self.n = len(values)
        self.tree = [0] * self.n + list(values)
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = min(self.tree[2 * i], self.tree[2 * i + 1])

    def update(self, index, value):
        i = index + self.n
        self.tree[i] = value
        while i > 1:
            i //= 2
            self.tree[i] = min(self.tree[2 * i], self.tree[2 * i + 1])

    def query(self, left, right):
        best = float("inf")
        lo, hi = left + self.n, right + self.n
        while lo < hi:
            if lo % 2 == 1:
                best = min(best, self.tree[lo])
                lo += 1
            if hi % 2 == 1:
                hi -= 1
                best = min(best, self.tree[hi])
            lo //= 2
            hi //= 2
        return best
`,
            tests: [
              { name: "uses a 2n-slot tree array", check: "len(MinSegmentTree([5, 3, 8, 6]).tree) == 8" },
              { name: "internal nodes hold minimums, also after an update", check: "(lambda s: (s.tree[1:8], s.update(4, 9), s.tree[1:8])[::2])(MinSegmentTree([5, 3, 8, 6, 1, 4, 7, 2])) == ([1, 3, 1, 3, 6, 1, 2], [2, 3, 2, 3, 6, 4, 2])" },
              { name: "query reads the stored node for its segment", check: "(lambda s: (s.tree.__setitem__(5, -9), s.query(2, 4))[1])(MinSegmentTree([5, 3, 8, 6, 1, 4, 7, 2])) == -9" },
              { name: "single element", check: "MinSegmentTree([7]).query(0, 1) == 7" },
              { name: "range minimum", check: "MinSegmentTree([5, 3, 8, 6, 1, 4, 7, 2]).query(2, 6) == 1 and MinSegmentTree([5, 3, 8, 6, 1, 4, 7, 2]).query(5, 8) == 2" },
              { name: "update changes later answers", check: "(lambda s: (s.update(4, 9), s.query(2, 6))[1])(MinSegmentTree([5, 3, 8, 6, 1, 4, 7, 2])) == 4" },
              { name: "handles ties and negatives", check: "(lambda s: (s.update(1, -3), s.query(0, 5))[1])(MinSegmentTree([2, 2, 2, -3, 2])) == -3" },
              { name: "odd length agrees with brute force", check: "all(MinSegmentTree([9, 4, 6, 4, 8]).query(l, r) == min([9, 4, 6, 4, 8][l:r]) for l in range(5) for r in range(l + 1, 6))" },
            ],
            hints: [
              "Copy the sum version from the lesson and replace + with min.",
              "The identity for min is float('inf'): start the query's answer there.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Prefix sums answer a range sum in O(1). Why use a segment tree instead?",
              options: [
                "Segment tree queries are faster than O(1) on large arrays",
                "Prefix sums give wrong answers once values are negative",
                "Prefix sums need O(n) per update; the tree needs O(log n)",
                "Segment trees use less memory than a prefix-sum array does",
              ],
              answer: 2,
              feedback: [
                "Nothing beats O(1); segment tree queries are O(log n).",
                "Prefix sums handle negative values correctly.",
                "Correct: changing one value invalidates every later prefix, while a segment tree updates one path.",
                "A segment tree uses at least as much memory as a prefix array.",
              ],
              explain: "Prefix sums are ideal for static arrays. When values change between queries, the segment tree's O(log n) update and query win.",
            },
            {
              type: "fill",
              prompt: "In the iterative segment tree for 8 values, the leaf for index 3 is stored at tree position ____.",
              accept: ["11"],
              explain: "Leaves start at position n = 8, so index 3 is at 8 + 3 = 11. Its parent is 11 // 2 = 5, which covers indexes 2..3.",
            },
          ],
          takeaways: [
            "Prefix sums make queries O(1) but updates O(n); a segment tree makes both O(log n).",
            "Any range is tiled by at most about two nodes per level; an update recomputes one root-to-leaf path.",
            "Any associative operation works: sum, min, max, gcd.",
          ],
        },
        {
          id: "fenwick-trees",
          title: "Fenwick trees and the lowbit trick",
          objectives: [
            "Compute the lowest set bit of an index with i & -i",
            "Trace prefix-sum queries and point updates in a Fenwick tree",
            "Compare Fenwick trees with segment trees on code size, memory and flexibility",
          ],
          keyTerms: [
            { term: "Fenwick tree", definition: "Also called a binary indexed tree: an array where entry i stores the sum of a range ending at i whose length is i's lowest set bit." },
            { term: "Lowbit", definition: "The value of the lowest set bit of an integer, computed as i & -i." },
            { term: "Two's complement", definition: "The way computers store negative integers: -i equals the bits of i flipped, plus one." },
            { term: "Prefix sum", definition: "The sum of the first i elements of an array." },
          ],
          body: `A Fenwick tree, also called a **binary indexed tree**, answers the same "update one value, query a prefix sum" workload as a segment tree, in O(log n) per operation. It does it with a single array of n + 1 numbers and two loops of three lines each. The whole trick lives in the binary representation of the index.

## The lowbit trick

Take an index i ≥ 1 and keep only its lowest set bit. For 6 (binary 0110) that is 2; for 12 (1100) it is 4. In two's complement arithmetic, -i is "flip all bits of i and add 1". Flipping turns the trailing zeros into ones and the lowest 1 into a 0; adding 1 carries back through those ones to restore exactly that lowest bit. Everything above it is flipped, so ANDing with i keeps only that bit:

\`\`\`text
 i      =  0 1 1 0    (6)
-i      =  1 0 1 0    (two's complement, 4 bits)
i & -i  =  0 0 1 0    (2)
\`\`\`

Python integers behave as if they had infinitely many sign bits, so \`i & -i\` works for any positive int. In JavaScript, \`&\` works on 32-bit integers, which is fine for array indexes.

## What each entry stores

Use 1-based indexes. Entry tree[i] stores the sum of the **lowbit(i)** elements ending at position i: the range from i − lowbit(i) + 1 to i.

\`\`\`python
def lowbit(i):
    return i & -i

print(" i  binary  lowbit  covers")
for i in range(1, 9):
    print(f"{i:2}  {i:04b}    {lowbit(i):2}     {i - lowbit(i) + 1}..{i}")
\`\`\`

\`\`\`output
 i  binary  lowbit  covers
 1  0001     1     1..1
 2  0010     2     1..2
 3  0011     1     3..3
 4  0100     4     1..4
 5  0101     1     5..5
 6  0110     2     5..6
 7  0111     1     7..7
 8  1000     8     1..8
\`\`\`

Odd indexes cover only themselves; powers of two cover everything from 1.

## Query: peel off the lowest bit

To get prefix(i), add tree[i], then jump to i − lowbit(i), which is the index just before tree[i]'s range starts, and repeat until 0. Each jump clears one set bit, so there are at most log2 n + 1 steps.

prefix(7): 7 = 0111 covers 7..7, then 6 = 0110 covers 5..6, then 4 = 0100 covers 1..4, then 0. Three entries tile 1..7.

## Update: climb by adding the lowest bit

To add delta at position i, every entry whose range contains i must change. Those are i, then i + lowbit(i), and so on until beyond n. For i = 5: 5 (covers 5..5), 6 (5..6), 8 (1..8). Each step moves the lowest set bit up by at least one position, so again O(log n) steps.

## Worked example

Build a Fenwick tree for 8 days of sales [5, 3, 8, 6, 1, 4, 7, 2] by adding each value, then ask for the total of days 1..7 and of days 3..6.

\`\`\`python
def lowbit(i):
    return i & -i

class Fenwick:
    def __init__(self, n):
        self.tree = [0] * (n + 1)

    def add(self, i, delta):
        while i < len(self.tree):
            self.tree[i] += delta
            i += lowbit(i)

    def prefix(self, i):
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= lowbit(i)
        return total

f = Fenwick(8)
for i, v in enumerate([5, 3, 8, 6, 1, 4, 7, 2], start=1):
    f.add(i, v)
print(f.tree[1:])
print(f.prefix(7), f.prefix(6) - f.prefix(2))
\`\`\`

\`\`\`output
[5, 8, 8, 22, 1, 5, 7, 36]
34 19
\`\`\`

1. tree[2] = 8 is days 1..2 (5 + 3); tree[4] = 22 is days 1..4; tree[6] = 5 is days 5..6 (1 + 4); tree[8] = 36 is everything.
2. prefix(7) = tree[7] + tree[6] + tree[4] = 7 + 5 + 22 = 34.
3. Days 3..6 are prefix(6) − prefix(2) = (5 + 22) − 8 = 19, the same answer the segment tree gave in the last lesson.

Building by n calls to add costs O(n log n). An O(n) build also exists: copy the values in, then for each i add tree[i] into tree[i + lowbit(i)].

## A classic use: counting inversions

An **inversion** is a pair of positions i < j with a[i] > a[j]; the count measures how far a list is from sorted. Scan the list from left to right with a Fenwick tree indexed by value, where position v counts how many times v has been seen so far. For each new element x, the number of earlier elements greater than x is (elements seen so far) − prefix(x). Add that to the total, then call add(x, 1). For values in the range 1..k, the whole count takes O(n log k) time, against O(n²) for checking every pair. If the values are large or arbitrary, first replace each value by its rank in sorted order.

:::warning Misconception: "a Fenwick tree can answer range minimum as easily as range sum"
Range sums work because sum(l..r) = prefix(r) − prefix(l − 1): subtraction undoes the unwanted part. Minimum has no inverse, so you cannot "subtract" the prefix before l. Fenwick trees suit operations with an inverse, such as addition or XOR. For range minimum with updates, use a segment tree.
:::

## Cost and trade-offs

| | Fenwick tree | Segment tree |
|---|---|---|
| point update | O(log n) | O(log n) |
| prefix or range sum | O(log n) | O(log n) |
| range min or max | not directly | O(log n) |
| memory | n + 1 numbers | 2n to 4n numbers |
| code | about 10 lines | about 25 lines |

The Fenwick tree is smaller, faster in practice and harder to get wrong for sums and counts. It is widely used for counting inversions, for cumulative frequency tables in data compression (the use Peter Fenwick described in his 1994 paper), and for order-statistics on bounded integer keys. The segment tree is the more general tool.`,
          exercise: {
            type: "code",
            language: "javascript",
            title: "A Fenwick tree in JavaScript",
            prompt: `Complete the class \`Fenwick\` (1-based positions 1..n):

- \`add(i, delta)\`: add \`delta\` to position i.
- \`prefix(i)\`: sum of positions 1..i (\`prefix(0)\` is 0).
- \`rangeSum(l, r)\`: sum of positions l..r inclusive.

Use \`i & -i\` to move between entries, and keep the constructor's \`tree\` array: the tests look at its entries. The starter's methods do nothing useful.`,
            starter: `class Fenwick {
  constructor(n) {
    this.tree = new Array(n + 1).fill(0);
  }
  add(i, delta) {
  }
  prefix(i) {
    return 0;
  }
  rangeSum(l, r) {
    return this.prefix(r) - this.prefix(l);
  }
}
`,
            solution: `class Fenwick {
  constructor(n) {
    this.tree = new Array(n + 1).fill(0);
  }
  add(i, delta) {
    while (i < this.tree.length) {
      this.tree[i] += delta;
      i += i & -i;
    }
  }
  prefix(i) {
    let total = 0;
    while (i > 0) {
      total += this.tree[i];
      i -= i & -i;
    }
    return total;
  }
  rangeSum(l, r) {
    return this.prefix(r) - this.prefix(l - 1);
  }
}
`,
            tests: [
              { name: "an empty prefix is 0", check: "new Fenwick(5).prefix(0) === 0" },
              { name: "single position", check: "(() => { const f = new Fenwick(1); f.add(1, 9); return f.prefix(1) === 9 && f.rangeSum(1, 1) === 9; })()" },
              { name: "prefix sums of the sales example", check: "(() => { const f = new Fenwick(8); [5, 3, 8, 6, 1, 4, 7, 2].forEach((v, k) => f.add(k + 1, v)); return f.prefix(7) === 34 && f.prefix(8) === 36; })()" },
              { name: "each entry covers its lowbit range", check: "(() => { const f = new Fenwick(8); [5, 3, 8, 6, 1, 4, 7, 2].forEach((v, k) => f.add(k + 1, v)); return f.tree.join(',') === '0,5,8,8,22,1,5,7,36'; })()" },
              { name: "prefix(4) reads only entry 4", check: "(() => { const f = new Fenwick(8); f.tree = [0, 1, 1, 1, 50, 1, 1, 1, 1]; return f.prefix(4) === 50 && f.prefix(7) === 52; })()" },
              { name: "range sum is inclusive at both ends", check: "(() => { const f = new Fenwick(8); [5, 3, 8, 6, 1, 4, 7, 2].forEach((v, k) => f.add(k + 1, v)); return f.rangeSum(3, 6) === 19; })()" },
              { name: "updates, including negative deltas", check: "(() => { const f = new Fenwick(8); [5, 3, 8, 6, 1, 4, 7, 2].forEach((v, k) => f.add(k + 1, v)); f.add(4, 4); f.add(1, -5); return f.rangeSum(1, 4) === 21 && f.prefix(8) === 35; })()" },
            ],
            hints: [
              "add climbs with i += i & -i while i is within the array.",
              "prefix descends with i -= i & -i while i > 0.",
              "rangeSum(l, r) is prefix(r) minus prefix(l - 1).",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "In a Fenwick tree, entry 12 (binary 1100) stores the sum of positions ____ to 12.",
              accept: ["9", "9..12"],
              explain: "lowbit(12) = 4, so the entry covers the 4 positions ending at 12: 12 − 4 + 1 = 9 to 12.",
            },
            {
              type: "single",
              prompt: "Which entries does prefix(13) add together?",
              options: ["tree[13], tree[12], tree[8]", "tree[13], tree[14], tree[16]", "tree[13] only", "tree[1] to tree[13]"],
              answer: 0,
              feedback: [
                "Correct: 13 → 13 − 1 = 12 → 12 − 4 = 8 → 8 − 8 = 0. These cover 13..13, 9..12 and 1..8.",
                "That is the path an update at 13 climbs, not the path a query descends.",
                "tree[13] covers only position 13, since lowbit(13) = 1.",
                "Adding every entry would double-count positions and take O(n) time.",
              ],
              explain: "A query repeatedly clears the lowest set bit: 13 (1101), 12 (1100), 8 (1000), then 0.",
            },
          ],
          takeaways: [
            "i & -i isolates the lowest set bit; entry i covers the lowbit(i) positions ending at i.",
            "Queries clear lowest bits and updates add them, so both take O(log n).",
            "Fenwick trees suit sums and other invertible operations; use a segment tree for range min or max.",
          ],
        },
        {
          id: "string-matching",
          title: "String matching: KMP and Rabin-Karp",
          objectives: [
            "Explain why naive matching can cost O(nm)",
            "Compute the KMP failure function and use it to match in O(n + m) worst case",
            "Explain how Rabin-Karp uses a rolling hash, and its expected and worst-case costs",
          ],
          keyTerms: [
            { term: "Failure function", definition: "For each position in the pattern, the length of the longest proper prefix that is also a suffix of the pattern up to there." },
            { term: "Rolling hash", definition: "A hash of a window that can be updated in O(1) when the window slides by one character." },
            { term: "Spurious hit", definition: "A window whose hash equals the pattern's hash although the text differs." },
            { term: "Proper prefix", definition: "A prefix of a string that is shorter than the whole string." },
          ],
          body: `Find every place a pattern of length m occurs in a text of length n. The naive method tries every start position and compares characters until a mismatch. On normal English it is fast, but on repetitive input it is O(nm): searching for "aaa...ab" (49 a's then b) in "aaa...ab" (999 a's then b) re-reads the same a's again and again. In a test run below that costs 47,550 character comparisons. KMP does it in 1,950.

## KMP: never re-read the text

Knuth, Morris and Pratt observed that after a partial match, you already know what the last few text characters were: they equal the start of the pattern. So you never need to move the text pointer backwards. You only need to know how far the pattern can safely shift.

The **failure function** fail[i] is the length of the longest **proper prefix** of pattern[0..i] that is also a suffix of it. For "ababaca":

\`\`\`text
i         0  1  2  3  4  5  6
pattern   a  b  a  b  a  c  a
fail      0  0  1  2  3  0  1

fail[4] = 3: "ababa" ends with "aba", which is also its start
\`\`\`

When k pattern characters have matched and the next one mismatches, set k = fail[k − 1] and try again with the same text character. The pattern slides forward, keeping the k characters it knows already match.

## Why it is linear

The text index only moves forward: n steps. Each mismatch makes k smaller, and k only grows by one per text character, so the total number of fallbacks is at most n. That gives O(n) for matching and, by the same argument, O(m) to build the failure function: **O(n + m) in the worst case**, with O(m) extra space.

## Building the failure function, step by step

The failure function is computed by running the same matching idea on the pattern against itself. For "aabaaab", k is the length of the prefix matched so far:

1. i = 1: "a" matches pattern[0], so k = 1 and fail[1] = 1.
2. i = 2: "b" mismatches pattern[1] = "a". Fall back to k = fail[0] = 0; "b" still mismatches pattern[0], so fail[2] = 0.
3. i = 3 and i = 4: "a", "a" match pattern[0] and pattern[1], so fail[3] = 1 and fail[4] = 2.
4. i = 5: "a" mismatches pattern[2] = "b". Fall back to k = fail[1] = 1; now "a" matches pattern[1], so k = 2 and fail[5] = 2.
5. i = 6: "b" matches pattern[2], so fail[6] = 3: the string "aab" is both a prefix and a suffix of "aabaaab".

The result is [0, 1, 0, 1, 2, 2, 3]. Each fallback reuses an earlier value, which is why the whole computation is O(m).

## Rabin-Karp: compare hashes, not strings

Rabin-Karp treats each window of m characters as a number in base B, modulo a prime q, and compares it with the pattern's hash. Sliding the window by one is O(1): remove the outgoing character's contribution, multiply by B, and add the incoming one.

\`\`\`text
hash("the") = (116 * 256^2 + 104 * 256 + 101) mod q
slide "the" -> "he ":
  subtract 116 * 256^2, multiply by 256, add ord(" ")
\`\`\`

Equal hashes do not prove equal strings, so every hash hit must be confirmed by comparing the window. A hit that fails the check is a **spurious hit**.

## Worked example

First KMP on a 15-character text, then the repetitive worst case for naive matching, then Rabin-Karp with a deliberately tiny modulus and with a large one.

\`\`\`python
def failure(pattern):
    fail = [0] * len(pattern)
    k = 0
    for i in range(1, len(pattern)):
        while k > 0 and pattern[i] != pattern[k]:
            k = fail[k - 1]
        if pattern[i] == pattern[k]:
            k += 1
        fail[i] = k
    return fail

def kmp_search(text, pattern):
    fail, k, hits, comparisons = failure(pattern), 0, [], 0
    for i, ch in enumerate(text):
        while k > 0 and ch != pattern[k]:
            comparisons += 1
            k = fail[k - 1]
        comparisons += 1
        if ch == pattern[k]:
            k += 1
        if k == len(pattern):
            hits.append(i - k + 1)
            k = fail[k - 1]
    return hits, comparisons

def naive_comparisons(text, pattern):
    count = 0
    for s in range(len(text) - len(pattern) + 1):
        for j in range(len(pattern)):
            count += 1
            if text[s + j] != pattern[j]:
                break
    return count

def rabin_karp(text, pattern, base=256, mod=101):
    m = len(pattern)
    if m > len(text):
        return [], 0
    high = pow(base, m - 1, mod)
    p_hash = t_hash = 0
    for i in range(m):
        p_hash = (p_hash * base + ord(pattern[i])) % mod
        t_hash = (t_hash * base + ord(text[i])) % mod
    hits, spurious = [], 0
    for s in range(len(text) - m + 1):
        if s > 0:
            t_hash = ((t_hash - ord(text[s - 1]) * high) * base + ord(text[s + m - 1])) % mod
        if t_hash == p_hash:
            if text[s:s + m] == pattern:
                hits.append(s)
            else:
                spurious += 1
    return hits, spurious

print(failure("ababaca"))
print(kmp_search("abababacababaca", "ababaca"))
t, p = "a" * 999 + "b", "a" * 49 + "b"
print(naive_comparisons(t, p), kmp_search(t, p)[1])
text = "the cat sat on the mat with the hat"
print(rabin_karp(text, "at", mod=7))
print(rabin_karp(text, "at", mod=1_000_000_007))
\`\`\`

\`\`\`output
[0, 0, 1, 2, 3, 0, 1]
([2, 8], 16)
47550 1950
([5, 9, 20, 33], 2)
([5, 9, 20, 33], 0)
\`\`\`

1. The failure function matches the table above.
2. KMP finds "ababaca" at 2 and 8 with 16 comparisons for a 15-character text: barely more than one per character.
3. On the repetitive input, naive matching makes 47,550 comparisons and KMP 1,950, under the 2n = 2000 bound.
4. With modulus 7, Rabin-Karp finds all four "at"s but also hits 2 spurious windows it must reject. With a large prime, the spurious hits disappear.

:::warning Misconception: "Rabin-Karp is linear because hashing is O(1)"
Rolling the hash is O(1), but each hit costs O(m) to verify. With a poor modulus or adversarial text, many windows collide and the worst case is O(nm). With a large random prime the expected time is O(n + m) plus O(m) for each true match, so it is linear only when matches are few. Skipping verification makes the algorithm faster but turns it into a Monte Carlo algorithm that can report false matches.
:::

## Real systems and trade-offs

KMP gives a worst-case guarantee with no randomness. Since Python 3.10, CPython's \`str.find\` switches to the Two-Way algorithm, another linear-worst-case method, for sufficiently long patterns, guarding against the slow cases above. Rabin-Karp's strength is that hashes of windows can be compared in bulk: it extends naturally to searching for many patterns of the same length at once, and the same rolling-hash idea lets rsync find matching blocks between two versions of a file without sending the file.`,
          exercise: {
            type: "code",
            language: "python",
            title: "KMP from scratch",
            prompt: `Write two functions:

- \`failure(pattern)\`: the KMP failure list for a non-empty pattern.
- \`find_all(text, pattern)\`: every start index where the non-empty \`pattern\` occurs in \`text\`, in increasing order, **including overlapping matches**. Return \`[]\` if the pattern is longer than the text.

Use the failure function so that the text index never moves backwards. The tests check your results, not how the text index moves, but a \`failure\` that tries every prefix length will run out of time on the long pattern. The starter's failure list is all zeros and its search skips overlapping matches.`,
            starter: `def failure(pattern):
    return [0] * len(pattern)


def find_all(text, pattern):
    hits = []
    i = text.find(pattern)
    while i != -1:
        hits.append(i)
        i = text.find(pattern, i + len(pattern))
    return hits
`,
            solution: `def failure(pattern):
    fail = [0] * len(pattern)
    k = 0
    for i in range(1, len(pattern)):
        while k > 0 and pattern[i] != pattern[k]:
            k = fail[k - 1]
        if pattern[i] == pattern[k]:
            k += 1
        fail[i] = k
    return fail


def find_all(text, pattern):
    fail = failure(pattern)
    hits = []
    k = 0
    for i, ch in enumerate(text):
        while k > 0 and ch != pattern[k]:
            k = fail[k - 1]
        if ch == pattern[k]:
            k += 1
        if k == len(pattern):
            hits.append(i - k + 1)
            k = fail[k - 1]
    return hits
`,
            tests: [
              { name: "failure function of ababaca", check: "failure('ababaca') == [0, 0, 1, 2, 3, 0, 1]" },
              { name: "failure function with repeats", check: "failure('aabaaab') == [0, 1, 0, 1, 2, 2, 3]" },
              { name: "finds overlapping matches", check: "find_all('aaaa', 'aa') == [0, 1, 2]" },
              { name: "pattern longer than text", check: "find_all('ab', 'abc') == []" },
              { name: "single-character pattern and no match", check: "find_all('banana', 'a') == [1, 3, 5] and find_all('banana', 'x') == []" },
              { name: "matches the worked example", check: "find_all('abababacababaca', 'ababaca') == [2, 8]" },
              { name: "may need to fall back more than once", check: "find_all('aabaa', 'aaa') == [] and find_all('aaabaaab', 'aaab') == [0, 4]" },
              { name: "failure is linear on a long pattern", check: "failure('b' + 'a' * 20000) == [0] * 20001" },
            ],
            hints: [
              "In failure(), k is the length of the current matched prefix; on a mismatch fall back with k = fail[k - 1].",
              "In find_all(), after a full match record i - k + 1, then set k = fail[k - 1] so overlapping matches are found.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A security tool scans log lines with Rabin-Karp using a fixed small modulus that is published in its source code. Attackers can write arbitrary text into the logs.",
              prompt: "What is the risk?",
              options: [
                "Rabin-Karp cannot handle text that contains spaces",
                "Forced collisions push the scan towards O(nm)",
                "The tool will miss real matches whenever two windows share a hash",
                "Hashing modulo a small number corrupts the input text",
              ],
              answer: 1,
              feedback: [
                "Characters are just numbers to the hash; spaces cause no problem.",
                "Correct: each spurious hit costs an O(m) verification, so forced collisions slow it down.",
                "Verification prevents false matches, and real matches always share the pattern's hash, so none are missed.",
                "The hash is computed from the text without changing it.",
              ],
              explain: "With a known small modulus an attacker can force hash collisions. Each costs O(m) to verify, so the expected cost of O(n + m), plus O(m) per true match, no longer holds. Use a large random modulus or a worst-case-linear method such as KMP.",
            },
            {
              type: "fill",
              prompt: "The KMP failure function of the pattern \"aaaa\" is [0, 1, 2, ____].",
              accept: ["3"],
              explain: "\"aaaa\" has the proper prefix \"aaa\", which is also a suffix, so the last value is 3.",
            },
          ],
          takeaways: [
            "Naive matching can cost O(nm) on repetitive text.",
            "KMP's failure function lets the text pointer move only forward, giving O(n + m) worst case.",
            "Rabin-Karp compares rolling hashes and verifies hits: expected O(n + m) with a large random prime when matches are few, worst case O(nm).",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A phone keyboard must suggest completions as the user types, from a dictionary of 200,000 words. Suggestions must appear within a few milliseconds of each keystroke.",
            prompt: "Which structure suits the suggestions feature?",
            options: [
              "A hash set holding all 200,000 words",
              "A trie walked down the typed prefix",
              "A sorted list scanned from the beginning",
              "A binary heap of words ordered by length",
            ],
            answer: 1,
            feedback: [
              "A hash set can confirm whole words but has to scan everything to find words with a given prefix.",
              "Correct: the prefix walk costs O(P), and only the matching subtree is visited.",
              "Scanning from the start costs O(n) per keystroke; you would at least need binary search.",
              "A heap orders by one priority and cannot answer prefix questions.",
            ],
            explain: "Prefix queries are what tries are for: cost depends on the prefix length and the number of answers, not the dictionary size.",
          },
          {
            type: "single",
            prompt: "An array of n numbers receives a mix of one million point updates and one million range-minimum queries. Which structure keeps both operations at O(log n)?",
            options: ["Prefix-minimum array", "Fenwick tree", "Segment tree", "Sorted copy of the array"],
            answer: 2,
            feedback: [
              "Prefix minimums cannot answer arbitrary ranges and must be rebuilt on updates.",
              "Minimum has no inverse, so a Fenwick tree cannot subtract away the part before the range.",
              "Correct: min is associative, so a segment tree answers range minimum and point updates in O(log n).",
              "Sorting loses positions, so ranges by index can no longer be answered.",
            ],
            explain: "Segment trees work for any associative operation, including min. Fenwick trees need an invertible operation such as addition.",
          },
          {
            type: "fill",
            prompt: "In Python, 40 & -40 evaluates to ____.",
            accept: ["8"],
            explain: "40 is 101000 in binary; its lowest set bit is 1000, which is 8.",
          },
          {
            type: "code",
            prompt: "Complete the Fenwick tree query loop so that it moves to the entry just before the current range.",
            language: "python",
            code: "def prefix(tree, i):\n    total = 0\n    while i > 0:\n        total += tree[i]\n        i ____\n    return total",
            accept: ["-= i & -i", "-= (i & -i)", "-= -i & i", "-= (-i & i)", "= i - (i & -i)", "= i - (-i & i)", "-= lowbit(i)", "= i - lowbit(i)", "&= i - 1", "&= (i - 1)", "= i & (i - 1)", "= i & i - 1", "= (i - 1) & i", "^= i & -i", "^= (i & -i)", "&= ~(i & -i)"],
            explain: "Subtracting the lowest set bit (equivalently i & (i − 1)) jumps to the index just before tree[i]'s range.",
          },
          {
            type: "multi",
            prompt: "Which statements about string matching are true? Select all that apply.",
            options: [
              "KMP moves its text pointer back after a long partial match",
              "KMP's failure function depends on the text being searched",
              "Rabin-Karp must verify each hash hit to avoid false matches",
              "Rabin-Karp's worst case is O(n + m) whatever the modulus",
            ],
            answers: [2],
            feedback: [
              "Only the pattern shifts: the text pointer never moves back, which is why KMP is O(n + m) in the worst case.",
              "It is computed from the pattern alone, in O(m), before reading the text.",
              "Correct: equal hashes can come from different strings.",
              "Many collisions or true matches force many O(m) verifications, so the worst case is O(nm).",
            ],
            explain: "KMP is worst-case linear with a pattern-only preprocessing step. Rabin-Karp must verify hits, so it is expected linear only when true matches are few and the modulus is a large random prime.",
          },
          {
            type: "order",
            prompt: "Order the steps of a segment-tree point update in the 2n array layout.",
            items: [
              "Compute the leaf position: index + n",
              "Write the new value into that leaf",
              "Move to the parent with i //= 2",
              "Recompute the parent from its two children, and repeat until the root",
            ],
            explain: "Find the leaf, set it, then climb, recomputing each ancestor from its children.",
          },
        ],
      },
    },
    {
      id: "design-paradigms",
      title: "Algorithm design paradigms",
      summary: "Prove greedy choices correct, design dynamic programs from states and transitions, and analyse divide-and-conquer beyond sorting.",
      lessons: [
        {
          id: "greedy-algorithms",
          title: "Greedy algorithms and exchange arguments",
          objectives: [
            "Solve interval scheduling with the earliest-finish greedy rule",
            "Prove a greedy algorithm correct with an exchange argument",
            "Build a Huffman code and recognise when greedy fails, as with some coin systems",
          ],
          keyTerms: [
            { term: "Greedy choice", definition: "Picking the option that looks best right now and never revisiting it." },
            { term: "Exchange argument", definition: "A proof that any optimal solution can be changed, step by step, into the greedy one without getting worse." },
            { term: "Prefix-free code", definition: "A set of bit strings in which no code is the start of another, so a bit stream decodes unambiguously." },
            { term: "Canonical coin system", definition: "A set of coin values for which the largest-coin-first greedy method always uses the fewest coins." },
          ],
          body: `A **greedy algorithm** builds its answer one piece at a time, always taking the choice that looks best right now, and never goes back. Greedy algorithms are short and fast, usually a sort followed by one pass. The hard part is knowing whether "best right now" leads to "best overall". Often it does not, so every greedy algorithm needs a proof.

## Interval scheduling

You have one meeting room and a list of requested meetings (start, end). Accept as many as possible without overlaps; a meeting may start exactly when another ends. Three greedy rules sound reasonable: earliest start, shortest first, and earliest finish. Only one is always right.

\`\`\`python
def greedy(meetings, key):
    taken = []
    for start, end in sorted(meetings, key=key):
        if all(end <= s or start >= e for s, e in taken):
            taken.append((start, end))
    return sorted(taken)

rules = {
    "earliest finish": lambda m: m[1],
    "earliest start": lambda m: m[0],
    "shortest first": lambda m: m[1] - m[0],
}
cases = {
    "day": [(9, 12), (10, 11), (11, 13), (12, 14), (13, 15), (8, 9)],
    "trap A": [(1, 10), (2, 3), (4, 5), (6, 7)],
    "trap B": [(1, 4), (3, 5), (4, 7)],
}
for name, meetings in cases.items():
    for rule, key in rules.items():
        print(name, "|", rule, "->", greedy(meetings, key))
\`\`\`

\`\`\`output
day | earliest finish -> [(8, 9), (10, 11), (11, 13), (13, 15)]
day | earliest start -> [(8, 9), (9, 12), (12, 14)]
day | shortest first -> [(8, 9), (10, 11), (11, 13), (13, 15)]
trap A | earliest finish -> [(2, 3), (4, 5), (6, 7)]
trap A | earliest start -> [(1, 10)]
trap A | shortest first -> [(2, 3), (4, 5), (6, 7)]
trap B | earliest finish -> [(1, 4), (4, 7)]
trap B | earliest start -> [(1, 4), (4, 7)]
trap B | shortest first -> [(3, 5)]
\`\`\`

Earliest start falls for trap A: one long meeting blocks three short ones. Shortest first falls for trap B: the short middle meeting overlaps both others. Earliest finish wins every time. (This demonstration checks overlaps against every taken meeting, which is O(n²). The real algorithm only compares with the last accepted end time, so after sorting it is one O(n) pass: O(n log n) overall.)

## Proving it: the exchange argument

Why is earliest finish always optimal? Let g be the meeting that finishes first. Take any optimal schedule O and let f be its first meeting.

1. g finishes no later than f, because g finishes earliest of all.
2. Replace f with g in O. g cannot overlap O's second meeting, since g ends no later than f did, and f did not overlap it.
3. The new schedule is valid and has the same size, so some optimal schedule starts with g.
4. Remove g and every meeting that overlaps it; the rest is a smaller instance of the same problem, so repeat the argument.

That is an **exchange argument**: show that an optimal solution can be swapped, piece by piece, into the greedy one without getting worse.

## Huffman coding

To compress text, give frequent characters short bit codes. The codes must be **prefix-free** (no code starts another), so the decoder never has to guess where a code ends. Huffman's greedy algorithm builds the optimal prefix-free code for given frequencies:

1. Put every character in a min-heap keyed by its count.
2. Pop the two smallest, join them under a new node whose count is their sum, and push it back.
3. Repeat until one tree remains. Left edges are 0, right edges are 1.

For "abracadabra" (a:5, b:2, r:2, c:1, d:1):

\`\`\`text
                 (11)
               0/    \\1
             a:5      (6)
                    0/   \\1
                  (2)     (4)
                 0/ \\1   0/ \\1
               c:1 d:1  b:2 r:2

codes: a=0  c=100  d=101  b=110  r=111
\`\`\`

Total bits: 5·1 + (1 + 1 + 2 + 2)·3 = 23, against 33 with a fixed 3-bit code. The exchange argument here says the two rarest symbols can always be swapped to be deepest siblings without increasing the cost. With n distinct symbols the heap work is O(n log n). Huffman coding is one stage of DEFLATE, the compression method inside gzip, zip and PNG.

## When greedy fails: coins

To pay 68 with coins {1, 2, 5, 10, 20, 50}, take the largest coin that fits each time: 50, 10, 5, 2, 1. Five coins, which is optimal. Systems where this always works are called **canonical**. Not all are.

:::warning Misconception: "largest coin first always gives the fewest coins"
With coins {1, 3, 4} and amount 6, greedy takes 4 + 1 + 1, three coins, but 3 + 3 uses two. Greedy is only safe when you can prove it, as with an exchange argument; otherwise use dynamic programming, which checks every option. The coin problem with arbitrary coins is solved by the DP techniques of the next two lessons.
:::

## Worked example

Schedule the "day" list with earliest finish, step by step. Sorted by end: (8,9), (10,11), (9,12), (11,13), (12,14), (13,15).

1. Take (8, 9). Last end = 9.
2. (10, 11) starts at 10 ≥ 9: take it. Last end = 11.
3. (9, 12) starts at 9 < 11: skip.
4. (11, 13) starts at 11 ≥ 11: take it. Last end = 13.
5. (12, 14) starts at 12 < 13: skip.
6. (13, 15) starts at 13 ≥ 13: take it.

Four meetings, matching the program's output.

## Cost and trade-offs

Greedy algorithms are typically O(n log n) for the sort plus O(n) or O(n log n) for the pass, far cheaper than exploring all combinations. The trade-off is fragility: a small change to the problem, such as weighting meetings by importance, breaks the greedy rule. Weighted interval scheduling needs dynamic programming.`,
          exercise: {
            type: "code",
            language: "python",
            title: "Maximum meetings in one room",
            prompt: `Write \`max_meetings(meetings)\` that returns the **largest number** of non-overlapping meetings from a list of \`(start, end)\` pairs with start < end. A meeting may start exactly when another ends.

Use the earliest-finish greedy rule: sort by end time, then keep a meeting if it starts at or after the last accepted end. The starter sorts by start time, which fails on inputs like one long meeting covering several short ones.`,
            starter: `def max_meetings(meetings):
    count, last_end = 0, float("-inf")
    for start, end in sorted(meetings):
        if start >= last_end:
            count += 1
            last_end = end
    return count
`,
            solution: `def max_meetings(meetings):
    count, last_end = 0, float("-inf")
    for start, end in sorted(meetings, key=lambda m: m[1]):
        if start >= last_end:
            count += 1
            last_end = end
    return count
`,
            tests: [
              { name: "no meetings", check: "max_meetings([]) == 0" },
              { name: "single meeting", check: "max_meetings([(9, 10)]) == 1" },
              { name: "touching meetings both fit", check: "max_meetings([(1, 2), (2, 3), (3, 4)]) == 3" },
              { name: "a long meeting must not block short ones", check: "max_meetings([(1, 10), (2, 3), (4, 5), (6, 7)]) == 3" },
              { name: "identical meetings (ties) count once", check: "max_meetings([(1, 3), (1, 3), (1, 3)]) == 1" },
              { name: "the day example", check: "max_meetings([(9, 12), (10, 11), (11, 13), (12, 14), (13, 15), (8, 9)]) == 4" },
              { name: "a short meeting can clash with two that both fit", check: "max_meetings([(1, 4), (3, 5), (4, 7)]) == 2" },
              { name: "fewest clashes first is not optimal either", check: "max_meetings([(0, 3), (3, 6), (6, 9), (9, 12), (5, 7), (2, 4), (2, 4), (2, 4), (8, 10), (8, 10), (8, 10)]) == 4" },
            ],
            hints: [
              "Only the sort key needs to change.",
              "sorted(meetings, key=lambda m: m[1]) orders by end time.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In the exchange argument for interval scheduling, why can the first meeting of an optimal schedule be replaced by the meeting that finishes earliest?",
              options: [
                "It ends no later than the meeting it replaces",
                "It is always the shortest of the meetings on offer",
                "Optimal schedules always start with that meeting anyway",
                "Every meeting overlaps the earliest-finishing one",
              ],
              answer: 0,
              feedback: [
                "Correct: it cannot clash with anything that came after the replaced meeting, so the schedule stays valid and the same size.",
                "It may be long; finishing first is about its end time, not its length.",
                "Not necessarily; the argument shows that some optimal schedule can be changed to start with it.",
                "Overlap with every meeting would make the problem trivial; in general many meetings do not overlap it.",
              ],
              explain: "The swap is safe because the new first meeting ends no later than the old one, so it leaves room for everything that followed.",
            },
            {
              type: "scenario",
              scenario: "A country issues coins of 1, 3 and 4 units. A vending machine gives change by always handing out the largest coin that fits.",
              prompt: "What happens when it gives 6 units of change?",
              options: [
                "It hands out 4 + 1 + 1, one coin too many",
                "It hands out 3 + 3, the fewest possible coins",
                "It cannot make 6 and gives up",
                "It hands out six 1-unit coins",
              ],
              answer: 0,
              feedback: [
                "Correct: that is three coins where 3 + 3 needs two. {1, 3, 4} is not a canonical system, so the greedy rule is not optimal.",
                "Greedy takes 4 first because it is the largest coin that fits, which rules out 3 + 3.",
                "With a 1-unit coin every amount can be made.",
                "Greedy starts with the largest coin, not the smallest.",
              ],
              explain: "Greedy takes 4, then 1, then 1. The optimum is 3 + 3, so greedy is not safe for this coin system.",
            },
          ],
          takeaways: [
            "Greedy algorithms commit to the locally best choice; they need a proof, usually an exchange argument.",
            "Earliest finish is optimal for interval scheduling; earliest start and shortest first are not.",
            "Huffman coding greedily merges the two rarest symbols to build an optimal prefix-free code.",
            "Greedy change-making fails for non-canonical coin systems such as {1, 3, 4}.",
          ],
        },
        {
          id: "dynamic-programming-method",
          title: "The dynamic programming method: LCS and edit distance",
          objectives: [
            "Design a dynamic program by defining states, transitions and base cases",
            "Fill LCS and edit-distance tables and read answers from them",
            "Compare memoisation with tabulation for time, space and evaluation order",
          ],
          keyTerms: [
            { term: "State", definition: "A small set of parameters that identifies one subproblem, such as (i, j) for prefixes of two strings." },
            { term: "Transition", definition: "The rule that computes a state's answer from the answers of smaller states." },
            { term: "Tabulation", definition: "Bottom-up DP that fills a table in an order where every dependency is already computed." },
            { term: "Edit distance", definition: "The fewest single-character insertions, deletions and substitutions that turn one string into another." },
          ],
          body: `You met **memoisation** in [Algorithms and Data Structures](#/course/algorithms-data-structures): cache the results of a recursive function so repeated calls are free. **Dynamic programming (DP)** is the design method behind it. The hard part is not the cache. It is finding subproblems that overlap and combine cleanly.

## A recipe

1. **State**: choose parameters that describe a subproblem. For two strings, a natural state is (i, j): "the answer for the first i characters of a and the first j of b".
2. **Transition**: express a state's answer in terms of smaller states, by considering the last decision.
3. **Base cases**: states you can answer directly, often empty prefixes.
4. **Order**: compute states so that dependencies come first, either top-down with memoisation or bottom-up with a table.
5. **Answer**: say which state holds the final result, and how to reconstruct the solution, not just its value.

Cost = number of states × work per transition. Two strings of lengths m and n give (m + 1)(n + 1) states with O(1) work each, so O(mn) time.

## Edit distance

The **edit distance** (Levenshtein distance) from a to b is the fewest insertions, deletions and substitutions that turn a into b. Let d[i][j] be the distance from a[:i] to b[:j]. Look at the last characters:

\`\`\`text
d[i][j] = min( d[i-1][j]   + 1,      delete a[i-1]
               d[i][j-1]   + 1,      insert b[j-1]
               d[i-1][j-1] + cost )  cost = 0 if a[i-1] == b[j-1] else 1

base cases: d[i][0] = i   (delete everything)
            d[0][j] = j   (insert everything)
\`\`\`

Each cell depends on the cell above, the cell to the left, and the diagonal, so filling row by row works.

## Worked example

Turn "kitten" into "sitting".

\`\`\`python
def edit_distance_table(a, b):
    rows, cols = len(a) + 1, len(b) + 1
    d = [[0] * cols for _ in range(rows)]
    for i in range(rows):
        d[i][0] = i
    for j in range(cols):
        d[0][j] = j
    for i in range(1, rows):
        for j in range(1, cols):
            cost = 0 if a[i - 1] == b[j - 1] else 1
            d[i][j] = min(d[i - 1][j] + 1,
                          d[i][j - 1] + 1,
                          d[i - 1][j - 1] + cost)
    return d

a, b = "kitten", "sitting"
d = edit_distance_table(a, b)
print("    " + "  ".join("-" + b))
for i, row in enumerate(d):
    print(("-" + a)[i], " ", "  ".join(str(x) for x in row))
print("distance:", d[-1][-1])
\`\`\`

\`\`\`output
    -  s  i  t  t  i  n  g
-   0  1  2  3  4  5  6  7
k   1  1  2  3  4  5  6  7
i   2  2  1  2  3  4  5  6
t   3  3  2  1  2  3  4  5
t   4  4  3  2  1  2  3  4
e   5  5  4  3  2  2  3  4
n   6  6  5  4  3  3  2  3
distance: 3
\`\`\`

Read the answer from the bottom-right cell: 3. To recover *which* edits, trace back from that cell, each time moving to the neighbour that produced the minimum:

1. Row n, column g: 3 came from the left cell (2) plus 1, so **insert g**.
2. Row n, column n: the letters match, so move diagonally at no cost.
3. Row e, column i: 2 came from the diagonal (1) plus 1, so **substitute e → i**.
4. The next three diagonal steps are free matches: t with t, t with t, and i with i.
5. Row k, column s: 1 came from the diagonal (0) plus 1, so **substitute k → s**.

Three edits: kitten → sitten → sittin → sitting.

## Longest common subsequence

A **subsequence** keeps characters in order but may skip some. The LCS of two strings is the longest subsequence of both. The state is again (i, j), now as suffixes, and the transition looks at the first characters: if they match, take that character and move both indexes; otherwise drop one character from either string and keep the longer answer. Here it is top-down, with \`lru_cache\` as the memo:

\`\`\`python
from functools import lru_cache

def lcs(x, y):
    @lru_cache(maxsize=None)
    def best(i, j):
        if i == len(x) or j == len(y):
            return ""
        if x[i] == y[j]:
            return x[i] + best(i + 1, j + 1)
        left, right = best(i + 1, j), best(i, j + 1)
        return left if len(left) >= len(right) else right
    return best(0, 0)

print(lcs("ABCBDAB", "BDCABA"), len(lcs("ABCBDAB", "BDCABA")))
print(lcs("AGGTAB", "GXTXAYB"))
\`\`\`

\`\`\`output
BDAB 4
GTAB
\`\`\`

LCS is not unique: BCBA and BCAB also have length 4. The tie-breaking rule in the code decides which one you get. Unix \`diff\` and git's default diff algorithm (Myers' algorithm) are based on finding a shortest edit script between files (by default they may settle for a slightly longer one to save time). That is equivalent to finding a longest common subsequence of their lines.

## How to recognise a DP problem

Two properties signal that dynamic programming will work:

- **Optimal substructure**: an optimal answer is built from optimal answers to smaller subproblems. The cheapest edit script for two strings begins with a cheapest edit script for shorter prefixes, followed by one last edit or match.
- **Overlapping subproblems**: the same subproblems come up again and again. Plain recursion for edit distance would recompute d(i, j) along exponentially many paths; the table computes each of the (m + 1)(n + 1) states once.

If subproblems do not overlap, as in merge sort, plain divide and conquer is enough. If optimal substructure fails, as for the *longest simple path* in a general graph, a table of sub-answers cannot be trusted and DP does not apply in this simple form.

## Memoisation versus tabulation

| | Memoisation (top-down) | Tabulation (bottom-up) |
|---|---|---|
| order | discovered by recursion | chosen by you |
| states computed | only those reachable | all of them |
| overhead | function calls, recursion depth | none |
| space saving | hard | keep only the previous row |

Edit distance needs only the previous row to compute the next, so tabulation can cut space from O(mn) to O(min(m, n)), at the cost of losing the table for reconstruction.

:::warning Misconception: "dynamic programming means recursion with a cache"
Memoisation is one way to *evaluate* a DP. The design is the state and transition. Many DPs are written as plain loops over a table, which avoids Python's recursion limit: the memoised LCS above recurses about m + n deep and would fail on two 2,000-character strings with default settings.
:::

## Cost and trade-offs

Both edit distance and LCS take O(mn) time and O(mn) space with full tables of numbers. The memoised \`lcs\` above also builds a string in every state, which can cost up to a factor of min(m, n) more; store lengths and trace back to reach O(mn). For two 10,000-line files that is 100 million cells, which is why production diff tools use algorithms such as Myers', whose running time depends on the size of the difference rather than on the product of the lengths.`,
          exercise: {
            type: "code",
            language: "javascript",
            title: "Edit distance with a table",
            prompt: `Write \`editDistance(a, b)\` that returns the Levenshtein distance between strings \`a\` and \`b\` (insert, delete and substitute each cost 1).

Build a table \`d\` of size (a.length + 1) × (b.length + 1) with \`d[i][0] = i\` and \`d[0][j] = j\`, then fill it row by row. The starter compares characters position by position, which fails as soon as an insertion shifts everything.`,
            starter: `function editDistance(a, b) {
  let diff = Math.abs(a.length - b.length);
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] !== b[i]) diff++;
  }
  return diff;
}
`,
            solution: `function editDistance(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d = [];
  for (let i = 0; i < rows; i++) {
    d.push(new Array(cols).fill(0));
    d[i][0] = i;
  }
  for (let j = 0; j < cols; j++) d[0][j] = j;
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    }
  }
  return d[rows - 1][cols - 1];
}
`,
            tests: [
              { name: "both empty", check: "editDistance('', '') === 0" },
              { name: "empty to non-empty", check: "editDistance('', 'abc') === 3 && editDistance('abc', '') === 3" },
              { name: "kitten to sitting", check: "editDistance('kitten', 'sitting') === 3" },
              { name: "one deletion at the front", check: "editDistance('abc', 'bc') === 1" },
              { name: "identical strings", check: "editDistance('dynamic', 'dynamic') === 0" },
              { name: "symmetric", check: "editDistance('sunday', 'saturday') === 3 && editDistance('saturday', 'sunday') === 3" },
            ],
            hints: [
              "Row 0 and column 0 are the base cases: converting to or from an empty string.",
              "Each cell is the minimum of above + 1, left + 1 and diagonal + cost.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In the edit-distance table, which cells does d[i][j] depend on?",
              options: [
                "Above, left and diagonally above-left",
                "Only d[i-1][j-1], the diagonal neighbour",
                "Every cell in row i − 1, left to right",
                "d[i+1][j+1], the next diagonal cell",
              ],
              answer: 0,
              feedback: [
                "Correct: delete, insert, and keep-or-substitute, so a row-by-row fill always has them ready.",
                "The diagonal covers keep or substitute, but insertions and deletions need the other two neighbours.",
                "Only three specific cells are needed, which is why each cell costs O(1).",
                "Dependencies point to smaller prefixes, not larger ones.",
              ],
              explain: "The three neighbours correspond to the three possible last edits, all on shorter prefixes.",
            },
            {
              type: "fill",
              prompt: "The edit distance between \"sunday\" and \"saturday\" is ____.",
              accept: ["3"],
              explain: "Insert a and t after s, then substitute n with r: three edits. A table fill confirms 3.",
            },
          ],
          takeaways: [
            "Design a DP by choosing states, transitions, base cases and an evaluation order.",
            "Edit distance and LCS use states (i, j) over prefixes or suffixes: O(mn) time.",
            "Tabulation controls order and can save space; memoisation computes only reachable states.",
          ],
        },
        {
          id: "knapsack",
          title: "Knapsack, pseudo-polynomial time and reconstruction",
          objectives: [
            "Write the 0/1 knapsack recurrence and fill its table",
            "Reconstruct the chosen items from a completed DP table",
            "Explain why O(nW) is pseudo-polynomial rather than polynomial",
          ],
          keyTerms: [
            { term: "0/1 knapsack", definition: "Choose a subset of items, each taken whole or not at all, to maximise value within a weight capacity." },
            { term: "Pseudo-polynomial time", definition: "Polynomial in the numeric value of the input, such as a capacity W, but exponential in the number of digits used to write it." },
            { term: "Reconstruction", definition: "Tracing back through a DP table to recover the decisions behind the optimal value." },
            { term: "Fractional knapsack", definition: "A variant where items can be split; it is solved optimally by a greedy rule." },
          ],
          body: `A hiker can carry 10 kg and must choose among items, each with a weight and a value. Each item is taken whole or left behind. That is the **0/1 knapsack** problem, and it appears whenever a budget meets indivisible choices: loading a lorry, picking projects within a budget, or choosing which ads fit a time slot.

## Why greedy fails

A natural idea is to sort by value per kilogram and pack the best ratios first. That is optimal for the **fractional** knapsack, where you can take part of an item. For whole items it can go badly wrong, as the worked example shows.

## The recurrence

Number the items 1..n with weights w_i and values v_i. Let best[i][c] be the most value you can get from the first i items with capacity c. For item i there are two choices:

\`\`\`text
best[i][c] = best[i-1][c]                          skip item i
           = max(that, best[i-1][c - w_i] + v_i)   take it, if w_i <= c

base case: best[0][c] = 0 for every c
\`\`\`

There are (n + 1)(W + 1) states, each computed in O(1), so the time is **O(nW)** and the full table uses O(nW) space.

## Reconstructing the choice

The value alone rarely helps: the hiker needs to know *what* to pack. Walk back from best[n][W]. If best[i][c] equals best[i − 1][c], item i was not needed: move up. Otherwise item i was taken: record it, subtract its weight from c, and move up. This takes O(n) after the table is built, but it needs the whole table, so you cannot use the one-row space trick when you want the items.

## Worked example

Four items, capacity 10 kg: tent (6 kg, value 30), stove (5 kg, 20), camera (5 kg, 20), books (1 kg, 3).

\`\`\`python
def knapsack(items, capacity):
    n = len(items)
    best = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        name, w, v = items[i - 1]
        for c in range(capacity + 1):
            best[i][c] = best[i - 1][c]
            if w <= c and best[i - 1][c - w] + v > best[i][c]:
                best[i][c] = best[i - 1][c - w] + v
    chosen, c = [], capacity
    for i in range(n, 0, -1):
        if best[i][c] != best[i - 1][c]:
            name, w, v = items[i - 1]
            chosen.append(name)
            c -= w
    return best[n][capacity], chosen[::-1], best

def greedy_by_ratio(items, capacity):
    total, chosen = 0, []
    for name, w, v in sorted(items, key=lambda it: it[2] / it[1], reverse=True):
        if w <= capacity:
            capacity -= w
            total += v
            chosen.append(name)
    return total, chosen

items = [("tent", 6, 30), ("stove", 5, 20), ("camera", 5, 20), ("books", 1, 3)]
value, chosen, table = knapsack(items, 10)
print("best value:", value, "items:", chosen)
for i, row in enumerate(table):
    print(i, row)
print("greedy by value/weight:", greedy_by_ratio(items, 10))
\`\`\`

\`\`\`output
best value: 40 items: ['stove', 'camera']
0 [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
1 [0, 0, 0, 0, 0, 0, 30, 30, 30, 30, 30]
2 [0, 0, 0, 0, 0, 20, 30, 30, 30, 30, 30]
3 [0, 0, 0, 0, 0, 20, 30, 30, 30, 30, 40]
4 [0, 3, 3, 3, 3, 20, 30, 33, 33, 33, 40]
greedy by value/weight: (33, ['tent', 'books'])
\`\`\`

Greedy picked the tent first because its ratio, 5.0 per kg, is the best; after that neither 5 kg item fits in the remaining 4 kg. Now read the table:

1. Row 1 (tent only): capacities 6 to 10 can hold the tent, value 30.
2. Row 3, column 10: taking the camera gives best[2][5] + 20 = 20 + 20 = 40, which beats skipping it (30).
3. Row 4, column 10: books do not help, so it stays 40.
4. Reconstruction: best[4][10] = best[3][10], so skip books. best[3][10] = 40 ≠ 30, so take the camera; c = 5. best[2][5] = 20 ≠ 0, so take the stove; c = 0. best[1][0] = 0: done.

The DP packs the stove and camera for value 40; greedy by ratio stops at 33.

## One row is enough for the value

Row i only reads row i − 1, so you can keep a single list \`best[c]\`. The catch is the loop direction. Going through capacities from high to low, \`best[c - w]\` still holds the value *before* this item was considered, so each item is used at most once. Going from low to high, \`best[c - w]\` may already include the current item, which silently turns the problem into the *unbounded* knapsack where items can repeat:

\`\`\`text
one row, item (w = 2, v = 3), capacity 4

downwards: c = 4 reads old best[2] = 0 -> best[4] = 3
           (item used once)
upwards:   c = 2 sets best[2] = 3, then c = 4 reads new best[2] = 3
           -> best[4] = 6  (item used twice)
\`\`\`

The one-row version uses O(W) space instead of O(nW), but it no longer contains the information needed for reconstruction.

## Pseudo-polynomial time

O(nW) looks polynomial, but W is a *number*, and the input only spends about log2 W bits to write it. Doubling the number of digits in W roughly squares its value, so the table grows by a factor of about W. If W = 10^12, the table has a trillion columns per row, even though the input is tiny. An algorithm that is polynomial in the numeric value but exponential in its bit length is called **pseudo-polynomial**.

:::warning Misconception: "knapsack has a polynomial DP, so it is not a hard problem"
The decision version of 0/1 knapsack is NP-complete (module 5). The DP is fast only when W is small, for example capacities in whole kilograms up to a few thousand. With capacities measured in grams across large lorries, or any capacity in the billions, the table becomes impractical to build. The size of the item values does not affect it.
:::

## Cost and trade-offs

| Method | Time | Optimal? |
|---|---|---|
| try every subset | O(2^n · n) | yes |
| DP over capacity | O(nW) | yes |
| greedy by ratio | O(n log n) | no for 0/1 (yes for fractional) |

If you only need the best value, keep a single row and iterate capacities downwards: O(W) space. If you need the items, keep the table, or store one "taken" bit per cell to cut memory. When W is huge but the values are small, a DP over value instead of weight can be the better choice.`,
          exercise: {
            type: "code",
            language: "python",
            title: "Knapsack with reconstruction",
            prompt: `Write \`knapsack(items, capacity)\` where \`items\` is a list of \`(weight, value)\` pairs with positive integer weights, and \`capacity\` is a non-negative integer. Return a pair \`(best_value, chosen)\`, where \`chosen\` is a sorted list of the **indexes** of the items taken.

Each item is used at most once. Build the full table and trace back to find the indexes. If several selections tie, any one is accepted. The starter packs greedily by value per unit weight, which is not optimal for whole items.`,
            starter: `def knapsack(items, capacity):
    order = sorted(range(len(items)), key=lambda i: items[i][1] / items[i][0], reverse=True)
    total, chosen = 0, []
    for i in order:
        w, v = items[i]
        if w <= capacity:
            capacity -= w
            total += v
            chosen.append(i)
    return total, sorted(chosen)
`,
            solution: `def knapsack(items, capacity):
    n = len(items)
    best = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        w, v = items[i - 1]
        for c in range(capacity + 1):
            best[i][c] = best[i - 1][c]
            if w <= c and best[i - 1][c - w] + v > best[i][c]:
                best[i][c] = best[i - 1][c - w] + v
    chosen, c = [], capacity
    for i in range(n, 0, -1):
        if best[i][c] != best[i - 1][c]:
            chosen.append(i - 1)
            c -= items[i - 1][0]
    return best[n][capacity], sorted(chosen)
`,
            tests: [
              { name: "no items", check: "knapsack([], 10) == (0, [])" },
              { name: "zero capacity", check: "knapsack([(1, 5), (2, 7)], 0) == (0, [])" },
              { name: "an item heavier than the capacity is skipped", check: "knapsack([(11, 100), (3, 4)], 10) == (4, [1])" },
              { name: "beats greedy on the hiking example", check: "knapsack([(6, 30), (5, 20), (5, 20), (1, 3)], 10) == (40, [1, 2])" },
              { name: "the chosen items fit and add up", check: "(lambda r, it: sum(it[i][0] for i in r[1]) <= 15 and sum(it[i][1] for i in r[1]) == r[0] == 26)(knapsack([(5, 10), (4, 7), (6, 9), (3, 5), (7, 11)], 15), [(5, 10), (4, 7), (6, 9), (3, 5), (7, 11)])" },
            ],
            hints: [
              "best[i][c] is the best value using the first i items with capacity c.",
              "Trace back from best[n][capacity]: if the value differs from the row above, item i − 1 was taken, so subtract its weight.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is the O(nW) knapsack algorithm called pseudo-polynomial?",
              options: [
                "Its time grows with the value of W, not its bit length",
                "It is polynomial only while the number of items stays small",
                "It returns a value near the optimum, not the exact one",
                "It runs in polynomial time only on average",
              ],
              answer: 0,
              feedback: [
                "Correct: adding digits to W multiplies the table size, even though the input grows only slightly.",
                "The problem is W, not n; the algorithm is linear in n for fixed W.",
                "The DP is exact: it always finds the optimal value.",
                "The bound O(nW) is a worst-case bound, not an average.",
              ],
              explain: "Input size counts the bits of W, about log2 W. Time proportional to W is therefore exponential in input size.",
            },
            {
              type: "scenario",
              scenario: "A delivery firm loads parcels into vans by weight in grams. Each van takes up to 1,500,000 grams and there are 300 parcels per van.",
              prompt: "Is the O(nW) DP table a sensible approach as written?",
              options: [
                "Hardly: it needs about 450 million cells per van",
                "Yes: 300 parcels per van is a small value of n",
                "No: only trying every subset solves knapsack exactly",
                "Yes, as long as the parcels are sorted by weight first",
              ],
              answer: 0,
              feedback: [
                "Correct: 300 × 1,500,000 = 450 million cells, which is heavy in memory and time, especially for every van.",
                "n is small but W is large, and the table size is their product.",
                "The DP is an exact alternative to enumerating subsets; it is just limited by W.",
                "Sorting does not change the table size of nW.",
              ],
              explain: "The table has n × W = 450 million cells. Coarser units (for example 100-gram steps), a DP over value or a heuristic keep it practical.",
            },
          ],
          takeaways: [
            "0/1 knapsack: best[i][c] = max(skip, take) over the first i items and capacity c, in O(nW) time.",
            "Reconstruct choices by walking back up the table and subtracting weights of taken items.",
            "O(nW) is pseudo-polynomial: it depends on the value of W, not just on the input length.",
          ],
        },
        {
          id: "divide-and-conquer",
          title: "Divide and conquer beyond sorting: Karatsuba multiplication",
          objectives: [
            "Implement Karatsuba multiplication, which replaces four half-size products with three",
            "Derive its O(n^1.585) running time from the recurrence",
            "Describe when the faster algorithm actually wins and name a system that uses it",
          ],
          keyTerms: [
            { term: "Divide and conquer", definition: "Split a problem into smaller instances, solve them recursively, and combine the results." },
            { term: "Karatsuba multiplication", definition: "Multiplying two n-digit numbers with three half-size products instead of four, in O(n^log2 3) time." },
            { term: "Cut-off", definition: "The input size below which a recursive algorithm switches to a simpler method." },
            { term: "Closest pair", definition: "The problem of finding the two nearest points in a set, solvable in O(n log n) by divide and conquer." },
          ],
          body: `Merge sort showed you divide and conquer for sorting. The same idea speeds up problems that look nothing like sorting. The classic example is multiplying large integers, which every cryptography library and every arbitrary-precision arithmetic package must do.

## The schoolbook baseline

Multiplying two n-digit numbers by hand multiplies every digit of one by every digit of the other: n² single-digit products. You might hope divide and conquer helps. Split each number into a high half and a low half of n/2 digits, with p = 10^(n/2):

\`\`\`text
x = a * p + b          y = c * p + d

x * y = ac * p^2 + (ad + bc) * p + bd
\`\`\`

That needs four half-size products: ac, ad, bc and bd. The recurrence is T(n) = 4T(n/2) + O(n), and the master theorem (lesson 1) says a = 4 > 2^1, so the leaves dominate: T(n) = Θ(n^(log2 4)) = Θ(n²). No gain.

## Karatsuba's trick

In 1960 Anatoly Karatsuba noticed that the middle term can be obtained from one product instead of two:

\`\`\`text
(a + b)(c + d) = ac + ad + bc + bd
so  ad + bc = (a + b)(c + d) - ac - bd
\`\`\`

You need ac and bd anyway, so three products suffice: ac, bd and (a + b)(c + d). The extra additions and subtractions are O(n). The recurrence becomes T(n) = 3T(n/2) + O(n), with a = 3 > 2, so T(n) = Θ(n^(log2 3)) ≈ Θ(n^1.585).

\`\`\`text
level    subproblems   size     single-digit products at the bottom
0        1             n
1        3             n/2
2        9             n/4
k        3^k           n/2^k    3^(log2 n) = n^1.585 leaves
\`\`\`

## Worked example

Multiply 1234 × 5678 with p = 100:

1. a = 12, b = 34, c = 56, d = 78.
2. ac = 12 × 56 = 672.
3. bd = 34 × 78 = 2652.
4. (a + b)(c + d) = 46 × 134 = 6164, so ad + bc = 6164 − 672 − 2652 = 2840.
5. Result: 672 × 10,000 + 2840 × 100 + 2652 = 6,720,000 + 284,000 + 2652 = 7,006,652.

The program below runs the same recursion until one number is a single digit and counts the single-digit products. When one number is a single digit and the other has k digits, that is k products.

\`\`\`python
count = [0]

def karatsuba(x, y):
    if x < 10 or y < 10:
        count[0] += len(str(x)) * len(str(y))
        return x * y
    half = max(len(str(x)), len(str(y))) // 2
    p = 10 ** half
    a, b = divmod(x, p)
    c, d = divmod(y, p)
    ac = karatsuba(a, c)
    bd = karatsuba(b, d)
    mid = karatsuba(a + b, c + d) - ac - bd
    return ac * p * p + mid * p + bd

x, y = 1234, 5678
print(karatsuba(x, y), x * y, "single-digit products:", count[0])
count[0] = 0
x, y = 31415926, 27182818
print(karatsuba(x, y) == x * y, "single-digit products:", count[0], "schoolbook:", 8 * 8)
\`\`\`

\`\`\`output
7006652 7006652 single-digit products: 14
True single-digit products: 36 schoolbook: 64
\`\`\`

For 4 digits the recursion used 14 single-digit products instead of the schoolbook 16; for 8 digits, 36 instead of 64. The ideal counts are 3² = 9 and 3³ = 27; the extras appear because a + b can carry into an extra digit, making some subproblems slightly larger. The gap widens with size: at 1024 digits the ideal count is 3^10 = 59,049 against 1024² = 1,048,576.

:::warning Misconception: "the asymptotically faster algorithm is always faster"
Karatsuba does more additions, subtractions and bookkeeping per level. For small numbers the schoolbook method wins. Real implementations use a **cut-off**: CPython's integer multiplication uses the schoolbook method for small integers and switches to Karatsuba only above a size threshold. For very large numbers, libraries such as GMP switch again to methods based on the fast Fourier transform.
:::

## Designing a divide-and-conquer algorithm

Three questions decide whether the approach pays off:

1. **How many subproblems, and how big?** This fixes a and b in the recurrence. Karatsuba's whole contribution was reducing a from 4 to 3.
2. **How expensive is the combine step?** This fixes f(n). If combining costs as much as solving the problem directly, nothing is gained.
3. **Which term dominates?** Use the master theorem from lesson 1. If the leaves dominate, attack a; if the root dominates, attack the combine step.

Pushing the same idea further, Toom-Cook methods split numbers into three or more parts and need even fewer products relative to the number of parts, at the cost of more complicated combine steps.

## Another example: closest pair of points

Given n points in the plane, find the two closest. Checking all pairs is Θ(n²). Divide and conquer sorts the points by x, splits them at the median, solves each half, and then checks only points within distance δ of the dividing line, where δ is the best distance found in the halves. A geometric packing argument shows each such point needs comparing with only a constant number of neighbours in y-order, so the combine step is O(n), provided the points are also kept sorted by y, for example by merging the two halves as merge sort does. The recurrence T(n) = 2T(n/2) + O(n) gives O(n log n).

## Cost and trade-offs

| Method | Products of half-size numbers | Recurrence | Time |
|---|---|---|---|
| schoolbook split | 4 | 4T(n/2) + O(n) | Θ(n²) |
| Karatsuba | 3 | 3T(n/2) + O(n) | Θ(n^1.585) |

Divide and conquer wins when you can cut the number of subproblems or make the combine step cheaper. It costs recursion overhead and extra memory for temporary results, so practical code stops recursing below a tuned cut-off and uses the simple method there.`,
          exercise: {
            type: "code",
            language: "python",
            title: "Karatsuba with a cut-off",
            prompt: `Write \`karatsuba(x, y, small)\` that returns x × y for non-negative integers.

\`small(a, b)\` multiplies two numbers and stands in for the schoolbook method. Follow these rules:

- When both numbers are below 1000, return \`small(x, y)\`.
- Otherwise split both numbers at the same power of ten, about half the digits of the longer one, and use **three** recursive products.
- Use \`*\` yourself only to multiply by a power of ten.

The tests record every call to \`small\`, so they can see how large the products are and how their number grows: about 27 times more for 192 digits than for 24, where four products would need 64 times more. The starter gives correct answers but makes four recursive products, so it saves nothing.`,
            starter: `def karatsuba(x, y, small):
    if x < 1000 and y < 1000:
        return small(x, y)
    half = max(len(str(x)), len(str(y))) // 2
    p = 10 ** half
    a, b = divmod(x, p)
    c, d = divmod(y, p)
    ac = karatsuba(a, c, small)
    bd = karatsuba(b, d, small)
    mid = karatsuba(a, d, small) + karatsuba(b, c, small)
    return ac * p * p + mid * p + bd
`,
            solution: `def karatsuba(x, y, small):
    if x < 1000 and y < 1000:
        return small(x, y)
    half = max(len(str(x)), len(str(y))) // 2
    p = 10 ** half
    a, b = divmod(x, p)
    c, d = divmod(y, p)
    ac = karatsuba(a, c, small)
    bd = karatsuba(b, d, small)
    mid = karatsuba(a + b, c + d, small) - ac - bd
    return ac * p * p + mid * p + bd
`,
            tests: [
              { name: "small numbers go straight to small()", check: "(lambda log: (karatsuba(7, 8, lambda a, b: (log.append((a, b)), a * b)[1]), len(log)))([]) == (56, 1)" },
              { name: "zero and numbers of different lengths", check: "karatsuba(0, 123456, lambda a, b: a * b) == 0 and karatsuba(7, 987654321, lambda a, b: a * b) == 6913580247" },
              { name: "the worked example", check: "karatsuba(1234, 5678, lambda a, b: a * b) == 7006652" },
              { name: "agrees with * on many pairs", check: "all(karatsuba(x, y, lambda a, b: a * b) == x * y for x in range(0, 60000, 1777) for y in range(3, 9000000, 700001))" },
              { name: "every product passed to small() is below 1000", check: "(lambda log: (karatsuba(31415926, 27182818, lambda a, b: (log.append((a, b)), a * b)[1]), len(log) > 0 and all(0 <= v < 1000 for pair in log for v in pair)))([]) == (31415926 * 27182818, True)" },
              { name: "three recursive products at every level, not two or four", check: "(lambda calls: 15 * calls(24) < calls(192) < 56 * calls(24))(lambda n: (lambda x, y, log: len(log) if karatsuba(x, y, lambda a, b: (log.append(1), a * b)[1]) == x * y else 0)(int(str(7**400)[:n]), int(str(11**400)[:n]), []))" },
            ],
            hints: [
              "You already compute ac and bd. One more product, (a + b)(c + d), contains everything else you need.",
              "ad + bc = (a + b)(c + d) − ac − bd, so mid needs one recursive call and two subtractions.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which identity lets Karatsuba compute ad + bc with a single extra multiplication?",
              options: [
                "(a + b)(c + d) − ac − bd = ad + bc",
                "(a − b)(c − d) = ac − bd for any digits",
                "ad + bc = (a + c)(b + d)",
                "ad + bc = ac × bd",
              ],
              answer: 0,
              feedback: [
                "Correct: expanding (a + b)(c + d) gives ac + ad + bc + bd, and ac and bd are already needed.",
                "Expanding gives ac − ad − bc + bd, so this identity is false as written.",
                "(a + c)(b + d) expands to ab + ad + bc + cd, which contains unwanted terms.",
                "Products do not combine like that; this is not an algebraic identity.",
              ],
              explain: "Since ac and bd are computed anyway, one product (a + b)(c + d) and two subtractions give the middle term.",
            },
            {
              type: "scenario",
              scenario: "A developer replaces schoolbook multiplication with a pure recursive Karatsuba for every integer, including 2-digit ones, and the benchmark gets slower.",
              prompt: "What is the most likely explanation?",
              options: [
                "On small numbers its overhead outweighs its savings",
                "Karatsuba is slower than schoolbook at every size",
                "The recurrence was wrong: Karatsuba is really Θ(n²)",
                "Python cannot recurse on integers",
              ],
              answer: 0,
              feedback: [
                "Correct: the extra additions and recursion cost more than the products they save. Real implementations switch methods at a tuned size.",
                "For large enough numbers Karatsuba wins, which is why CPython uses it above a threshold.",
                "3T(n/2) + O(n) solves to Θ(n^1.585), which is genuinely smaller than n².",
                "Recursion on integers works; the overhead is the issue, not a language limit.",
              ],
              explain: "Constant factors dominate for small inputs. Production code uses schoolbook below a cut-off and Karatsuba above it.",
            },
          ],
          takeaways: [
            "Splitting a multiplication into four half-size products gains nothing: Θ(n²).",
            "Karatsuba's identity needs three products, giving 3T(n/2) + O(n) = Θ(n^log2 3) ≈ Θ(n^1.585).",
            "Use a cut-off: asymptotically faster methods only win above some input size.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which greedy rule always maximises the number of non-overlapping meetings in one room?",
            options: [
              "Pick the meeting that finishes earliest",
              "Pick the shortest meeting first",
              "Pick the meeting that starts earliest",
              "Pick the meeting that overlaps the fewest others",
            ],
            answer: 0,
            feedback: [
              "Correct: take it, then repeat on the meetings that start once it ends. The exchange argument shows some optimal schedule starts with the earliest-finishing meeting.",
              "A short meeting can overlap two others that would both fit, as in the (1,4), (3,5), (4,7) example.",
              "One long early meeting can block many short ones.",
              "This sounds reasonable but has known counterexamples; it lacks an exchange-argument proof.",
            ],
            explain: "Earliest finish leaves the most room for the remaining meetings, and an exchange argument proves it optimal.",
          },
          {
            type: "fill",
            prompt: "Huffman coding of \"abracadabra\" (a:5, b:2, r:2, c:1, d:1) uses a total of ____ bits.",
            accept: ["23"],
            explain: "a gets a 1-bit code and b, r, c, d get 3-bit codes: 5·1 + 6·3 = 23 bits, against 33 for a fixed 3-bit code. Breaking ties differently can give other code lengths, but the total is always 23.",
          },
          {
            type: "debug",
            prompt: "This 0/1 knapsack row update lets an item be used more than once. Click the faulty line.",
            language: "python",
            code: "def knapsack_value(items, capacity):\n    best = [0] * (capacity + 1)\n    for w, v in items:\n        for c in range(w, capacity + 1):\n            best[c] = max(best[c], best[c - w] + v)\n    return best[capacity]",
            answerLine: 4,
            fix: "        for c in range(capacity, w - 1, -1):",
            explain: "With one row, iterating capacities upwards reads best[c − w] after it may already include this item. Iterating downwards reads only values from before the item was considered.",
          },
          {
            type: "scenario",
            scenario: "A spell checker suggests dictionary words close to a misspelling. It computes edit distance with a full table for each candidate word.",
            prompt: "What is the cost of comparing a 9-letter misspelling with one 8-letter candidate?",
            options: [
              "About 90 cells: (9 + 1) × (8 + 1) states with O(1) work each",
              "About 17 steps, the sum of the lengths",
              "About 2^17 steps, as every edit sequence is tried",
              "About 72 · log 72 steps for sorting the letters",
            ],
            answer: 0,
            feedback: [
              "Correct: the table has (m + 1)(n + 1) = 90 cells, each filled from three neighbours.",
              "That would be a linear-time algorithm; edit distance via the table is O(mn).",
              "DP avoids enumerating edit sequences; that is the point of the table.",
              "No sorting is involved in edit distance.",
            ],
            explain: "Edit distance has (m + 1)(n + 1) states with constant work each: 10 × 9 = 90 cells.",
          },
          {
            type: "multi",
            prompt: "Which statements about dynamic programming are correct? Select all that apply.",
            options: [
              "Time is roughly the number of states multiplied by the work per transition",
              "Tabulation lets you choose an evaluation order that can save memory",
              "Memoisation is required for a solution to count as dynamic programming",
              "A DP gives the optimal value but never the solution that achieves it",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: for example, (m + 1)(n + 1) states at O(1) each gives O(mn).",
              "Correct: keeping only the previous row is possible when you fill row by row.",
              "Bottom-up tables are equally dynamic programming; memoisation is one evaluation strategy.",
              "Tracing back through the table reconstructs the decisions, as in knapsack and edit distance.",
            ],
            explain: "DP is defined by states and transitions; memoisation and tabulation are evaluation strategies, and reconstruction recovers the solution.",
          },
          {
            type: "single",
            prompt: "Which recurrence describes Karatsuba multiplication of two n-digit numbers?",
            options: ["T(n) = 3T(n/2) + O(n)", "T(n) = 4T(n/2) + O(n)", "T(n) = 2T(n/2) + O(n)", "T(n) = T(n − 1) + O(n)"],
            answer: 0,
            feedback: [
              "Correct: three half-size products plus linear-time additions, giving Θ(n^1.585).",
              "That is the naive four-product split, which is still Θ(n²).",
              "That would be Θ(n log n) and is the merge sort recurrence.",
              "That describes peeling off one digit at a time, which is quadratic.",
            ],
            explain: "Three recursive products of half size plus O(n) additions and shifts: T(n) = 3T(n/2) + O(n).",
          },
        ],
      },
    },
    {
      id: "advanced-graphs-intractability",
      title: "Advanced graph algorithms and intractability",
      summary: "Order dependencies, find strongly connected components, build minimum spanning trees, handle negative weights and all-pairs paths, compute maximum flows, and recognise NP-hard problems.",
      lessons: [
        {
          id: "topological-sort-scc",
          title: "Topological sort and strongly connected components",
          objectives: [
            "Produce a topological order with Kahn's algorithm and detect cycles",
            "Trace Kosaraju's two-pass algorithm for strongly connected components",
            "State the O(V + E) cost of both and explain where they are used",
          ],
          keyTerms: [
            { term: "DAG", definition: "A directed acyclic graph: directed edges and no cycles." },
            { term: "Topological order", definition: "A listing of a DAG's vertices in which every edge goes from an earlier vertex to a later one." },
            { term: "In-degree", definition: "The number of edges pointing into a vertex." },
            { term: "Strongly connected component", definition: "A maximal set of vertices in which every vertex can reach every other along directed edges." },
          ],
          body: `Build tools, package managers, spreadsheets and university timetables all face the same question: given "X must come before Y" rules, in what order can everything be done? The rules form a directed graph. If it has no cycles, it is a **DAG**, and a **topological order** lists the vertices so that every edge points forwards. If it has cycles, you want to find them, and the tool that groups vertices by mutual reachability is **strongly connected components**.

## Kahn's algorithm

A vertex with **in-degree** 0 has no prerequisites, so it can go first.

1. Compute every vertex's in-degree.
2. Put all in-degree-0 vertices in a "ready" collection.
3. Repeatedly remove a ready vertex, append it to the order, and decrement the in-degree of each of its successors. Any successor that reaches 0 becomes ready.
4. If the order ends up shorter than the number of vertices, the leftovers all sit on or behind a cycle: no topological order exists.

Each vertex is added once and each edge decremented once, so Kahn's algorithm runs in **O(V + E)** time. Using a min-heap as the ready collection gives the alphabetically smallest valid order, at O((V + E) log V); a plain queue gives some valid order.

## Worked example

Six courses with prerequisites. An edge u → v means "u before v".

\`\`\`text
intro --> data ---> algo ---> compilers
  |         |        ^
  |         v        |
  |        db        |
  +-----> maths -----+
\`\`\`

\`\`\`python
import heapq

def kahn(graph):
    indegree = {v: 0 for v in graph}
    for v in graph:
        for w in graph[v]:
            indegree[w] += 1
    ready = [v for v in graph if indegree[v] == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        v = heapq.heappop(ready)
        order.append(v)
        for w in graph[v]:
            indegree[w] -= 1
            if indegree[w] == 0:
                heapq.heappush(ready, w)
    if len(order) < len(graph):
        return None
    return order

courses = {
    "intro": ["data", "maths"],
    "maths": ["algo"],
    "data": ["algo", "db"],
    "algo": ["compilers"],
    "db": [],
    "compilers": [],
}
print(kahn(courses))
courses["compilers"] = ["intro"]
print(kahn(courses))
\`\`\`

\`\`\`output
['intro', 'data', 'db', 'maths', 'algo', 'compilers']
None
\`\`\`

1. In-degrees: intro 0, data 1, maths 1, db 1, algo 2, compilers 1. Only intro is ready.
2. Take intro: data and maths drop to 0. The heap returns "data" before "maths" alphabetically.
3. Take data: algo drops to 1, db to 0. Ready: db, maths. Take db, then maths, which drops algo to 0.
4. Take algo, then compilers. All six placed.
5. Adding compilers → intro creates a cycle; no vertex on it ever reaches in-degree 0, so the function returns None.

:::warning Misconception: "a DAG has exactly one topological order"
Most DAGs have many. In the example, db and maths can swap places. Tools that need reproducible output, such as build systems, add a tie-breaking rule. The order is unique only when the DAG contains a path through every vertex.
:::

## DFS-based topological sort

There is a second linear-time method. Run depth-first search and record each vertex when it *finishes*, that is, after all its descendants are done. Reversing that finish order gives a topological order: when an edge u → v exists in a DAG, v always finishes before u, so u comes first after the reversal. If the DFS ever meets an edge back to a vertex that is still in progress, that edge closes a cycle. Kahn's algorithm is easier to make deterministic and does not recurse; the DFS method leads directly into the next idea, which also depends on finish times.

## Strongly connected components

In a directed graph, u and v are in the same **strongly connected component (SCC)** when each can reach the other. Collapsing every SCC to a single vertex always gives a DAG, called the condensation, so SCCs are how you "topologically sort a graph that has cycles".

**Kosaraju's algorithm** uses two depth-first searches:

1. Run DFS over the whole graph and record vertices in the order they *finish*.
2. Reverse every edge. Take vertices in decreasing finish time; each DFS on the reversed graph from an unassigned vertex collects exactly one SCC.

The vertex that finishes last lies in a "source" component. In the reversed graph, that component cannot escape into others, so the second DFS is trapped inside it. Both passes are O(V + E). Tarjan's algorithm finds the same components in a single DFS using low-link values.

\`\`\`text
A -> B -> C -> A          SCC {A, B, C}
B -> E -> F -> G -> E     SCC {E, F, G}
C -> D -> H,  G -> H      D and H are each their own SCC
\`\`\`

\`\`\`python
def kosaraju(graph):
    seen, finished = set(), []
    for start in graph:
        if start in seen:
            continue
        seen.add(start)
        stack = [(start, iter(graph[start]))]
        while stack:
            v, children = stack[-1]
            for w in children:
                if w not in seen:
                    seen.add(w)
                    stack.append((w, iter(graph[w])))
                    break
            else:
                stack.pop()
                finished.append(v)
    reverse = {v: [] for v in graph}
    for v in graph:
        for w in graph[v]:
            reverse[w].append(v)
    components, assigned = [], set()
    for start in reversed(finished):
        if start in assigned:
            continue
        component, stack = [], [start]
        assigned.add(start)
        while stack:
            v = stack.pop()
            component.append(v)
            for w in reverse[v]:
                if w not in assigned:
                    assigned.add(w)
                    stack.append(w)
        components.append(sorted(component))
    return components

g = {
    "A": ["B"], "B": ["C", "E"], "C": ["A", "D"], "D": ["H"],
    "E": ["F"], "F": ["G"], "G": ["E", "H"], "H": [],
}
print(kosaraju(g))
\`\`\`

\`\`\`output
[['A', 'B', 'C'], ['E', 'F', 'G'], ['D'], ['H']]
\`\`\`

The DFS is written with an explicit stack of iterators, so it does not hit Python's recursion limit on long paths. The components come out in topological order of the condensation: {A, B, C} first, H last.

## Real systems and trade-offs

Python's standard library includes \`graphlib.TopologicalSorter\`, which also reports cycles. Package managers order installations topologically, and spreadsheets recompute cells in topological order of their formula dependencies, reporting a circular reference when a cycle exists. SCCs find mutually recursive functions in compilers and tightly linked clusters of web pages. Both algorithms need the whole graph in memory with adjacency lists: O(V + E) space, and Kosaraju also builds the reversed graph, doubling the edge storage. Tarjan's algorithm avoids that copy at the cost of trickier code.`,
          exercise: {
            type: "code",
            language: "python",
            title: "Topological order or cycle",
            prompt: `Write \`topo_order(n, edges)\` for vertices 0..n−1 and a list of directed edges \`(u, v)\` meaning "u before v". Return the **smallest** topological order in lexicographic terms (always take the smallest ready vertex, using \`heapq\`), or \`None\` if the graph has a cycle.

The starter returns the vertices sorted by out-degree, which is not a valid ordering rule and ignores cycles.`,
            starter: `def topo_order(n, edges):
    out = [0] * n
    for u, v in edges:
        out[u] += 1
    return sorted(range(n), key=lambda v: -out[v])
`,
            solution: `import heapq


def topo_order(n, edges):
    graph = [[] for _ in range(n)]
    indegree = [0] * n
    for u, v in edges:
        graph[u].append(v)
        indegree[v] += 1
    ready = [v for v in range(n) if indegree[v] == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        u = heapq.heappop(ready)
        order.append(u)
        for v in graph[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                heapq.heappush(ready, v)
    return order if len(order) == n else None
`,
            tests: [
              { name: "empty graph", check: "topo_order(0, []) == []" },
              { name: "no edges gives 0..n-1", check: "topo_order(3, []) == [0, 1, 2]" },
              { name: "respects every edge, smallest first", check: "topo_order(4, [(3, 1), (2, 1), (1, 0)]) == [2, 3, 1, 0]" },
              { name: "disconnected parts interleave by number", check: "topo_order(5, [(4, 0), (3, 2)]) == [1, 3, 2, 4, 0]" },
              { name: "detects a cycle", check: "topo_order(3, [(0, 1), (1, 2), (2, 0)]) is None" },
              { name: "a self-loop is a cycle", check: "topo_order(2, [(0, 1), (1, 1)]) is None" },
            ],
            hints: [
              "Count in-degrees, then push every vertex with in-degree 0 onto a heap.",
              "Pop the smallest, append it, and decrement its successors; push any that reach 0.",
              "If fewer than n vertices were output, there is a cycle.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Kahn's algorithm finishes with 7 of 10 vertices in its output. What does that tell you?",
              options: [
                "There is a cycle among the leftover vertices",
                "The graph is disconnected into separate parts",
                "The heap ran out of memory before finishing",
                "The 3 vertices have no outgoing edges at all",
              ],
              answer: 0,
              feedback: [
                "Correct: vertices on or behind a cycle always keep an incoming edge from the cycle.",
                "Disconnected DAGs are fine: each part has its own in-degree-0 vertices.",
                "Kahn's algorithm only stores ready vertices; memory is not the issue.",
                "Vertices with no outgoing edges are sinks, and sinks are output normally once their in-degree reaches 0.",
              ],
              explain: "In a DAG every vertex eventually reaches in-degree 0. Leftover vertices mean some in-degree never dropped to 0, which only happens with a cycle.",
            },
            {
              type: "multi",
              prompt: "Which statements about strongly connected components are true? Select all that apply.",
              options: [
                "Collapsing each SCC to one vertex always produces a DAG",
                "Kosaraju's algorithm runs in O(V + E) time",
                "Every weakly connected directed graph is a single SCC",
                "A DAG with V vertices has exactly one SCC",
              ],
              answers: [0, 1],
              feedback: [
                "Correct: a cycle between components would merge them into one SCC.",
                "Correct: two depth-first searches plus building the reversed graph.",
                "Weak connectivity ignores edge directions; a path A → B → C is weakly connected but has three SCCs.",
                "Every vertex of a DAG is its own SCC, so there are V of them.",
              ],
              explain: "SCCs partition a directed graph; the condensation is a DAG; Kosaraju is linear; a DAG's SCCs are single vertices.",
            },
          ],
          takeaways: [
            "Kahn's algorithm repeatedly removes in-degree-0 vertices: O(V + E), and leftovers reveal a cycle.",
            "Strongly connected components group mutually reachable vertices; their condensation is a DAG.",
            "Kosaraju finds SCCs with a DFS for finish order and a DFS on the reversed graph, in O(V + E).",
          ],
        },
        {
          id: "minimum-spanning-trees",
          title: "Minimum spanning trees: Kruskal and Prim",
          objectives: [
            "State the cut property and use it to justify MST algorithms",
            "Run Kruskal's algorithm with union-find and Prim's algorithm with a heap",
            "Compare their costs and choose between them",
          ],
          keyTerms: [
            { term: "Spanning tree", definition: "A subset of edges that connects all vertices with no cycles; it has exactly V − 1 edges." },
            { term: "Minimum spanning tree", definition: "A spanning tree with the smallest possible total edge weight." },
            { term: "Cut", definition: "A split of the vertices into two non-empty groups; edges with one end in each group cross the cut." },
            { term: "Cut property", definition: "For any cut, a crossing edge of strictly smallest weight belongs to every minimum spanning tree." },
          ],
          body: `A company wants to link six offices with fibre. It has quotes for some pairs of offices, and any office can relay traffic, so it only needs the cheapest set of links that connects everything. That set is a **minimum spanning tree (MST)**: connected, no cycles (a cycle always contains an edge you could drop), and minimum total weight. With V vertices it has exactly V − 1 edges.

## The cut property

Split the vertices into two groups, S and the rest. That is a **cut**. Any spanning tree must use at least one edge crossing it, or the two sides would be disconnected.

**Cut property**: if e is the strictly lightest edge crossing some cut, then e is in every MST.

Proof by exchange: suppose an MST T does not contain e = (u, v). Adding e to T creates a cycle, and that cycle must cross the cut a second time through some other edge f. Removing f leaves a spanning tree again, and since e is lighter than f, the new tree is lighter than T, contradicting T's minimality. (When there are ties, the same argument shows that *some* MST contains a lightest crossing edge.)

Both classic algorithms are greedy, and the cut property is what makes their greed safe.

## Kruskal's algorithm

Sort all edges by weight. Go through them in order and keep an edge if it joins two different components, which union-find (module 2) checks in near-constant amortised time. Each kept edge is the lightest crossing the cut between its own component and everything else, so the cut property applies.

Cost: sorting dominates at **O(E log E)**, which is the same as O(E log V) because E ≤ V². The union-find work is O(E α(V)).

## Prim's algorithm

Grow one tree from a start vertex. Keep a min-heap of edges leaving the tree; repeatedly pop the lightest edge that reaches a new vertex and add it. Each such edge is the lightest crossing the cut between the tree and the rest.

Cost with a binary heap: **O(E log V)**. Each edge is pushed at most twice and each heap operation is O(log E) = O(log V).

## Worked example

\`\`\`text
          4           10
    A ---------- B ---------- D
    |          /              | \\
   2|      5 /               4|  \\ 11
    |      /                  |   \\
    C ---------- E -----------+    F
          3       \\_______________/
                          6
edges: A-B 4, A-C 2, B-C 5, B-D 10, C-E 3, E-D 4, D-F 11, E-F 6
\`\`\`

\`\`\`python
import heapq

edges = [
    (4, "A", "B"), (2, "A", "C"), (5, "B", "C"), (10, "B", "D"),
    (3, "C", "E"), (4, "E", "D"), (11, "D", "F"), (6, "E", "F"),
]

def kruskal(vertices, edges):
    parent = {v: v for v in vertices}
    size = {v: 1 for v in vertices}
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    tree = []
    for w, u, v in sorted(edges):
        ru, rv = find(u), find(v)
        if ru != rv:
            if size[ru] < size[rv]:
                ru, rv = rv, ru
            parent[rv] = ru
            size[ru] += size[rv]
            tree.append((u, v, w))
    return tree

def prim(vertices, edges, start):
    adj = {v: [] for v in vertices}
    for w, u, v in edges:
        adj[u].append((w, v))
        adj[v].append((w, u))
    in_tree, tree = {start}, []
    heap = [(w, start, v) for w, v in adj[start]]
    heapq.heapify(heap)
    while heap:
        w, u, v = heapq.heappop(heap)
        if v in in_tree:
            continue
        in_tree.add(v)
        tree.append((u, v, w))
        for w2, x in adj[v]:
            if x not in in_tree:
                heapq.heappush(heap, (w2, v, x))
    return tree

vertices = "ABCDEF"
k = kruskal(vertices, edges)
p = prim(vertices, edges, "A")
print("Kruskal:", k, "total", sum(w for _, _, w in k))
print("Prim:   ", p, "total", sum(w for _, _, w in p))
\`\`\`

\`\`\`output
Kruskal: [('A', 'C', 2), ('C', 'E', 3), ('A', 'B', 4), ('E', 'D', 4), ('E', 'F', 6)] total 19
Prim:    [('A', 'C', 2), ('C', 'E', 3), ('A', 'B', 4), ('E', 'D', 4), ('E', 'F', 6)] total 19
\`\`\`

Kruskal, step by step through the sorted edges:

1. A-C (2): different components, keep.
2. C-E (3): keep. {A, C, E}.
3. A-B (4): keep. Then E-D (4): keep. {A, B, C, D, E}.
4. B-C (5): B and C already connected, skip (it would close a cycle).
5. E-F (6): keep. Five edges for six vertices: done, total 19. B-D (10) and D-F (11) are never needed.

Prim from A happens to add the same edges in the same order. That is not guaranteed in general, but the total weight always matches. This \`find\` uses *path halving* (each node jumps to its grandparent), a one-pass variant of path compression, and the unions attach the smaller tree under the larger.

:::warning Misconception: "the MST contains the shortest path between every pair of vertices"
The MST minimises the *total* weight, not individual routes. Here the MST route from B to D is B-A-C-E-D, costing 4 + 2 + 3 + 4 = 13, while the direct edge B-D costs 10. For shortest routes use Dijkstra or Bellman-Ford.
:::

## Stale heap entries in Prim

The Prim code above is the "lazy" version: it never removes an edge from the heap when a better one appears, it just skips edges whose far end is already in the tree. The heap can therefore hold up to E entries, so each operation costs O(log E). Since E ≤ V², log E ≤ 2 log V, and the total is still O(E log V). An "eager" version keeps one entry per vertex and lowers its key when a cheaper edge appears; with a Fibonacci heap that variant reaches O(E + V log V), but binary heaps are simpler and usually faster in practice.

## Cost and trade-offs

| | Kruskal | Prim (binary heap) |
|---|---|---|
| time | O(E log E) | O(E log V) |
| main structure | sorted edge list + union-find | adjacency lists + heap |
| suits | sparse graphs, edges given as a list | sparse graphs, adjacency lists available |
| disconnected input | gives a minimum spanning forest | spans only the start's component |

On dense graphs, where E is close to V², Prim with a plain array of best edges instead of a heap takes O(V²), which beats both.

If the graph is disconnected, no spanning tree exists. Kruskal naturally returns a minimum spanning *forest*, one tree per component; Prim must be restarted from each unreached vertex. MSTs are used in network design, in clustering (remove the k − 1 heaviest MST edges to get k clusters), and as a building block of the 2-approximation for metric travelling-salesperson tours.`,
          exercise: {
            type: "code",
            language: "python",
            title: "Minimum spanning forest with Kruskal",
            prompt: `Write \`spanning_forest(n, edges)\` for vertices 0..n−1 and undirected edges \`(u, v, w)\`. Return a pair \`(total_weight, components)\`: the total weight of a minimum spanning **forest** (an MST of each connected component) and the number of connected components.

Use Kruskal's algorithm with union-find. Parallel edges and ties may occur. The starter adds up the n − 1 cheapest edges, which can create cycles and ignores disconnection.`,
            starter: `def spanning_forest(n, edges):
    cheapest = sorted(w for u, v, w in edges)[: max(n - 1, 0)]
    return sum(cheapest), 1
`,
            solution: `def spanning_forest(n, edges):
    parent = list(range(n))
    rank = [0] * n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total, components = 0, n
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru == rv:
            continue
        if rank[ru] < rank[rv]:
            ru, rv = rv, ru
        parent[rv] = ru
        if rank[ru] == rank[rv]:
            rank[ru] += 1
        total += w
        components -= 1
    return total, components
`,
            tests: [
              { name: "no vertices", check: "spanning_forest(0, []) == (0, 0)" },
              { name: "single vertex", check: "spanning_forest(1, []) == (0, 1)" },
              { name: "the six-office example", check: "spanning_forest(6, [(0, 1, 4), (0, 2, 2), (1, 2, 5), (1, 3, 10), (2, 4, 3), (4, 3, 4), (3, 5, 11), (4, 5, 6)]) == (19, 1)" },
              { name: "skips a cheap edge that closes a cycle", check: "spanning_forest(3, [(0, 1, 1), (1, 2, 1), (0, 2, 1), (0, 2, 0)]) == (1, 1)" },
              { name: "disconnected graph gives a forest", check: "spanning_forest(5, [(0, 1, 3), (1, 2, 1), (3, 4, 7)]) == (11, 2)" },
              { name: "negative weights are allowed", check: "spanning_forest(3, [(0, 1, -2), (1, 2, 5), (0, 2, 4)]) == (2, 1)" },
            ],
            hints: [
              "Sort edges by weight and keep a parent list for union-find.",
              "Keep an edge only when its endpoints have different roots; each kept edge reduces the component count by one.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Kruskal's algorithm skips an edge. What must be true of that edge?",
              options: [
                "Its endpoints already share a component",
                "It is lighter than some edge kept so far",
                "One of its endpoints has no other edges",
                "It is the heaviest edge in the whole graph",
              ],
              answer: 0,
              feedback: [
                "Correct: adding it would close a cycle, and a spanning tree has no cycles.",
                "Edges are processed in sorted order, so no kept edge is heavier than the one being examined.",
                "An edge to an otherwise isolated vertex is essential and is always kept.",
                "Many edges can be skipped, not only the heaviest one.",
              ],
              explain: "Kruskal skips exactly the edges whose endpoints union-find reports as already connected.",
            },
            {
              type: "scenario",
              scenario: "A city has a minimum spanning tree of its road network. A planner uses the tree's path between two districts as the fastest route between them.",
              prompt: "What is wrong with this?",
              options: [
                "An MST minimises total weight, not each pair's distance",
                "Nothing: every path in an MST is a shortest path",
                "MSTs only exist for directed graphs",
                "The MST path is always longer than the shortest path",
              ],
              answer: 0,
              feedback: [
                "Correct: in the example the MST path from B to D costs 13 while the direct edge costs 10.",
                "Counterexamples are common; the MST ignores pairwise routes.",
                "MSTs are defined for undirected weighted graphs.",
                "Sometimes the MST path is a shortest path; it is just not guaranteed.",
              ],
              explain: "MSTs and shortest-path trees optimise different things. Use a shortest-path algorithm for routes.",
            },
          ],
          takeaways: [
            "The cut property (a strictly lightest crossing edge is in every MST) justifies the greedy MST algorithms.",
            "Kruskal sorts edges and uses union-find: O(E log E). Prim grows a tree with a heap: O(E log V).",
            "On disconnected graphs Kruskal gives a minimum spanning forest; MST paths are not shortest paths.",
          ],
        },
        {
          id: "shortest-paths-general",
          title: "Shortest paths beyond Dijkstra: Bellman-Ford and Floyd-Warshall",
          objectives: [
            "Explain why Dijkstra's algorithm fails with negative edge weights",
            "Run Bellman-Ford and use an extra round to detect negative cycles",
            "Compute all-pairs shortest paths with Floyd-Warshall and compare costs",
          ],
          keyTerms: [
            { term: "Relaxation", definition: "Checking whether going through u gives v a shorter distance, and updating v if so." },
            { term: "Negative cycle", definition: "A cycle whose edge weights sum to less than zero; repeating it makes paths arbitrarily cheap." },
            { term: "Bellman-Ford", definition: "A single-source algorithm that relaxes every edge V − 1 times, allowing negative weights." },
            { term: "Floyd-Warshall", definition: "An all-pairs algorithm that allows each vertex in turn as an intermediate stop, in O(V³) time." },
          ],
          body: `[Dijkstra's algorithm](#/course/algorithms-data-structures) finalises the closest unsettled vertex, trusting that no later path can be cheaper. With non-negative weights that is true. With a negative edge it is not: a longer route can end with a discount. Negative weights are not exotic. They model refunds, energy regained going downhill, or log-transformed exchange rates when looking for arbitrage.

## Dijkstra breaks on a negative edge

\`\`\`text
        4
   S ------> A ---2---> C
   |         ^
  5|         | -3
   v         |
   B --------+
\`\`\`

The true distance to A is 5 − 3 = 2 via B. Dijkstra settles A first at distance 4 and never revisits it:

\`\`\`python
import heapq

def dijkstra_settled(graph, s):
    dist, done, heap = {s: 0}, set(), [(0, s)]
    while heap:
        d, u = heapq.heappop(heap)
        if u in done:
            continue
        done.add(u)
        for v, w in graph.get(u, []):
            if v not in done and d + w < dist.get(v, float("inf")):
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return dist

print(dijkstra_settled({"S": [("A", 4), ("B", 5)], "B": [("A", -3)], "A": [("C", 2)]}, "S"))
\`\`\`

\`\`\`output
{'S': 0, 'A': 4, 'B': 5, 'C': 6}
\`\`\`

Both A and C are wrong: the true values are 2 and 4.

## Bellman-Ford

Bellman-Ford makes no assumption about order. It simply **relaxes** every edge, over and over: if dist[u] + w < dist[v], set dist[v] = dist[u] + w.

Why V − 1 rounds? A shortest path with no repeated vertex has at most V − 1 edges. After round k, every vertex whose shortest path uses at most k edges has its correct distance, by induction. So after V − 1 rounds all distances are final, *if no negative cycle is reachable*. Each round touches all E edges: **O(VE)** time, O(V) space.

**Negative cycles.** If a negative cycle is reachable from the source, going round it again always helps, so no shortest path exists. Detect it with one extra round: if any edge can still be relaxed after V − 1 rounds, a negative cycle is reachable.

## Worked example

\`\`\`python
INF = float("inf")

def bellman_ford(vertices, edges, source):
    dist = {v: INF for v in vertices}
    dist[source] = 0
    for round_number in range(1, len(vertices)):
        changed = False
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        print("after round", round_number, dist)
        if not changed:
            break
    for u, v, w in edges:
        if dist[u] + w < dist[v]:
            return None
    return dist

vertices = ["S", "A", "B", "C"]
edges = [("S", "A", 4), ("S", "B", 5), ("B", "A", -3), ("A", "C", 2)]
print(bellman_ford(vertices, edges, "S"))
edges.append(("C", "B", -1))
print(bellman_ford(vertices, edges, "S"))
\`\`\`

\`\`\`output
after round 1 {'S': 0, 'A': 2, 'B': 5, 'C': 4}
after round 2 {'S': 0, 'A': 2, 'B': 5, 'C': 4}
{'S': 0, 'A': 2, 'B': 5, 'C': 4}
after round 1 {'S': 0, 'A': 2, 'B': 3, 'C': 4}
after round 2 {'S': 0, 'A': 0, 'B': 1, 'C': 2}
after round 3 {'S': 0, 'A': -2, 'B': -1, 'C': 0}
None
\`\`\`

1. Round 1 processes S→A (A = 4), S→B (B = 5), B→A (A = 5 − 3 = 2) and A→C (C = 4). The edge order happened to be favourable, so everything is right after one round.
2. Round 2 changes nothing, so the loop stops early: an easy optimisation.
3. Adding C→B with weight −1 creates the cycle A→C→B→A with weight 2 − 1 − 3 = −2. Distances keep falling each round, and the extra check finds a still-relaxable edge, so the function returns None.

Using \`float("inf")\` matters: inf + w stays inf for any finite w, so unreachable vertices never relax their neighbours.

## Recovering the route itself

Distances alone rarely satisfy a user who wants directions. Whenever a relaxation succeeds, record the predecessor: pred[v] = u. After the algorithm finishes, follow pred back from the target to the source and reverse the list. That costs O(V) per route and O(V) extra space. In the first example the predecessors are pred[A] = B, pred[B] = S and pred[C] = A, so the cheapest route to C is S → B → A → C, with cost 5 − 3 + 2 = 4.

## Floyd-Warshall: all pairs at once

To get distances between *every* pair, Floyd-Warshall keeps a V × V matrix d and, for each vertex k in turn, asks whether going through k improves any pair:

\`\`\`text
for k in vertices:
    for i in vertices:
        for j in vertices:
            d[i][j] = min(d[i][j], d[i][k] + d[k][j])
\`\`\`

After processing k, d[i][j] is the shortest path whose intermediate vertices all come from the ones processed so far. That is a dynamic program over "which intermediates are allowed". It costs **O(V³)** time and O(V²) space, handles negative edges, and reveals a negative cycle when some d[i][i] becomes negative.

\`\`\`python
INF = float("inf")

def floyd_warshall(n, edges):
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        d[u][v] = min(d[u][v], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    return d

edges = [(0, 1, 3), (1, 2, -2), (0, 2, 4), (2, 3, 2), (3, 0, 1)]
for row in floyd_warshall(4, edges):
    print(row)
\`\`\`

\`\`\`output
[0, 3, 1, 3]
[1, 0, -2, 0]
[3, 6, 0, 2]
[1, 4, 2, 0]
\`\`\`

Row 0 shows that 0 → 2 costs 1 (via 1: 3 − 2), beating the direct edge of 4.

:::warning Misconception: "just add a constant to every edge to remove negative weights, then run Dijkstra"
Adding c to every edge penalises paths with more edges by more, so it changes which path is shortest. Johnson's algorithm does make Dijkstra usable with negative edges, but it reweights with vertex potentials computed by one Bellman-Ford run, not with a constant.
:::

## Cost and trade-offs

| Algorithm | Problem | Negative edges | Time |
|---|---|---|---|
| Dijkstra (binary heap) | single source | no | O((V + E) log V) |
| Bellman-Ford | single source | yes, detects cycles | O(VE) |
| Floyd-Warshall | all pairs | yes, detects cycles | O(V³) |

Distance-vector routing protocols such as RIP are based on the Bellman-Ford idea: each router relaxes distances using its neighbours' tables. Floyd-Warshall's triple loop is simple and fast for a few hundred vertices; for large sparse graphs, running Dijkstra from every source (after Johnson's reweighting if needed) is usually better.`,
          exercise: {
            type: "code",
            language: "javascript",
            title: "Bellman-Ford with cycle detection",
            prompt: `Write \`bellmanFord(n, edges, source)\` for vertices 0..n−1 and directed edges \`[u, v, w]\`. Return an array of shortest distances from \`source\` (use \`Infinity\` for unreachable vertices), or \`null\` if a negative cycle is **reachable from the source**.

Relax every edge n − 1 times, then do one more pass: if any edge still relaxes, return \`null\`. A negative cycle that the source cannot reach must not cause \`null\`. The starter does only one pass of relaxation and never checks for cycles.`,
            starter: `function bellmanFord(n, edges, source) {
  const dist = new Array(n).fill(Infinity);
  dist[source] = 0;
  for (const [u, v, w] of edges) {
    if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
  }
  return dist;
}
`,
            solution: `function bellmanFord(n, edges, source) {
  const dist = new Array(n).fill(Infinity);
  dist[source] = 0;
  for (let round = 1; round < n; round++) {
    let changed = false;
    for (const [u, v, w] of edges) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        changed = true;
      }
    }
    if (!changed) break;
  }
  for (const [u, v, w] of edges) {
    if (dist[u] + w < dist[v]) return null;
  }
  return dist;
}
`,
            tests: [
              { name: "single vertex", check: "JSON.stringify(bellmanFord(1, [], 0)) === '[0]'" },
              { name: "handles a negative edge", check: "JSON.stringify(bellmanFord(4, [[0, 1, 4], [0, 2, 5], [2, 1, -3], [1, 3, 2]], 0)) === '[0,2,5,4]'" },
              { name: "needs more than one round when edges arrive in a bad order", check: "JSON.stringify(bellmanFord(4, [[2, 3, 1], [1, 2, 1], [0, 1, 1]], 0)) === '[0,1,2,3]'" },
              { name: "unreachable vertices stay Infinity", check: "(() => { const d = bellmanFord(3, [[0, 1, 2]], 0); return d[1] === 2 && d[2] === Infinity; })()" },
              { name: "detects a reachable negative cycle", check: "bellmanFord(4, [[0, 1, 4], [0, 2, 5], [2, 1, -3], [1, 3, 2], [3, 2, -1]], 0) === null" },
              { name: "ignores a negative cycle the source cannot reach", check: "(() => { const d = bellmanFord(4, [[0, 1, 1], [2, 3, -5], [3, 2, 1]], 0); return d !== null && d[1] === 1 && d[2] === Infinity; })()" },
            ],
            hints: [
              "Wrap the relaxation loop in an outer loop that runs n − 1 times.",
              "Infinity + w is still Infinity in JavaScript, so unreachable vertices cannot relax anything.",
              "After the rounds, one more pass that still finds an improvement means a reachable negative cycle.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does Bellman-Ford run V − 1 rounds of relaxation?",
              options: [
                "A shortest simple path has at most V − 1 edges",
                "Each round settles exactly one vertex, as in Dijkstra",
                "It needs one round per negative edge",
                "V − 1 is the number of edges in any graph",
              ],
              answer: 0,
              feedback: [
                "Correct: round k settles every shortest path of up to k edges, so after V − 1 rounds every shortest simple path has been relaxed in order.",
                "Bellman-Ford does not settle vertices one at a time; a round can fix many.",
                "The number of rounds depends on path length, not on how many edges are negative.",
                "Graphs can have any number of edges; V − 1 is the edge count of a spanning tree.",
              ],
              explain: "Without negative cycles, shortest paths are simple and use at most V − 1 edges. Each round extends the correct prefix by one edge.",
            },
            {
              type: "fill",
              prompt: "Floyd-Warshall on a graph with 200 vertices performs 200 × 200 × 200 = ____ inner-loop updates.",
              accept: ["8000000", "8,000,000", "8 000 000"],
              explain: "The triple loop runs V³ times: 200³ = 8,000,000.",
            },
          ],
          takeaways: [
            "Dijkstra can settle a vertex too early when a later negative edge would give a cheaper path.",
            "Bellman-Ford relaxes all edges V − 1 times in O(VE); a further successful relaxation reveals a reachable negative cycle.",
            "Floyd-Warshall computes all pairs in O(V³) by allowing one more intermediate vertex per outer iteration.",
          ],
        },
        {
          id: "maximum-flow",
          title: "Maximum flow and minimum cut",
          objectives: [
            "Model a capacity problem as a flow network",
            "Implement Ford-Fulkerson with BFS (Edmonds-Karp) on a residual graph",
            "State the max-flow min-cut theorem and read a minimum cut from the final residual graph",
          ],
          keyTerms: [
            { term: "Flow network", definition: "A directed graph with a source, a sink and a capacity on each edge." },
            { term: "Residual graph", definition: "A graph showing how much more flow each edge can carry, plus reverse edges for flow that can be cancelled." },
            { term: "Augmenting path", definition: "A source-to-sink path in the residual graph with positive capacity on every edge." },
            { term: "Minimum cut", definition: "A split of the vertices with the source on one side and the sink on the other, minimising the total capacity of edges crossing from source side to sink side." },
          ],
          body: `How many litres per second can a pipe network carry from a reservoir to a city? How many trains per hour can move between two stations through a rail network? How many students can be matched to project slots they applied for? These are **maximum flow** problems.

## The model

A **flow network** is a directed graph with a source s, a sink t, and a capacity c(u, v) ≥ 0 on each edge. A flow assigns each edge a value with two rules:

1. **Capacity**: 0 ≤ flow(u, v) ≤ c(u, v).
2. **Conservation**: at every vertex except s and t, flow in equals flow out.

The value of the flow is the net amount leaving s. The goal is to maximise it.

## Residual graphs and augmenting paths

Greedily pushing flow along any path can get stuck in a poor choice. The fix is the **residual graph**: for each edge carrying flow f with capacity c, it has a forward edge with c − f spare capacity and a reverse edge with capacity f, meaning "you may cancel up to f units".

The **Ford-Fulkerson** method:

1. Start with zero flow.
2. Find an **augmenting path** from s to t in the residual graph.
3. Push the path's bottleneck (smallest residual capacity) along it, updating forward and reverse residuals.
4. Repeat until no augmenting path exists.

With integer capacities each augmentation adds at least 1, so it terminates after at most f* augmentations, where f* is the maximum flow value: O(E · f*) time. That bound depends on the capacities' values, and with irrational capacities the plain method may not even terminate.

**Edmonds-Karp** chooses each augmenting path with BFS, so it always uses a shortest path in edges. That gives **O(VE²)** time, independent of the capacities.

## Worked example

\`\`\`text
top row:       s --16--> a --12--> c --20--> t
bottom row:    s --13--> b --14--> d --4---> t
cross edges:   b --4--> a      c --9--> b      d --7--> c
\`\`\`

\`\`\`python
from collections import deque

def edmonds_karp(capacity, source, sink):
    residual = {u: dict(vs) for u, vs in capacity.items()}
    for u in capacity:
        for v in capacity[u]:
            residual.setdefault(v, {}).setdefault(u, 0)
    flow = 0
    while True:
        parent = {source: None}
        queue = deque([source])
        while queue and sink not in parent:
            u = queue.popleft()
            for v, cap in residual[u].items():
                if cap > 0 and v not in parent:
                    parent[v] = u
                    queue.append(v)
        if sink not in parent:
            return flow, sorted(parent)
        path, v = [], sink
        while parent[v] is not None:
            path.append((parent[v], v))
            v = parent[v]
        bottleneck = min(residual[u][v] for u, v in path)
        for u, v in path:
            residual[u][v] -= bottleneck
            residual[v][u] += bottleneck
        flow += bottleneck
        print("augment", "->".join([source] + [v for _, v in reversed(path)]), "by", bottleneck)

network = {
    "s": {"a": 16, "b": 13},
    "a": {"c": 12},
    "b": {"a": 4, "d": 14},
    "c": {"b": 9, "t": 20},
    "d": {"c": 7, "t": 4},
    "t": {},
}
print(edmonds_karp(network, "s", "t"))
\`\`\`

\`\`\`output
augment s->a->c->t by 12
augment s->b->d->t by 4
augment s->b->d->c->t by 7
(23, ['a', 'b', 'd', 's'])
\`\`\`

1. BFS finds s→a→c→t (3 edges); the bottleneck is a→c with 12.
2. Next, s→b→d→t, limited by d→t with 4.
3. Then s→b→d→c→t, limited by d→c with 7. Total 12 + 4 + 7 = 23.
4. No augmenting path remains. The vertices still reachable from s in the residual graph are {s, a, b, d}.

## Flow as a modelling tool

Many problems that do not look like pipes reduce to max flow. To match students to project slots, build a network: an edge from s to each student with capacity 1, an edge from each student to every project they applied for with capacity 1, and an edge from each project to t with capacity equal to its number of places. Every unit of flow is one student placed in one project, so the maximum flow is the largest possible number of placements. When all capacities are integers, Ford-Fulkerson only ever pushes whole units, so it finds a maximum flow that is integral, which is exactly what a matching needs.

## The max-flow min-cut theorem

A **cut** splits the vertices into a side S containing s and a side T containing t. Its capacity is the total capacity of edges from S to T. Every unit of flow must cross every cut, so any flow ≤ any cut's capacity.

The **max-flow min-cut theorem** says the two meet: the maximum flow value equals the minimum cut capacity. The proof is constructive. When Ford-Fulkerson stops, let S be the vertices reachable from s in the residual graph. Every edge from S to T must be full, or it would extend the search, and every edge from T to S must be empty. So the flow equals the capacity of that cut.

In the example S = {s, a, b, d}. The edges leaving S are a→c (12), d→c (7) and d→t (4): total 23, matching the flow. The edge c→b points into S and does not count. That cut is the bottleneck of the network: to carry more, you must upgrade one of those three edges.

:::warning Misconception: "the maximum flow is limited by the smallest edge capacity"
A single small edge only limits paths that use it. Flow splits and recombines across many paths. Here the smallest capacity is 4, yet the network carries 23. The true limit is the minimum *cut*, a set of edges, not a single edge.
:::

## Cost and trade-offs

| Method | Path choice | Time |
|---|---|---|
| Ford-Fulkerson | any augmenting path | O(E · f*), integer capacities |
| Edmonds-Karp | shortest by BFS | O(VE²) |

Faster algorithms exist, such as Dinic's and push-relabel methods, and production solvers use them. Max flow reaches far beyond pipes: bipartite matching (students to projects, with capacity-1 edges), image segmentation (a min cut separates foreground from background pixels) and network reliability (a min cut is the cheapest set of links whose failure disconnects two sites).`,
          exercise: {
            type: "code",
            language: "python",
            title: "Maximum flow from an edge list",
            prompt: `Write \`max_flow(n, edges, source, sink)\` for vertices 0..n−1. Each edge is \`(u, v, capacity)\`, directed from u to v, with an integer capacity of at least 0, and source ≠ sink. Return the value of the maximum flow.

Use Edmonds-Karp: build the residual graph, find each augmenting path with BFS, and update both directions along it. Unlike the lesson's dictionary, an edge list can hold **parallel edges**: add their capacities. There may also be edges in **both directions** between two vertices, so keep both. The tests check the flow value, not how you choose each path.

The starter returns the smaller of the capacity leaving the source and the capacity entering the sink. That is only an upper bound.`,
            starter: `from collections import deque


def max_flow(n, edges, source, sink):
    leaving = sum(c for u, v, c in edges if u == source)
    entering = sum(c for u, v, c in edges if v == sink)
    return min(leaving, entering)
`,
            solution: `from collections import deque


def max_flow(n, edges, source, sink):
    residual = [{} for _ in range(n)]
    for u, v, c in edges:
        residual[u][v] = residual[u].get(v, 0) + c
        residual[v].setdefault(u, 0)
    flow = 0
    while True:
        parent = {source: None}
        queue = deque([source])
        while queue and sink not in parent:
            u = queue.popleft()
            for v, spare in residual[u].items():
                if spare > 0 and v not in parent:
                    parent[v] = u
                    queue.append(v)
        if sink not in parent:
            return flow
        path, v = [], sink
        while parent[v] is not None:
            path.append((parent[v], v))
            v = parent[v]
        bottleneck = min(residual[u][v] for u, v in path)
        for u, v in path:
            residual[u][v] -= bottleneck
            residual[v][u] += bottleneck
        flow += bottleneck
`,
            tests: [
              { name: "the lesson's network", check: "max_flow(6, [(0, 1, 16), (0, 2, 13), (1, 3, 12), (2, 1, 4), (2, 4, 14), (3, 2, 9), (3, 5, 20), (4, 3, 7), (4, 5, 4)], 0, 5) == 23" },
              { name: "no edges, or no path to the sink", check: "max_flow(2, [], 0, 1) == 0 and max_flow(4, [(0, 1, 5), (2, 3, 5), (3, 1, 2)], 0, 3) == 0" },
              { name: "a bottleneck in the middle", check: "max_flow(4, [(0, 1, 9), (1, 2, 2), (2, 3, 8)], 0, 3) == 2" },
              { name: "parallel edges add up", check: "max_flow(3, [(0, 1, 2), (0, 1, 3), (1, 2, 4), (1, 2, 5)], 0, 2) == 5" },
              { name: "edges in both directions", check: "max_flow(4, [(0, 1, 3), (0, 2, 3), (1, 2, 2), (2, 1, 2), (1, 3, 1), (2, 3, 5)], 0, 3) == 6" },
              { name: "earlier flow must be cancelled", check: "max_flow(8, [(0, 1, 1), (1, 2, 1), (2, 7, 1), (0, 3, 1), (3, 4, 1), (4, 2, 1), (1, 5, 1), (5, 6, 1), (6, 7, 1)], 0, 7) == 2" },
              { name: "source and sink can be any vertices", check: "max_flow(3, [(2, 0, 4), (0, 1, 3), (1, 2, 7)], 2, 1) == 3" },
              { name: "handles large capacities", check: "max_flow(4, [(0, 1, 10**9), (0, 2, 10**9), (1, 2, 1), (1, 3, 10**9), (2, 3, 10**9)], 0, 3) == 2 * 10**9" },
            ],
            hints: [
              "Keep one dictionary of residual capacities per vertex. For each edge, add c to residual[u][v] and make sure residual[v][u] exists, starting at 0.",
              "Run BFS over edges with spare capacity and store each vertex's parent. If the sink has no parent, the flow is maximum.",
              "Walk the parents back from the sink, find the smallest spare capacity, subtract it forwards and add it backwards.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does the residual graph contain reverse edges?",
              options: [
                "They let a later path cancel flow sent earlier",
                "They make the graph undirected so BFS can run",
                "They store the original capacities for the final answer",
                "They double the maximum flow",
              ],
              answer: 0,
              feedback: [
                "Correct: without them, an early greedy choice could block the optimum forever.",
                "BFS works on directed graphs; reverse edges model cancellation, not undirectedness.",
                "Original capacities are kept separately; the reverse residual equals the current flow on that edge.",
                "They change which paths can be found, not the maximum possible value.",
              ],
              explain: "A reverse edge with capacity f means up to f units on that edge can be rerouted, which is what lets augmenting paths reach the optimum.",
            },
            {
              type: "scenario",
              scenario: "Edmonds-Karp finishes on a network. In the final residual graph, the source can still reach vertices {s, p, q}. The original edges from that set to the rest are p→t (capacity 6) and q→r (capacity 9); the edge r→p has capacity 5.",
              prompt: "What is the maximum flow?",
              options: ["15", "20", "10", "9, the larger crossing edge"],
              answer: 0,
              feedback: [
                "Correct: the reachable set gives a minimum cut, whose capacity counts only edges from the source side to the sink side: 6 + 9.",
                "That wrongly adds r→p, which points into the source side and does not count towards the cut.",
                "That subtracts r→p; edges entering the source side are ignored, not subtracted.",
                "That is only one of the two crossing edges.",
              ],
              explain: "By the max-flow min-cut theorem, the maximum flow equals the capacity of the cut {s, p, q}: 6 + 9 = 15.",
            },
          ],
          takeaways: [
            "Ford-Fulkerson augments along residual paths; reverse edges let it undo earlier choices.",
            "Edmonds-Karp picks shortest augmenting paths with BFS and runs in O(VE²).",
            "Max flow equals min cut; the vertices reachable from s in the final residual graph give a minimum cut.",
          ],
        },
        {
          id: "p-np-and-coping",
          title: "P, NP, NP-completeness and how to cope",
          objectives: [
            "Define P, NP and NP-complete in terms of solving versus checking",
            "Explain what a polynomial-time reduction shows and in which direction it works",
            "Choose a practical strategy for an NP-hard problem: exact search on small inputs, approximation or heuristics",
          ],
          keyTerms: [
            { term: "P", definition: "Decision problems solvable in polynomial time, such as O(n³)." },
            { term: "NP", definition: "Decision problems where a proposed yes-answer (a certificate) can be checked in polynomial time." },
            { term: "Reduction", definition: "A polynomial-time translation of instances of problem A into instances of problem B with the same yes/no answers." },
            { term: "NP-hard", definition: "At least as hard as every problem in NP: every NP problem reduces to it." },
            { term: "Approximation ratio", definition: "A guarantee that an algorithm's answer is within a fixed factor of the optimum." },
          ],
          body: `Everything so far in this course runs in polynomial time: n log n, VE, n³. Some problems that look just as innocent have resisted every attempt at a polynomial algorithm for decades. Recognising them saves you from searching for an algorithm that probably does not exist, and points you to strategies that work in practice.

## Solving versus checking

Complexity classes are defined for **decision problems**, which have yes/no answers: "is there a route under 500 km?" rather than "find the shortest route".

- **P** is the class of decision problems solvable in polynomial time. Shortest paths, MSTs, maximum flow, 2-colouring and sorting all belong (in their decision versions).
- **NP** is the class where a yes-answer comes with a **certificate** that can be *checked* in polynomial time. For "can this graph be coloured with 3 colours?", the certificate is a colouring; checking every edge takes O(E). NP stands for "nondeterministic polynomial", not "not polynomial".

Every problem in P is in NP: if you can solve it, you can check it. Whether **P = NP**, that is, whether every efficiently checkable problem is also efficiently solvable, is the most famous open question in computer science. Most researchers believe P ≠ NP, but nobody has proved it.

## Reductions and NP-completeness

A **reduction** from A to B translates any instance of A into an instance of B, in polynomial time, so that the answers match. Then a fast algorithm for B would give a fast algorithm for A. So a reduction shows that **B is at least as hard as A**.

\`\`\`text
instance of A --(poly-time translation)--> instance of B --> B solver
      |                                                          |
      +------------------- same yes/no answer -------------------+
\`\`\`

A problem is **NP-hard** if every problem in NP reduces to it, and **NP-complete** if it is NP-hard and also in NP. The Cook-Levin theorem showed that Boolean satisfiability (SAT) is NP-complete. After that, proving a new problem NP-complete only needs one reduction *from* a known NP-complete problem *to* the new one. Thousands of problems are now known to be NP-complete, including 3-colouring, vertex cover, Hamiltonian cycle, subset sum, the decision version of travelling salesperson, and 0/1 knapsack.

:::warning Misconception: "to show my problem is hard, reduce it to SAT"
That direction is backwards. Reducing your problem *to* SAT shows your problem is *no harder* than SAT, which is true of everything in NP. To show your problem is hard, reduce a known hard problem *to yours*. And NP-hard does not mean every instance is slow: SAT solvers routinely handle industrial instances with millions of variables, because real inputs have structure.
:::

## How to cope

**1. Exact search on small inputs.** Exponential algorithms are fine when n is small. Trying all 2^n subsets costs about a million steps at n = 20, but about 10^12 at n = 40 and 10^18 at n = 60. Branch-and-bound, dynamic programming over subsets and good pruning push the limit further. An exponential number of candidates does not rule out exact answers in practice: specialised travelling-salesperson solvers often prove an optimal tour of around a hundred stops within seconds. But they have no useful worst-case guarantee, and much larger instances can take far longer.

**2. Approximation algorithms with a guarantee.** For **vertex cover** (choose the fewest vertices so every edge has at least one chosen end), a simple algorithm is within a factor 2 of optimal: repeatedly take an uncovered edge and add *both* its ends. The edges picked share no endpoints, any cover needs at least one end of each, so the optimum is at least half of what you took.

**3. Heuristics without a guarantee.** Greedy rules, local search and solvers for integer programming or SAT often find excellent answers quickly, but they promise nothing about worst-case quality or time.

**4. Exploit special structure.** Vertex cover is NP-hard in general but solvable in polynomial time on trees and bipartite graphs. Knapsack is pseudo-polynomial and fast when capacities are small.

## Worked example

Find a minimum vertex cover of this graph exactly, then with the 2-approximation.

\`\`\`text
  0 ---- 1 ---- 3 ---- 5
   \\     |      |     /
    \\    |      |    /
     +-- 2 ---- 4 --+
edges: 0-1 0-2 1-2 1-3 2-4 3-4 3-5 4-5
\`\`\`

\`\`\`python
from itertools import combinations

edges = [(0, 1), (0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 5)]
n = 6

def is_cover(chosen):
    return all(u in chosen or v in chosen for u, v in edges)

def exact_cover():
    checked = 0
    for size in range(n + 1):
        for chosen in combinations(range(n), size):
            checked += 1
            if is_cover(set(chosen)):
                return sorted(chosen), checked

def matching_cover():
    chosen = set()
    for u, v in edges:
        if u not in chosen and v not in chosen:
            chosen.update((u, v))
    return sorted(chosen)

print("exact:", exact_cover())
print("2-approximation:", matching_cover())
print("subsets for n = 20, 40, 60:", [2**k for k in (20, 40, 60)])
\`\`\`

\`\`\`output
exact: ([0, 1, 3, 4], 46)
2-approximation: [0, 1, 2, 3, 4, 5]
subsets for n = 20, 40, 60: [1048576, 1099511627776, 1152921504606846976]
\`\`\`

1. The exact search tries subsets in order of size and stops at the first cover: size 4, after checking 46 subsets. Each triangle (0-1-2 and 3-4-5) needs two chosen vertices, so 4 is optimal.
2. The approximation picks edges 0-1, 2-4 and 3-5, taking both ends of each: 6 vertices, 1.5 times the optimum and within the promised factor of 2.
3. The last line shows why exact search does not scale: the number of subsets doubles with every extra vertex.

## Cost and trade-offs

| Strategy | Optimal? | Time | Use when |
|---|---|---|---|
| exhaustive or branch-and-bound | yes | exponential | n is small, or exactness is required |
| approximation algorithm | within a proven factor | polynomial | you need a guarantee at scale |
| heuristic or solver | often near-optimal | usually fast, no guarantee | real instances with structure |

Route planners, chip designers and airline schedulers all face NP-hard problems every day. They succeed by combining these strategies, not by waiting for a proof that P = NP.`,
          exercise: {
            type: "classify",
            title: "Known polynomial or NP-complete?",
            prompt: "Classify each decision problem: is a polynomial-time algorithm known, or is it NP-complete (no polynomial algorithm known)?",
            categories: ["Polynomial-time algorithm known", "NP-complete"],
            items: [
              { text: "Is there a path from s to t of total weight at most k, with non-negative weights?", category: "Polynomial-time algorithm known" },
              { text: "Does this graph have a spanning tree of total weight at most k?", category: "Polynomial-time algorithm known" },
              { text: "Can this graph's vertices be coloured with 2 colours so no edge joins equal colours?", category: "Polynomial-time algorithm known" },
              { text: "Can this graph's vertices be coloured with 3 colours so no edge joins equal colours?", category: "NP-complete" },
              { text: "Does some subset of these integers sum to exactly T?", category: "NP-complete" },
              { text: "Is there a cycle that visits every vertex exactly once?", category: "NP-complete" },
              { text: "Is there a closed walk that uses every edge exactly once?", category: "Polynomial-time algorithm known" },
              { text: "Can s send at least k units of flow to t in this network?", category: "Polynomial-time algorithm known" },
            ],
            explain: "Shortest paths, MSTs, 2-colouring (bipartiteness by BFS), Euler circuits (degree check plus connectivity) and max flow are in P. 3-colouring, subset sum and Hamiltonian cycle are classic NP-complete problems.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You have shown how to translate any 3-colouring instance into an instance of your new scheduling problem in polynomial time, with the same yes/no answer. Your problem's certificates can be checked in polynomial time.",
              prompt: "What can you conclude?",
              options: [
                "Your scheduling problem is NP-complete",
                "Your problem is in P",
                "3-colouring is easier than your problem, so 3-colouring is in P",
                "Nothing, because the reduction goes in the wrong direction",
              ],
              answer: 0,
              feedback: [
                "Correct: a known NP-complete problem reduces to yours, so yours is NP-hard, and it is in NP.",
                "A reduction from a hard problem is evidence of hardness, not of a polynomial algorithm.",
                "The reduction shows your problem is at least as hard as 3-colouring; it says nothing that makes 3-colouring easy.",
                "This is the correct direction: from the known hard problem to the new one.",
              ],
              explain: "Reducing a known NP-complete problem to yours proves NP-hardness; together with membership in NP, that makes yours NP-complete.",
            },
            {
              type: "single",
              prompt: "Why is the \"take both ends of an uncovered edge\" algorithm a 2-approximation for vertex cover?",
              options: [
                "Any cover needs one end of each picked edge, and those edges share no ends",
                "It always finds the optimal cover on graphs with fewer than 100 vertices",
                "It checks all subsets of size up to 2",
                "Every graph has a vertex cover of exactly half its vertices",
              ],
              answer: 0,
              feedback: [
                "Correct: if k edges are picked, the optimum is at least k and the algorithm uses 2k vertices.",
                "It can be suboptimal on small graphs too; the worked example uses 6 where 4 suffice.",
                "It examines each edge once and never enumerates subsets.",
                "Cover sizes vary widely; a star graph has a cover of size 1.",
              ],
              explain: "The chosen edges form a matching; each needs a distinct cover vertex, so OPT ≥ k while the algorithm uses 2k ≤ 2·OPT.",
            },
          ],
          takeaways: [
            "P is efficiently solvable; NP is efficiently checkable; P = NP is open.",
            "To prove a problem NP-hard, reduce a known NP-hard problem to it, not the other way round.",
            "Cope with NP-hard problems by exact search on small inputs, approximation with guarantees, heuristics, or special structure.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which algorithm should a build tool use to order compilation steps given \"X before Y\" rules, and report circular dependencies?",
            options: [
              "Kahn's topological sort, checking for leftovers",
              "Prim's algorithm from the first target",
              "Floyd-Warshall over the dependency graph",
              "Edmonds-Karp from the first step to the last",
            ],
            answer: 0,
            feedback: [
              "Correct: O(V + E), and leftover vertices reveal a cycle.",
              "Prim builds a minimum spanning tree in an undirected weighted graph, which says nothing about ordering.",
              "All-pairs distances cost O(V³) and do not directly give an ordering.",
              "Maximum flow measures capacity, not precedence.",
            ],
            explain: "Dependency ordering is topological sorting; Kahn's algorithm also detects cycles.",
          },
          {
            type: "scenario",
            scenario: "A currency trading desk models exchange rates as a graph with edge weights −log(rate). A cycle of trades that ends with more money than it started with is an arbitrage opportunity.",
            prompt: "Which algorithm detects such an opportunity?",
            options: [
              "Bellman-Ford with an extra round of relaxation",
              "Dijkstra's algorithm, as the weights are logarithms",
              "Kruskal's algorithm on the currency graph",
              "Kahn's algorithm, as cycles are left over",
            ],
            answer: 0,
            feedback: [
              "Correct: a product of rates above 1 is a sum of −log weights below 0, which is a negative cycle.",
              "Some −log weights are negative, so Dijkstra's assumption fails.",
              "An MST minimises total connection weight and ignores cycles of trades.",
              "Kahn's algorithm finds whether any cycle exists, not whether a cycle is profitable.",
            ],
            explain: "Profitable cycles have product of rates > 1, so the sum of −log rates < 0: a negative cycle, which Bellman-Ford detects.",
          },
          {
            type: "multi",
            prompt: "Which running times are correct? Select all that apply.",
            options: [
              "Edmonds-Karp: O(V + E)",
              "Floyd-Warshall: O(V²)",
              "Bellman-Ford: O(VE)",
              "Kruskal: O(V + E)",
            ],
            answers: [2],
            feedback: [
              "Edmonds-Karp is O(VE²); O(V + E) is a single BFS.",
              "O(V²) is the space for its matrix; the triple loop over the vertices takes O(V³) time.",
              "Correct: V − 1 rounds over E edges.",
              "Kruskal sorts the edges first, so it is O(E log E).",
            ],
            explain: "Bellman-Ford O(VE), Floyd-Warshall O(V³), Edmonds-Karp O(VE²), Kruskal O(E log E).",
          },
          {
            type: "fill",
            prompt: "A flow network has edges s→a 16, s→b 13, a→c 12, b→a 4, b→d 14, c→b 9, c→t 20, d→c 7 and d→t 4. Its minimum cut separates {s, a, b, d} from {c, t}. Its capacity, and therefore the maximum flow, is ____.",
            accept: ["23"],
            explain: "Edges from the source side to the sink side: a→c 12, d→c 7, d→t 4. 12 + 7 + 4 = 23. The edge c→b points back into the source side, so it does not count.",
          },
          {
            type: "order",
            prompt: "Order the steps for proving that a new problem X is NP-complete.",
            items: [
              "Pick a problem already known to be NP-complete, such as 3-colouring",
              "Give a polynomial-time translation from instances of that problem to instances of X",
              "Prove that the translation preserves yes and no answers, so X is NP-hard",
              "Combine that with a polynomial-time certificate check for X to conclude X is NP-complete",
            ],
            explain: "A reduction from a known NP-complete problem to X, with a proof that answers are preserved, makes X NP-hard; adding membership in NP (a polynomial-time certificate check) completes the proof.",
          },
          {
            type: "short",
            prompt: "A delivery company needs a good route through 20,000 stops every morning within one minute of computing time. Explain why you should not rely on finding a proven optimum, and describe a sensible approach.",
            modelAnswer: "Finding an optimal tour is NP-hard, and the number of tours grows factorially, so trying them all is hopeless. Good exact solvers often handle around a hundred stops in seconds, but they have no useful worst-case guarantee, so you cannot rely on a proven optimum for 20,000 stops in a minute. Use a fast heuristic, such as a nearest-neighbour or MST-based starting tour improved by local search (for example 2-opt swaps), stopped when the time budget runs out. Where the distances are symmetric and obey the triangle inequality, an approximation algorithm can bound how far the answer is from optimal.",
            keyPoints: [
              "The routing problem is NP-hard, so no known algorithm finds optimal tours in polynomial time",
              "Trying every tour is infeasible because their number grows factorially, and exact solvers have no useful time guarantee at this size",
              "A heuristic or local search gives good answers within a time budget",
              "Approximation guarantees are available when distances are symmetric and satisfy the triangle inequality",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Algorithm engineering portfolio: a depot logistics planner",
    brief: `A regional courier runs a handful of depots connected by roads. You will build a small Python package that plans its network, its routes and its van loads, and then **prove** your implementation behaves as the theory predicts.

The planner has three engines:

1. **Network builder**: given candidate fibre links between depots with installation costs, choose the cheapest set of links that connects every depot that can be connected (Kruskal with union-find). Report a minimum spanning *forest* and the number of separate components when the network is disconnected.
2. **Route planner**: given one-way roads with travel costs, compute the cheapest cost from a home depot to every depot. Some roads carry rebates and have negative costs, so use Bellman-Ford and refuse to answer (return \`None\`) when a negative cycle is reachable. Use Dijkstra with a heap when every cost is non-negative, and check that both agree.
3. **Van loader**: given parcels as (weight, value) pairs and a van capacity, choose the most valuable load with 0/1 knapsack DP, and reconstruct which parcels to load.

Finally, write a **benchmark** that counts basic operations (edge relaxations, heap pops, DP cells) rather than timing them, runs each engine on growing inputs, and compares the measured counts with the predicted complexity using the doubling test from module 1. Finish with a written analysis of one to two pages.

Use only the Python standard library (\`heapq\`, \`collections\`, \`random\` with a fixed seed). Vertices are integers 0..n−1, links and roads are \`(u, v, w)\` tuples, and unreachable depots have distance \`float("inf")\`.`,
    requirements: [
      "spanning_forest(n, links) returns (total_cost, chosen_links, components) using Kruskal's algorithm with union-find (path compression and union by rank or size)",
      "shortest_costs(n, roads, home) returns a list of costs using Bellman-Ford with early exit, and returns None when a negative cycle is reachable from home",
      "dijkstra_costs(n, roads, home) uses heapq and gives identical results to Bellman-Ford whenever all road costs are non-negative",
      "load_van(parcels, capacity) returns (best_value, sorted list of parcel indexes) via a 0/1 knapsack table with reconstruction, and handles an empty parcel list and zero capacity",
      "Every engine counts its basic operations (find calls, relaxation checks, heap pops, table cells) and exposes the count to the benchmark",
      "The benchmark runs each engine on at least three input sizes that double, prints measured counts and doubling ratios, and compares them with the predicted growth class",
      "A written analysis states each engine's complexity with its conditions (worst case, amortised, pseudo-polynomial) and explains any gap between measured and predicted counts",
    ],
    milestones: [
      {
        id: "network-builder",
        title: "Network builder with union-find",
        description: "Implement a disjoint-set class and Kruskal's algorithm. Return the chosen links in the order they were accepted.",
        checks: [
          "The six-depot example returns total cost 19 with 1 component",
          "A graph with an isolated depot reports the correct number of components",
          "A link whose endpoints are already connected is never chosen",
        ],
      },
      {
        id: "route-planner",
        title: "Route planner for negative costs",
        description: "Implement Bellman-Ford with early exit and negative-cycle detection, then Dijkstra for the non-negative case.",
        checks: [
          "Negative rebate roads produce correct costs that Dijkstra would get wrong",
          "A reachable negative cycle returns None; an unreachable one does not",
          "Unreachable depots have cost inf",
        ],
      },
      {
        id: "van-loader",
        title: "Van loader with reconstruction",
        description: "Implement the knapsack table, reconstruct the chosen parcels, and add a greedy-by-ratio baseline for comparison.",
        checks: [
          "The chosen parcels' weights fit the capacity and their values add up to the reported best value",
          "An empty parcel list returns (0, [])",
          "At least one test case shows the DP beating the greedy baseline",
        ],
      },
      {
        id: "benchmark",
        title: "Operation-count benchmark",
        description: "Instrument each engine, run doubling experiments with seeded random inputs and worst-case constructions, and tabulate counts and ratios.",
        checks: [
          "Bellman-Ford on a path whose edges are listed in reverse order shows a doubling ratio close to 4, matching Θ(VE) with E ≈ V",
          "Knapsack table cells equal (n + 1)(capacity + 1) exactly",
          "All benchmark output is reproducible from fixed seeds",
        ],
      },
      {
        id: "analysis",
        title: "Written analysis",
        description: "Write one to two pages explaining your measurements, the algorithms' guarantees and the trade-offs you would make at larger scale.",
        checks: [
          "Each engine's complexity is stated with its conditions",
          "The analysis explains why knapsack is pseudo-polynomial using a concrete capacity",
          "The analysis names at least one change you would make for a network ten times larger",
        ],
      },
    ],
    testCases: [
      {
        name: "Six-depot network",
        steps: "spanning_forest(6, [(0,1,4), (0,2,2), (1,2,5), (1,3,10), (2,4,3), (4,3,4), (3,5,11), (4,5,6)])",
        expected: "Total cost 19, links (0,2,2), (2,4,3), (0,1,4), (4,3,4), (4,5,6) when ties are broken by (w, u, v), and 1 component.",
      },
      {
        name: "Disconnected network with an isolated depot",
        steps: "spanning_forest(7, [(0,1,7), (1,2,3), (0,2,5), (3,4,2), (4,5,2), (3,5,1)])",
        expected: "Total cost 11 using links (3,5,1), (3,4,2), (1,2,3), (0,2,5), and 3 components (depot 6 is isolated).",
      },
      {
        name: "Rebate roads without a negative cycle",
        steps: "shortest_costs(5, [(0,1,6), (0,2,4), (2,1,-2), (1,3,3), (2,3,8), (3,4,-1)], 0)",
        expected: "[0, 2, 4, 5, 4]. Dijkstra must not be used here, because the road 2→1 has cost −2.",
      },
      {
        name: "Reachable negative cycle",
        steps: "shortest_costs(4, [(0,1,2), (1,2,-4), (2,1,1), (2,3,1)], 0)",
        expected: "None, because the cycle 1→2→1 has total cost −3 and is reachable from depot 0.",
      },
      {
        name: "Unreachable negative cycle",
        steps: "shortest_costs(4, [(0,1,2), (2,3,-4), (3,2,1)], 0)",
        expected: "[0, 2, inf, inf]: the negative cycle between depots 2 and 3 cannot be reached, so costs are still defined.",
      },
      {
        name: "Empty van and a full van",
        steps: "load_van([], 50), then load_van([(12,40), (7,25), (5,18), (9,30), (3,8)], 20)",
        expected: "(0, []) for the empty list; (66, [0, 2, 4]) for the second call (weights 12 + 5 + 3 = 20).",
      },
      {
        name: "Bellman-Ford worst-case benchmark",
        steps: "For n = 50, 100, 200 build the path roads [(i, i+1, 1) for i in range(n-2, -1, -1)] (listed in reverse) and count relaxation checks from depot 0 with early exit.",
        expected: "2401, 9801 and 39601 checks, equal to (n − 1)², so doubling n multiplies the count by about 4. These count the n − 1 relaxation rounds only. If you also count the final negative-cycle pass, expect n(n − 1): 2450, 9900 and 39800.",
      },
      {
        name: "Dijkstra and Bellman-Ford agree",
        steps: "With random.Random(2026), for n = 200, 400 and 800 generate 4n roads (rng.randrange(n), rng.randrange(n), rng.randint(1, 50)) and run both route engines from depot 0.",
        expected: "Identical cost lists for every n, while Dijkstra's heap pops are far fewer than Bellman-Ford's relaxation checks.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness and edge cases",
        levels: {
          excellent: "All test cases pass, including disconnected networks, unreachable and reachable negative cycles, empty and zero-capacity loads.",
          proficient: "Main cases pass; one edge case such as an unreachable negative cycle is mishandled.",
          developing: "Core results are wrong or several edge cases crash or give incorrect answers.",
        },
      },
      {
        criterion: "Algorithm and data-structure choice",
        levels: {
          excellent: "Uses union-find with both optimisations, a heap-based Dijkstra, and a knapsack table with reconstruction, and justifies each choice.",
          proficient: "Uses appropriate algorithms but omits an optimisation or a justification.",
          developing: "Uses brute force or inappropriate structures, such as BFS for weighted routes or greedy loading.",
        },
      },
      {
        criterion: "Empirical evaluation",
        levels: {
          excellent: "Counts operations at three or more doubling sizes, includes a worst-case construction, and the ratios clearly match or explain deviations from predicted growth.",
          proficient: "Counts operations at several sizes, but the comparison with theory is brief or misses a worst case.",
          developing: "Reports wall-clock times only, or too few sizes to show a trend.",
        },
      },
      {
        criterion: "Written analysis",
        levels: {
          excellent: "States each complexity with its conditions, explains pseudo-polynomial time with a concrete example, and proposes credible changes for larger scale.",
          proficient: "States complexities correctly but with little discussion of conditions or scaling.",
          developing: "Complexities are missing, wrong or stated without conditions.",
        },
      },
      {
        criterion: "Code quality and reproducibility",
        levels: {
          excellent: "Clear functions with docstrings, tests for every engine, fixed random seeds and no reliance on timing.",
          proficient: "Readable code with tests for most engines.",
          developing: "Hard to follow, untested or not reproducible.",
        },
      },
    ],
    estimatedMinutes: 720,
    stretch: [
      "Add Prim's algorithm and show that it always returns the same total cost as Kruskal on your test networks",
      "Replace the knapsack loader with a value-indexed DP and compare cell counts when capacities are large but values are small",
      "Use Floyd-Warshall to compute all depot-to-depot costs and compare its operation count with running Bellman-Ford from every depot",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "What does the master theorem give for T(n) = 3T(n/3) + n?",
        options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(n^(log2 3))"],
        answer: 1,
        feedback: [
          "That would need a < b^d; here a = 3 equals 3^1.",
          "Correct: a = b^d = 3, so every level does equal work and there are log3 n levels.",
          "Nothing here does quadratic work; each level costs about n.",
          "That exponent is log2 3, from Karatsuba's 3T(n/2), not from splitting into thirds.",
        ],
        explain: "a = 3, b = 3, d = 1. Since a = b^d, the balanced case gives Θ(n log n).",
      },
      {
        type: "scenario",
        scenario: "A real-time audio callback appends samples to a Python list. Most callbacks are fast, but occasionally one misses its deadline.",
        prompt: "What is the best explanation?",
        options: [
          "Appending to a list is O(n) every time",
          "One append can still trigger a full resize and copy",
          "Python lists are linked lists, so appends walk the list",
          "The garbage collector sorts the list periodically",
        ],
        answer: 1,
        feedback: [
          "Most appends are O(1); the total for n appends is O(n).",
          "Correct: amortised bounds average over the sequence, so a single resize can still be slow.",
          "CPython lists are dynamic arrays of references, not linked lists.",
          "The garbage collector does not reorder lists.",
        ],
        explain: "Amortised O(1) means n appends cost O(n) in total. One unlucky append can cost O(n), which matters for hard deadlines.",
      },
      {
        type: "fill",
        prompt: "Any comparison sort needs at least ____ comparisons in the worst case to sort 6 items (the smallest h with 2^h ≥ 6!).",
        accept: ["10"],
        explain: "6! = 720; 2^9 = 512 is too small and 2^10 = 1024 is enough, so h = 10.",
      },
      {
        type: "multi",
        prompt: "Which statements about expected and amortised costs are correct? Select all that apply.",
        options: [
          "Randomised quicksort's O(n log n) expectation holds for every input",
          "Union-find with both optimisations costs O(α(n)) amortised per operation",
          "Quickselect with random pivots is O(n) in the worst case",
          "An amortised bound is an average over random inputs",
        ],
        answers: [0, 1],
        feedback: [
          "Correct: the expectation is over the pivot choices, not the input.",
          "Correct: Tarjan's O(m α(n)) bound for m operations.",
          "Quickselect is O(n) expected; its worst case is Θ(n²).",
          "Amortised bounds involve no randomness: they hold for every sequence.",
        ],
        explain: "Expected time averages over coin flips for a fixed input; amortised time averages over a worst-case sequence.",
      },
      {
        type: "single",
        prompt: "A min-heap is stored in the array [2, 5, 3, 9, 6, 4]. After one pop of the minimum, what is the array?",
        options: ["[3, 5, 4, 9, 6]", "[3, 4, 5, 9, 6]", "[5, 3, 4, 9, 6]", "[4, 5, 3, 9, 6]"],
        answer: 0,
        feedback: [
          "Correct: 4 moves to the root, swaps with its smaller child 3 at index 2, and stops at a leaf.",
          "This keeps a valid heap shape but is not what sift-down produces from the moved element.",
          "The root must be the minimum; 5 is larger than 3.",
          "4 must sift down because its child 3 is smaller.",
        ],
        explain: "Remove 2, move the last element 4 to index 0, then sift down: children 5 and 3, swap with 3. Index 2 has no children, so stop: [3, 5, 4, 9, 6].",
      },
      {
        type: "scenario",
        scenario: "A database index on 500 million keys uses 8 KiB pages. An engineer proposes replacing it with an AVL tree stored one node per page \"because AVL trees are more strictly balanced\".",
        prompt: "What is the main problem with the proposal?",
        options: [
          "AVL trees cannot store 500 million keys",
          "AVL trees do not support range queries",
          "With one key per page a lookup reads about 29 pages instead of 4",
          "AVL trees need recursion, which databases forbid",
        ],
        answer: 2,
        feedback: [
          "AVL trees have no size limit; the issue is cost, not capacity.",
          "In-order traversal does support ranges; that is not the main issue.",
          "Correct: log2 of 500 million is about 29, while fan-out in the hundreds gives about 4 levels.",
          "Iterative AVL implementations exist; this is not the issue.",
        ],
        explain: "The cost that matters is page reads. Strict balance does not compensate for a fan-out of 2.",
      },
      {
        type: "code",
        prompt: "Complete the Fenwick tree update so that it climbs to every entry whose range contains position i.",
        language: "python",
        code: "def add(tree, i, delta):\n    while i < len(tree):\n        tree[i] += delta\n        i ____",
        accept: ["+= i & -i", "+= (i & -i)", "+= -i & i", "+= (-i & i)", "= i + (i & -i)", "= i + (-i & i)", "= (i & -i) + i", "+= lowbit(i)", "= i + lowbit(i)"],
        explain: "Adding the lowest set bit moves to the next entry whose range covers i.",
      },
      {
        type: "single",
        prompt: "KMP finds every occurrence of a pattern of length m in a text of length n. What is its worst-case running time?",
        options: ["O(nm)", "O(n log m)", "O(n + m)", "O(m²)"],
        answer: 2,
        feedback: [
          "That is the naive method's worst case, which KMP was designed to avoid.",
          "There is no logarithmic factor; each text character is handled in amortised O(1).",
          "Correct: O(m) to build the failure function and O(n) to scan the text.",
          "Building the failure function is O(m), not O(m²).",
        ],
        explain: "The text pointer never moves backwards, and fallbacks are paid for by earlier forward steps.",
      },
      {
        type: "debug",
        prompt: "This LCS-length table fill gives wrong answers. Click the faulty line.",
        language: "python",
        code: "def lcs_length(x, y):\n    t = [[0] * (len(y) + 1) for _ in range(len(x) + 1)]\n    for i in range(1, len(x) + 1):\n        for j in range(1, len(y) + 1):\n            if x[i - 1] == y[j - 1]:\n                t[i][j] = t[i - 1][j] + 1\n            else:\n                t[i][j] = max(t[i - 1][j], t[i][j - 1])\n    return t[len(x)][len(y)]",
        answerLine: 6,
        fix: "                t[i][j] = t[i - 1][j - 1] + 1",
        explain: "A match extends the LCS of both shorter prefixes, which is the diagonal cell. Using the cell above can count the same character of y twice.",
      },
      {
        type: "scenario",
        scenario: "A tool marks every road in a city map as either part of a minimum spanning tree, weighted by yearly maintenance cost, or not. A user asks which roads the city could give up so that the remaining network stays connected at the lowest total maintenance cost.",
        prompt: "Which statement is accurate?",
        options: [
          "The MST path between any two districts is also their shortest route",
          "Give up every road in the MST, as they are the cheapest",
          "Keeping only the MST roads keeps everything connected at minimum total maintenance cost",
          "MSTs only apply to directed road networks",
        ],
        answer: 2,
        feedback: [
          "MST paths need not be shortest: in the lesson example the MST route from B to D costs 13, while the direct road costs 10.",
          "The MST roads are the ones to keep; giving them all up would disconnect parts of the city.",
          "Correct: the MST is the cheapest connected, cycle-free subset of roads.",
          "MSTs are defined for undirected graphs.",
        ],
        explain: "An MST minimises the total weight of a connected spanning subgraph; it makes no promise about pairwise distances.",
      },
      {
        type: "single",
        prompt: "Which algorithm should you use for single-source shortest paths when some edge weights are negative?",
        options: ["Dijkstra with a binary heap", "Breadth-first search", "Bellman-Ford", "Prim's algorithm"],
        answer: 2,
        feedback: [
          "Dijkstra can settle a vertex too early when a later edge is negative.",
          "BFS ignores weights entirely.",
          "Correct: it handles negative edges in O(VE) and detects reachable negative cycles.",
          "Prim builds a minimum spanning tree, not shortest paths.",
        ],
        explain: "Bellman-Ford relaxes every edge V − 1 times and needs no ordering assumption about weights.",
      },
      {
        type: "order",
        prompt: "Order these growth rates from slowest-growing to fastest-growing for large n.",
        items: ["α(n)", "log n", "n log n", "n^1.585", "n³", "2^n"],
        explain: "The inverse Ackermann function grows slower than any logarithm; Karatsuba's n^1.585 sits between n log n and cubic; exponential growth beats every polynomial.",
      },
      {
        type: "single",
        prompt: "You reduce your new problem X to SAT in polynomial time. What have you shown?",
        options: [
          "X is NP-hard",
          "SAT is in P",
          "X is no harder than SAT",
          "X cannot be solved by any algorithm",
        ],
        answer: 2,
        feedback: [
          "Hardness needs the opposite direction: a known hard problem reduced to X.",
          "A reduction to SAT says nothing about SAT's own difficulty.",
          "Correct: a SAT solver now solves X, so X is at most as hard as SAT and lies in NP.",
          "Reductions relate difficulty; they never prove a problem unsolvable.",
        ],
        explain: "Reducing X to SAT gives an upper bound on X's difficulty. To prove X hard, reduce a known NP-complete problem to X.",
      },
      {
        type: "fill",
        prompt: "The 0/1 knapsack table for 25 items and capacity 1000 has (25 + 1) × (1000 + 1) = ____ cells.",
        accept: ["26026", "26,026"],
        explain: "26 × 1001 = 26,026 cells, each filled in O(1).",
      },
    ],
  },
};
