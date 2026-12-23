export default {
  id: "algorithms-data-structures",
  version: 1,
  status: "published",
  title: "Algorithms and Data Structures",
  subtitle: "Reason about efficiency and choose the right structure for the job",
  summary:
    "Learn to measure how code scales, choose between lists, linked lists, stacks, queues, hash tables, trees and graphs, and implement classic searching, sorting and graph algorithms in Python.",
  description: `Two programs can give the same answer and still differ by hours of running time once the data grows. This course teaches you to see that difference before it happens: to count the work an algorithm does, describe its growth with Big-O notation, and pick the data structure that makes the common operations cheap.

You will work through the structures every programmer meets: dynamic arrays, linked lists, stacks, queues, hash tables, binary search trees and graphs. Alongside them you will trace the classic algorithms (linear and binary search; selection, insertion, merge and quick sort) and implement several yourself: binary search, insertion sort, merging, memoised recursion, a binary search tree, breadth-first search and Dijkstra's algorithm. Each lesson explains *why* an approach costs what it does and corrects a common misconception. Most lessons end with Python code you write and test in the browser; the rest use a classification exercise or an interactive lab.

The capstone asks you to solve one realistic problem three ways, measure them, and explain the results with complexity analysis.`,
  school: "cs",
  level: "intermediate",
  audience: "Programmers who can write basic Python and want to understand why some code is fast, some is slow, and how to choose better.",
  updated: "2026-12",
  tags: ["algorithms", "data structures", "big-o", "complexity", "python", "sorting", "searching", "recursion", "trees", "graphs", "hash tables"],
  skills: [
    "Analyse the time and space complexity of code using Big-O notation",
    "Choose appropriate data structures: lists, deques, dicts, sets, trees and graphs",
    "Implement binary search, merge sort and breadth-first search correctly in Python",
    "Write recursive functions with correct base cases and speed them up with memoisation",
    "Benchmark two approaches fairly and explain the results",
  ],
  objectives: [
    "Count the steps an algorithm takes and express its growth with Big-O notation",
    "Explain the costs of indexing, inserting and deleting in arrays, linked lists, stacks and queues",
    "Use hash tables, Python dicts and sets, and explain why their lookups are fast on average",
    "Implement and debug linear search, binary search and several sorting algorithms",
    "Write recursive functions over trees and use memoisation to remove repeated work",
    "Represent graphs and find shortest paths with breadth-first search, and explain Dijkstra's algorithm",
  ],
  prerequisites: {
    courses: ["python-for-beginners"],
    knowledge: ["Write Python functions with loops, conditionals, lists and dictionaries", "Read a simple class with __init__ and self (the course explains classes, lambda and decorators briefly where they first appear)", "Comfortable with basic algebra such as n squared and halving"],
  },
  resources: [
    { title: "TimeComplexity (Python wiki)", url: "https://wiki.python.org/moin/TimeComplexity", note: "Costs of operations on Python's built-in list, deque, set and dict" },
    { title: "Sorting Techniques (Python HOWTO)", url: "https://docs.python.org/3/howto/sorting.html", note: "Official guide to sorted(), key functions and sort stability" },
    { title: "Data Structures (Python tutorial)", url: "https://docs.python.org/3/tutorial/datastructures.html", note: "Lists as stacks and queues, sets and dictionaries" },
    { title: "collections.deque (Python docs)", url: "https://docs.python.org/3/library/collections.html#collections.deque", note: "Double-ended queue with fast appends and pops at both ends" },
    { title: "Big O notation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Big_O_notation", note: "The formal definition and common orders of growth" },
  ],
  glossary: [
    { term: "Algorithm", definition: "A precise, finite sequence of steps that solves a problem." },
    { term: "Data structure", definition: "A way of organising data in memory so that certain operations are efficient." },
    { term: "Big-O notation", definition: "A way of describing an upper bound on how an algorithm's cost grows with input size, ignoring constant factors." },
    { term: "Time complexity", definition: "How the number of basic steps an algorithm performs grows with the size of its input." },
    { term: "Space complexity", definition: "How the extra memory an algorithm needs grows with the size of its input." },
    { term: "Amortised cost", definition: "The average cost per operation over a long sequence of operations, even if a few individual operations are expensive." },
    { term: "Hash function", definition: "A function that turns a key into a number, used to choose where the key is stored in a hash table." },
    { term: "Collision", definition: "When two different keys map to the same slot in a hash table." },
    { term: "Stable sort", definition: "A sort that keeps items with equal keys in their original relative order." },
    { term: "Base case", definition: "The input for which a recursive function returns an answer directly, without calling itself." },
    { term: "Memoisation", definition: "Storing the results of function calls so that repeated calls with the same arguments return instantly." },
    { term: "Binary search tree", definition: "A binary tree where every node's left subtree holds smaller keys and its right subtree holds larger keys." },
    { term: "Graph", definition: "A set of vertices (nodes) connected by edges." },
    { term: "Breadth-first search (BFS)", definition: "A graph traversal that visits vertices in order of their distance, in edges, from the start." },
  ],
  modules: [
    {
      id: "thinking-about-efficiency",
      title: "Thinking about efficiency",
      summary: "Count the work an algorithm does, describe its growth with Big-O notation, and reason about best, worst and average cases and memory use.",
      lessons: [
        {
          id: "counting-steps",
          title: "Counting steps instead of timing code",
          objectives: [
            "Explain why counting basic steps is more useful than timing a single run",
            "Count the comparisons a loop or nested loop performs as a function of n",
            "Predict how the work grows when the input doubles or grows tenfold",
          ],
          body: `The obvious way to compare two pieces of code is to run them and time them. That is useful, but it answers a narrow question: how long did *this* code take, on *this* machine, with *this* input, today? Change the laptop, the background load or the size of the data and the answer changes. To reason about code before you run it, and about inputs you have not tried yet, you need a measure that doesn't depend on the stopwatch.

## Count the basic steps

Computer scientists count **basic steps**: operations that take roughly constant time, such as comparing two numbers, adding them or reading one list element. Then they ask how that count grows as the input size, written **n**, grows.

Here is a function that finds the largest value in a list:

\`\`\`python
def largest(values):
    best = values[0]
    for value in values[1:]:
        if value > best:      # one comparison per remaining item
            best = value
    return best
\`\`\`

For a list of n items, the loop body runs n - 1 times, so the function makes exactly **n - 1 comparisons**. With 10 items, that is 9. With a million, it is 999,999. Double the input and the work roughly doubles. That relationship holds on any computer.

## A nested loop

Now consider checking whether any value appears twice by comparing every pair:

\`\`\`python
def has_duplicate(values):
    n = len(values)
    for i in range(n):
        for j in range(i + 1, n):
            if values[i] == values[j]:
                return True
    return False
\`\`\`

When there is no duplicate, the first item is compared with n - 1 others, the second with n - 2, and so on down to 0. The total is (n - 1) + (n - 2) + ... + 1 + 0, which adds up to **n(n - 1) / 2** comparisons.

| n | \`largest\` (n - 1) | \`has_duplicate\` (n(n - 1) / 2) |
|---|---|---|
| 10 | 9 | 45 |
| 1,000 | 999 | 499,500 |
| 1,000,000 | 999,999 | 499,999,500,000 |

At ten items both functions are instant. At a million items, the first still makes about a million comparisons, while the second makes about half a trillion. No single timing run on ten items would have warned you.

## How the work grows

The most useful question is not "how many steps?" but "what happens to the steps when n grows?"

- For \`largest\`, multiplying n by 10 multiplies the work by about 10.
- For \`has_duplicate\`, multiplying n by 10 multiplies the work by about **100**, because the count contains n multiplied by n.

:::warning Misconception: "A faster computer will fix it"
Suppose your computer becomes twice as fast. For \`has_duplicate\`, that lets you handle only about 1.4 times as many items in the same time, because the work grows with the square of n. When the input grows by 10 times, a 2-times speed-up is swallowed almost at once. Choosing a better algorithm usually beats buying a faster machine by a wide margin.
:::

## What counts as a step?

You don't need to be exact. Whether you count the comparison, the assignment and the loop bookkeeping separately only changes the count by a constant factor, such as 3n instead of n. The *shape* of the growth stays the same. The next lesson turns this idea into Big-O notation, which deliberately ignores those constant factors.

Be careful with operations that *look* like one step but are not. In Python, \`value in some_list\`, \`some_list.index(x)\`, \`sum(values)\` and slicing all walk through many elements behind the scenes. A single line can hide a whole loop. The slice \`values[1:]\` in \`largest\` is an example: it copies n - 1 references before the loop even begins, which is more work but still grows in proportion to n.`,
          keyTerms: [
            { term: "Basic step", definition: "An operation that takes roughly constant time, such as one comparison or one addition." },
            { term: "Input size (n)", definition: "The measure of how big the input is, such as the number of items in a list." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Count the comparisons",
            prompt: `Write \`find_max(values)\` that returns a **tuple** \`(largest, comparisons)\`:

- \`largest\` is the biggest value in the non-empty list \`values\`
- \`comparisons\` is how many times your code compared two values with \`>\`

Use a single loop and count one comparison per item after the first. For example, \`find_max([3, 7, 2])\` returns \`(7, 2)\`. Do not use the built-in \`max()\`, because then you cannot count its comparisons.`,
            starter: `def find_max(values):
    # Return (largest, comparisons)
    return max(values), 0
`,
            solution: `def find_max(values):
    best = values[0]
    comparisons = 0
    for value in values[1:]:
        comparisons += 1
        if value > best:
            best = value
    return best, comparisons
`,
            tests: [
              { name: "three items need two comparisons", check: "find_max([3, 7, 2]) == (7, 2)" },
              { name: "a single item needs no comparisons", check: "find_max([5]) == (5, 0)" },
              { name: "ten items need nine comparisons", check: "find_max(list(range(1, 11))) == (10, 9)" },
              { name: "works with negative numbers", check: "find_max([-4, -9, -1]) == (-1, 2)" },
              { name: "largest value first", check: "find_max([50, 1, 2, 3]) == (50, 3)" },
            ],
            hints: [
              "Start with best = values[0] and comparisons = 0.",
              "Loop over values[1:] and add 1 to comparisons each time you evaluate value > best.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "`has_duplicate` compares every pair of items once. Roughly how many comparisons does it make for 2,000 items with no duplicates?",
              options: ["About 2 million", "About 2,000", "About 4 million", "About 20,000"],
              answer: 0,
              feedback: [
                "Correct: n(n - 1) / 2 = 2,000 x 1,999 / 2 = 1,999,000, about 2 million.",
                "That would be one comparison per item, which describes a single loop, not every pair.",
                "That is n x n. Each pair is compared once, not twice, so divide by 2.",
                "That would be roughly n x 10, which is far too few for comparing all pairs.",
              ],
              explain: "Comparing every pair gives n(n - 1) / 2 comparisons. For n = 2,000 that is 1,999,000.",
            },
            {
              type: "scenario",
              scenario: "A function takes 1 second on 10,000 items. You count its steps and find they grow with n squared.",
              prompt: "About how long should you expect it to take on 100,000 items?",
              options: ["About 100 seconds", "About 10 seconds", "About 1 second", "About 1,000 seconds"],
              answer: 0,
              feedback: [
                "Correct: 10 times more items means about 10 x 10 = 100 times more work.",
                "That would be true for work that grows in proportion to n, not n squared.",
                "Work that grows with n squared never stays flat when the input grows.",
                "That would need 1,000 times more work, which matches n cubed, not n squared.",
              ],
              explain: "When steps grow with n squared, multiplying n by 10 multiplies the work by about 100.",
            },
          ],
          takeaways: [
            "Timing one run tells you about one machine and one input; counting steps tells you how the work grows.",
            "A single loop over n items does work proportional to n; comparing every pair does about n squared over 2.",
            "Some single lines, such as `x in some_list` or a slice, hide a loop over many elements.",
          ],
        },
        {
          id: "big-o-notation",
          title: "Big-O notation and the common growth classes",
          objectives: [
            "Simplify a step count to its Big-O class by dropping constants and lower-order terms",
            "Recognise O(1), O(log n), O(n), O(n log n) and O(n²) code patterns",
            "Explain when constant factors still matter in practice",
          ],
          body: `In the last lesson you counted steps exactly: n - 1 comparisons, or n(n - 1) / 2. Exact counts get messy fast, and the small details depend on how you choose to count. **Big-O notation** keeps only the part that matters as n becomes large.

## Simplifying a count

To find the Big-O class of a step count, apply two rules:

1. **Keep only the fastest-growing term.** In n² / 2 - n / 2, the n² term dominates once n is large, so drop -n / 2.
2. **Drop constant factors.** n² / 2 and 5n² grow in the same *shape*, so both become n².

So n(n - 1) / 2 is **O(n²)**, read as "order n squared". The count 3n + 20 is **O(n)**. A fixed 7 steps, whatever the input, is **O(1)**, or "constant time".

Formally, saying an algorithm is O(f(n)) means its cost is *at most* a constant multiple of f(n) once n is large enough. It is an upper bound. In everyday conversation, programmers use it to mean the tightest bound they know, and that is how this course uses it. Textbooks have two companion symbols. **Ω(f(n))** (big-Omega) is a lower bound: the cost is *at least* a constant multiple of f(n) for large n. **Θ(f(n))** (big-Theta) means both at once, so the cost grows exactly like f(n) up to constant factors; when programmers say "O" for the tightest bound, Θ is what they strictly mean.

## The common classes

| Class | Name | Typical Python example | Steps when n = 1,000 |
|---|---|---|---|
| O(1) | constant | \`items[5]\`, \`len(items)\` | 1 |
| O(log n) | logarithmic | binary search, halving a number until it reaches 1 | about 10 |
| O(n) | linear | one loop over the list, \`x in items\` | 1,000 |
| O(n log n) | linearithmic | \`sorted(items)\`, merge sort | about 10,000 |
| O(n²) | quadratic | a loop inside a loop over the same list | 1,000,000 |

**Logarithmic** growth deserves a closer look, because it appears whenever an algorithm halves the problem at every step:

\`\`\`python
def halvings(n):
    steps = 0
    while n > 1:
        n = n // 2
        steps += 1
    return steps

print(halvings(1_000))      # 9
print(halvings(1_000_000))  # 19
\`\`\`

Making n a thousand times bigger added only 10 steps. The logarithm base 2 of n, written log₂ n, is roughly "how many times can I halve n before reaching 1?". In Big-O the base of the logarithm doesn't matter, because changing base only multiplies by a constant.

## Reading code for its class

A few patterns cover most code:

- Straight-line code with no loops over the input: O(1).
- One loop over the input, with O(1) work inside: O(n).
- A loop whose counter is halved or doubled each time: O(log n).
- A loop inside a loop, both over the input: O(n²).
- Sequential parts **add**: an O(n) loop followed by an O(n²) loop is O(n + n²), which simplifies to O(n²).
- Nested parts **multiply**: an O(n) loop whose body calls an O(n) operation is O(n²). A common hidden case is \`if x in some_list:\` inside a loop.

## Why constants are dropped, and when they still matter

:::warning Misconception: "O(1) means fast"
Big-O describes how cost *grows*, not how long anything takes. An O(1) operation could take a full second every time. It just doesn't get slower as n grows. Likewise, an O(n) algorithm can beat an O(log n) one on small inputs if its constant factor is much smaller.
:::

Constants are dropped because, for large enough n, the growth class always wins: 100n is smaller than n² for every n above 100. But real inputs are not always large, and constants do matter when:

- **Inputs are small.** For a list of 20 items, a simple O(n²) method can beat a clever O(n log n) one. Real sorting libraries switch to insertion sort for short runs for exactly this reason.
- **Two algorithms share a class.** Both are O(n), but one makes a single pass and the other makes five.
- **The language matters.** In CPython, the standard Python interpreter, built-in functions such as \`sum\` and \`sorted\` run as compiled C code. A hand-written Python loop in the same class is usually several times slower.

The right habit is to choose the right growth class first, then measure if constants might matter.`,
          keyTerms: [
            { term: "Big-O notation", definition: "Describes an upper bound on how cost grows with n, keeping only the dominant term and ignoring constant factors." },
            { term: "Logarithm (log₂ n)", definition: "Roughly the number of times n can be halved before reaching 1." },
            { term: "Constant factor", definition: "A fixed multiplier, such as the 5 in 5n, that Big-O ignores." },
          ],
          exercise: {
            type: "classify",
            title: "Sort the code into growth classes",
            prompt: "Assume `items` is a Python list of n elements and `d` is a dict with n keys. Put each operation into its time-complexity class.",
            categories: ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)"],
            items: [
              { text: "`items[len(items) // 2]`", category: "O(1)" },
              { text: "Look up `d[key]` (average case)", category: "O(1)" },
              { text: "A `while` loop that halves `n` until it reaches 1", category: "O(log n)" },
              { text: "`total = sum(items)`", category: "O(n)" },
              { text: "`target in items`", category: "O(n)" },
              { text: "`sorted(items)`", category: "O(n log n)" },
              { text: "For each item, check whether it appears anywhere else in `items`", category: "O(n²)" },
              { text: "A loop over `items` that runs `if x in items:` in its body", category: "O(n²)" },
            ],
            explain:
              "Indexing and average dict lookup don't depend on n. Halving loops are logarithmic. Summing and searching a list touch every element once. Python's sort is O(n log n). Any O(n) operation inside an O(n) loop, including a hidden `in` on a list, multiplies to O(n²).",
          },
          check: [
            {
              type: "single",
              prompt: "A function performs 4n + n² / 2 + 100 steps. What is its Big-O class?",
              options: ["O(n²)", "O(n)", "O(n² + n)", "O(100)"],
              answer: 0,
              feedback: [
                "Correct: n² / 2 dominates for large n, and the constant 1/2 is dropped.",
                "The n² term grows faster than 4n, so it decides the class.",
                "Big-O keeps only the dominant term, so the + n is dropped.",
                "The fixed 100 steps matter only for tiny n; they never dominate.",
              ],
              explain: "Keep the fastest-growing term (n² / 2), then drop its constant factor: O(n²).",
            },
            {
              type: "multi",
              prompt: "Which statements about Big-O are true? Select all that apply.",
              options: [
                "It describes how cost grows as the input grows",
                "An O(1) operation always finishes in under a millisecond",
                "For small inputs, an O(n²) method can be faster than an O(n log n) one",
                "O(n log n) and O(n) are the same class because log n grows slowly",
              ],
              answers: [0, 2],
              feedback: [
                "True: Big-O is about growth with n.",
                "False: O(1) means the cost doesn't grow with n. The constant itself can be large.",
                "True: constant factors can dominate when n is small.",
                "False: log n keeps growing, so n log n outgrows n. Only constant factors are dropped.",
              ],
              explain: "Big-O describes growth, not absolute speed, so constant factors and small inputs can still change which method is faster in practice.",
            },
          ],
          takeaways: [
            "Big-O keeps only the fastest-growing term and drops constant factors.",
            "Learn the shapes: O(1), O(log n), O(n), O(n log n) and O(n²), and the code patterns that produce them.",
            "Sequential steps add; nested steps multiply, including loops hidden inside built-ins such as `in`.",
            "Big-O describes growth, not speed; constants still matter for small inputs and equal classes.",
          ],
          resources: [
            { title: "Big O notation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Big_O_notation", note: "Formal definition and a table of common orders" },
          ],
        },
        {
          id: "cases-and-space",
          title: "Best, worst and average case, and space complexity",
          objectives: [
            "Distinguish best-case, worst-case and average-case running time",
            "Explain why the worst case is usually the one quoted",
            "Analyse the extra memory an algorithm uses and trade memory for time",
          ],
          body: `So far, every input of size n has cost the same. Often it doesn't. The same function can be quick on one list of a million items and slow on another.

## Three cases for one function

Consider linear search, which checks items one by one until it finds the target:

\`\`\`python
def linear_search(items, target):
    for i, item in enumerate(items):
        if item == target:
            return i
    return -1
\`\`\`

- **Best case:** the target is the first item. One comparison, so O(1).
- **Worst case:** the target is last or missing. n comparisons, so O(n).
- **Average case:** if the target is present and equally likely to be anywhere, you check about n / 2 items on average. That is still O(n).

When someone says "linear search is O(n)", they mean the worst case unless they say otherwise.

## Why the worst case gets the attention

The worst case is a **guarantee**: whatever input arrives, the cost will not exceed this. That matters for responsive programs and for systems where an attacker chooses the input.

:::warning Misconception: "The worst case is rare, so the average is what I'll see"
An average-case figure depends on an assumption about how inputs are distributed, and real data often breaks that assumption. Sorted, nearly sorted and repeated data are extremely common, and some algorithms hit their worst case on exactly those inputs. You'll see in the sorting module that a naive quicksort, which is O(n log n) on average, degrades to O(n²) on a list that is already sorted.
:::

The best case is rarely useful on its own, but it can matter. Insertion sort runs in O(n) on an already sorted list, which is why it is a good choice for data that is almost in order.

## Space complexity

Time is not the only cost. **Space complexity** describes how much *extra* memory an algorithm needs as n grows. The memory taken by the input itself usually isn't counted. Only the additional, or **auxiliary**, space is.

Compare two ways to reverse a list:

\`\`\`python
backwards = items[::-1]          # builds a new list of n references: O(n) extra space

def reverse_in_place(items):     # swaps pairs inside the existing list: O(1) extra space
    left, right = 0, len(items) - 1
    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1
\`\`\`

Both take O(n) time. The slice is shorter and is usually the better choice in everyday Python. The in-place version matters when the list is huge or memory is tight. It also changes the original list, which the caller must expect. That is why it returns \`None\`, just like \`list.reverse()\` and \`list.sort()\`.

Hidden memory is common in Python. Slices, \`sorted()\`, list comprehensions and \`list(...)\` each build a new list. Recursive functions also use memory: every call that hasn't returned yet keeps a frame on the call stack, which you will meet in the recursion module.

## Trading space for time

Often you can spend memory to save time. Earlier, \`has_duplicate\` compared every pair, which takes O(n²) time and O(1) extra space. Remembering what you have already seen in a set changes the balance:

\`\`\`python
def has_duplicate(values):
    seen = set()
    for value in values:
        if value in seen:        # average O(1) lookup
            return True
        seen.add(value)
    return False
\`\`\`

This takes O(n) time on average and O(n) extra space. For a million items, that is about a million steps instead of about half a trillion, in exchange for one set of up to a million entries. This is usually an excellent trade, and the hash tables lesson explains why set lookups are so fast.

When you analyse an algorithm, state both costs: "O(n) time and O(1) extra space" tells a reader far more than "it's fast".`,
          keyTerms: [
            { term: "Worst case", definition: "The largest cost over all inputs of size n; a guarantee that the cost will never exceed this." },
            { term: "Average case", definition: "The expected cost over inputs of size n, under an assumption about how inputs are distributed." },
            { term: "Auxiliary space", definition: "The extra memory an algorithm uses beyond its input." },
            { term: "In place", definition: "Modifying the input directly, using only O(1) extra memory." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Reverse a list in place",
            prompt: `Write \`reverse_in_place(items)\` that reverses the list **in place** using O(1) extra space:

- Swap the first and last items, then the second and second-to-last, and so on.
- Modify the list that was passed in, and return \`None\`, like \`list.reverse()\` does.
- Do not use slicing, \`reversed()\` or \`list.reverse()\`.

The starter looks as if it works, but it doesn't change the caller's list at all. Run it and see which tests fail.`,
            starter: `def reverse_in_place(items):
    items = items[::-1]
`,
            solution: `def reverse_in_place(items):
    left, right = 0, len(items) - 1
    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1
`,
            tests: [
              { name: "reverses an odd-length list", check: "(lambda xs: (reverse_in_place(xs), xs)[1])([1, 2, 3, 4, 5]) == [5, 4, 3, 2, 1]" },
              { name: "reverses an even-length list", check: "(lambda xs: (reverse_in_place(xs), xs)[1])(['a', 'b', 'c', 'd']) == ['d', 'c', 'b', 'a']" },
              { name: "handles an empty list", check: "(lambda xs: (reverse_in_place(xs), xs)[1])([]) == []" },
              { name: "handles a single item", check: "(lambda xs: (reverse_in_place(xs), xs)[1])([7]) == [7]" },
              { name: "returns None like list.reverse()", check: "reverse_in_place([1, 2]) is None" },
              { name: "does the swaps itself, without reverse(), reversed() or slicing", check: "(lambda C: (lambda xs: (reverse_in_place(xs), list.__eq__(xs, [3, 2, 1]))[1])(C([1, 2, 3])))(type('C', (list,), {'reverse': lambda s: None, '__reversed__': lambda s: iter([]), '__getitem__': lambda s, i: [] if isinstance(i, slice) else list.__getitem__(s, i)}))" },
            ],
            hints: [
              "Assigning to the parameter name (items = ...) only rebinds a local name. Change the list's contents instead, using items[i] = ...",
              "Use two indexes, left = 0 and right = len(items) - 1, and loop while left < right.",
              "Python can swap two positions in one line: items[left], items[right] = items[right], items[left]",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A search function is O(1) in the best case, O(n) in the worst case and O(n) on average. Your manager asks for one figure to put in the design document.",
              prompt: "Which figure is most useful to state, and why?",
              options: [
                "O(n) worst case, because it is a guarantee for every possible input",
                "O(1), because that is the fastest it can be",
                "O(n / 2), because that is the precise average",
                "No figure, because the cost depends on the input",
              ],
              answer: 0,
              feedback: [
                "Correct: the worst case bounds the cost for every input, which is what a design needs to rely on.",
                "The best case only describes the luckiest input and promises nothing about the rest.",
                "Big-O drops constant factors, so O(n / 2) is just O(n). The average also depends on assumptions about the inputs.",
                "Complexity analysis exists precisely to describe how cost depends on the input.",
              ],
              explain: "The worst case is a guarantee, so it is the default figure unless you explicitly state a different case.",
            },
            {
              type: "single",
              prompt: "`result = sorted(items)` runs on a list of n items. How much extra space does it use for the result?",
              options: ["O(n), because it builds a new list", "O(1), because sorting is in place", "O(log n)", "None, because it returns the original list"],
              answer: 0,
              feedback: [
                "Correct: sorted() returns a brand-new list of n references.",
                "That describes list.sort(), which sorts in place and returns None. sorted() leaves the input unchanged.",
                "The new list alone holds n references, so the extra space is at least O(n).",
                "sorted() never returns the original list object.",
              ],
              explain: "sorted() always builds and returns a new list, so it needs O(n) extra space. list.sort() sorts the existing list instead.",
            },
          ],
          takeaways: [
            "One algorithm can have different best-, average- and worst-case costs; quote the worst case unless you say otherwise.",
            "Average-case figures rely on assumptions about the input, and real data such as sorted lists often breaks them.",
            "Space complexity counts the extra memory used; slices, sorted() and recursion all cost memory.",
            "You can often trade memory for time, for example by remembering seen values in a set.",
          ],
        },
        {
          id: "measuring-fairly",
          title: "Measuring running time fairly",
          objectives: [
            "Time a function with time.perf_counter, timing only the work you care about",
            "Reduce noise with a fixed random seed and the minimum of several runs",
            "Read the ratios between doubling input sizes to recognise O(n) and O(n²) growth",
            "Check two versions of a function agree with assert before comparing their speed",
          ],
          body: `Complexity analysis predicts how cost grows. A **benchmark** checks that prediction on a real machine. Done carelessly, a benchmark measures noise: other programs, the time it took to build the input, or the cost of printing. This lesson shows how to measure fairly and how to read what you measure.

## Time the work, and only the work

\`time.perf_counter()\` returns a reading, in seconds, from the highest-resolution clock Python can use. The reading itself means nothing; the Python documentation says only the difference between two calls is valid. So read it just before and just after the call you care about, and subtract:

\`\`\`python
start = time.perf_counter()
f(data)
elapsed = time.perf_counter() - start
\`\`\`

Build the input *before* you start the clock, and don't print inside the timed part. Generating data and writing to the screen take time that has nothing to do with the algorithm.

## Repeat, and keep the minimum

Time the same call three times and you will get three different numbers. Other programs, the operating system and Python's own memory management all add delays, and those delays only ever make a run slower. The first run is often slower still, because nothing is warmed up yet. So run each measurement several times and keep the **minimum**: it is the run least disturbed by noise. Python's \`timeit\` documentation gives the same advice: the lowest value is a lower bound for how fast your machine can run the code, and higher values are usually caused by other processes interfering.

## Fix the input

Call \`random.seed(1)\` (any fixed number works) before generating data. Every run then uses exactly the same input, and so does every function you compare. Choose input that matches the case you want to measure. For a duplicate check, a list of distinct values is the worst case, because the search never stops early.

## Double the size and read the ratios

One timing tells you little: is 0.04 seconds fast or slow? The *growth* tells you the class. Time sizes that double, such as 1,000, 2,000, 4,000 and 8,000, and divide each time by the one before:

- a ratio near 2 means the time doubles when n doubles: O(n);
- a ratio near 4 means doubling n quadruples the time: O(n²);
- a ratio near 1 means the cost does not grow with n: O(1).

This benchmark compares the all-pairs duplicate check from the first lesson with a version that remembers seen values in a set:

\`\`\`python
import random
import time

def has_duplicate_pairs(items):          # O(n²): compares every pair
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicate_set(items):            # O(n) on average: one pass with a set
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False

def best_time(f, data, repeats=3):
    times = []
    for _ in range(repeats):
        start = time.perf_counter()
        f(data)
        times.append(time.perf_counter() - start)
    return min(times)

assert has_duplicate_pairs([3, 1, 3]) == has_duplicate_set([3, 1, 3]) == True
assert has_duplicate_pairs([]) == has_duplicate_set([]) == False

random.seed(1)
previous = None
for n in [1000, 2000, 4000, 8000]:
    data = random.sample(range(10 * n), n)   # n distinct values: the worst case
    row = (best_time(has_duplicate_pairs, data), best_time(has_duplicate_set, data))
    if previous:
        print(n, f"pairs ratio {row[0] / previous[0]:.1f}", f"set ratio {row[1] / previous[1]:.1f}")
    previous = row
\`\`\`

On one laptop, the pairs version's ratios were 4.7, 4.2 and 4.0, and the set version's were 2.2, 2.2 and 1.9. Your times will differ, but the pattern of about 4 against about 2 should not. Ratios wobble because of noise, and very short timings wobble most. Look at the trend over several doublings, and pick sizes large enough that each timing takes at least a few milliseconds. The set version is so fast that these sizes give it timings under a millisecond, so time it on larger ones too, such as 100,000 to 800,000.

The ratios also let you estimate. If an O(n²) function takes 0.7 seconds on 8,000 items, 16,000 items should take about 4 × 0.7 = 2.8 seconds, and 32,000 items about 4 × 2.8 ≈ 11 seconds. Each doubling multiplies the time by the ratio again.

## Check correctness before speed

A fast function that returns the wrong answer is worthless. Before timing anything, write tests with \`assert\`: \`assert f(x) == expected\` does nothing when the two match and stops the program with an \`AssertionError\` when they don't. When you have two versions of the same function, assert that they agree on hand-written edge cases, such as an empty list, and on random inputs, as the example does before it times anything.`,
          keyTerms: [
            { term: "Benchmark", definition: "A measurement of how long code takes to run on real input, used to check predictions about its cost." },
            { term: "time.perf_counter", definition: "Python's high-resolution clock for timing short durations; only the difference between two readings is meaningful." },
            { term: "Doubling ratio", definition: "The time at one input size divided by the time at half that size: about 2 for O(n), about 4 for O(n²)." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Benchmark helpers",
            prompt: `Write two helpers for your own benchmarks.

- \`best_time(f, data, repeats=3)\` calls \`f(data)\` exactly \`repeats\` times, timing each call with \`time.perf_counter()\`, and returns the **smallest** elapsed time.
- \`doubling_ratios(times)\` takes a list of times measured at sizes that double, and returns a list of each time divided by the time before it, rounded to 1 decimal place. A list with fewer than two times gives \`[]\`.`,
            starter: `import time


def best_time(f, data, repeats=3):
    start = time.perf_counter()
    f(data)
    return time.perf_counter() - start


def doubling_ratios(times):
    return []
`,
            solution: `import time


def best_time(f, data, repeats=3):
    times = []
    for _ in range(repeats):
        start = time.perf_counter()
        f(data)
        times.append(time.perf_counter() - start)
    return min(times)


def doubling_ratios(times):
    return [round(times[i] / times[i - 1], 1) for i in range(1, len(times))]
`,
            tests: [
              { name: "quadratic-looking times give ratios of 4", check: "doubling_ratios([1.0, 4.0, 16.0, 64.0]) == [4.0, 4.0, 4.0]" },
              { name: "ratios are rounded to 1 decimal place", check: "doubling_ratios([0.5, 1.0, 2.1]) == [2.0, 2.1]" },
              { name: "fewer than two times gives an empty list", check: "doubling_ratios([0.3]) == [] and doubling_ratios([]) == []" },
              { name: "calls the function exactly repeats times", check: "(lambda calls: (best_time(lambda d: calls.append(d), 'x', 5), len(calls))[1])([]) == 5" },
              { name: "uses 3 repeats by default", check: "(lambda calls: (best_time(lambda d: calls.append(d), 'x'), len(calls))[1])([]) == 3" },
              { name: "returns the fastest run, not the first", check: "(lambda calls: best_time(lambda d: (calls.append(1), time.sleep(0.05 if len(calls) == 1 else 0)), None, 3))([]) < 0.04" },
            ],
            hints: [
              "In best_time, collect each elapsed time in a list inside a for loop that runs repeats times, then return min() of the list.",
              "In doubling_ratios, loop over i from 1 to len(times) - 1 and divide times[i] by times[i - 1].",
              "round(x, 1) rounds to one decimal place.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A benchmark prints the minimum of three runs at each size: 1,000 items 0.02 s; 2,000 items 0.08 s; 4,000 items 0.33 s; 8,000 items 1.30 s.",
              prompt: "What growth do these timings suggest?",
              options: [
                "O(n²), because each doubling multiplies the time by about 4",
                "O(n), because the time goes up whenever n goes up",
                "O(n log n), because the ratios settle just above 2",
                "O(2ⁿ), because the time roughly doubles twice per step",
              ],
              answer: 0,
              feedback: [
                "Correct: 0.08 / 0.02 = 4, 0.33 / 0.08 ≈ 4.1 and 1.30 / 0.33 ≈ 3.9, so doubling n quadruples the time.",
                "Growth alone doesn't make it O(n). Linear time would only double when n doubles, giving ratios near 2.",
                "The ratios here are about 4, not just above 2, so the growth is faster than n log n.",
                "Exponential time would square, not quadruple, as n doubles. A steady ratio of 4 per doubling is the signature of n².",
              ],
              explain: "Divide each time by the previous one. Ratios near 2 suggest O(n); ratios near 4 suggest O(n²).",
            },
            {
              type: "single",
              prompt: "Why do careful benchmarks keep the minimum of several runs rather than the first run?",
              options: [
                "Noise only makes runs slower, so the fastest is the least disturbed",
                "The first run is the most accurate one, so repeats only add noise",
                "The minimum hides the slowest inputs, so the algorithm looks fairer",
                "Python's clock needs several calls before it starts counting time",
              ],
              answer: 0,
              feedback: [
                "Correct: other processes and warm-up add delay but never remove it, so the minimum is closest to the code's own cost.",
                "The first run is often the slowest, because nothing is warmed up yet. Repeating gives you more chances at an undisturbed run.",
                "Every repeat uses the same input, so the minimum hides noise, not difficult inputs.",
                "perf_counter works from the first call. Its absolute value is meaningless, but the difference between two readings is valid straight away.",
              ],
              explain: "Delays from other programs and from warm-up can only add time, so the smallest of several identical runs is the best estimate.",
            },
          ],
          takeaways: [
            "Time only the call you care about with time.perf_counter; build input first and don't print inside the timed part.",
            "Fix the input with random.seed, repeat each measurement and keep the minimum.",
            "Doubling the input and reading the time ratios reveals the growth class: about 2 for O(n), about 4 for O(n²).",
            "Check two versions agree with assert before comparing their speed.",
          ],
          resources: [
            { title: "time.perf_counter (Python docs)", url: "https://docs.python.org/3/library/time.html#time.perf_counter", note: "The high-resolution clock used for timing short durations" },
            { title: "timeit: measure execution time of small code snippets (Python docs)", url: "https://docs.python.org/3/library/timeit.html", note: "Explains why the minimum of repeated timings is the number to use" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A sign-up page checks a new username by comparing it with every pair of existing usernames to look for problems. It feels instant in testing with 100 users. In production there are 100,000 users.",
            prompt: "If the check does work proportional to n², roughly how much more work does it do in production than in testing?",
            options: ["About 1,000,000 times more", "About 1,000 times more", "About 2,000 times more", "The same, because each comparison is O(1)"],
            answer: 0,
            feedback: [
              "Correct: n grew by 1,000 times, so n² grows by 1,000 x 1,000 = 1,000,000.",
              "That would be true for O(n) work. Quadratic work grows with the square of the increase.",
              "Doubling the increase doesn't match any common growth class here.",
              "Each comparison is cheap, but the number of comparisons grows with n².",
            ],
            explain: "With quadratic growth, multiplying n by k multiplies the work by k². Here k = 1,000.",
          },
          {
            type: "fill",
            prompt: "A function makes n(n - 1) / 2 comparisons. In Big-O notation this is O(____).",
            accept: ["n^2", "n²", "n**2", "n*n", "n squared"],
            explain: "n(n - 1) / 2 = n²/2 - n/2. Keep the dominant term and drop the constant factor: O(n²).",
          },
          {
            type: "single",
            prompt: "Which of these is O(log n)?",
            options: [
              "A loop that divides n by 2 until it reaches 1",
              "A loop that subtracts 2 from n until it reaches 0",
              "A loop over every item in a list of n items",
              "Reading the last item of a list with items[-1]",
            ],
            answer: 0,
            feedback: [
              "Correct: halving reaches 1 after about log₂ n steps.",
              "Subtracting 2 takes about n / 2 steps, which is O(n).",
              "Visiting every item is O(n).",
              "Indexing a Python list is O(1), whatever the index.",
            ],
            explain: "Repeated halving is the signature of logarithmic growth.",
          },
          {
            type: "multi",
            prompt: "A function loops once over a list of n items. Inside the loop it runs `if x in other_list:`, where other_list also has n items. Which statements are true? Select all that apply.",
            options: [
              "The function is O(n²) in the worst case",
              "The function is O(n), because there is only one visible loop",
              "Turning other_list into a set before the loop would make the function O(n) on average",
              "The `in` check on a list may scan every element",
              "Sorting other_list first makes `in` use binary search automatically",
            ],
            answers: [0, 2, 3],
            feedback: [
              "True: an O(n) check inside an O(n) loop multiplies to O(n²).",
              "False: `in` on a list hides a second loop.",
              "True: set membership is O(1) on average, so the loop becomes O(n) on average, plus O(n) to build the set.",
              "True: list membership checks items one by one until it finds a match.",
              "False: `in` on a list scans item by item even when the list is sorted. Binary search needs bisect.",
            ],
            explain: "Hidden loops count. `x in some_list` is O(n), while `x in some_set` is O(1) on average.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This function should reverse a list in place, but it raises an IndexError. Click the line that contains the mistake.",
            code: `def reverse_in_place(items):
    left = 0
    right = len(items)
    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1`,
            answerLine: 3,
            fix: "    right = len(items) - 1",
            explain: "The last valid index is len(items) - 1. Starting right at len(items) reads one position past the end of the list.",
          },
          {
            type: "order",
            prompt: "Order these growth classes from slowest-growing to fastest-growing.",
            items: ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)"],
            explain: "For n = 1,000 the counts are about 1, 10, 1,000, 10,000 and 1,000,000.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why Big-O drops constant factors, and give one situation where a constant factor still matters.",
            modelAnswer:
              "Big-O describes how cost grows as n becomes large, and for large enough n the growth class always dominates any constant factor: 100n is smaller than n² once n exceeds 100. Constants still matter in practice, for example when inputs are small, or when two algorithms are in the same class and one does several times more work per item.",
            keyPoints: [
              "Big-O describes growth for large n",
              "A faster-growing class eventually overtakes any constant multiple of a slower one",
              "Constants matter for small inputs or when comparing algorithms in the same class",
            ],
          },
        ],
      },
    },
    {
      id: "linear-structures",
      title: "Arrays, linked lists, stacks and queues",
      summary: "How sequences are laid out in memory, what each operation really costs, and how stacks and queues restrict access to make programs simpler and faster.",
      lessons: [
        {
          id: "arrays-and-python-lists",
          title: "Arrays and Python lists",
          objectives: [
            "Explain why indexing an array is O(1)",
            "Describe how a dynamic array grows and why append is amortised O(1)",
            "State the costs of insert, pop, remove and membership on a Python list",
          ],
          body: `A Python list feels like a single, flexible thing, but it is built on one of the oldest data structures in computing: the **array**. Knowing how an array sits in memory explains which list operations are cheap and which quietly loop over everything.

## Memory layout: why indexing is O(1)

An array is a block of **contiguous** memory, meaning one unbroken run of equal-sized slots. If the block starts at address 1000 and each slot is 8 bytes wide, then slot \`i\` lives at:

\`\`\`text
address = 1000 + i * 8
\`\`\`

That is one multiplication and one addition, whatever the index and however long the array. So reading or writing \`items[i]\` is **O(1)**. The computer jumps straight to the slot without walking past the earlier ones.

In CPython, the standard Python interpreter, a list is an array of **references**, which are pointers to objects stored elsewhere in memory. The references are all the same size even when the objects differ, so a list can hold an integer, a string and another list side by side and still index in O(1).

## Dynamic arrays and amortised append

A plain array has a fixed size. A Python list is a **dynamic array**: it reserves some spare capacity, and when that runs out it allocates a bigger block and copies every reference across.

Copying n references is O(n), so a single \`append\` can occasionally be slow. But because the capacity grows in proportion to the list's current size, those copies happen rarely, and their cost spread over all the appends is a constant per append. We say \`append\` is **amortised O(1)**: any long sequence of n appends takes O(n) time in total.

Here is the arithmetic for an array that starts with room for 1 item and doubles whenever it fills. To reach 16 items it resizes at sizes 1, 2, 4 and 8, copying 1 + 2 + 4 + 8 = **15** references in total. Each sum like this is one less than the next power of two, and the last resize happens when the list holds fewer than n items. So the copies for n appends are always fewer than 2n: 17 appends copy 31 references. Add the n writes of the new items themselves and the total work stays below 3n: O(n) for n appends, a constant per append.

CPython grows more gently than doubling. Watching \`sys.getsizeof\` on a growing list shows each resize adding about one eighth, a factor of about 1.125. The argument is the same: the copies still form a geometric series, so their total is still a constant multiple of n. The constant is just larger.

## Shifting: the hidden cost of the front and middle

Slots must stay contiguous, with no gaps. Inserting at the front means every existing item must move one slot to the right first:

\`\`\`python
items = [10, 20, 30, 40]
items.insert(0, 5)   # 10, 20, 30 and 40 all shift right: O(n)
items.pop(0)         # everything shifts back left: O(n)
items.append(50)     # nothing moves: amortised O(1)
items.pop()          # nothing moves: O(1)
\`\`\`

| Operation | Cost | Why |
|---|---|---|
| \`items[i]\`, \`items[i] = x\` | O(1) | Address arithmetic |
| \`len(items)\` | O(1) | The length is stored |
| \`items.append(x)\` | amortised O(1) | Spare capacity; occasional resize |
| \`items.pop()\` | O(1) | Removes from the end |
| \`items.insert(i, x)\`, \`items.pop(i)\` | O(n) | Items after \`i\` shift |
| \`x in items\`, \`items.index(x)\`, \`items.remove(x)\` | O(n) | Scans from the start |
| \`items[a:b]\` | O(b - a) | Copies that many references |

:::warning Misconception: "It's one method call, so it's one step"
\`items.insert(0, x)\` and \`items.remove(x)\` are single lines but O(n) operations. Inside a loop over n items they make the whole loop O(n²). Using \`items.pop(0)\` to process a list from the front is a classic example. It looks tidy, and it quietly turns linear work into quadratic work.
:::

## A worked example

Suppose you need to remove every occurrence of a value. This version looks natural:

\`\`\`python
while value in items:      # O(n) scan
    items.remove(value)    # another O(n) scan and shift
\`\`\`

If the value appears k times, each pass scans and shifts up to n items, so this is O(k x n). When most of the list matches, that is O(n²). Building a new list in one pass is O(n):

\`\`\`python
kept = [item for item in items if item != value]
\`\`\`

The comprehension visits each item once and appends survivors to the end of a new list, which is amortised O(1) each time. It also leaves the original list untouched, so no caller is surprised that their data changed. The price is O(n) extra space for the new list, which is almost always worth paying.`,
          keyTerms: [
            { term: "Array", definition: "A contiguous block of equal-sized memory slots, indexed by position." },
            { term: "Dynamic array", definition: "An array that grows automatically by allocating a larger block and copying its contents." },
            { term: "Amortised O(1)", definition: "Constant cost per operation when averaged over a long sequence, even if a few operations are expensive." },
            { term: "Reference", definition: "A value that points to an object stored elsewhere in memory." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Remove every occurrence in one pass",
            prompt: `Write \`remove_all(items, value)\` that returns a **new** list containing every item of \`items\` except those equal to \`value\`, in the original order.

- Make one pass over the list: O(n) time.
- Do **not** modify \`items\`. The caller may still need it.

The starter uses repeated \`remove\`. It is O(n²) in the worst case, and it also changes the caller's list.`,
            starter: `def remove_all(items, value):
    while value in items:
        items.remove(value)
    return items
`,
            solution: `def remove_all(items, value):
    return [item for item in items if item != value]
`,
            tests: [
              { name: "removes every matching item", check: "remove_all([1, 2, 1, 3, 1], 1) == [2, 3]" },
              { name: "keeps the original order", check: "remove_all(['b', 'x', 'a', 'x', 'c'], 'x') == ['b', 'a', 'c']" },
              { name: "returns an empty list when everything matches", check: "remove_all([4, 4, 4], 4) == []" },
              { name: "does not modify the input list", check: "(lambda xs: (remove_all(xs, 1), xs)[1])([1, 2, 1]) == [1, 2, 1]" },
              { name: "returns a different list object", check: "(lambda xs: remove_all(xs, 9) is not xs)([1, 2, 3])" },
            ],
            hints: [
              "Create an empty result list and append each item that is not equal to value.",
              "A list comprehension does the same in one line: [item for item in items if item != value]",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A program reads 100,000 jobs from a list by repeatedly calling `jobs.pop(0)`. Why does it get slow?",
              options: [
                "Each pop(0) shifts every remaining item left, so the loop is O(n²)",
                "pop(0) has to search the list for the item first",
                "Python lists can only be read from the end",
                "Each pop(0) copies the whole list into a new one",
              ],
              answer: 0,
              feedback: [
                "Correct: removing from the front shifts all remaining references, which is O(n) per call.",
                "pop(0) knows exactly which slot to remove; the cost is the shifting afterwards, not a search.",
                "Lists can be read anywhere in O(1). Removing from the front is the expensive part.",
                "It shifts items within the same array rather than building a new list, but the cost is still O(n).",
              ],
              explain: "Removing from the front of an array forces every later element to move. Use collections.deque for queue-like access.",
            },
            {
              type: "fill",
              prompt: "Appending to a Python list is ____ O(1): occasionally slow when the list resizes, but constant per operation on average over many appends.",
              accept: ["amortised", "amortized"],
              explain: "Resizes copy every element, but they happen rarely enough that the average cost per append stays constant.",
            },
            {
              type: "fill",
              prompt: "An array starts with room for 1 item and doubles its capacity whenever it is full. While you append 32 items, it copies ____ references in total during resizes.",
              accept: ["31", "thirty-one", "thirty one"],
              explain: "It resizes when it holds 1, 2, 4, 8 and 16 items, copying 1 + 2 + 4 + 8 + 16 = 31 references. For any number of appends, the copies stay below twice that number (here, 31 is below 64), which is why append is amortised O(1).",
            },
          ],
          takeaways: [
            "Arrays store items contiguously, so indexing is O(1) arithmetic.",
            "Python lists are dynamic arrays of references; append and pop at the end are fast.",
            "Inserting or deleting at the front or middle shifts items and costs O(n).",
            "Single method calls such as remove, insert(0, x) and `in` can hide O(n) work.",
          ],
          resources: [
            { title: "TimeComplexity (Python wiki)", url: "https://wiki.python.org/moin/TimeComplexity", note: "Cost table for list operations" },
          ],
        },
        {
          id: "linked-lists",
          title: "Linked lists: nodes and references",
          objectives: [
            "Build and traverse a singly linked list from nodes",
            "Compare the costs of linked-list and array operations",
            "Explain why a linked list's O(1) insertion needs a node you already hold",
          ],
          body: `An array keeps its items side by side, which makes indexing fast and inserting slow. A **linked list** makes the opposite trade: each item lives in its own small object, called a **node**, that points to the next one.

## Nodes and the head

\`\`\`python
class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next      # the next Node, or None at the end

# Build 3 -> 7 -> 9
head = Node(3, Node(7, Node(9)))
\`\`\`

The variable \`head\` refers to the first node. The last node's \`next\` is \`None\`, which marks the end. Nothing else records the list's length or the positions of the nodes. To get anywhere, you follow the links from the head.

:::tip Python you need here: classes
\`class Node:\` defines a new kind of object. \`__init__\` runs when you create one, as in \`Node(3)\`. Its first parameter, \`self\`, is the new object, so \`self.value = value\` stores the value on that node. Any other function defined inside a class (a **method**) also receives the object as \`self\`, and you read its data with a dot, as in \`head.value\` or \`head.next\`.
:::

## Traversal and indexing are O(n)

Visiting every node is a simple loop:

\`\`\`python
node = head
while node is not None:
    print(node.value)
    node = node.next
\`\`\`

There is no address arithmetic, because nodes can be anywhere in memory. To reach the 500th node you must follow 499 links. So getting the item at position k is **O(k)**, and O(n) in the worst case, compared with O(1) for an array.

## Where linked lists shine

Inserting a new node *after a node you already have* means changing two references:

\`\`\`python
def insert_after(node, value):
    node.next = Node(value, node.next)
\`\`\`

No other node moves, so this is **O(1)** whatever the length of the list. Adding at the front works the same way: \`head = Node(value, head)\`. Deleting the node after a known node is also O(1): \`node.next = node.next.next\`.

| Operation | Python list (array) | Singly linked list |
|---|---|---|
| Read item k | O(1) | O(k) |
| Insert or delete at the front | O(n) | O(1) |
| Insert or delete after a node you hold | O(n) | O(1) |
| Append at the end | amortised O(1) | O(n), or O(1) if you also keep a tail reference |
| Search for a value | O(n) | O(n) |

:::warning Misconception: "Linked lists are faster at inserting in the middle"
The O(1) cost only applies once you are holding the node before the insertion point. *Finding* that node, for example "insert after the 5,000th item" or "insert before the first value over 100", means walking the list, which is O(n). Insert-in-the-middle is O(n) for both structures. The difference is that the array spends its time shifting and the linked list spends it walking.
:::

## Memory and real-world speed

Each node is a separate object with its own overhead plus a reference to the next node, so a linked list uses noticeably more memory than an array of the same items. Scattered nodes are also slower to visit in practice. Modern processors read memory in chunks and work fastest when the next item is right beside the last one, which is true for arrays and not for linked lists. Two structures with the same Big-O can differ a lot in constant factors.

A **doubly linked list** gives each node a \`prev\` reference as well, so you can walk backwards and delete a node you hold in O(1). It costs one more reference per node.

## Linked lists in Python

You will rarely write a linked list in everyday Python. When you need fast additions and removals at both ends, use \`collections.deque\`, covered in the next lesson. Linked structures are still essential to understand, because trees and graphs are built from exactly the same idea: objects that refer to other objects.

## Reversing a list by relinking

A classic exercise is to reverse a linked list without creating any new nodes. Walk the list once and point each node's \`next\` back at the node before it. You need three references: \`previous\`, the \`current\` node, and the \`following\` node, saved before you overwrite \`current.next\`. This takes O(n) time and O(1) extra space.`,
          keyTerms: [
            { term: "Node", definition: "An object holding a value and a reference to the next node (and, in a doubly linked list, the previous one)." },
            { term: "Head", definition: "The first node of a linked list; the entry point for every traversal." },
            { term: "Traversal", definition: "Visiting every element of a structure in turn." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Traverse and reverse a linked list",
            prompt: `\`Node\` and a helper \`from_list(values)\` that builds a linked list are provided. Write two functions:

- \`to_list(head)\` returns the values from \`head\` to the end as a Python list. An empty list is represented by \`head = None\`.
- \`reverse(head)\` reverses the list **by relinking the existing nodes** and returns the new head. Do not create new nodes.

Both should run in O(n) time. \`reverse\` should use O(1) extra space.`,
            starter: `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def from_list(values):
    head = None
    for value in reversed(values):
        head = Node(value, head)
    return head


def to_list(head):
    result = []
    # follow the links from head, appending each value
    return result


def reverse(head):
    # relink the nodes so they point backwards
    return head
`,
            solution: `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def from_list(values):
    head = None
    for value in reversed(values):
        head = Node(value, head)
    return head


def to_list(head):
    result = []
    node = head
    while node is not None:
        result.append(node.value)
        node = node.next
    return result


def reverse(head):
    previous = None
    current = head
    while current is not None:
        following = current.next
        current.next = previous
        previous = current
        current = following
    return previous
`,
            tests: [
              { name: "to_list walks the whole list", check: "to_list(from_list([3, 7, 9])) == [3, 7, 9]" },
              { name: "to_list of an empty list", check: "to_list(None) == []" },
              { name: "reverse flips the order", check: "to_list(reverse(from_list([1, 2, 3, 4]))) == [4, 3, 2, 1]" },
              { name: "reverse of an empty list is None", check: "reverse(None) is None" },
              { name: "reverse of a single node", check: "to_list(reverse(from_list(['only']))) == ['only']" },
              { name: "reverse reuses the existing nodes", check: "(lambda h: (lambda last: reverse(h) is last)(h.next.next))(from_list([1, 2, 3]))" },
            ],
            hints: [
              "For to_list, start at head and loop while node is not None, moving with node = node.next.",
              "For reverse, keep previous = None and current = head. Save following = current.next before you change current.next.",
              "Then set current.next = previous, move previous to current and current to following. When the loop ends, previous is the new head.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "You have a linked list of 1,000,000 song titles and a reference to its head. A user asks to insert a new song after the 600,000th song.",
              prompt: "What is the cost of this insertion?",
              options: [
                "O(n): reaching the node dominates; relinking is O(1)",
                "O(1), because a linked list inserts by relinking two references",
                "O(n), because all later nodes shift one place to make room",
                "O(log n), because you can jump halfway along the list each time",
              ],
              answer: 0,
              feedback: [
                "Correct: you must follow about 600,000 links to find the node; the insertion itself is cheap.",
                "Insertion is O(1) only if you already hold the node before the insertion point.",
                "Nodes never shift in a linked list. The cost comes from walking, not moving.",
                "There is no way to jump to the middle of a linked list; you can only follow next references.",
              ],
              explain: "Linked lists make relinking cheap but give no fast way to reach a position, so positional insertion is still O(n).",
            },
            {
              type: "single",
              prompt: "Given `node`, a reference to some node in a singly linked list, which line removes the node *after* it in O(1)?",
              options: ["node.next = node.next.next", "node = node.next", "node.next = None", "del node.next.value"],
              answer: 0,
              feedback: [
                "Correct: skipping over the next node unlinks it, and the rest of the list stays attached.",
                "That only moves your local variable forward; the list is unchanged.",
                "That cuts off the entire rest of the list, not just one node.",
                "That deletes an attribute from the node but leaves it linked in the list.",
              ],
              explain: "Pointing node.next past the following node unlinks exactly one node while keeping the rest of the chain.",
            },
          ],
          takeaways: [
            "A linked list is a chain of nodes; you reach any position by following references from the head.",
            "Reading by position is O(n), but inserting or deleting next to a node you hold is O(1).",
            "Finding the right node is usually the expensive part, so middle insertion is O(n) in practice.",
            "Linked lists use more memory and are less cache-friendly than arrays; in Python prefer deque for fast operations at both ends.",
          ],
        },
        {
          id: "stacks-and-queues",
          title: "Stacks and queues",
          objectives: [
            "Describe the LIFO and FIFO access rules and name problems that fit each",
            "Implement a stack with a Python list and a queue with collections.deque",
            "Use a stack to check whether brackets are balanced",
          ],
          body: `Stacks and queues are **abstract data types**: they are defined by which operations they allow, not by how they store data. Each one deliberately restricts access to one or two ends. That restriction is the point, because it makes certain problems almost trivial and guarantees that every operation is fast.

## Stacks: last in, first out

A **stack** works like a pile of plates. You **push** an item onto the top and **pop** the most recently added item off the top. This is called **LIFO**: last in, first out.

A Python list is a good stack, because \`append\` and \`pop()\` both work at the end, where nothing has to shift:

\`\`\`python
history = []
history.append("type 'Hello'")    # push
history.append("make bold")       # push
last = history.pop()              # "make bold": the most recent action
top = history[-1]                 # peek without removing
\`\`\`

Stacks fit any problem where the most recent unfinished thing must be dealt with first:

- **Undo:** each action is pushed; undo pops the latest one.
- **Function calls:** Python keeps a call stack. When a function returns, control goes back to the most recent caller.
- **Nested structure:** brackets, HTML tags and nested folders all close in the reverse order they opened.

## Worked example: balanced brackets

In \`(a[b]{c})\`, every closing bracket must match the most recent *unclosed* opening bracket. That "most recent" is the clue that a stack fits:

1. Scan the text left to right.
2. When you see an opening bracket, push it.
3. When you see a closing bracket, the stack must be non-empty and its top must be the matching opener. Pop it. Otherwise the text is unbalanced.
4. At the end, the stack must be empty, or some brackets were never closed.

Trace \`([)]\`. Push \`(\`, then push \`[\`. Next comes \`)\`, but the top of the stack is \`[\`, so the brackets are unbalanced. Simply counting openers and closers would have said this string was fine. Each character is handled in O(1), so the whole check is O(n).

## Queues: first in, first out

A **queue** works like a line at a ticket counter. You **enqueue** at the back and **dequeue** from the front, so items leave in the order they arrived. This is **FIFO**: first in, first out. Queues fit fair, in-order processing: print jobs, web requests waiting for a worker, and messages between programs. They are also the engine of breadth-first search, which you'll use to find shortest paths in the graphs module.

:::warning Misconception: "A list works fine as a queue"
\`queue.pop(0)\` removes from the front of a list, which shifts every remaining item: O(n) per dequeue. For a queue of a million items that is a quadratic disaster. Use \`collections.deque\`, whose \`append\` and \`popleft\` are both O(1).
:::

\`\`\`python
from collections import deque

jobs = deque()
jobs.append("report.pdf")       # enqueue at the back
jobs.append("photo.png")
first = jobs.popleft()          # "report.pdf": first in, first out
\`\`\`

A **deque**, pronounced "deck", is a double-ended queue. It supports fast adds and removals at *both* ends: \`append\`, \`appendleft\`, \`pop\` and \`popleft\`. The trade-off is that indexing into the middle of a deque, such as \`jobs[5000]\`, is slower than indexing a list. It is O(n) rather than O(1). Use a deque when you work at the ends, and a list when you need random access.

## Choosing between them

Ask one question: when a new item arrives and an old item is waiting, which should be handled first? If the newest goes first, use a stack. If the oldest goes first, use a queue. Both give O(1) push and pop when you use the right Python type: a list for a stack, a deque for a queue.`,
          keyTerms: [
            { term: "Abstract data type", definition: "A type defined by the operations it supports, independent of how it is implemented." },
            { term: "Stack (LIFO)", definition: "A collection where the last item added is the first removed." },
            { term: "Queue (FIFO)", definition: "A collection where the first item added is the first removed." },
            { term: "Deque", definition: "A double-ended queue with O(1) additions and removals at both ends; collections.deque in Python." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Check balanced brackets with a stack",
            prompt: `Write \`is_balanced(text)\` that returns \`True\` if every bracket in \`text\` is correctly matched and nested, and \`False\` otherwise.

- The bracket pairs are \`()\`, \`[]\` and \`{}\`.
- Ignore every other character.
- An empty string is balanced.

The starter only counts brackets, so it wrongly accepts strings such as \`"(]"\` and \`")("\`. Use a list as a stack.`,
            starter: `def is_balanced(text):
    opens = sum(text.count(c) for c in "([{")
    closes = sum(text.count(c) for c in ")]}")
    return opens == closes
`,
            solution: `def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
    return not stack
`,
            tests: [
              { name: "nested brackets with other characters", check: "is_balanced('(a[b]{c})') is True" },
              { name: "code-like text", check: "is_balanced('print(items[0])') is True" },
              { name: "empty string", check: "is_balanced('') is True" },
              { name: "mismatched pair", check: "is_balanced('(]') is False" },
              { name: "closing before opening", check: "is_balanced(')(') is False" },
              { name: "unclosed brackets", check: "is_balanced('((') is False" },
              { name: "crossed nesting", check: "is_balanced('{[}]') is False" },
            ],
            hints: [
              "Make a dict that maps each closing bracket to its opener: {')': '(', ']': '[', '}': '{'}",
              "Push openers. For a closer, fail if the stack is empty or its top is not the matching opener; otherwise pop.",
              "At the end, return True only if the stack is empty.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "After running `s = []`, `s.append(1)`, `s.append(2)`, `s.append(3)`, `s.pop()`, `s.append(4)`, what does `s.pop()` return? ____",
              accept: ["4"],
              explain: "3 is popped first, then 4 is pushed on top. The next pop returns the most recent item: 4.",
            },
            {
              type: "single",
              prompt: "Which pair of operations gives an O(1) FIFO queue in Python?",
              options: [
                "deque.append and deque.popleft",
                "list.append and list.pop(0)",
                "list.insert(0, x) and list.pop()",
                "list.append and list.pop()",
              ],
              answer: 0,
              feedback: [
                "Correct: a deque adds and removes at both ends in O(1).",
                "pop(0) shifts every remaining item, so each dequeue is O(n).",
                "insert(0, x) shifts every item, so each enqueue is O(n).",
                "append and pop() both use the end, which gives LIFO, a stack, not a queue.",
              ],
              explain: "collections.deque is designed for fast operations at both ends, which is exactly what a queue needs.",
            },
          ],
          takeaways: [
            "A stack is LIFO and fits undo, function calls and nested structure; a Python list makes a good stack.",
            "A queue is FIFO and fits in-order processing and breadth-first search; use collections.deque.",
            "Never use list.pop(0) as a queue in a loop: it is O(n) per call.",
            "Bracket matching needs a stack because each closer must match the most recent unclosed opener.",
          ],
          resources: [
            { title: "Using lists as stacks and queues (Python tutorial)", url: "https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks", note: "Official explanation, including why deque is preferred for queues" },
            { title: "collections.deque (Python docs)", url: "https://docs.python.org/3/library/collections.html#collections.deque", note: "Reference for deque methods" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A web service keeps incoming requests in a Python list. Workers take the oldest request with `requests.pop(0)`. Under heavy load, with 200,000 waiting requests, the service slows dramatically.",
            prompt: "What is the best fix?",
            options: [
              "Store them in a collections.deque and use popleft()",
              "Take requests with requests.pop(), which is O(1)",
              "Sort the list before each pop(0) to find the oldest faster",
              "Replace the list with a linked list you write in pure Python",
            ],
            answer: 0,
            feedback: [
              "Correct: deque.popleft() is O(1), and the order stays first in, first out.",
              "pop() is fast but takes the newest request, which makes the queue unfair (LIFO).",
              "Sorting adds O(n log n) work and doesn't remove the O(n) shift of pop(0).",
              "It would work, but deque already provides O(1) operations at both ends and is far less code to maintain.",
            ],
            explain: "The slowdown comes from shifting in pop(0). A deque keeps FIFO order with O(1) operations at both ends.",
          },
          {
            type: "single",
            prompt: "Why is `items[i]` O(1) for a Python list?",
            options: [
              "Slot i's address is computed from the start address and i",
              "Python caches recently used items, so repeat reads are fast",
              "Lists stay short enough that scanning to i takes constant time",
              "Python searches from both ends at once, meeting in the middle",
            ],
            answer: 0,
            feedback: [
              "Correct: contiguous, equal-sized slots allow address arithmetic.",
              "Caching is not the reason; indexing is O(1) even for items never read before.",
              "Indexing is O(1) whatever the list's length.",
              "No search happens. The slot's location is calculated.",
            ],
            explain: "Arrays store equal-sized slots contiguously, so the address of slot i is start + i x slot size.",
          },
          {
            type: "multi",
            prompt: "Which operations are O(1) for a singly linked list when you already hold the relevant node? Select all that apply.",
            options: [
              "Insert a new node after the node you hold",
              "Remove the last node, given only the head",
              "Add a new node at the front, given the head",
              "Read the value 1,000 nodes further along",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: two references change, and nothing moves.",
              "No: you must walk to the second-to-last node to unlink the last one, which is O(n).",
              "Yes: head = Node(value, head).",
              "No: you must follow 1,000 links, so it is O(k).",
            ],
            explain: "Linked lists make local relinking cheap. Reaching a position still means walking there.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the line so that the oldest job in the deque is removed and returned in O(1).",
            code: `from collections import deque
jobs = deque(["a", "b", "c"])
oldest = jobs.____()`,
            accept: ["popleft"],
            explain: "deque.popleft() removes from the front in O(1), which is what a FIFO queue needs.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This function should return True when the brackets are balanced. Click the line that makes it accept `\"((\"` as balanced.",
            code: `def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return True`,
            answerLine: 10,
            fix: "    return not stack",
            explain: "Openers left on the stack were never closed. The function must return True only when the stack is empty at the end.",
          },
          {
            type: "order",
            prompt: "The items A, B, C and D are pushed onto a stack in that order. Put them in the order in which pop() returns them.",
            items: ["D", "C", "B", "A"],
            explain: "A stack is last in, first out, so items come back in the reverse of the order they were pushed.",
          },
        ],
      },
    },
    {
      id: "hashing-and-searching",
      title: "Hash tables and searching",
      summary: "Find things fast: hash tables for lookup by key, linear search for anything, and binary search for sorted data, including the off-by-one bugs that catch everyone.",
      lessons: [
        {
          id: "hash-tables",
          title: "Hash tables: how dict and set stay fast",
          objectives: [
            "Explain how a hash function and buckets give average O(1) lookup",
            "Describe collisions and how chaining resolves them",
            "Explain why dict and set lookups are O(1) on average but O(n) in the worst case",
          ],
          body: `Searching a list for a value is O(n), because in the worst case you check every item. Yet \`word in vocabulary\` on a set of a million words is about as fast as on a set of ten. Python's \`dict\` and \`set\` are **hash tables**, and the trick behind them is to compute where a key *should* be instead of searching for it.

## Hash functions and buckets

A hash table keeps an array of slots, often called **buckets**. To store a key, it:

1. Runs the key through a **hash function**, which turns it into an integer. Python exposes this as \`hash(key)\`.
2. Reduces that integer to a bucket number, for example with \`hash(key) % number_of_buckets\`.
3. Stores the key, with its value, in that bucket.

To look a key up later, it repeats steps 1 and 2 and checks only that bucket. Computing a hash and an index takes the same time however many keys are stored, so the lookup does not need to scan the table.

A good hash function has two properties. It is **deterministic**: the same key always gives the same hash during a program run. And it **spreads** different keys evenly across the buckets.

## Collisions

There are far more possible keys than buckets, so two different keys will sometimes land in the same bucket. This is a **collision**, and every hash table has to handle it. The simplest method is **separate chaining**: each bucket holds a small list of (key, value) pairs.

\`\`\`python
buckets = [[] for _ in range(8)]

def put(key, value):
    bucket = buckets[hash(key) % len(buckets)]
    for i, (k, _) in enumerate(bucket):
        if k == key:
            bucket[i] = (key, value)   # key exists: replace its value
            return
    bucket.append((key, value))        # new key: add to this bucket's chain
\`\`\`

A lookup hashes the key, goes to one bucket, and compares the key against the few pairs in that chain. CPython's \`dict\` uses a different technique called **open addressing**, which probes other slots in the same array instead of keeping chains, but the reasoning about cost is the same.

## Why "average O(1)", not "O(1)"

The cost of a lookup depends on how many keys share the bucket. Two things keep chains short:

- **Resizing.** When the table gets too full, it allocates more buckets and re-inserts every key. A resize is O(n), but like a list's growth it happens rarely enough that insertion stays **amortised O(1)**.
- **A good spread.** If keys are spread evenly, each bucket holds only a handful of entries on average.

:::warning Misconception: "Dictionary lookup is always O(1)"
It is O(1) **on average**. In the worst case, when many keys collide into the same bucket, a lookup must compare against all of them and becomes **O(n)**. This is rare with Python's built-in types, but it can happen with a badly written \`__hash__\` method, and attackers have used deliberately colliding keys to slow down web servers. Python makes this harder by randomising string hashes, so \`hash("cat")\` usually gives a different number each time you start Python.
:::

## Hashable keys

Only **hashable** objects can be dict keys or set members. A key's hash must never change while it is stored, or the table would look in the wrong bucket. So Python's built-in immutable types are hashable, including \`int\`, \`str\`, \`tuple\` (if its contents are hashable) and \`frozenset\`. Mutable containers such as \`list\`, \`dict\` and \`set\` are not:

\`\`\`python
locations = {(51.5, -0.1): "London"}   # fine: a tuple of floats
locations[[51.5, -0.1]] = "London"     # TypeError: ... unhashable type: 'list'
\`\`\`

Objects that compare equal must also have equal hashes. That is why \`1\`, \`1.0\` and \`True\` count as the same dict key.

## Putting it to work

Hash tables turn many O(n²) problems into O(n) ones. Counting word frequencies, removing duplicates, checking "have I seen this before?" and indexing records by ID all become single passes:

\`\`\`python
counts = {}
for word in ["to", "be", "or", "not", "to", "be"]:
    counts[word] = counts.get(word, 0) + 1
# {'to': 2, 'be': 2, 'or': 1, 'not': 1}
\`\`\`

Since Python 3.7, dicts also remember insertion order, which is why the output above lists keys in the order they first appeared. Sets make no promise about order.`,
          keyTerms: [
            { term: "Hash table", definition: "A structure that stores entries in buckets chosen by a hash of the key, giving average O(1) lookup." },
            { term: "Hash function", definition: "A function that turns a key into an integer; equal keys must give equal hashes." },
            { term: "Collision", definition: "Two different keys mapping to the same bucket." },
            { term: "Separate chaining", definition: "Handling collisions by keeping a small list of entries in each bucket." },
            { term: "Hashable", definition: "Having a hash that never changes during its lifetime; required for dict keys and set members." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Build a hash map with chaining",
            prompt: `Complete the \`HashMap\` class, which uses separate chaining. \`self.buckets\` is a list of lists, and each inner list holds \`(key, value)\` tuples.

- \`put(key, value)\` stores the pair in bucket \`hash(key) % len(self.buckets)\`. If the key is already in that bucket, **replace** its value rather than adding a second entry.
- \`get(key, default=None)\` returns the value for \`key\`, or \`default\` if the key is missing.

The starter always appends, so updating a key leaves the old value behind and \`get\` still returns it.`,
            starter: `class HashMap:
    def __init__(self, size=8):
        self.buckets = [[] for _ in range(size)]

    def _bucket(self, key):
        return self.buckets[hash(key) % len(self.buckets)]

    def put(self, key, value):
        self._bucket(key).append((key, value))

    def get(self, key, default=None):
        for k, v in self._bucket(key):
            if k == key:
                return v
        return default
`,
            solution: `class HashMap:
    def __init__(self, size=8):
        self.buckets = [[] for _ in range(size)]

    def _bucket(self, key):
        return self.buckets[hash(key) % len(self.buckets)]

    def put(self, key, value):
        bucket = self._bucket(key)
        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)
                return
        bucket.append((key, value))

    def get(self, key, default=None):
        for k, v in self._bucket(key):
            if k == key:
                return v
        return default
`,
            tests: [
              { name: "stores and retrieves a value", check: "(lambda m: (m.put('apple', 3), m.get('apple'))[1])(HashMap()) == 3" },
              { name: "missing keys return the default", check: "(lambda m: (m.get('pear'), m.get('pear', 0)))(HashMap()) == (None, 0)" },
              { name: "putting an existing key replaces its value", check: "(lambda m: (m.put('a', 1), m.put('a', 2), m.get('a'))[2])(HashMap()) == 2" },
              { name: "an updated key is stored only once", check: "(lambda m: (m.put('a', 1), m.put('a', 2), sum(len(b) for b in m.buckets))[2])(HashMap()) == 1" },
              { name: "collisions are handled (one bucket for everything)", check: "(lambda m: ([m.put(k, k * 2) for k in range(20)], [m.get(k) for k in range(20)])[1])(HashMap(size=1)) == [k * 2 for k in range(20)]" },
              { name: "updates work inside a crowded bucket", check: "(lambda m: ([m.put(k, 0) for k in range(5)], m.put(3, 'x'), m.get(3), len(m.buckets[0]))[2:])(HashMap(size=1)) == ('x', 5)" },
            ],
            hints: [
              "In put, loop over the bucket with enumerate so you know each pair's position.",
              "If a stored key equals the new key, assign bucket[i] = (key, value) and return immediately.",
              "Only append when the loop finishes without finding the key.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does `d[[1, 2]] = 'x'` raise a TypeError mentioning `unhashable type: 'list'`?",
              options: [
                "Lists are mutable, so their hash could change while stored",
                "Lists can hold millions of items, which makes them too large to hash",
                "Dict keys have to be strings or numbers, and a list is neither",
                "Lists cannot be compared with ==, so the dict can't match keys",
              ],
              answer: 0,
              feedback: [
                "Correct: a key's hash must stay fixed while it is in the table, so mutable lists aren't hashable.",
                "Size is not the issue; a long tuple of numbers can be a key.",
                "Any hashable type can be a key: ints, tuples, frozensets and more.",
                "Lists can be compared with ==; the problem is that they are mutable.",
              ],
              explain: "The table finds a key by its hash. If the key could change, its hash could change and the entry would be lost. Use a tuple instead.",
            },
            {
              type: "scenario",
              scenario: "A developer writes a class for map coordinates and gives it `def __hash__(self): return 42`. They then store 100,000 coordinate objects as keys in a dict.",
              prompt: "What happens to lookup performance?",
              options: [
                "Every key collides, so lookups degrade towards O(n)",
                "Lookups stay O(1) because dicts are always O(1)",
                "Python raises an error because 42 is not unique",
                "Lookups get faster because the hash is cheap to compute",
              ],
              answer: 0,
              feedback: [
                "Correct: with every key colliding, each lookup must compare against many stored keys.",
                "O(1) is only the average when keys spread well. Here they all collide.",
                "Python allows equal hashes; it just has to resolve the collisions, slowly.",
                "A cheap hash doesn't help if it sends every key to the same place.",
              ],
              explain: "A constant hash is legal but makes every key collide, turning the dict's average O(1) into O(n) lookups.",
            },
          ],
          takeaways: [
            "A hash table computes where a key belongs instead of searching for it.",
            "Collisions are unavoidable; chaining or open addressing resolves them.",
            "dict and set lookups are O(1) on average and O(n) in the worst case.",
            "Keys must be hashable, so use tuples, strings and numbers, not lists.",
          ],
          resources: [
            { title: "Hash table (Wikipedia)", url: "https://en.wikipedia.org/wiki/Hash_table", note: "Collision resolution, load factor and resizing in more depth" },
          ],
        },
        {
          id: "linear-and-binary-search",
          title: "Linear search and binary search",
          objectives: [
            "Trace binary search on a sorted list and count its comparisons",
            "State the preconditions binary search needs",
            "Decide when sorting first to enable binary search is worth it",
          ],
          body: `You already met **linear search**: check each item in turn until you find the target or run out. It works on any list, sorted or not, and costs O(n) in the worst case. When the data is **sorted**, you can do dramatically better.

## The idea: halve the possibilities

Think about finding a name in a printed phone book. You don't start at page one. You open it near the middle, see whether the name you want comes before or after, and throw away the half that can't contain it. **Binary search** does the same with a sorted list:

1. Look at the middle item of the range that could still contain the target.
2. If it equals the target, you're done.
3. If it is smaller than the target, the target can only be to its right, so discard the left half.
4. If it is larger, discard the right half.
5. Repeat until you find the target or the range is empty.

## A worked trace

Search for 37 in this sorted list of 16 items, using positions 0 to 15:

\`\`\`text
index:  0  1   2   3   4   5   6   7   8   9  10  11  12  13  14   15
value:  3  8  15  21  30  37  42  55  61  70  78  84  90  95  99  104
\`\`\`

| Step | Range | Middle index | Middle value | Decision |
|---|---|---|---|---|
| 1 | 0 to 15 | 7 | 55 | 55 > 37, keep 0 to 6 |
| 2 | 0 to 6 | 3 | 21 | 21 < 37, keep 4 to 6 |
| 3 | 4 to 6 | 5 | 37 | Found it |

Three comparisons. Linear search would have needed six to reach position 5, and sixteen if the target were missing.

## Why it is O(log n)

Each comparison halves the range. Starting from n items, after k comparisons at most n / 2^k remain. The search ends when the range is empty, so the number of comparisons is about log₂ n:

| Items (n) | Linear search, worst case | Binary search, worst case |
|---|---|---|
| 16 | 16 | 5 |
| 1,000 | 1,000 | 10 |
| 1,000,000 | 1,000,000 | 20 |
| 1,000,000,000 | 1,000,000,000 | 30 |

Multiplying the data by a thousand adds only about ten comparisons.

## Preconditions

Binary search is only correct when its assumptions hold:

- **The data is sorted** by the same ordering you compare with. On unsorted data it doesn't crash. It just returns wrong answers, which is worse.
- **Random access is O(1).** Jumping to the middle must be cheap. On a linked list, reaching the middle is O(n), which destroys the advantage.

:::warning Misconception: "Binary search is always better than linear search"
Binary search needs sorted data. If your data is unsorted and you only search it once, sorting costs O(n log n), which is more than the single O(n) linear search you were trying to avoid. Sorting first pays off when you will search the same data **many** times, roughly more than log n times. For a handful of items, linear search is also simpler and often just as fast. And if you only ever ask "is this in the collection?", a set gives average O(1) lookups with no sorting at all.
:::

## When each one fits

- **Linear search:** unsorted data, a one-off search, small collections, or a condition that isn't an ordering, such as "the first email from Sam".
- **Binary search:** large sorted data searched repeatedly, and questions about order such as "where would 42 go?" or "how many values are below 100?", which a set can't answer.
- **A set or dict:** repeated "is it present?" or "what is its value?" lookups by an exact key.

In the lab, compare the two strategies on the same sorted list. Watch how the comparison count for linear search climbs with the target's position, while binary search stays small wherever the target is.`,
          keyTerms: [
            { term: "Linear search", definition: "Checking items one by one; works on any list and is O(n)." },
            { term: "Binary search", definition: "Repeatedly halving a sorted range by comparing with its middle item; O(log n)." },
            { term: "Precondition", definition: "Something that must be true before an algorithm runs for its result to be correct." },
          ],
          exercise: {
            type: "lab",
            title: "Race linear search against binary search",
            prompt: "Use the search visualiser to compare linear search and binary search on the same sorted list and see how their comparison counts grow.",
            lab: "search",
            task: "Search the sorted list for the first item, a middle item, the last item and a value that isn't present, and note the comparison count for each strategy. Then change List size from 64 to 128, 256, 512 and 1,024, repeating the searches each time. Check that linear search's worst case grows in step with the size, while binary search's grows by only about one comparison each time the size doubles.",
          },
          check: [
            {
              type: "single",
              prompt: "What is the largest number of comparisons binary search needs on a sorted list of 1,000,000 items?",
              options: ["About 20", "About 1,000", "About 500,000", "About 100"],
              answer: 0,
              feedback: [
                "Correct: 2^20 is just over a million, so about 20 halvings empty the range.",
                "That would be the square root of n, which isn't how binary search scales.",
                "That is linear search's average for a present target, not binary search.",
                "Too many: each comparison halves the range, so it shrinks much faster.",
              ],
              explain: "Binary search needs about log₂ n comparisons; log₂ 1,000,000 is just under 20, so at most 20 comparisons are needed.",
            },
            {
              type: "scenario",
              scenario: "A script receives an unsorted list of 50,000 order IDs and must check once whether one particular ID is present. A colleague suggests sorting the list and using binary search, \"because binary search is O(log n)\".",
              prompt: "What is the best response?",
              options: [
                "Just scan it: sorting alone costs O(n log n)",
                "Agree: O(log n) beats O(n), so binary search is faster here",
                "Use binary search without sorting, since the IDs are numbers",
                "Convert the list to a set and search it, because that is O(1)",
              ],
              answer: 0,
              feedback: [
                "Correct: one O(n) scan beats an O(n log n) sort followed by an O(log n) search.",
                "Binary search is only fast after sorting, and sorting dominates a single search.",
                "Binary search on unsorted data returns wrong answers.",
                "Building the set is itself O(n), so for a single check it gains nothing over one linear scan.",
              ],
              explain: "Preparation costs count. Sort once only when you will search many times.",
            },
          ],
          takeaways: [
            "Binary search halves the range with each comparison, so it is O(log n): about 20 comparisons for a million items.",
            "It requires sorted data and O(1) random access; on unsorted data it silently gives wrong answers.",
            "Sorting costs O(n log n), so it only pays off when you search the same data many times.",
            "For exact-match lookups, a set or dict is often simpler and faster still.",
          ],
          resources: [
            { title: "Binary search (Wikipedia)", url: "https://en.wikipedia.org/wiki/Binary_search", note: "Algorithm, variations and analysis" },
          ],
        },
        {
          id: "binary-search-in-code",
          title: "Binary search in code: invariants and off-by-one bugs",
          objectives: [
            "Implement binary search with a clear loop invariant",
            "Recognise and fix the common off-by-one and infinite-loop bugs",
            "Use Python's bisect module for searching and insertion points",
          ],
          body: `Binary search is short, and it is notoriously easy to get subtly wrong. Experienced programmers regularly write versions that miss the last item, loop forever on two-element ranges or read past the end of the list. The cure is not memorising one version. It is choosing a clear **invariant** and making every line agree with it.

## Choose an invariant and stick to it

An **invariant** is a statement that is true at the start of every loop iteration. For binary search, use this one:

> If the target is in the list, it is somewhere in \`items[lo]\` to \`items[hi]\`, *inclusive*.

Every other decision follows from it:

\`\`\`python
def binary_search(items, target):
    lo, hi = 0, len(items) - 1          # the whole list; hi is the last valid index
    while lo <= hi:                     # the range lo..hi still has at least one item
        mid = (lo + hi) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            lo = mid + 1                # target can't be at mid or to its left
        else:
            hi = mid - 1                # target can't be at mid or to its right
    return -1                           # the range is empty: not present
\`\`\`

- \`hi\` starts at \`len(items) - 1\` because the range is inclusive and that is the last valid index.
- The loop runs while \`lo <= hi\`, because a range where \`lo == hi\` still holds one item that must be checked.
- After comparing with \`items[mid]\`, we know \`mid\` isn't the answer, so we move **past** it: \`mid + 1\` or \`mid - 1\`.

## The classic bugs

Each bug breaks the invariant in a specific way:

| Bug | What goes wrong |
|---|---|
| \`while lo < hi:\` | When the range shrinks to one item, the loop exits without checking it. The first or last item can be missed. |
| \`hi = len(items)\` with \`lo <= hi\` | \`mid\` can equal \`len(items)\`, so \`items[mid]\` raises \`IndexError\` when the target is larger than every item. |
| \`lo = mid\` or \`hi = mid\` | When the range is down to one or two items, \`mid\` can equal the end being moved, so the range stops shrinking and the loop runs forever. |
| Forgetting to sort | The code runs, and returns wrong answers. |

There is also a version that uses a *half-open* range, where \`hi\` is one **past** the last candidate. It uses \`hi = len(items)\`, \`while lo < hi\` and \`hi = mid\`. That version is correct too, because all three lines agree with its own invariant. Bugs come from mixing lines from the two styles.

:::tip Test the edges, not just the middle
Searching for a middle value almost always works, even in buggy versions. Always test the empty list, a one-item list, the first item, the last item, and missing targets that are smaller than everything, larger than everything and between two items.
:::

In languages with fixed-size integers, \`(lo + hi) // 2\` can overflow for huge arrays, so you'll often see \`lo + (hi - lo) // 2\`. Python integers grow as needed, so the simple form is safe in Python.

## Duplicates

If a value appears several times, the version above returns *some* matching index, not necessarily the first. When you need the first or last occurrence, keep searching after a match instead of returning. Or use the standard library.

## The bisect module

Python's \`bisect\` module implements binary search for sorted lists and has been carefully tested. \`bisect_left(items, x)\` returns the **insertion point**: the index where \`x\` would go to keep the list sorted, before any existing copies of \`x\`.

\`\`\`python
from bisect import bisect_left, insort

scores = [12, 30, 30, 45, 61]
i = bisect_left(scores, 30)            # 1: the first 30
found = i < len(scores) and scores[i] == 30   # True

insort(scores, 50)                     # insert and keep the list sorted
print(scores)                          # [12, 30, 30, 45, 50, 61]
\`\`\`

Finding the position with \`insort\` is O(log n), but inserting into the list still shifts items, so the whole insert is O(n). Writing binary search yourself is the best way to understand it. In production code, prefer \`bisect\`.`,
          keyTerms: [
            { term: "Loop invariant", definition: "A statement that is true at the start of every iteration of a loop and helps prove the loop correct." },
            { term: "Off-by-one error", definition: "A bug where a loop or index goes one step too far or stops one step short." },
            { term: "Insertion point", definition: "The index where a value would be inserted to keep a sorted list sorted." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Fix the binary search",
            prompt: `The starter's \`binary_search(items, target)\` has an off-by-one bug: it misses targets in some positions. Fix it so that it returns the index of \`target\` in the sorted sequence \`items\`, or \`-1\` if the target is absent.

It must stay a binary search. The tests wrap the data in a provided \`CountingList\` that counts how many items you read, and fail if you read too many. Keep \`CountingList\` as it is.`,
            starter: `class CountingList:
    """Provided helper: a read-only sequence that counts item reads. Do not edit."""
    def __init__(self, values):
        self.values = list(values)
        self.reads = 0

    def __len__(self):
        return len(self.values)

    def __getitem__(self, i):
        self.reads += 1
        return self.values[i]


def binary_search(items, target):
    lo, hi = 0, len(items) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        value = items[mid]
        if value == target:
            return mid
        elif value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,
            solution: `class CountingList:
    """Provided helper: a read-only sequence that counts item reads. Do not edit."""
    def __init__(self, values):
        self.values = list(values)
        self.reads = 0

    def __len__(self):
        return len(self.values)

    def __getitem__(self, i):
        self.reads += 1
        return self.values[i]


def binary_search(items, target):
    lo, hi = 0, len(items) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = items[mid]
        if value == target:
            return mid
        elif value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,
            tests: [
              { name: "finds a middle item", check: "binary_search([3, 8, 15, 21, 30, 37, 42], 21) == 3" },
              { name: "finds the first item", check: "binary_search([3, 8, 15, 21, 30], 3) == 0" },
              { name: "finds the last item", check: "binary_search([3, 8, 15, 21, 30], 30) == 4" },
              { name: "finds the only item in a one-item list", check: "binary_search([42], 42) == 0" },
              { name: "returns -1 for an empty list", check: "binary_search([], 5) == -1" },
              { name: "returns -1 for missing values below, between and above", check: "[binary_search([10, 20, 30], t) for t in (5, 25, 35)] == [-1, -1, -1]" },
              { name: "reads at most 20 items from a 1,000-item list", check: "(lambda c: binary_search(c, 999) == 999 and c.reads <= 20)(CountingList(range(1000)))" },
            ],
            hints: [
              "Trace binary_search([42], 42). What are lo and hi, and does the loop body run at all?",
              "With an inclusive range lo..hi, a range where lo == hi still contains one item to check.",
            ],
          },
          check: [
            {
              type: "debug",
              language: "python",
              prompt: "This binary search hangs forever on some inputs, for example searching [1, 3] for 3. Click the line that causes the infinite loop.",
              code: `def binary_search(items, target):
    lo, hi = 0, len(items) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            lo = mid
        else:
            hi = mid - 1
    return -1`,
              answerLine: 8,
              fix: "            lo = mid + 1",
              explain: "When lo and hi are adjacent, mid equals lo. Setting lo = mid leaves the range unchanged, so the loop never ends. Move past mid with lo = mid + 1.",
            },
            {
              type: "single",
              prompt: "What does `bisect_left([10, 20, 20, 30], 20)` return?",
              options: ["1", "2", "3", "True"],
              answer: 0,
              feedback: [
                "Correct: bisect_left returns the insertion point before any existing 20s, which is index 1.",
                "2 is the position of the second 20. bisect_right would return 3, after both.",
                "3 is what bisect_right returns: the insertion point after the existing 20s.",
                "bisect functions return an index, not a membership result.",
              ],
              explain: "bisect_left gives the leftmost position where the value could be inserted while keeping the list sorted.",
            },
          ],
          takeaways: [
            "Pick one invariant, such as an inclusive range lo..hi, and make the start, loop condition and updates all agree with it.",
            "The classic bugs are `while lo < hi` with an inclusive range, hi = len(items), and lo = mid or hi = mid.",
            "Test the edges: empty, one item, first, last and missing values on both sides.",
            "In production, use the bisect module; it also gives insertion points.",
          ],
          resources: [
            { title: "bisect: array bisection algorithm (Python docs)", url: "https://docs.python.org/3/library/bisect.html", note: "bisect_left, bisect_right and insort" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which condition must hold for binary search to return correct results?",
            options: [
              "The data is sorted by the same ordering the search compares with",
              "The data contains no duplicate values",
              "The number of items is a power of two",
              "The data is stored in a linked list",
            ],
            answer: 0,
            feedback: [
              "Correct: discarding half the range is only valid if the order tells you where the target must be.",
              "Duplicates are fine; the search returns one of the matching positions.",
              "Any length works; mid is rounded down.",
              "A linked list makes reaching the middle O(n), which ruins the speed. Correctness needs sorted data.",
            ],
            explain: "Binary search relies on sorted order to discard half of the remaining range at each step.",
          },
          {
            type: "fill",
            prompt: "Binary search on a sorted list of about 1,000,000 items needs at most about ____ comparisons.",
            accept: ["20", "twenty"],
            explain: "2^20 = 1,048,576, so about 20 halvings reduce a million items to nothing.",
          },
          {
            type: "multi",
            prompt: "Which of these can be used as a key in a Python dict? Select all that apply.",
            options: ["(3, 4)", "{\"id\": 42}", "[3, 4]", "frozenset({1, 2})"],
            answers: [0, 3],
            feedback: [
              "Yes: a tuple of hashable values is hashable.",
              "No: a dict is mutable, so it is unhashable.",
              "No: lists are mutable, so they are unhashable.",
              "Yes: a frozenset is the immutable, hashable version of a set.",
            ],
            explain: "Keys must be hashable, which in practice means immutable built-in types such as numbers, strings, tuples and frozensets.",
          },
          {
            type: "scenario",
            scenario: "A school system stores 2,000 student records in a list and looks students up by ID about 50,000 times a day using a loop that checks each record.",
            prompt: "What change would most improve lookup speed?",
            options: [
              "Index the records in a dict keyed by student ID",
              "Move the system to a server with a much faster processor",
              "Use binary search on the list as it is, without sorting it",
              "Store the records in a linked list for faster traversal",
            ],
            answer: 0,
            feedback: [
              "Correct: one O(n) build, then average O(1) per lookup instead of O(n).",
              "Constant-factor speed-ups can't match replacing O(n) lookups with O(1).",
              "Binary search requires sorted data; on an unsorted list it gives wrong results.",
              "A linked list still needs O(n) to find a record.",
            ],
            explain: "Repeated lookups by an exact key are what dicts are designed for.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This binary search raises IndexError when the target is larger than every item. Click the faulty line.",
            code: `def binary_search(items, target):
    lo, hi = 0, len(items)
    while lo <= hi:
        mid = (lo + hi) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
            answerLine: 2,
            fix: "    lo, hi = 0, len(items) - 1",
            explain: "With an inclusive range, hi must start at the last valid index. Starting at len(items) lets mid reach len(items), which is past the end.",
          },
          {
            type: "short",
            prompt: "Explain why dict lookup is described as O(1) on average but O(n) in the worst case.",
            modelAnswer:
              "A dict hashes the key to choose a bucket and only checks the entries there. With a good hash function and resizing, buckets hold few entries, so lookup takes constant time on average. If many keys collide into the same bucket, for example because of a poor __hash__ method, a lookup must compare against all of them, which is O(n).",
            keyPoints: [
              "The hash picks one bucket, so the table isn't searched",
              "Good spreading and resizing keep buckets small on average",
              "Many collisions force comparisons against many keys, giving O(n)",
            ],
          },
        ],
      },
    },
    {
      id: "sorting",
      title: "Sorting",
      summary: "From simple quadratic sorts to divide-and-conquer O(n log n) algorithms, why stability matters, and how Python's own sort works.",
      lessons: [
        {
          id: "selection-and-insertion-sort",
          title: "Selection sort and insertion sort",
          objectives: [
            "Trace selection sort and insertion sort by hand",
            "Compare their best-case and worst-case comparison counts",
            "Explain why insertion sort is useful despite being O(n²)",
          ],
          body: `Sorting is one of the most studied problems in computing, because so much else depends on it: binary search needs sorted data, reports need ordered rows, and finding duplicates is easy once equal items sit side by side. The simplest sorting algorithms are worth learning properly. They show clearly where the cost comes from, and one of them is still used inside industrial-strength sorts today.

## Selection sort

Selection sort grows a sorted section at the front of the list. On each pass it **selects** the smallest item from the unsorted part and swaps it into the next position:

\`\`\`python
def selection_sort(items):
    n = len(items)
    for i in range(n - 1):
        smallest = i
        for j in range(i + 1, n):          # scan the unsorted part
            if items[j] < items[smallest]:
                smallest = j
        items[i], items[smallest] = items[smallest], items[i]
\`\`\`

Trace it on \`[29, 10, 14, 37, 13]\`:

| Pass | Smallest in unsorted part | List after swap |
|---|---|---|
| 1 | 10 | \`[10, 29, 14, 37, 13]\` |
| 2 | 13 | \`[10, 13, 14, 37, 29]\` |
| 3 | 14 | \`[10, 13, 14, 37, 29]\` |
| 4 | 29 | \`[10, 13, 14, 29, 37]\` |

The inner loop always scans the whole unsorted part, whatever the data looks like. That gives (n - 1) + (n - 2) + ... + 1 = n(n - 1) / 2 comparisons in **every** case: O(n²) even when the list is already sorted. Its one strength is that it makes at most n - 1 swaps.

## Insertion sort

Insertion sort also grows a sorted section at the front, but it works the way many people sort playing cards. It takes the next item and **inserts** it into the right place among the cards already in hand, sliding larger cards one place to the right:

\`\`\`python
def insertion_sort(items):
    for i in range(1, len(items)):
        current = items[i]
        j = i - 1
        while j >= 0 and items[j] > current:   # shift larger items right
            items[j + 1] = items[j]
            j -= 1
        items[j + 1] = current
\`\`\`

How much work it does depends on the input:

- **Already sorted:** each new item is compared once with its left neighbour, found to be in place, and left alone. That is n - 1 comparisons: **O(n)**.
- **Reverse sorted:** each new item must travel all the way to the front. That is n(n - 1) / 2 comparisons: **O(n²)**.
- **Random order:** on average each item moves about halfway back, which is still O(n²).

:::warning Misconception: "All O(n²) sorts are equally useless"
Selection sort is O(n²) on every input. Insertion sort is O(n²) in the worst case but **O(n)** on sorted data and close to linear on *nearly* sorted data, such as a sorted list with a few new items added at the end. It also has very low overhead on short lists. That is why practical sorting algorithms, including the one behind Python's \`sorted()\`, use insertion sort for small pieces of the data.
:::

## Bubble sort, briefly

**Bubble sort** repeatedly walks the list swapping adjacent items that are out of order, so large values "bubble" towards the end. It is O(n²) in the worst and average cases, and in practice it is usually slower than insertion sort on the same data. It is a good teaching example and rarely the right choice in practice. You can watch it alongside the other sorts in the sorting lab later in this module.

## Properties that matter

Two more properties come up whenever you compare sorting algorithms:

- **In place:** the algorithm uses only O(1) extra memory. Both sorts above are in place.
- **Stable:** items that compare as equal keep their original order. Insertion sort is stable, because it never moves an item past an equal one. Selection sort, as written, is **not** stable: its long-distance swap can jump one item over an equal one. Sorting \`[(2, "a"), (2, "b"), (1, "c")]\` by the number alone gives \`[(1, "c"), (2, "b"), (2, "a")]\`, and the two 2s have swapped places.

Stability sounds minor, but it is what lets you sort by one column and then another, which the last lesson in this module puts to work.`,
          keyTerms: [
            { term: "Selection sort", definition: "Repeatedly selects the smallest unsorted item and swaps it into place; O(n²) in every case." },
            { term: "Insertion sort", definition: "Inserts each item into its place in a growing sorted section; O(n) on sorted input, O(n²) in the worst case." },
            { term: "In-place algorithm", definition: "An algorithm that needs only O(1) extra memory beyond its input." },
            { term: "Stable sort", definition: "A sort that keeps equal items in their original relative order." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Insertion sort with a comparison counter",
            prompt: `Write \`insertion_sort(items)\` that sorts the list **in place** and **returns the number of comparisons** it made between two items.

Count one comparison each time your code checks whether \`items[j] > current\`. Stop shifting as soon as you find an item that is not greater, so that:

- an already-sorted list of n items takes exactly n - 1 comparisons
- a reverse-sorted list of n items takes exactly n(n - 1) / 2

Don't use \`sort()\` or \`sorted()\`.`,
            starter: `def insertion_sort(items):
    items.sort()
    return 0
`,
            solution: `def insertion_sort(items):
    comparisons = 0
    for i in range(1, len(items)):
        current = items[i]
        j = i - 1
        while j >= 0:
            comparisons += 1
            if items[j] > current:
                items[j + 1] = items[j]
                j -= 1
            else:
                break
        items[j + 1] = current
    return comparisons
`,
            tests: [
              { name: "sorts a shuffled list in place", check: "(lambda xs: (insertion_sort(xs), xs)[1])([5, 2, 4, 1, 3]) == [1, 2, 3, 4, 5]" },
              { name: "sorted input of 10 items takes 9 comparisons", check: "insertion_sort(list(range(10))) == 9" },
              { name: "reversed input of 5 items takes 10 comparisons", check: "insertion_sort([5, 4, 3, 2, 1]) == 10" },
              { name: "reversed input ends up sorted", check: "(lambda xs: (insertion_sort(xs), xs)[1])([9, 7, 5, 3]) == [3, 5, 7, 9]" },
              { name: "empty and one-item lists take no comparisons", check: "(insertion_sort([]), insertion_sort([42])) == (0, 0)" },
              { name: "handles duplicates", check: "(lambda xs: (insertion_sort(xs), xs)[1])([3, 1, 3, 2, 1]) == [1, 1, 2, 3, 3]" },
            ],
            hints: [
              "Use a while loop over j from i - 1 down to 0, and add 1 to the counter before each items[j] > current check.",
              "If items[j] > current, shift items[j] to j + 1 and move left; otherwise break.",
              "After the loop, place current at index j + 1.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A list of 10,000 items is already sorted except for 3 new items appended at the end. Which algorithm handles it most efficiently?",
              options: ["Insertion sort", "Selection sort", "Bubble sort that always makes n passes", "They all take about the same time"],
              answer: 0,
              feedback: [
                "Correct: almost every item needs one comparison; only the 3 new items move, so the work is close to linear.",
                "Selection sort always scans the whole unsorted part: about 50 million comparisons regardless of order.",
                "A bubble sort that never stops early does O(n²) comparisons even on sorted data.",
                "Insertion sort adapts to existing order; selection sort doesn't.",
              ],
              explain: "Insertion sort's cost depends on how far items must move, so nearly sorted data is close to O(n).",
            },
            {
              type: "fill",
              prompt: "In the worst case, selection sort, insertion sort and bubble sort all make O(____) comparisons.",
              accept: ["n^2", "n²", "n**2", "n*n", "n squared"],
              explain: "All three compare items in roughly n(n - 1) / 2 pairs in the worst case.",
            },
          ],
          takeaways: [
            "Selection sort always makes n(n - 1) / 2 comparisons, even on sorted input.",
            "Insertion sort is O(n²) in the worst case but O(n) on sorted data, and fast on nearly sorted and short lists.",
            "Insertion sort is stable and in place; selection sort, with its long-distance swaps, is not stable.",
          ],
        },
        {
          id: "merge-sort",
          title: "Merge sort: divide and conquer",
          objectives: [
            "Explain the divide-and-conquer strategy",
            "Merge two sorted lists in linear time",
            "Explain why merge sort is O(n log n) in every case",
          ],
          body: `The quadratic sorts compare items over and over. At a million items, n(n - 1) / 2 is about 500 billion comparisons. To do fundamentally better, you need a different strategy: **divide and conquer**.

## Divide and conquer

A divide-and-conquer algorithm has three steps:

1. **Divide** the problem into smaller problems of the same kind.
2. **Conquer** each smaller problem, usually by applying the same algorithm to it recursively.
3. **Combine** the smaller answers into an answer to the original problem.

**Merge sort** applies this to sorting. Split the list in half, sort each half, then merge the two sorted halves. A list of 0 or 1 items is already sorted, which gives the recursion a place to stop:

\`\`\`python
def merge_sort(items):
    if len(items) <= 1:                 # base case: already sorted
        return list(items)
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid:])
    return merge(left, right)
\`\`\`

All the real work happens in \`merge\`.

## Merging two sorted lists

Because both inputs are already sorted, the smallest remaining item overall must be at the front of one of them. So you repeatedly compare the two front items, take the smaller one, and move that list's pointer forward:

\`\`\`text
left  = [3, 27, 38, 43]      right = [9, 10, 82]
compare 3 and 9   -> take 3      result: [3]
compare 27 and 9  -> take 9      result: [3, 9]
compare 27 and 10 -> take 10     result: [3, 9, 10]
compare 27 and 82 -> take 27     result: [3, 9, 10, 27]
compare 38 and 82 -> take 38     ...
compare 43 and 82 -> take 43     result: [3, 9, 10, 27, 38, 43]
left is empty     -> copy the rest of right: [..., 82]
\`\`\`

Each step places one item, so merging lists with a total of n items takes **O(n)** time. Two details are easy to get wrong. First, when one list runs out, the *rest of the other list* must be added. Second, when the two front items are equal, take from the **left** list (use \`<=\`). That keeps equal items in their original order, which makes merge sort **stable**.

## Why O(n log n)

Picture the recursion as a tree of levels:

- At the top level there is one list of n items.
- The next level has two lists of n / 2, then four lists of n / 4, and so on.
- Halving reaches lists of size 1 after about **log₂ n** levels.

At every level, all the merges together handle each of the n items once, so each level costs O(n). That is log n levels of O(n) work: **O(n log n)**. Merge sort always splits evenly, whatever the input, so this holds in the best, average and worst cases alike.

| n | n² / 2 (quadratic sorts) | n log₂ n (merge sort) |
|---|---|---|
| 1,000 | 500,000 | about 10,000 |
| 1,000,000 | 500,000,000,000 | about 20,000,000 |

:::warning Misconception: "O(n log n) means merge sort always wins"
Merge sort is asymptotically faster, but it pays for that. It needs **O(n) extra memory** for the merged lists, and it has more overhead per item than insertion sort. On very small lists, insertion sort is often faster. Practical sorts combine the two: divide and conquer for large data, and insertion sort for small pieces.
:::

## Space and recursion

The version above builds new lists at every level, which costs O(n) extra space at any one time, plus O(log n) for the recursion. That isn't free on huge data, but it is predictable. Merge sort also works well when data is too big for memory, because merging only ever reads each input from front to back.

In the exercise you will write \`merge\` yourself and plug it into the \`merge_sort\` above. Get \`merge\` right, including the leftovers and the tie rule, and the whole sort works.`,
          keyTerms: [
            { term: "Divide and conquer", definition: "Solving a problem by splitting it into smaller problems of the same kind, solving those, and combining the results." },
            { term: "Merge", definition: "Combining two sorted lists into one sorted list in linear time." },
            { term: "Merge sort", definition: "A stable divide-and-conquer sort that is O(n log n) in every case and uses O(n) extra memory." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Merge two sorted lists",
            prompt: `Write \`merge(left, right)\` that takes two **sorted** lists and returns a new sorted list containing all their items, in O(len(left) + len(right)) time.

- Walk both lists with two indexes, always taking the smaller front item.
- When the front items are equal, take from \`left\` first.
- When one list is used up, add everything left in the other.

Don't call \`sort()\` or \`sorted()\`. \`merge_sort\` is already written and uses your \`merge\`.`,
            starter: `def merge(left, right):
    return left + right


def merge_sort(items):
    if len(items) <= 1:
        return list(items)
    mid = len(items) // 2
    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))
`,
            solution: `def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result


def merge_sort(items):
    if len(items) <= 1:
        return list(items)
    mid = len(items) // 2
    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))
`,
            tests: [
              { name: "merges two interleaved lists", check: "merge([1, 4, 9], [2, 3, 10]) == [1, 2, 3, 4, 9, 10]" },
              { name: "handles an empty left list", check: "merge([], [1, 2]) == [1, 2]" },
              { name: "handles an empty right list", check: "merge([5, 6], []) == [5, 6]" },
              { name: "copies leftovers when one list runs out early", check: "merge([1, 2], [3, 4, 5, 6]) == [1, 2, 3, 4, 5, 6]" },
              { name: "keeps duplicates", check: "merge([1, 1, 2], [1, 3]) == [1, 1, 1, 2, 3]" },
              { name: "only compares a left item with a right item (no re-sorting)", check: "(lambda C: len(merge([C(1, 'L'), C(4, 'L'), C(6, 'L')], [C(2, 'R'), C(3, 'R'), C(5, 'R')])) == 6)(type('C', (), {'__init__': lambda s, k, side: setattr(s, 'k', k) or setattr(s, 'side', side), 'key': lambda s, o: s.k if s.side != o.side else 1 / 0, '__lt__': lambda s, o: s.key(o) < o.k, '__le__': lambda s, o: s.key(o) <= o.k, '__gt__': lambda s, o: s.key(o) > o.k, '__ge__': lambda s, o: s.key(o) >= o.k}))" },
              { name: "takes from left first when items are equal (stable)", check: "(lambda R: [r.t for r in merge([R(1, 'L1'), R(2, 'L2')], [R(1, 'R1'), R(2, 'R2')])])(type('R', (), {'__init__': lambda s, k, t: setattr(s, 'k', k) or setattr(s, 't', t), '__lt__': lambda s, o: s.k < o.k, '__le__': lambda s, o: s.k <= o.k, '__gt__': lambda s, o: s.k > o.k, '__ge__': lambda s, o: s.k >= o.k})) == ['L1', 'R1', 'L2', 'R2']" },
              { name: "merge_sort sorts using your merge", check: "merge_sort([38, 27, 43, 3, 9, 82, 10]) == [3, 9, 10, 27, 38, 43, 82]" },
              { name: "merge_sort handles reverse order", check: "merge_sort(list(range(200, 0, -1))) == list(range(1, 201))" },
            ],
            hints: [
              "Start with result = [] and two indexes i = j = 0.",
              "Loop while i < len(left) and j < len(right), appending the smaller of left[i] and right[j] and advancing that index. Use <= so ties take from left.",
              "After the loop, extend result with left[i:] and right[j:]; at most one of them is non-empty.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is merge sort O(n log n) even on its worst input?",
              options: [
                "Even splits give about log n levels, each doing O(n) merging",
                "It skips comparisons when the data is already sorted",
                "It uses a hash table to place items",
                "Its recursion depth is n, and each level costs O(log n) merging",
              ],
              answer: 0,
              feedback: [
                "Correct: even splits give log₂ n levels, and each level merges all n items once.",
                "This version of merge sort does the same splitting whatever the order of the data.",
                "Merge sort only compares and copies; no hashing is involved.",
                "That is backwards: the depth is about log n and each level costs O(n).",
              ],
              explain: "The split doesn't depend on the data, so every input costs log n levels of O(n) work.",
            },
            {
              type: "scenario",
              scenario: "A merge function uses `if left[i] < right[j]:` (strict less-than) to decide which item to take. Records are sorted by price, and two records have the same price.",
              prompt: "What is the effect of using < instead of <=?",
              options: [
                "Ties take the right item first, so the sort is no longer stable",
                "The function crashes when it compares two equal prices",
                "One of the two equal records gets dropped from the merged result",
                "Nothing changes, because records with equal prices count as equal",
              ],
              answer: 0,
              feedback: [
                "Correct: on a tie, < is false, so the right item goes first and jumps ahead of an equal item that came earlier.",
                "A tie just sends execution to the else branch; nothing fails.",
                "Every item is still appended exactly once.",
                "The prices are equal but the records differ, so their order is visible to users.",
              ],
              explain: "Taking from the left on ties is what keeps merge sort stable.",
            },
          ],
          takeaways: [
            "Divide and conquer: split, solve the parts recursively, combine.",
            "Merging two sorted lists is O(n): repeatedly take the smaller front item, then add the leftovers.",
            "Merge sort is O(n log n) in every case and stable, but uses O(n) extra memory.",
          ],
          resources: [
            { title: "Merge sort (Wikipedia)", url: "https://en.wikipedia.org/wiki/Merge_sort", note: "Analysis, variants and history" },
          ],
        },
        {
          id: "quicksort-and-pythons-sort",
          title: "Quicksort, stability and Python's built-in sort",
          objectives: [
            "Explain quicksort's partition step and its average and worst cases",
            "Use stable sorting to sort by several keys",
            "Use sorted(), list.sort(), key and reverse correctly",
          ],
          body: `Merge sort does its work while *combining*. **Quicksort** flips that around: it does its work while *dividing*, and then has nothing left to do when combining.

## Quicksort

1. Choose one item as the **pivot**.
2. **Partition** the rest into items smaller than the pivot and items larger than it.
3. Recursively sort the smaller and larger groups. Then the answer is: sorted smaller items, pivot, sorted larger items.

A short version that builds new lists shows the idea clearly:

\`\`\`python
def quicksort(items):
    if len(items) <= 1:
        return list(items)
    pivot = items[len(items) // 2]
    smaller = [x for x in items if x < pivot]
    equal   = [x for x in items if x == pivot]
    larger  = [x for x in items if x > pivot]
    return quicksort(smaller) + equal + quicksort(larger)
\`\`\`

Library implementations partition **in place**, by swapping items within the same list, which avoids allocating new lists. One simple scheme, called Lomuto partitioning, uses the last item as the pivot and keeps a boundary after the smaller items found so far:

\`\`\`python
def partition(items, low, high):
    pivot = items[high]
    boundary = low                  # where the next smaller item goes
    for i in range(low, high):
        if items[i] < pivot:
            items[boundary], items[i] = items[i], items[boundary]
            boundary += 1
    items[boundary], items[high] = items[high], items[boundary]
    return boundary                 # the pivot's final position

nums = [7, 2, 9, 1, 5]
print(partition(nums, 0, len(nums) - 1), nums)   # 2 [2, 1, 5, 7, 9]
\`\`\`

With pivot 5, the 2 swaps to the front (\`[2, 7, 9, 1, 5]\`), then the 1 swaps into the next slot (\`[2, 1, 9, 7, 5]\`), and finally the pivot swaps into position 2. A full quicksort then repeats this on each side of the pivot. A last-item pivot is slow on sorted input, so real code chooses the pivot more carefully.

## Average O(n log n), worst case O(n²)

Partitioning is O(n) at each level of recursion. If the pivot lands near the middle each time, the groups halve, there are about log n levels, and the total is **O(n log n)**.

If the pivot is the smallest or largest item every time, one group is empty and the other has n - 1 items. Then there are n levels, and the total is n + (n - 1) + ... + 1: **O(n²)**. The classic trap is a quicksort that always picks the *first* item as its pivot. On an already sorted list, the first item is always the smallest, so sorted input, which is very common, triggers the worst case. In Python there is a second symptom: n levels of recursion exceed the default recursion limit of about 1,000, so a recursive first-pivot quicksort raises \`RecursionError\` on a sorted list of a few thousand items instead of just running slowly. Choosing the pivot at random, or as the median of three sampled items, makes this extremely unlikely, but it does not change the worst-case bound.

Quicksort is popular because its average case is fast in practice: partitioning in place touches memory sequentially and needs no extra arrays. Typical in-place quicksorts are **not stable**.

## Stability in practice

Recall that a **stable** sort keeps equal items in their original order. That property lets you sort by several keys in a simple way: sort by the *secondary* key first, then by the *primary* key. Suppose students are listed alphabetically and you sort them by grade:

\`\`\`python
students = [("Ana", "B"), ("Ben", "A"), ("Cai", "B"), ("Dee", "A")]   # alphabetical
by_grade = sorted(students, key=lambda s: s[1])
# [('Ben', 'A'), ('Dee', 'A'), ('Ana', 'B'), ('Cai', 'B')]
\`\`\`

Here \`lambda s: s[1]\` is a small unnamed function: it takes one argument, \`s\`, and returns \`s[1]\`. It does the same job as defining \`def grade(s): return s[1]\` and passing \`key=grade\`.

Within each grade the names are still alphabetical, because a stable sort never reorders items whose keys are equal. With an unstable sort, Dee could come out before Ben.

## Python's sort

In CPython, both \`sorted(iterable)\` and \`list.sort()\` use **Timsort**, a hybrid of merge sort and insertion sort designed for real-world data. It finds stretches that are already in order, called *runs*, sorts short pieces with insertion sort, and merges runs.

- It is **stable**, guaranteed by the language documentation.
- It is O(n log n) in the worst case and O(n) on data that is already sorted.
- It needs up to O(n) extra memory.

:::warning Misconception: "Python's sort is quicksort and isn't stable"
CPython's list sort is Timsort, not quicksort, and its stability is guaranteed. That guarantee even holds with \`reverse=True\`: equal items keep their original order rather than being flipped.
:::

Three details trip people up:

\`\`\`python
scores = [70, 95, 82]
result = scores.sort()        # sorts scores in place...
print(result)                 # None: list.sort() returns nothing
ranked = sorted(scores, reverse=True)   # a new list: [95, 82, 70]

words = ["banana", "apple", "Cherry", "fig"]
sorted(words)                  # ['Cherry', 'apple', 'banana', 'fig']: uppercase sorts first
sorted(words, key=str.lower)   # ['apple', 'banana', 'Cherry', 'fig']: case ignored
sorted(words, key=len)         # ['fig', 'apple', 'banana', 'Cherry']: equal lengths keep their order
\`\`\`

- \`list.sort()\` sorts in place and returns \`None\`. \`sorted()\` returns a new list and works on any iterable.
- A \`key\` function is called once per item, and items are compared by the results.
- For several keys at once, return a tuple from the key, such as \`key=lambda s: (s[1], s[0])\`.

In the lab, compare bubble, insertion, merge and quick sort on the same data and watch the comparison counts.`,
          keyTerms: [
            { term: "Pivot", definition: "The item quicksort uses to split the remaining items into smaller and larger groups." },
            { term: "Partition", definition: "Rearranging items so that those smaller than the pivot come before those larger than it." },
            { term: "Timsort", definition: "The stable hybrid of merge sort and insertion sort used by Python's sorted() and list.sort()." },
            { term: "Key function", definition: "A function passed as key= that turns each item into the value it should be sorted by." },
          ],
          exercise: {
            type: "lab",
            title: "Compare four sorting algorithms",
            prompt: "Use the sorting visualiser to step through bubble sort, insertion sort, merge sort and quicksort on the same data, and compare how many comparisons each one makes.",
            lab: "sorting",
            task: "Run each of the four algorithms on the same shuffled list and record the comparison counts. Then set Starting order to Already sorted, and after that to Reversed, and repeat: which algorithm's count changes most? Compare the merge sort count with n log₂ n, and the bubble and insertion sort counts with n(n - 1) / 2. Finally, change Size from 16 to 32 and then 64, and see which counts roughly double and which roughly quadruple.",
          },
          check: [
            {
              type: "scenario",
              scenario: "```python\nnums = [3, 1, 2]\nprint(nums.sort())\n```",
              prompt: "What does this code print?",
              options: ["None", "[1, 2, 3]", "[3, 1, 2]", "An error"],
              answer: 0,
              feedback: [
                "Correct: list.sort() sorts in place and returns None.",
                "nums is now [1, 2, 3], but the method call itself returns None.",
                "The list is sorted in place, so its contents change, and the printed value is the return value anyway.",
                "Calling sort() on a list of numbers is valid; it just returns None.",
              ],
              explain: "list.sort() returns None to remind you that it changed the list in place. Use sorted() when you want a new list back.",
            },
            {
              type: "single",
              prompt: "`sorted([(\"x\", 3), (\"y\", 1), (\"z\", 3)], key=lambda p: p[1], reverse=True)` returns what?",
              options: [
                "[('x', 3), ('z', 3), ('y', 1)]",
                "[('z', 3), ('x', 3), ('y', 1)]",
                "[('y', 1), ('x', 3), ('z', 3)]",
                "[('y', 1), ('z', 3), ('x', 3)]",
              ],
              answer: 0,
              feedback: [
                "Correct: highest key first, and the two 3s keep their original order because the sort stays stable with reverse=True.",
                "That would flip the equal items, which Python's sort guarantees not to do.",
                "That is ascending order; reverse=True puts the largest key first.",
                "That is ascending order with the ties flipped.",
              ],
              explain: "reverse=True sorts by descending key while keeping items with equal keys in their original order.",
            },
          ],
          takeaways: [
            "Quicksort partitions around a pivot: O(n log n) on average, O(n²) in the worst case, typically not stable.",
            "Always choosing the first item as the pivot makes sorted input the worst case.",
            "Stable sorts let you sort by a secondary key first, then by the primary key.",
            "Python's sort is Timsort: stable, O(n log n) worst case, O(n) on sorted data. list.sort() returns None.",
          ],
          resources: [
            { title: "Sorting Techniques (Python HOWTO)", url: "https://docs.python.org/3/howto/sorting.html", note: "Key functions, stability and multi-key sorts" },
            { title: "Timsort (Wikipedia)", url: "https://en.wikipedia.org/wiki/Timsort", note: "How runs, insertion sort and merging combine" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which statements about Python's built-in sort are true? Select all that apply.",
            options: [
              "It is stable",
              "It is O(n log n) in the worst case",
              "It is quicksort",
              "It runs in O(n) on an already sorted list",
            ],
            answers: [0, 1, 3],
            feedback: [
              "True: stability is guaranteed by the documentation.",
              "True: Timsort's worst case is O(n log n).",
              "False: CPython uses Timsort, a hybrid of merge sort and insertion sort.",
              "True: Timsort detects the single existing run and finishes in linear time.",
            ],
            explain: "Python's sort is Timsort: stable, O(n log n) in the worst case and adaptive to existing order.",
          },
          {
            type: "scenario",
            scenario: "A homemade quicksort always picks the first item as its pivot. It is fast in tests on shuffled data, but it becomes extremely slow in production, where most incoming lists are already sorted.",
            prompt: "What explains the slowdown?",
            options: [
              "On sorted input the first item is always the smallest, so every partition is lopsided and the sort becomes O(n²)",
              "Quicksort cannot sort data that is already sorted",
              "The production lists contain duplicates, which quicksort can't handle",
              "Recursion is always slow in Python",
            ],
            answer: 0,
            feedback: [
              "Correct: one empty group and one group of n - 1 items at every level gives n levels of O(n) work.",
              "It produces the right result; the problem is speed.",
              "Duplicates are handled correctly; sorted order is what causes the slowdown.",
              "The recursion depth, not recursion itself, is the problem, and it comes from the bad pivot.",
            ],
            explain: "Pivot choice decides the split. A first-item pivot on sorted data hits quicksort's O(n²) worst case.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the call so that the words are sorted by length, shortest first. Use the name of a built-in function.",
            code: `words = ["banana", "fig", "apple"]
by_length = sorted(words, key=____)`,
            accept: ["len", "str.__len__", "lambda w: len(w)", "lambda word: len(word)", "lambda x: len(x)", "lambda s: len(s)", "lambda item: len(item)", "lambda a: len(a)", "lambda v: len(v)", "lambda i: len(i)", "lambda y: len(y)", "lambda string: len(string)", "lambda fruit: len(fruit)"],
            explain: "key=len makes sorted compare the lengths of the words rather than the words themselves.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This merge function loses items when one list is longer than the other. Click the faulty line.",
            code: `def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    return result`,
            answerLine: 11,
            fix: "    return result + left[i:] + right[j:]",
            explain: "When the loop ends, one list still has items. They are already sorted and larger than everything merged so far, so append them.",
          },
          {
            type: "order",
            prompt: "Put the steps of merge sort in order.",
            items: [
              "If the list has 0 or 1 items, return it as it is (the base case)",
              "Split the list into two halves",
              "Recursively sort both halves",
              "Merge the two sorted halves into one sorted list",
            ],
            explain: "Merge sort checks the base case first, then divides, conquers both halves recursively (in either order), and combines them with a linear-time merge.",
          },
          {
            type: "fill",
            prompt: "Insertion sort makes only n - 1 comparisons on a list that is already ____.",
            accept: ["sorted", "in order", "sorted in order"],
            explain: "Each new item is compared once with its left neighbour and stays put, giving O(n) work.",
          },
          {
            type: "single",
            prompt: "Which sort guarantees O(n log n) time in every case but needs O(n) extra memory?",
            options: ["Merge sort", "Quicksort", "Insertion sort", "Selection sort"],
            answer: 0,
            feedback: [
              "Correct: its even splits give O(n log n) always, and merging needs extra space.",
              "Quicksort is O(n²) in the worst case.",
              "Insertion sort is O(n²) in the worst case, though it is in place.",
              "Selection sort is O(n²) in every case.",
            ],
            explain: "Merge sort trades O(n) extra memory for a guaranteed O(n log n) running time.",
          },
        ],
      },
    },
    {
      id: "recursion-and-trees",
      title: "Recursion and trees",
      summary: "Write functions that call themselves, understand the call stack, remove repeated work with memoisation, and use recursion on binary search trees.",
      lessons: [
        {
          id: "recursion-and-the-call-stack",
          title: "Recursion and the call stack",
          objectives: [
            "Write a recursive function with a correct base case and recursive case",
            "Trace how the call stack grows and shrinks during recursion",
            "Choose between recursion and iteration for a problem",
          ],
          body: `A **recursive** function solves a problem by calling itself on a smaller version of the same problem. That sounds circular, but it works as long as two rules hold:

1. **Base case:** there is at least one input small enough to answer directly, without another call.
2. **Recursive case:** every other input is answered by calling the function on a *smaller* input that moves towards a base case.

## A first example

The sum of a list is its first item plus the sum of the rest. The sum of an empty list is 0:

\`\`\`python
def total(values):
    if not values:                       # base case
        return 0
    return values[0] + total(values[1:]) # recursive case: a shorter list
\`\`\`

Each call shortens the list by one, so every chain of calls must eventually reach the empty list. (The slice copies the list each time, which makes this version O(n²). It is shown for clarity, not speed.)

## The call stack

How does Python keep track of all those unfinished calls? Each time a function is called, Python creates a **frame** holding that call's local variables and where to resume. Frames are kept on the **call stack**, a stack in exactly the LIFO sense from the stacks lesson. Trace \`factorial(3)\`:

\`\`\`python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
\`\`\`

\`\`\`text
factorial(3) waits for factorial(2)          stack: [f(3)]
  factorial(2) waits for factorial(1)        stack: [f(3), f(2)]
    factorial(1) returns 1                   stack: [f(3), f(2), f(1)]
  factorial(2) returns 2 * 1 = 2             stack: [f(3), f(2)]
factorial(3) returns 3 * 2 = 6               stack: [f(3)]
\`\`\`

The calls go down until they reach the base case, and then the answers come back up in reverse order. The deepest call finishes first.

That stack costs memory. A recursion that goes n levels deep keeps n frames alive at once, so it uses **O(n) space** even if it never builds a list. Python limits the depth to protect itself. The default limit is usually 1000 frames, and exceeding it raises \`RecursionError\`. Python also doesn't perform *tail-call optimisation*, a technique some languages use to reuse frames, so even simple recursions over long lists will hit the limit.

:::warning Misconception: "A missing base case just returns nothing"
Without a reachable base case, the function calls itself forever, or at least until Python stops it with \`RecursionError: maximum recursion depth exceeded\`. The same happens if the recursive case doesn't actually shrink the input, for example calling \`factorial(n)\` instead of \`factorial(n - 1)\`, or if a base case exists but some inputs skip past it. \`if n == 1\` never stops \`factorial(0)\`, because 0 - 1 = -1 keeps going down. Writing \`if n <= 1\` closes that gap.
:::

## Recursion versus iteration

Any recursive function can be rewritten with a loop and, if needed, an explicit stack. So when should you use which?

- **Prefer a loop** for simple linear processes such as summing a list, counting down or walking a linked list. It is clearer in Python, uses O(1) stack space and has no depth limit.
- **Prefer recursion** when the data or the problem is itself recursive: nested lists, folders inside folders, trees, and divide-and-conquer algorithms such as merge sort. The recursive version mirrors the structure, so it is shorter and easier to check.

Nested lists are a good example. A list can contain items or more lists, which can contain more lists, to any depth:

\`\`\`python
def count_items(nested):
    count = 0
    for item in nested:
        if isinstance(item, list):
            count += count_items(item)   # a smaller nested list: recurse
        else:
            count += 1                   # a plain item
    return count

count_items([1, [2, 3], [[4], 5]])       # 5
\`\`\`

Writing that with loops alone means managing your own stack of "lists I haven't finished yet", which is exactly the bookkeeping recursion does for you.

## How to write one

1. Decide the smallest input and its answer: that's the base case.
2. Assume the function already works on smaller inputs. This is sometimes called the "leap of faith".
3. Express the answer for the current input using the answers for the smaller ones.
4. Check that every input reaches a base case.`,
          keyTerms: [
            { term: "Recursion", definition: "A function solving a problem by calling itself on smaller instances of the same problem." },
            { term: "Base case", definition: "An input the recursive function answers directly, which stops the recursion." },
            { term: "Call stack", definition: "The stack of frames for function calls that have started but not yet returned." },
            { term: "RecursionError", definition: "The error Python raises when recursion goes deeper than its limit, usually 1000 frames." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Flatten a nested list",
            prompt: `Write \`flatten(nested)\` that returns a flat list of all the non-list items in \`nested\`, in order, however deeply the lists are nested.

For example, \`flatten([1, [2, [3, 4]], 5])\` returns \`[1, 2, 3, 4, 5]\`.

The starter only flattens one level. Use recursion: when an item is itself a list, flatten it and add its items.`,
            starter: `def flatten(nested):
    result = []
    for item in nested:
        if isinstance(item, list):
            result.extend(item)
        else:
            result.append(item)
    return result
`,
            solution: `def flatten(nested):
    result = []
    for item in nested:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result
`,
            tests: [
              { name: "flattens several levels", check: "flatten([1, [2, [3, 4]], 5]) == [1, 2, 3, 4, 5]" },
              { name: "a flat list is unchanged", check: "flatten(['a', 'b']) == ['a', 'b']" },
              { name: "empty lists vanish", check: "flatten([[], [[]], 1]) == [1]" },
              { name: "an empty list gives an empty list", check: "flatten([]) == []" },
              { name: "handles deep nesting", check: "flatten([[[[[[7]]]]], [[8]]]) == [7, 8]" },
              { name: "keeps order across branches", check: "flatten([[1, 2], [3, [4, [5, 6]]], 7]) == [1, 2, 3, 4, 5, 6, 7]" },
            ],
            hints: [
              "The base case is implicit: a plain item is appended directly, and an empty list adds nothing.",
              "Replace result.extend(item) with result.extend(flatten(item)) so inner lists are flattened too.",
            ],
          },
          check: [
            {
              type: "debug",
              language: "python",
              prompt: "`countdown(3)` should print 3, 2, 1 and stop, but it ends with RecursionError. Click the line with the bug.",
              code: `def countdown(n):
    if n == 0:
        return
    print(n)
    countdown(n)`,
              answerLine: 5,
              fix: "    countdown(n - 1)",
              explain: "The recursive call must shrink the input. Calling countdown(n) with the same value never reaches the base case.",
            },
            {
              type: "single",
              prompt: "A recursive function processes a linked list of 5,000 nodes by calling itself once per node. What is the most likely outcome in standard Python?",
              options: [
                "A RecursionError, since the default limit is about 1000",
                "It works, because Python optimises the recursion into a loop",
                "It works, and uses O(1) memory because frames are reused",
                "A syntax error",
              ],
              answer: 0,
              feedback: [
                "Correct: 5,000 nested calls means 5,000 frames, beyond the default limit.",
                "CPython doesn't do tail-call optimisation, so every call keeps its frame.",
                "Each pending call holds a frame, so the memory is O(n) even if it did run.",
                "The code is valid; the problem appears only when it runs.",
              ],
              explain: "Recursion depth equals list length here. Use a loop for long linear structures in Python.",
            },
          ],
          takeaways: [
            "Every recursive function needs a base case and a recursive case that moves towards it.",
            "Each pending call holds a frame on the call stack, so recursion depth costs memory.",
            "Python's default recursion limit is usually 1000 and it doesn't optimise tail calls.",
            "Use recursion for naturally recursive data such as nested lists and trees; use loops for long linear processes.",
          ],
        },
        {
          id: "memoisation",
          title: "Memoisation: stop solving the same problem twice",
          objectives: [
            "Recognise overlapping subproblems in a recursive function",
            "Add memoisation with a dictionary or functools.cache",
            "Explain when memoisation helps and what it costs",
          ],
          body: `Some recursive functions are correct but astonishingly slow. The cause is nearly always the same: they solve the same smaller problem over and over again.

## A slow, correct function

The Fibonacci numbers start 0, 1, and each later number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, 13 and so on. The definition translates directly into code:

\`\`\`python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
\`\`\`

Draw the calls for \`fib(5)\`. It calls \`fib(4)\` and \`fib(3)\`. But \`fib(4)\` *also* calls \`fib(3)\`, and both copies of \`fib(3)\` call \`fib(2)\`, and so on down. The same subproblems are recomputed again and again. Counting the calls shows how fast this gets out of hand:

| n | Value of fib(n) | Calls made by the naive version |
|---|---|---|
| 5 | 5 | 15 |
| 10 | 55 | 177 |
| 20 | 6,765 | 21,891 |
| 30 | 832,040 | 2,692,537 |

Each increase of n by 1 multiplies the work by about 1.6. That is **exponential** growth, far worse than any polynomial such as n². By n = 50 it would take billions of calls.

## Memoisation

The fix is to remember answers. **Memoisation** stores the result for each input the first time it is computed, and returns the stored result on every later call:

\`\`\`python
memo = {}

def fib(n):
    if n < 2:
        return n
    if n in memo:                  # solved before: O(1) dict lookup
        return memo[n]
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]
\`\`\`

Now each value from 2 to n is computed once. Every other call returns straight from the dict. The number of calls drops from exponential to **O(n)**, and \`fib(30)\` needs about 60 calls instead of 2.7 million. The cost is O(n) memory for the dict, plus the recursion depth.

The standard library does this for you. \`functools.cache\`, available since Python 3.9, wraps a function with a dictionary keyed by its arguments. \`functools.lru_cache(maxsize=...)\` does the same but can limit how many results it keeps:

\`\`\`python
from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
\`\`\`

The \`@cache\` line is a **decorator**. It passes the function defined below it to \`cache\` and keeps the cached version that \`cache\` returns, exactly as if you had written \`fib = cache(fib)\` after the definition.

## Bottom-up: the same idea without recursion

Memoisation works **top-down**: start from n and recurse, caching on the way. You can also work **bottom-up**, computing the small answers first and building upward in a loop. This style is called **dynamic programming**:

\`\`\`python
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
\`\`\`

This is O(n) time, O(1) space and has no recursion depth limit. When you can see the order in which subproblems are needed, bottom-up is often the best final version. Top-down memoisation is easier to add to an existing recursive function.

:::warning Misconception: "Memoisation speeds up any recursive function"
It only helps when the same subproblems are **solved repeatedly**, which is called *overlapping subproblems*. Merge sort recurses on two halves that never overlap, so caching would only waste memory. Memoisation also needs:

- a **pure** function, whose result depends only on its arguments and which has no side effects, or cached answers will be wrong;
- **hashable** arguments, because the cache is a dictionary, so pass tuples rather than lists.
:::

## Spotting the pattern

Ask two questions of a slow recursive function. Do different branches call it with the *same* arguments? And is the number of *distinct* arguments small, say one per value of n? If both answers are yes, memoisation will turn exponential time into time proportional to the number of distinct subproblems. Counting staircases, paths through a grid, coin-change combinations and many text-comparison problems all fit this pattern.`,
          keyTerms: [
            { term: "Memoisation", definition: "Caching the result of each call so repeated calls with the same arguments return instantly." },
            { term: "Overlapping subproblems", definition: "When a recursive solution needs the answer to the same smaller problem many times." },
            { term: "Dynamic programming", definition: "Solving a problem by combining stored answers to overlapping subproblems, often bottom-up in a loop." },
            { term: "Pure function", definition: "A function whose result depends only on its arguments and which has no side effects." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Memoise the staircase counter",
            prompt: `You can climb a staircase 1 or 2 steps at a time. \`climb_ways(n)\` returns how many different ways there are to climb \`n\` steps. There is 1 way for 0 or 1 steps, and \`climb_ways(n) = climb_ways(n - 1) + climb_ways(n - 2)\` otherwise.

The starter is correct but recomputes the same values exponentially many times. Add **memoisation** so that each value is computed only once.

Keep the line \`calls += 1\` at the start of \`climb_ways\`, and don't change \`count_calls\`. The tests use them to check that \`climb_ways(25)\` runs in at most 60 calls. (The naive version makes 242,785.)`,
            starter: `calls = 0


def climb_ways(n):
    global calls
    calls += 1
    if n <= 1:
        return 1
    return climb_ways(n - 1) + climb_ways(n - 2)


def count_calls(n):
    """Provided helper: how many times climb_ways runs for one call. Do not edit."""
    global calls
    calls = 0
    climb_ways(n)
    return calls
`,
            solution: `calls = 0
memo = {}


def climb_ways(n):
    global calls
    calls += 1
    if n <= 1:
        return 1
    if n in memo:
        return memo[n]
    memo[n] = climb_ways(n - 1) + climb_ways(n - 2)
    return memo[n]


def count_calls(n):
    """Provided helper: how many times climb_ways runs for one call. Do not edit."""
    global calls
    calls = 0
    climb_ways(n)
    return calls
`,
            tests: [
              { name: "small staircases", check: "[climb_ways(n) for n in range(6)] == [1, 1, 2, 3, 5, 8]" },
              { name: "10 steps", check: "climb_ways(10) == 89" },
              { name: "25 steps", check: "climb_ways(25) == 121393" },
              { name: "25 steps take at most 60 calls", check: "count_calls(25) <= 60" },
            ],
            hints: [
              "Create a dict, memo = {}, outside the function.",
              "After the base case, return memo[n] if n is already in memo.",
              "Otherwise compute the answer, store it in memo[n], then return it.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which conditions should hold before you memoise a function? Select all that apply.",
              options: [
                "The same arguments are computed many times",
                "The result depends only on the arguments",
                "The arguments are hashable",
                "The function must not be recursive",
                "The function writes to a log file on each call",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: without repeated subproblems, caching only costs memory.",
                "Yes: if the result depends on anything else, cached answers can be wrong.",
                "Yes: the cache is a dictionary keyed by the arguments.",
                "No: memoisation is most often applied to recursive functions.",
                "No: cached calls skip the body, so the logging would silently stop. Memoise only pure functions.",
              ],
              explain: "Memoisation pays off for pure functions with hashable arguments that are called repeatedly with the same inputs.",
            },
            {
              type: "single",
              prompt: "Why does the naive recursive `fib(n)` take exponential time?",
              options: [
                "It recomputes the same smaller Fibonacci numbers many times",
                "Adding large integers is exponentially slow",
                "Python's recursion limit slows each call down",
                "It sorts its results at every step",
              ],
              answer: 0,
              feedback: [
                "Correct: the call tree repeats the same subproblems again and again.",
                "Integer addition isn't the bottleneck; the number of calls is.",
                "The limit only caps depth; it doesn't slow calls down.",
                "No sorting is involved.",
              ],
              explain: "Overlapping subproblems make the call tree grow exponentially. Memoisation removes the repeats.",
            },
          ],
          takeaways: [
            "Recursions that solve the same subproblems repeatedly can take exponential time.",
            "Memoisation stores each answer once, turning exponential time into time proportional to the number of distinct subproblems.",
            "Use functools.cache or lru_cache for pure functions with hashable arguments.",
            "Bottom-up dynamic programming gives the same speed-up with a loop and no recursion limit.",
          ],
          resources: [
            { title: "functools (Python docs)", url: "https://docs.python.org/3/library/functools.html", note: "cache and lru_cache decorators" },
          ],
        },
        {
          id: "binary-search-trees",
          title: "Binary search trees, traversals and balance",
          objectives: [
            "Search and insert in a binary search tree and state the cost in terms of height",
            "Perform in-order, pre-order, post-order and level-order traversals",
            "Explain why balance matters and what happens when sorted keys are inserted",
          ],
          body: `A **tree** is a linked structure where each node can point to several children, and there are no loops. Trees model anything hierarchical: folders, a company's reporting lines, an HTML page. Because they are defined recursively, recursive functions fit them naturally.

## Vocabulary

- The **root** is the top node. Each node has one parent, except the root.
- A node with no children is a **leaf**.
- In a **binary tree**, each node has at most two children, called **left** and **right**.
- Each child is the root of its own **subtree**.
- The **height** of a tree is the number of nodes on the longest path from the root down to a leaf. An empty tree has height 0. Some books count edges instead, so a single node has height 0 rather than 1; the growth (log n versus n) is the same either way.

## Binary search trees

A **binary search tree** (BST) adds an ordering rule. For every node, all keys in its left subtree are smaller and all keys in its right subtree are larger. That rule turns searching into a series of left-or-right decisions:

\`\`\`python
class TreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def contains(root, key):
    node = root
    while node is not None:
        if key == node.key:
            return True
        node = node.left if key < node.key else node.right
    return False
\`\`\`

Inserting follows the same path and attaches a new leaf where the search fell off the tree. Inserting 50, 30, 70, 20, 40, 60 and 80 in that order builds this tree:

\`\`\`text
        50
       /  \\
     30    70
    /  \\   /  \\
   20  40 60  80
\`\`\`

(50 is the root. Its children are 30 and 70; 30's children are 20 and 40; 70's children are 60 and 80.)

Searching for 60 checks 50, then 70, then 60: three steps. Each step goes one level down, so search and insert cost **O(h)**, where h is the tree's height.

## Traversals

Visiting every node is a recursive job. The order in which you handle the node and its two subtrees gives different traversals:

| Traversal | Order | Result for the tree above | Typical use |
|---|---|---|---|
| In-order | left, node, right | 20 30 40 50 60 70 80 | BST keys in sorted order |
| Pre-order | node, left, right | 50 30 20 40 70 60 80 | Copying or saving a tree |
| Post-order | left, right, node | 20 40 30 60 80 70 50 | Deleting a tree, adding up sizes |
| Level-order | level by level | 50 30 70 20 40 60 80 | Breadth-first, using a queue |

In-order traversal of a BST always produces the keys in sorted order, because everything to a node's left is smaller and everything to its right is larger. All four traversals visit each node once, so they are O(n).

\`\`\`python
def in_order(root):
    result = []

    def walk(node):
        if node is not None:
            walk(node.left)
            result.append(node.key)
            walk(node.right)

    walk(root)
    return result
\`\`\`

The helper \`walk\` appends to one shared list. Building a new list at every node, as in \`in_order(left) + [key] + in_order(right)\`, is shorter but copies keys again at each level, which costs O(n²) on a chain-shaped tree.

## Balance

How tall is a tree of n nodes? It depends on the shape. A **balanced** tree, where subtrees on each side have similar heights, has height about log₂ n. That is 20 levels for a million keys, so search is O(log n). But a BST's shape depends on the order of insertion. Insert keys that are *already sorted*, such as 1, 2, 3, 4, 5, and every new key goes to the right of the previous one:

\`\`\`text
1
 \\
  2
   \\
    3
     \\
      4
       \\
        5
\`\`\`

(Each key is the right child of the one before it: 1 is the root, 2 is its right child, and so on down to 5, with no left children anywhere.)

That is a linked list in disguise, with height n. Search becomes O(n).

:::warning Misconception: "BST operations are O(log n)"
They are O(h). That equals O(log n) only while the tree stays balanced. A plain BST fed sorted or nearly sorted data, which is very common, degrades to O(n). **Self-balancing** trees, such as AVL trees and red-black trees, rearrange nodes during inserts and deletes to guarantee O(log n) height. Libraries and databases use these or related structures, such as B-trees.
:::

## Trees in Python

Python has no built-in BST. For lookup by key, \`dict\` and \`set\` are usually faster. For keeping a sorted sequence, a list with \`bisect\` is simple. For repeatedly taking the smallest item, \`heapq\` provides a binary heap. Still, the patterns you practise on trees, such as recursive structure, traversal orders and the effect of balance, appear constantly: in file systems, parsers, HTML documents and database indexes.`,
          keyTerms: [
            { term: "Binary search tree (BST)", definition: "A binary tree where each node's left subtree has smaller keys and its right subtree larger keys." },
            { term: "Height", definition: "The number of nodes on the longest path from the root to a leaf." },
            { term: "In-order traversal", definition: "Visit the left subtree, then the node, then the right subtree; gives sorted order for a BST." },
            { term: "Balanced tree", definition: "A tree whose height stays about log n, keeping search and insert O(log n)." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Build and search a BST",
            prompt: `\`TreeNode\`, \`height(root)\` and \`build(keys)\` are provided. Write three functions:

- \`insert(root, key)\` inserts \`key\` and returns the root of the tree. If \`root\` is \`None\`, return a new \`TreeNode\`. Ignore keys that are already in the tree.
- \`contains(root, key)\` returns \`True\` if \`key\` is in the tree.
- \`in_order(root)\` returns the keys in in-order sequence as a list.

The final tests use \`height\` to show how insertion order changes the shape of the tree.`,
            starter: `class TreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None


def insert(root, key):
    return root


def contains(root, key):
    return False


def in_order(root):
    return []


def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))


def build(keys):
    root = None
    for key in keys:
        root = insert(root, key)
    return root
`,
            solution: `class TreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None


def insert(root, key):
    if root is None:
        return TreeNode(key)
    if key < root.key:
        root.left = insert(root.left, key)
    elif key > root.key:
        root.right = insert(root.right, key)
    return root


def contains(root, key):
    node = root
    while node is not None:
        if key == node.key:
            return True
        node = node.left if key < node.key else node.right
    return False


def in_order(root):
    result = []

    def walk(node):
        if node is not None:
            walk(node.left)
            result.append(node.key)
            walk(node.right)

    walk(root)
    return result


def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))


def build(keys):
    root = None
    for key in keys:
        root = insert(root, key)
    return root
`,
            tests: [
              { name: "insert into an empty tree creates the root", check: "insert(None, 7).key == 7" },
              { name: "in_order returns sorted keys", check: "in_order(build([50, 30, 70, 20, 40, 60, 80])) == [20, 30, 40, 50, 60, 70, 80]" },
              { name: "contains finds present keys", check: "all(contains(build([50, 30, 70, 20, 40]), k) for k in [50, 30, 70, 20, 40])" },
              { name: "contains rejects missing keys", check: "not any(contains(build([50, 30, 70]), k) for k in [10, 45, 65, 99])" },
              { name: "contains on an empty tree", check: "contains(None, 1) is False" },
              { name: "duplicate keys are ignored", check: "in_order(build([5, 3, 5, 3, 8])) == [3, 5, 8]" },
              { name: "a mixed insertion order gives a short tree", check: "height(build([3, 1, 4, 2, 5])) == 3" },
              { name: "sorted insertion order gives a chain", check: "height(build([1, 2, 3, 4, 5])) == 5" },
            ],
            hints: [
              "insert is recursive: if key < root.key, set root.left = insert(root.left, key); if larger, do the same on the right. Always return root.",
              "contains can loop: move left or right until you find the key or reach None.",
              "Make one empty result list, then write an inner function that walks left, appends the key and walks right.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "An app stores usernames in a plain (non-balancing) BST. The usernames are loaded every morning from a file that is sorted alphabetically. Lookups have become very slow as the user base grew.",
              prompt: "What is the most likely cause?",
              options: [
                "Sorted inserts built a chain-shaped tree, so lookups are O(n)",
                "BSTs need numeric keys, so string usernames are compared incorrectly",
                "Each lookup first runs an in-order traversal of the whole tree",
                "The tree has too many leaves, so each lookup checks more of them",
              ],
              answer: 0,
              feedback: [
                "Correct: each new key goes to the right of the last one, so the height equals the number of users.",
                "Strings compare alphabetically, so they work fine as BST keys.",
                "Lookups follow one path; no traversal is needed.",
                "A chain-shaped tree has only one leaf. Its problem is height.",
              ],
              explain: "BST cost is O(height). Sorted insertion creates maximum height. Shuffle the input, use a self-balancing tree, or use a dict or set for exact lookups.",
            },
            {
              type: "single",
              prompt: "Which traversal of a binary search tree outputs its keys in ascending order?",
              options: ["In-order", "Pre-order", "Post-order", "Any traversal, because the tree is sorted"],
              answer: 0,
              feedback: [
                "Correct: left subtree (smaller), node, right subtree (larger).",
                "Pre-order outputs the root first, before smaller keys.",
                "Post-order outputs the root last, after larger keys.",
                "Only in-order respects the BST ordering rule at every node.",
              ],
              explain: "In-order traversal visits all smaller keys before each node and all larger keys after it.",
            },
          ],
          takeaways: [
            "A BST keeps smaller keys to the left and larger to the right, so search and insert follow one path: O(h).",
            "In-order traversal of a BST yields sorted keys; pre-order, post-order and level-order suit other jobs.",
            "Balanced trees have height about log n; inserting sorted keys into a plain BST gives height n.",
            "Self-balancing trees guarantee O(log n); in everyday Python, dict, set, bisect and heapq usually cover the need.",
          ],
          resources: [
            { title: "Binary search tree (Wikipedia)", url: "https://en.wikipedia.org/wiki/Binary_search_tree", note: "Operations, traversal and balancing" },
          ],
        },
        {
          id: "heaps-and-priority-queues",
          title: "Heaps and priority queues",
          objectives: [
            "Explain how a binary heap stores a complete tree in a list",
            "State the heap property and why the smallest item sits at index 0",
            "Explain why push and pop on a heap cost O(log n)",
            "Use heapq for priority queues and top-k problems",
          ],
          body: `A **priority queue** hands back the item with the smallest priority next, whatever order the items arrived in. Hospitals triage patients this way, and Dijkstra's algorithm, later in this course, uses one to find the closest unsettled vertex. Python's \`heapq\` module provides a priority queue built on a **binary heap**. This lesson shows what that is and why it is fast.

## A tree stored in a list

A binary heap is a **complete** binary tree: every level is full except perhaps the last, which fills from the left. Because a complete tree has no gaps, it fits in an ordinary list with no node objects or pointers. The root is at index 0, and for the item at index i:

- its children are at indexes **2i + 1** and **2i + 2**;
- its parent is at index **(i - 1) // 2**.

\`\`\`text
index:  0  1  2  3  4  5
value:  1  3  2  7  4  5

           1
         /   \\
        3     2
       / \\   /
      7   4 5
\`\`\`

(1 is the root at index 0. Its children are 3 and 2. 3's children are 7 and 4, and 2 has one child, 5.)

## The heap property

In a **min-heap**, every parent is less than or equal to its children. The Python documentation states the rule as \`heap[k] <= heap[2*k+1]\` and \`heap[k] <= heap[2*k+2]\`. Follow any path down from the root and the values never decrease, so the smallest item is always the root, \`heap[0]\`. Reading it is O(1).

:::warning Misconception: "A heap is a sorted list"
The heap property only orders each parent against its own children. Siblings and cousins can be in any order: above, 3 comes before 2, and 7 before 4 and 5. Popping every item does give them back in sorted order, which is how **heapsort** works, but the list itself is not sorted.
:::

## Push: add at the end, then sift up

To add an item, append it to the end of the list. The tree stays complete, but the new item may be smaller than its parent. So **sift it up**: while it is smaller than its parent, swap the two.

\`\`\`python
def heap_push(heap, item):
    heap.append(item)
    i = len(heap) - 1
    while i > 0:
        parent = (i - 1) // 2
        if heap[i] < heap[parent]:
            heap[i], heap[parent] = heap[parent], heap[i]
            i = parent
        else:
            break
\`\`\`

Each swap moves up one level. A complete tree with n items has about log₂ n levels, so a push makes at most about log₂ n swaps: **O(log n)**.

## Pop: move the last item to the root, then sift down

To remove the smallest item, take the root. Fill the hole with the *last* item, which keeps the tree complete, and then **sift it down**: while it is larger than its smaller child, swap it with that child. Choosing the smaller child matters, because that child becomes the parent of the other one. Again each swap moves one level, so pop is **O(log n)** too. You will write it in the exercise.

## Using heapq

\`heapq\` works on a plain list with these same operations:

\`\`\`python
import heapq

tasks = []
heapq.heappush(tasks, (2, "write report"))
heapq.heappush(tasks, (1, "fix outage"))
heapq.heappush(tasks, (3, "tidy desk"))
print(heapq.heappop(tasks))           # (1, 'fix outage')

scores = [70, 95, 40, 88, 63]
heapq.heapify(scores)                 # rearranges the list into a heap in place
print(heapq.nsmallest(2, scores))     # [40, 63]
\`\`\`

Tuples compare by their first item, so \`(priority, task)\` pairs come out in priority order. \`heapify\` turns an existing list into a heap in linear time, faster than pushing the items one by one. \`nsmallest(k, items)\` and \`nlargest(k, items)\` answer top-k questions; the documentation notes they work best when k is small, and \`sorted()\` is better for larger k. They keep a heap of only k items while scanning all n, so they take O(n log k) time. \`heappop\` on an empty heap raises \`IndexError\`.`,
          keyTerms: [
            { term: "Binary heap", definition: "A complete binary tree stored in a list, where every parent is no larger than its children (in a min-heap)." },
            { term: "Heap property", definition: "In a min-heap, each item is less than or equal to its children, so the smallest item is at the root." },
            { term: "Sift up / sift down", definition: "Swapping an item with its parent (up) or its smaller child (down) until the heap property holds again." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Pop from a min-heap",
            prompt: `\`heap_push\` is written for you. Write \`heap_pop(heap)\` that removes and returns the smallest item from a min-heap stored in a list, and leaves the remaining items as a valid min-heap.

- Take the item at index 0.
- Move the last item into index 0 (unless the heap is now empty).
- Sift it down: while it is larger than its smaller child, swap it with that child. The children of index i are at 2i + 1 and 2i + 2.

Don't use \`heapq\` in your solution. The tests use it to check your answers, and they check that your code moves items within the list.`,
            starter: `import heapq


def heap_push(heap, item):
    heap.append(item)
    i = len(heap) - 1
    while i > 0:
        parent = (i - 1) // 2
        if heap[i] < heap[parent]:
            heap[i], heap[parent] = heap[parent], heap[i]
            i = parent
        else:
            break


def heap_pop(heap):
    smallest = heap[0]
    last = heap.pop()
    if heap:
        heap[0] = last
        # Sift the new root down here.
    return smallest
`,
            solution: `import heapq


def heap_push(heap, item):
    heap.append(item)
    i = len(heap) - 1
    while i > 0:
        parent = (i - 1) // 2
        if heap[i] < heap[parent]:
            heap[i], heap[parent] = heap[parent], heap[i]
            i = parent
        else:
            break


def heap_pop(heap):
    smallest = heap[0]
    last = heap.pop()
    if heap:
        heap[0] = last
        i = 0
        while True:
            left, right = 2 * i + 1, 2 * i + 2
            child = left
            if right < len(heap) and heap[right] < heap[left]:
                child = right
            if child < len(heap) and heap[child] < heap[i]:
                heap[i], heap[child] = heap[child], heap[i]
                i = child
            else:
                break
    return smallest
`,
            tests: [
              { name: "pops come out smallest first", check: "(lambda h: ([heap_push(h, x) for x in [5, 3, 8, 1, 9, 2]], [heap_pop(h) for _ in range(6)])[1])([]) == [1, 2, 3, 5, 8, 9]" },
              { name: "keeps the heap property after a pop", check: "(lambda h: (heap_pop(h), all(h[(i - 1) // 2] <= h[i] for i in range(1, len(h))))[1])([1, 3, 2, 7, 4, 5])" },
              { name: "popping the only item empties the heap", check: "(lambda h: (heap_pop(h), h))([4]) == (4, [])" },
              { name: "handles duplicates", check: "(lambda h: [heap_pop(h) for _ in range(4)])([2, 2, 3, 2]) == [2, 2, 2, 3]" },
              { name: "agrees with heapq on 200 items", check: "(lambda r: (lambda mine, ref: ([heap_push(mine, x) for x in r], [heapq.heappush(ref, x) for x in r], [heap_pop(mine) for _ in r] == [heapq.heappop(ref) for _ in r])[2])([], []))([(i * 37) % 200 for i in range(200)])" },
              { name: "sifts down by swapping items in the list itself", check: "(lambda W: (lambda h: (heap_pop(h), any(i > 0 for i in W))[1])(type('Spy', (list,), {'__setitem__': lambda s, i, v: (W.append(i) if isinstance(i, int) else None) or list.__setitem__(s, i, v)})([1, 3, 2, 7, 4, 5])))([])" },
              { name: "works with (priority, name) tuples", check: "(lambda h: ([heap_push(h, p) for p in [(3, 'c'), (1, 'a'), (2, 'b')]], heap_pop(h))[1])([]) == (1, 'a')" },
            ],
            hints: [
              "Inside a while True loop, compute left = 2 * i + 1 and right = 2 * i + 2.",
              "Pick the smaller child: start with left, and switch to right if right exists and is smaller.",
              "If that child exists and is smaller than heap[i], swap them and continue from the child's index; otherwise stop.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In a binary heap stored in a Python list, where are the children of the item at index 3?",
              options: [
                "At indexes 7 and 8",
                "At indexes 4 and 5, right after it",
                "At indexes 6 and 7, double its index",
                "At index 1, since 3 // 2 rounds down to 1",
              ],
              answer: 0,
              feedback: [
                "Correct: 2 × 3 + 1 = 7 and 2 × 3 + 2 = 8.",
                "Indexes 4 and 5 hold the next items on the same level of the tree, not the children of index 3.",
                "Doubling gives 6, but the children are at 2i + 1 and 2i + 2, so 7 and 8.",
                "Index 1 is the parent of index 3, found with (i - 1) // 2, not one of its children.",
              ],
              explain: "With the root at index 0, the children of index i are at 2i + 1 and 2i + 2, and its parent is at (i - 1) // 2.",
            },
            {
              type: "scenario",
              scenario: "A min-heap holds 1,000,000 tasks keyed by priority. You push one new task and then pop the most urgent one.",
              prompt: "Roughly how many swaps can those two operations need in the worst case?",
              options: [
                "About 40",
                "About 1,000,000, because the list is shifted",
                "None, because a heap keeps its items sorted",
                "About 1,000, the square root of the heap size",
              ],
              answer: 0,
              feedback: [
                "Correct: each operation moves an item at most one level per swap, and there are about log₂ 1,000,000 ≈ 20 levels, so about 20 + 20.",
                "Push appends at the end and pop moves the last item to the root, so no shifting of the whole list happens.",
                "A heap only orders parents against children, so sifting can still need swaps; it just needs few of them.",
                "Heap height grows with log n, not the square root of n.",
              ],
              explain: "Push and pop each walk one root-to-leaf path at most, and a complete tree of n items has about log₂ n levels.",
            },
          ],
          takeaways: [
            "A binary heap stores a complete tree in a list: the children of index i are at 2i + 1 and 2i + 2.",
            "In a min-heap every parent is no larger than its children, so the smallest item is at index 0.",
            "Push sifts up and pop sifts down, one level per swap, so both are O(log n).",
            "heapq gives you heappush, heappop, heapify (linear time) and nsmallest/nlargest for top-k.",
          ],
          resources: [
            { title: "heapq: heap queue algorithm (Python docs)", url: "https://docs.python.org/3/library/heapq.html", note: "The heap invariant, heapify, nsmallest and priority-queue notes" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "python",
            prompt: "`factorial(0)` should return 1, but this version recurses until RecursionError. Click the line with the bug.",
            code: `def factorial(n):
    if n == 1:
        return 1
    return n * factorial(n - 1)`,
            answerLine: 2,
            fix: "    if n <= 1:",
            explain: "Starting from 0, n - 1 goes to -1, -2 and so on, skipping n == 1. Testing n <= 1 makes every non-negative input reach the base case.",
          },
          {
            type: "single",
            prompt: "What extra memory does a recursive function use when it recurses n levels deep before returning?",
            options: [
              "O(n), for the n frames on the call stack",
              "O(1), because no lists are created",
              "O(log n), because the stack halves each time",
              "None, because Python reuses one frame",
            ],
            answer: 0,
            feedback: [
              "Correct: every pending call keeps a frame until it returns.",
              "Frames are memory too, even with no lists.",
              "Depth n means n frames; nothing halves here.",
              "CPython doesn't reuse frames for recursive calls.",
            ],
            explain: "Each unfinished call holds a stack frame, so depth n costs O(n) space.",
          },
          {
            type: "scenario",
            scenario: "A recursive function counts paths through a grid. With a 12 x 12 grid it takes minutes. Profiling shows it is called with the same (row, column) pair thousands of times.",
            prompt: "What is the best first improvement?",
            options: [
              "Memoise it, caching results by (row, column)",
              "Raise the recursion limit with sys.setrecursionlimit",
              "Rewrite it to use a linked list",
              "Run it on a faster computer, because each call is cheap",
            ],
            answer: 0,
            feedback: [
              "Correct: repeated arguments mean overlapping subproblems, which memoisation (for example functools.cache) eliminates.",
              "Depth isn't the problem; repeated work is.",
              "The data structure for the grid isn't the bottleneck.",
              "Exponential repeated work overwhelms any constant-factor speed-up.",
            ],
            explain: "Repeated calls with the same hashable arguments are the signature of a problem that memoisation fixes.",
          },
          {
            type: "fill",
            prompt: "Search and insertion in a binary search tree cost O(____), where the letter stands for the height of the tree.",
            accept: ["h", "height"],
            explain: "Each step moves down one level, so the cost is the height. That is log n only if the tree is balanced.",
          },
          {
            type: "order",
            prompt: "The keys 50, 30, 70, 20 and 40 are inserted into an empty BST in that order. Put the keys in the order a pre-order traversal visits them.",
            items: ["50", "30", "20", "40", "70"],
            explain: "Pre-order visits the node, then its left subtree, then its right subtree: 50, then 30's subtree (30, 20, 40), then 70.",
          },
          {
            type: "multi",
            prompt: "Which of these problems are naturally suited to recursion? Select all that apply.",
            options: [
              "Totalling the sizes of files in folders nested to any depth",
              "Traversing a binary tree",
              "Merge sort",
              "Adding up a list of 1,000,000 numbers in Python",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: folders inside folders are recursive structure.",
              "Yes: each subtree is a smaller tree.",
              "Yes: it is divide and conquer on halves.",
              "No: a loop is simpler, and a million-deep recursion would exceed Python's limit.",
            ],
            explain: "Recursion fits recursive structure and divide and conquer. Long linear processes are better as loops in Python.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why inserting already sorted keys into a plain binary search tree makes searches slow, and name one way to avoid it.",
            modelAnswer:
              "Each new key is larger than every existing key, so it is always attached to the right of the previous one. The tree becomes a chain with height n, and since search cost is proportional to height, lookups become O(n). Using a self-balancing tree such as an AVL or red-black tree keeps the height O(log n); shuffling the keys before insertion also helps.",
            keyPoints: [
              "Sorted keys always go to the same side, forming a chain",
              "Height becomes n, and search cost is proportional to height",
              "Self-balancing trees (or shuffling the input) keep height about log n",
            ],
          },
        ],
      },
    },
    {
      id: "graphs",
      title: "Graphs",
      summary: "Model networks of connections, store them efficiently, explore them with breadth-first and depth-first search, and find shortest paths.",
      lessons: [
        {
          id: "graph-representations",
          title: "Graphs and how to represent them",
          objectives: [
            "Describe vertices, edges, and directed, undirected and weighted graphs",
            "Compare adjacency matrices and adjacency lists for space and speed",
            "Build an adjacency list in Python from a list of edges",
          ],
          body: `Lists, stacks and trees all have a built-in shape: a line, or a hierarchy. Many real problems have no such shape. Friends know friends who know each other. Roads connect towns in loops. Web pages link back and forth. A **graph** captures any network of connections.

## Vocabulary

- A graph has **vertices** (also called nodes) and **edges** that connect pairs of vertices.
- In an **undirected** graph, edges go both ways: if Ana is friends with Ben, Ben is friends with Ana.
- In a **directed** graph, each edge has a direction: a web page linking to another doesn't mean the other page links back. Course prerequisites and task dependencies are directed too.
- In a **weighted** graph, each edge carries a number, such as a distance in kilometres, a travel time or a cost.
- Two vertices joined by an edge are **neighbours**. A vertex's **degree** is its number of neighbours.
- A **path** is a sequence of vertices joined by edges. A **cycle** is a path that returns to where it started.

A tree is a special kind of graph: connected, and with no cycles. Graph algorithms must cope with cycles, which is why they keep track of the vertices they have already visited.

## Representation 1: adjacency matrix

Number the vertices 0 to V - 1 and keep a V x V grid of true and false values, where \`matrix[i][j]\` says whether there is an edge from i to j:

\`\`\`python
#            0      1      2      3
matrix = [[False, True,  True,  False],   # 0 is connected to 1 and 2
          [True,  False, False, True ],   # 1 is connected to 0 and 3
          [True,  False, False, False],   # 2 is connected to 0
          [False, True,  False, False]]   # 3 is connected to 1
\`\`\`

Checking whether a particular edge exists is O(1). But the grid always needs **O(V²)** space, and listing one vertex's neighbours means scanning its whole row: O(V).

## Representation 2: adjacency list

Store, for each vertex, a collection of its neighbours. In Python, a dict that maps each vertex to a set or list is the natural choice:

\`\`\`python
graph = {
    "ana": {"ben", "cai"},
    "ben": {"ana", "dee"},
    "cai": {"ana", "dee"},
    "dee": {"ben", "cai"},
}
\`\`\`

The space is **O(V + E)**: one entry per vertex plus one per edge end. Listing a vertex's neighbours costs only as much as the number of neighbours. Checking a specific edge, such as \`"dee" in graph["ben"]\`, is average O(1) when the neighbours are kept in a set.

| | Adjacency matrix | Adjacency list (dict of sets) |
|---|---|---|
| Space | O(V²) | O(V + E) |
| Is there an edge u to v? | O(1) | O(1) on average |
| List the neighbours of u | O(V) | O(degree of u) |
| Best for | Small or dense graphs | Large, sparse graphs |

## Sparse and dense

A graph is **sparse** when it has far fewer edges than the V² possible, and **dense** when it has close to that many. Most real-world graphs are very sparse.

:::warning Misconception: "A matrix is the simple, efficient default"
Imagine a social network with 1,000,000 users who each have about 200 friends. An adjacency matrix needs 1,000,000 x 1,000,000 = 10¹² cells, nearly all of them false. An adjacency list stores each friendship once in each friend's set, which is about 200 million entries in total: 5,000 times fewer. Algorithms that visit neighbours are also faster with lists, because they never scan the empty cells. Use a matrix only for small graphs, or dense ones where most pairs really are connected.
:::

## Building a graph from an edge list

Data often arrives as an **edge list**, simply a list of pairs, such as a CSV of friendships. Converting it to an adjacency list takes one pass. For an undirected graph, record each edge in both directions:

\`\`\`python
def build_graph(edges):
    graph = {}
    for a, b in edges:
        graph.setdefault(a, set()).add(b)
        graph.setdefault(b, set()).add(a)
    return graph
\`\`\`

\`setdefault(key, default)\` returns the existing set for that key, or inserts and returns the default if the key is missing. Using sets means a repeated edge is stored only once.

For a weighted graph, map each vertex to its neighbours *and* weights, for example \`{"home": [("shop", 4), ("park", 1)]}\` or a dict of dicts \`{"home": {"shop": 4, "park": 1}}\`. The last lesson of this module uses that form.`,
          keyTerms: [
            { term: "Vertex", definition: "A node in a graph." },
            { term: "Edge", definition: "A connection between two vertices; it may be directed and may carry a weight." },
            { term: "Adjacency list", definition: "A representation that stores, for each vertex, the collection of its neighbours." },
            { term: "Adjacency matrix", definition: "A V x V grid recording whether each pair of vertices is connected." },
            { term: "Sparse graph", definition: "A graph with far fewer edges than the maximum possible." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Build a friendship graph",
            prompt: `Write two functions:

- \`build_graph(edges)\` takes a list of \`(a, b)\` pairs and returns an **undirected** adjacency list: a dict mapping each vertex to a **set** of its neighbours. Every edge must appear in both directions.
- \`mutual(graph, a, b)\` returns the set of vertices that are neighbours of both \`a\` and \`b\`. If either vertex is not in the graph, return an empty set.

The starter only records each edge in one direction.`,
            starter: `def build_graph(edges):
    graph = {}
    for a, b in edges:
        graph.setdefault(a, set()).add(b)
    return graph


def mutual(graph, a, b):
    return set()
`,
            solution: `def build_graph(edges):
    graph = {}
    for a, b in edges:
        graph.setdefault(a, set()).add(b)
        graph.setdefault(b, set()).add(a)
    return graph


def mutual(graph, a, b):
    return graph.get(a, set()) & graph.get(b, set())
`,
            tests: [
              { name: "records each edge both ways", check: "build_graph([('ana', 'ben'), ('ben', 'cai')]) == {'ana': {'ben'}, 'ben': {'ana', 'cai'}, 'cai': {'ben'}}" },
              { name: "no edges gives an empty graph", check: "build_graph([]) == {}" },
              { name: "a repeated edge is stored once", check: "build_graph([('a', 'b'), ('b', 'a'), ('a', 'b')]) == {'a': {'b'}, 'b': {'a'}}" },
              { name: "mutual finds shared neighbours", check: "mutual(build_graph([('ana', 'ben'), ('ana', 'cai'), ('dee', 'ben'), ('dee', 'cai'), ('dee', 'eve')]), 'ana', 'dee') == {'ben', 'cai'}" },
              { name: "mutual with an unknown vertex is empty", check: "mutual(build_graph([('a', 'b')]), 'a', 'zed') == set()" },
            ],
            hints: [
              "In build_graph, add b to a's set and a to b's set: graph.setdefault(b, set()).add(a)",
              "Set intersection uses &. Use graph.get(vertex, set()) so missing vertices give an empty set.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A road map has 50,000 junctions, and each junction connects to about 3 roads. Which representation fits best?",
              options: [
                "An adjacency list, because the graph is very sparse",
                "An adjacency matrix, because edge lookups are then O(1)",
                "An adjacency matrix, because roads go both ways between junctions",
                "A sorted Python list of junction names",
              ],
              answer: 0,
              feedback: [
                "Correct: about 75,000 roads against 2.5 billion matrix cells; a list stores only what exists.",
                "O(1) edge checks don't justify 2.5 billion cells, and a dict of sets gives average O(1) checks anyway.",
                "Undirected edges work fine in an adjacency list; record each one in both directions.",
                "A list of names records no connections at all.",
              ],
              explain: "Road networks are sparse. An adjacency list uses O(V + E) space and makes visiting neighbours cheap.",
            },
            {
              type: "fill",
              prompt: "An adjacency matrix for a graph with V vertices always uses O(____) space, however few edges it has.",
              accept: ["V^2", "V²", "V**2", "V*V", "v^2", "v²", "V squared"],
              explain: "The matrix has one cell for every ordered pair of vertices: V x V.",
            },
          ],
          takeaways: [
            "Graphs model networks: vertices joined by edges, which may be directed and weighted.",
            "An adjacency matrix uses O(V²) space; an adjacency list uses O(V + E) and suits sparse graphs.",
            "In Python, represent a graph as a dict mapping each vertex to a set (or list) of neighbours.",
            "For undirected graphs, record every edge in both directions.",
          ],
        },
        {
          id: "breadth-first-and-depth-first-search",
          title: "Breadth-first and depth-first search",
          objectives: [
            "Implement breadth-first search with a queue and a visited set",
            "Find the shortest path length in an unweighted graph",
            "Contrast BFS with depth-first search and choose between them",
          ],
          body: `To answer almost any question about a graph, such as "can I get from A to B?", "how many steps does it take?" or "which parts are connected?", you need a systematic way to explore it. The two fundamental strategies are **breadth-first search** (BFS) and **depth-first search** (DFS). Both visit every reachable vertex once. They differ in the *order* of their visits, and that order decides what they are good for.

## Breadth-first search: ripples on a pond

BFS explores in rings around the start. First it visits the start's neighbours, which are one edge away, then all vertices two edges away, then three, and so on. A **queue** produces exactly this order. Vertices discovered first are explored first.

\`\`\`python
from collections import deque

def bfs_distances(graph, start):
    distance = {start: 0}            # doubles as the "visited" record
    queue = deque([start])
    while queue:
        vertex = queue.popleft()
        for neighbour in graph.get(vertex, []):
            if neighbour not in distance:
                distance[neighbour] = distance[vertex] + 1
                queue.append(neighbour)
    return distance
\`\`\`

Trace it on a small friendship graph, starting from Ana:

\`\`\`text
ana: ben, cai      ben: ana, dee      cai: ana, dee
dee: ben, cai, eve                    eve: dee
\`\`\`

| Dequeued | Newly discovered (distance) | Queue afterwards |
|---|---|---|
| ana (0) | ben (1), cai (1) | ben, cai |
| ben (1) | dee (2); ana already seen | cai, dee |
| cai (1) | nothing new | dee |
| dee (2) | eve (3) | eve |
| eve (3) | nothing new | empty |

Because BFS finishes every vertex at distance d before it reaches any vertex at distance d + 1, the first time it discovers a vertex is along a path with the **fewest possible edges**. So in an **unweighted** graph, BFS finds shortest paths. Eve is 3 steps from Ana, and no shorter route exists.

## Why the visited set matters

Graphs can have cycles: Ana, Ben, Dee, Cai and back to Ana. Without a record of visited vertices, the search would go round that loop forever. Mark a vertex as visited **when you add it to the queue**, not when you take it out. Then each vertex enters the queue only once.

Every vertex is enqueued and dequeued once, and every edge is examined once from each end. So BFS on an adjacency list is **O(V + E)**: linear in the size of the graph.

## Depth-first search: follow one path as far as it goes

DFS goes as deep as it can along one path, then **backtracks** to the most recent vertex that still has unexplored neighbours. "Most recent" is the clue: DFS uses a **stack**, either an explicit one or the call stack through recursion.

\`\`\`python
def dfs(graph, vertex, visited=None):
    if visited is None:
        visited = set()
    visited.add(vertex)
    for neighbour in graph.get(vertex, []):
        if neighbour not in visited:
            dfs(graph, neighbour, visited)
    return visited
\`\`\`

DFS is also O(V + E). It is the natural choice for questions about whether something is reachable at all, for finding connected components, for detecting cycles, for solving mazes and puzzles by trial and backtracking, and for ordering tasks so that each one comes after its prerequisites. The recursive version can hit Python's recursion limit on very large graphs, and in that case switch to a loop with an explicit list as the stack.

The \`dfs\` function above only answers what is reachable. For connected components, run it again from each vertex you have not visited yet. In a directed graph, such as tasks and what they need, cycle detection and task ordering need extra bookkeeping: mark each vertex as in progress while its neighbours are explored, and record it when they are all finished.

\`\`\`python
def task_order(needs):
    state, order = {}, []

    def visit(task):
        if state.get(task) == "in progress":
            raise ValueError("cycle")
        if task not in state:
            state[task] = "in progress"
            for before in needs.get(task, []):
                visit(before)
            state[task] = "done"
            order.append(task)

    for task in needs:
        visit(task)
    return order

needs = {"test": ["build"], "build": ["install"], "install": []}
print(task_order(needs))   # ['install', 'build', 'test']
\`\`\`

Meeting an in-progress task again means the path has looped back on itself. Each task is added only after everything it needs. In an undirected graph, every edge is stored in both directions, so ignore the edge back to the vertex you just came from. Otherwise every edge looks like a cycle.

:::warning Misconception: "Any search that reaches the goal finds the shortest path"
DFS reaches the goal along whichever path it happens to try first, and that path can be far longer than necessary. In a graph where A connects directly to D but A's first neighbour, B, leads through C to D, DFS from A may report a 3-step path when a 1-step path exists. For fewest-edges questions in unweighted graphs, use BFS.
:::

## Choosing

| Question | Use |
|---|---|
| Fewest steps between two vertices in an unweighted graph | BFS |
| Everything within k steps, such as friends of friends | BFS |
| Is B reachable from A at all? | Either |
| Connected components, cycle detection, task ordering | DFS |
| Cheapest route when edges have different weights | Neither: Dijkstra's algorithm, next lesson |`,
          keyTerms: [
            { term: "Breadth-first search (BFS)", definition: "Explores a graph in order of distance from the start using a queue; finds fewest-edge paths." },
            { term: "Depth-first search (DFS)", definition: "Explores as deep as possible along each path before backtracking, using a stack or recursion." },
            { term: "Visited set", definition: "A record of vertices already discovered, which prevents infinite loops on cycles." },
            { term: "Backtracking", definition: "Returning to the most recent choice point to try a different option." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Shortest path length with BFS",
            prompt: `Write \`shortest_path_length(graph, start, goal)\` that returns the **fewest number of edges** on any path from \`start\` to \`goal\`.

- \`graph\` is a dict mapping each vertex to a list of neighbours. A vertex may be missing from the dict if it has no outgoing edges.
- Return \`0\` if \`start == goal\`, and \`-1\` if \`goal\` can't be reached.
- The graph may contain cycles.

The starter uses depth-first search. It always finds *a* path, but not always the shortest. Rewrite it as a breadth-first search with \`collections.deque\`.`,
            starter: `from collections import deque


def shortest_path_length(graph, start, goal):
    visited = set()

    def dfs(vertex, depth):
        if vertex == goal:
            return depth
        visited.add(vertex)
        for neighbour in graph.get(vertex, []):
            if neighbour not in visited:
                found = dfs(neighbour, depth + 1)
                if found != -1:
                    return found
        return -1

    return dfs(start, 0)
`,
            solution: `from collections import deque


def shortest_path_length(graph, start, goal):
    if start == goal:
        return 0
    distance = {start: 0}
    queue = deque([start])
    while queue:
        vertex = queue.popleft()
        for neighbour in graph.get(vertex, []):
            if neighbour not in distance:
                distance[neighbour] = distance[vertex] + 1
                if neighbour == goal:
                    return distance[neighbour]
                queue.append(neighbour)
    return -1
`,
            tests: [
              { name: "prefers the direct edge over a longer path", check: "shortest_path_length({'A': ['B', 'D'], 'B': ['C'], 'C': ['D'], 'D': []}, 'A', 'D') == 1" },
              { name: "friends of friends of friends", check: "shortest_path_length({'ana': ['ben', 'cai'], 'ben': ['ana', 'dee'], 'cai': ['ana', 'dee'], 'dee': ['ben', 'cai', 'eve'], 'eve': ['dee']}, 'ana', 'eve') == 3" },
              { name: "start equals goal", check: "shortest_path_length({'A': ['B']}, 'A', 'A') == 0" },
              { name: "unreachable goal", check: "shortest_path_length({'A': ['B'], 'B': [], 'C': []}, 'A', 'C') == -1" },
              { name: "copes with cycles", check: "shortest_path_length({'A': ['B'], 'B': ['C'], 'C': ['A', 'D']}, 'A', 'D') == 3" },
              { name: "chooses the shorter of two routes", check: "shortest_path_length({'S': ['A', 'X'], 'A': ['B'], 'B': ['C'], 'C': ['T'], 'X': ['T']}, 'S', 'T') == 2" },
            ],
            hints: [
              "Keep a dict distance = {start: 0} and a deque containing start.",
              "Pop from the left. For each neighbour not yet in distance, set its distance to the current vertex's distance + 1 and append it.",
              "Return the distance as soon as you discover goal; return -1 if the queue empties first.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which data structure makes breadth-first search visit vertices in order of distance from the start?",
              options: ["A FIFO queue", "A LIFO stack", "A hash table", "A binary search tree"],
              answer: 0,
              feedback: [
                "Correct: vertices discovered earlier, which are closer, are explored first.",
                "A stack explores the most recently discovered vertex first, which gives depth-first order.",
                "A hash table is useful for the visited set but doesn't decide the order of exploration.",
                "A BST orders by key, not by discovery time.",
              ],
              explain: "BFS's queue processes vertices in the order they were discovered, which is the order of their distance.",
            },
            {
              type: "debug",
              language: "python",
              prompt: "This BFS never finishes on graphs that contain a cycle. Click the line that should be different.",
              code: `def reachable(graph, start):
    seen = {start}
    queue = deque([start])
    while queue:
        vertex = queue.popleft()
        for neighbour in graph.get(vertex, []):
            queue.append(neighbour)
            seen.add(neighbour)
    return seen`,
              answerLine: 7,
              fix: "            if neighbour not in seen: queue.append(neighbour)",
              explain: "Neighbours are added to the queue even when they've already been seen, so a cycle feeds the same vertices back into the queue forever. Only enqueue unseen vertices.",
            },
          ],
          takeaways: [
            "BFS uses a queue and explores in rings of increasing distance; it finds fewest-edge paths in unweighted graphs.",
            "DFS uses a stack or recursion and explores deep first; it suits reachability, components, cycles and task ordering.",
            "Both need a visited set to cope with cycles, and both run in O(V + E) on an adjacency list.",
            "DFS does not find shortest paths in general.",
          ],
          resources: [
            { title: "Breadth-first search (Wikipedia)", url: "https://en.wikipedia.org/wiki/Breadth-first_search", note: "Algorithm, analysis and applications" },
          ],
        },
        {
          id: "dijkstras-algorithm",
          title: "Weighted graphs and Dijkstra's algorithm",
          objectives: [
            "Explain why BFS does not find the cheapest path in a weighted graph",
            "Trace Dijkstra's algorithm on a small graph",
            "State Dijkstra's requirement of non-negative weights and its running time with a heap",
          ],
          body: `BFS counts edges. Real routes have **weights**: a motorway link might take 40 minutes and a short street 2. The route with the fewest roads is often not the quickest.

## Fewest edges is not cheapest

Here is a small town with five roads. Each road goes both ways, and its weight is the travel time in minutes:

| Road | Minutes |
|---|---|
| home to shop | 4 |
| home to park | 1 |
| park to shop | 2 |
| shop to school | 1 |
| park to school | 6 |

BFS from home finds school two edges away, via the shop (4 + 1 = 5 minutes) or via the park (1 + 6 = 7 minutes). But the quickest route uses *three* roads: home, park, shop, school, taking 1 + 2 + 1 = **4 minutes**. To find it, you need an algorithm that adds up weights.

## Dijkstra's algorithm

**Dijkstra's algorithm** finds the cheapest distance from a start vertex to every reachable vertex, provided no edge has a negative weight. The intuition is a growing frontier of certainty:

1. Give the start a tentative distance of 0. Everything else is unknown, effectively infinite.
2. Of all vertices not yet **settled**, pick the one with the smallest tentative distance and settle it. Its distance is now final.
3. **Relax** its outgoing edges: for each neighbour, if going through this vertex is cheaper than the neighbour's current tentative distance, update it.
4. Repeat until every reachable vertex is settled.

Trace it from home:

| Settle | Its final distance | Updates after relaxing its edges |
|---|---|---|
| home | 0 | park: 1, shop: 4 |
| park | 1 | shop: 1 + 2 = 3, better than 4; school: 1 + 6 = 7 |
| shop | 3 | school: 3 + 1 = 4, better than 7 |
| school | 4 | nothing new |

Why is it safe to treat the smallest tentative distance as final? Any other route to that vertex must leave the settled region through some vertex whose tentative distance is already at least as large. With **non-negative** weights, continuing along that route can only add cost, so it can never come back cheaper.

## Making it fast with a priority queue

Step 2 needs the unsettled vertex with the smallest distance, over and over. Scanning every vertex each time costs O(V) per step, which is O(V²) overall. For sparse graphs, where E is much smaller than V², a **priority queue** does better. On very dense graphs, where E is close to V², the simple O(V²) scan can win. Python's \`heapq\` module provides a **binary heap**: a list arranged so that the smallest item is always at index 0, with \`heappush\` and \`heappop\` each costing O(log n). The lesson [Heaps and priority queues](#/learn/algorithms-data-structures/heaps-and-priority-queues) in Module 5 explains how it works.

\`\`\`python
import heapq

def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]                       # (distance, vertex)
    while heap:
        d, vertex = heapq.heappop(heap)
        if d > dist[vertex]:
            continue                          # a stale entry: a shorter one was found later
        for neighbour, weight in graph.get(vertex, []):
            new_d = d + weight
            if neighbour not in dist or new_d < dist[neighbour]:
                dist[neighbour] = new_d
                heapq.heappush(heap, (new_d, neighbour))
    return dist
\`\`\`

Rather than updating an entry inside the heap, this version pushes a new entry and skips stale ones when they come out. With non-negative weights and a binary heap, Dijkstra's algorithm runs in **O((V + E) log V)**. You can rebuild the routes themselves by also recording, for each vertex, which vertex its best distance came from.

:::warning Misconception: "Dijkstra's algorithm handles any weights"
It requires **non-negative** edge weights. What goes wrong with a negative edge depends on the version you run:

- **Textbook Dijkstra** settles each vertex once and never revisits it. A negative edge found later can offer a cheaper route to a vertex that is already settled, so the answer is wrong. On the graph \`{'A': [('B', 2), ('C', 3)], 'C': [('B', -2)], 'B': [('D', 1)]}\`, a version that keeps a \`settled\` set returns B = 2 and D = 3. The true distances are B = 1 and D = 2.
- **The lazy version above** has no settled set. Whenever a cheaper distance turns up, it pushes the vertex again and processes it again. On the same graph it returns B = 1 and D = 2, the right answers. The price is running time: vertices can be processed many times over, so the O((V + E) log V) bound no longer holds. On one test graph with 161 vertices and 239 edges, it processed vertices 6,481 times. And if the graph has a **negative cycle**, distances keep falling around the cycle and the loop never ends.

Either way, Dijkstra's algorithm is the wrong tool. Graphs with negative weights need a different algorithm, such as Bellman-Ford. Similarly, don't use BFS for weighted routes: it is only correct when every edge has the same weight.
:::

## Where you meet it

Route planners, network routing and game AI all rest on shortest-path ideas. Production systems add refinements. A\* search, for example, adds an estimate of the remaining distance to focus the search towards the goal. But the core is the same: settle the closest vertex, relax its edges, repeat.`,
          keyTerms: [
            { term: "Weighted graph", definition: "A graph whose edges carry numbers such as distance, time or cost." },
            { term: "Dijkstra's algorithm", definition: "Finds cheapest distances from a start vertex in a graph with non-negative weights by repeatedly settling the closest unsettled vertex." },
            { term: "Relaxation", definition: "Updating a vertex's tentative distance when a cheaper route to it is found." },
            { term: "Priority queue", definition: "A structure that always gives back the smallest (highest-priority) item next; heapq provides one in Python." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Cheapest distances with Dijkstra",
            prompt: `Write \`dijkstra(graph, start)\` that returns a dict mapping every vertex reachable from \`start\` to the **lowest total weight** of a path from \`start\`.

- \`graph\` maps each vertex to a list of \`(neighbour, weight)\` pairs. All weights are non-negative. A vertex may be missing from the dict if it has no outgoing edges.
- Leave unreachable vertices out of the result.

The starter is a BFS that counts edges and ignores the weights. Use \`heapq\` as a priority queue of \`(distance, vertex)\` pairs.`,
            starter: `import heapq
from collections import deque


def dijkstra(graph, start):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        vertex = queue.popleft()
        for neighbour, weight in graph.get(vertex, []):
            if neighbour not in dist:
                dist[neighbour] = dist[vertex] + 1
                queue.append(neighbour)
    return dist
`,
            solution: `import heapq
from collections import deque


def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, vertex = heapq.heappop(heap)
        if d > dist[vertex]:
            continue
        for neighbour, weight in graph.get(vertex, []):
            new_d = d + weight
            if neighbour not in dist or new_d < dist[neighbour]:
                dist[neighbour] = new_d
                heapq.heappush(heap, (new_d, neighbour))
    return dist
`,
            tests: [
              { name: "finds a cheaper route with more edges", check: "dijkstra({'A': [('B', 4), ('C', 1)], 'B': [('D', 1)], 'C': [('B', 2), ('D', 5)], 'D': []}, 'A') == {'A': 0, 'C': 1, 'B': 3, 'D': 4}" },
              { name: "a long cheap chain beats a short expensive edge", check: "dijkstra({'A': [('E', 10), ('B', 1)], 'B': [('C', 1)], 'C': [('D', 1)], 'D': [('E', 1)]}, 'A')['E'] == 4" },
              { name: "leaves out unreachable vertices", check: "dijkstra({'A': [('B', 2)], 'B': [], 'Z': [('A', 1)]}, 'A') == {'A': 0, 'B': 2}" },
              { name: "handles vertices missing from the dict", check: "dijkstra({'S': [('T', 7)]}, 'S') == {'S': 0, 'T': 7}" },
              { name: "allows zero-weight edges", check: "dijkstra({'A': [('B', 0)], 'B': [('C', 3)]}, 'A') == {'A': 0, 'B': 0, 'C': 3}" },
              { name: "the town example", check: "dijkstra({'home': [('shop', 4), ('park', 1)], 'park': [('home', 1), ('shop', 2), ('school', 6)], 'shop': [('home', 4), ('park', 2), ('school', 1)], 'school': [('shop', 1), ('park', 6)]}, 'home')['school'] == 4" },
            ],
            hints: [
              "Start with dist = {start: 0} and heap = [(0, start)].",
              "Pop the smallest (d, vertex). If d is larger than dist[vertex], it is a stale entry: skip it.",
              "For each (neighbour, weight), compute d + weight. If it beats the neighbour's current distance (or there isn't one), record it and push it onto the heap.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A delivery app models streets as a graph whose edge weights are travel times in minutes. A developer uses BFS to choose routes, \"because BFS finds shortest paths\".",
              prompt: "What is wrong with this choice?",
              options: [
                "BFS counts streets, not minutes; use Dijkstra's algorithm",
                "Nothing: BFS finds shortest paths in any graph, weighted or not",
                "BFS cannot handle street graphs because they contain cycles",
                "BFS is designed for trees, and a street network is not a tree",
              ],
              answer: 0,
              feedback: [
                "Correct: with unequal weights, the route with the fewest edges can be much slower.",
                "BFS's guarantee only holds when every edge has the same weight.",
                "BFS handles cycles with a visited set.",
                "BFS works on any graph with a visited set; it just ignores weights.",
              ],
              explain: "BFS finds fewest-edge paths. Weighted shortest paths with non-negative weights need Dijkstra's algorithm.",
            },
            {
              type: "single",
              prompt: "Textbook Dijkstra settles each vertex once and never revisits it. Why does that version need non-negative edge weights?",
              options: [
                "A negative edge found later could beat a settled distance",
                "heapq raises an error when a distance becomes negative",
                "Negative weights turn the graph into a directed graph",
                "Negative weights would make it run in exponential time",
              ],
              answer: 0,
              feedback: [
                "Correct: settling assumes that extending a path can never make it cheaper, and a negative edge breaks that.",
                "heapq handles negative numbers fine; the problem is the algorithm's logic.",
                "Direction and weight sign are independent properties.",
                "For the textbook version the problem is wrong answers, because it never revisits a settled vertex. Extra work is the lazy version's cost instead.",
              ],
              explain: "Settling is only safe if no later route can come back cheaper. The lazy version in this lesson avoids wrong answers by processing vertices again, but loses its running-time guarantee.",
            },
            {
              type: "scenario",
              scenario: "You run this lesson's lazy `dijkstra`, which has no settled set, on a graph with one negative edge and no negative cycle.",
              prompt: "What should you expect?",
              options: [
                "Correct distances, but possibly much more work",
                "Wrong distances, because settled vertices are not revisited",
                "A crash, because heapq refuses negative priorities",
                "Correct distances in the usual O((V + E) log V) time",
              ],
              answer: 0,
              feedback: [
                "Correct: it pushes and processes a vertex again whenever a cheaper distance appears, so answers stay right but vertices can be processed many times.",
                "That describes textbook Dijkstra with a settled set. The lazy version has no settled set and revisits vertices when a cheaper distance appears.",
                "heapq compares tuples of any numbers, negative ones included, so nothing crashes.",
                "The O((V + E) log V) bound assumes each vertex is processed once, which negative edges no longer guarantee.",
              ],
              explain: "Without a settled set, a cheaper distance always gets processed, so negative edges cost time rather than correctness. A negative cycle would make the loop run forever.",
            },
          ],
          takeaways: [
            "In weighted graphs, the path with the fewest edges is not necessarily the cheapest.",
            "Dijkstra's algorithm repeatedly settles the closest unsettled vertex and relaxes its edges.",
            "It requires non-negative weights; with a binary heap it runs in O((V + E) log V).",
          ],
          resources: [
            { title: "heapq: heap queue algorithm (Python docs)", url: "https://docs.python.org/3/library/heapq.html", note: "Binary heap operations used as a priority queue" },
            { title: "Dijkstra's algorithm (Wikipedia)", url: "https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm", note: "History, proof sketch and variants" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "What is the time complexity of BFS on a graph stored as an adjacency list?",
            options: ["O(V + E)", "O(V²)", "O(E log V)", "O(V x E)"],
            answer: 0,
            feedback: [
              "Correct: each vertex is enqueued once and each edge examined a constant number of times.",
              "That is the cost with an adjacency matrix, where finding neighbours scans a whole row.",
              "That resembles Dijkstra's algorithm with a heap, not BFS.",
              "BFS never pairs every vertex with every edge.",
            ],
            explain: "With an adjacency list, BFS does constant work per vertex and per edge: O(V + E).",
          },
          {
            type: "scenario",
            scenario: "A social app wants to show \"people you may know\": everyone exactly two friendship links away from the user, but not already a friend.",
            prompt: "Which approach fits best?",
            options: [
              "BFS from the user, collecting vertices at distance 2",
              "DFS from the user, collecting vertices at recursion depth 2",
              "Dijkstra's algorithm with all weights set to 0",
              "Sort all users by name and take the first few",
            ],
            answer: 0,
            feedback: [
              "Correct: BFS assigns true shortest distances, so distance 2 means friends of friends who aren't friends.",
              "DFS depth reflects the path it happened to follow, not the shortest distance, so it can misclassify people.",
              "With zero weights every distance would be 0, which is meaningless here.",
              "Sorting by name ignores the friendship graph.",
            ],
            explain: "Distance-in-edges questions in unweighted graphs are what BFS answers.",
          },
          {
            type: "multi",
            prompt: "Which statements about graph representations are true? Select all that apply.",
            options: [
              "An adjacency matrix needs O(V²) space",
              "An adjacency list needs O(V²) space, like a matrix",
              "Listing a vertex's neighbours is O(V) with a matrix",
              "An adjacency matrix is always the better choice for large social networks",
            ],
            answers: [0, 2],
            feedback: [
              "True: one cell for every ordered pair of vertices.",
              "False: an adjacency list stores one entry per vertex and per edge end, so it needs O(V + E).",
              "True: you must scan the vertex's whole row.",
              "False: social networks are sparse, so the matrix would be mostly empty cells.",
            ],
            explain: "Matrices suit small or dense graphs; adjacency lists suit large sparse ones.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the line so that the BFS takes the oldest discovered vertex from the deque.",
            code: `while queue:
    vertex = queue.____()`,
            accept: ["popleft"],
            explain: "BFS needs first-in, first-out order, so it removes from the left of the deque.",
          },
          {
            type: "order",
            prompt: "Put the steps of one round of Dijkstra's algorithm in order.",
            items: [
              "Take the unsettled vertex with the smallest tentative distance",
              "Mark its distance as final",
              "For each neighbour, compute the distance through this vertex",
              "If that distance is smaller than the neighbour's current one, update it",
            ],
            explain: "Dijkstra's algorithm settles the closest vertex, then relaxes its outgoing edges.",
          },
          {
            type: "fill",
            prompt: "Textbook Dijkstra's algorithm, which settles each vertex once, is guaranteed to give correct results only when every edge weight is ____.",
            accept: ["non-negative", "nonnegative", "non negative", "zero or positive", "positive or zero", ">= 0", ">=0", "≥ 0", "≥0", "zero or greater", "not negative"],
            explain: "With negative weights, textbook Dijkstra can finalise a distance too early, and the lazy version loses its running-time guarantee.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Duplicate detective: three algorithms, measured and explained",
    brief: `A support team exports a list of customer email addresses every day from several sign-up forms. Some customers sign up more than once, and the team wants a report of every address that appears more than once, with how many times it appears. Today the export has a few thousand rows; next year it may have hundreds of thousands.

Your job is to solve the problem **three ways**, prove they are all correct, measure them, and explain the results with complexity analysis, as you would before recommending one approach to a team.

Write a single Python file, or a small package, containing:

- \`find_duplicates_naive(values)\`: a deliberately simple approach that does **not** use a dict, set or sorting. For each value, check whether it appeared earlier, and if not, count its occurrences in the whole list. This approach is O(n²).
- \`find_duplicates_fast(values)\`: a single-pass approach that counts occurrences with a dict, which is O(n) on average.
- \`find_duplicates_sorted(values)\`: sorts a copy of the data with each value's position, then counts runs of equal neighbours without a dict or set, which is O(n log n).
- \`top_duplicates(values, k)\`: a short report of the k most frequent duplicates, for the team's daily summary. Get the duplicates from \`find_duplicates_fast\`, then use a **heap** from the \`heapq\` module to pick the top k without sorting them all.

The three \`find_\` functions return a list of \`(value, count)\` tuples for values that appear **at least twice**, ordered by where each value **first appears** in the input. Matching is exact, so \`"A@x.com"\` and \`"a@x.com"\` are different values unless you add normalisation as a stretch goal. \`top_duplicates\` returns the same kind of tuples, highest count first, with ties in order of first appearance.

Then write a benchmark that times the three \`find_\` functions on generated data of increasing size, and a short report (Markdown or comments are fine) that presents the measurements and explains them using Big-O. You can build on [Python for Beginners](#/course/python-for-beginners) for the basics, and on the hash tables and efficiency lessons in this course for the analysis. The lesson [Measuring running time fairly](#/learn/algorithms-data-structures/measuring-fairly) in Module 1 shows the benchmark method this project asks for: \`time.perf_counter\`, a fixed random seed, the minimum of repeated runs, doubling ratios and \`assert\`-based tests.`,
    requirements: [
      "find_duplicates_naive uses only lists and loops (no dict, set, Counter or sorting) and returns the correct (value, count) list",
      "find_duplicates_fast makes a single pass with a dict and returns exactly the same result as the naive version for every input",
      "find_duplicates_sorted uses sorting and a scan of neighbouring items (no dict, set or Counter) and returns exactly the same result as the naive version",
      "top_duplicates(values, k) uses heapq to return the k most frequent duplicates, highest count first and ties in order of first appearance, without sorting the full list of duplicates",
      "All functions leave the input list unchanged and handle empty input, input with no duplicates and input where every value is identical",
      "Results are ordered by each value's first appearance in the input",
      "A test function checks at least six hand-written cases plus at least five randomly generated lists, asserting all three find_ functions agree, plus at least two cases for top_duplicates, one of them with a tie",
      "A benchmark times all three find_ functions with time.perf_counter on at least four sizes that double each time (for example 1,000 to 8,000), using a fixed random seed and the minimum of at least three runs per size, with the two faster versions also timed on larger sizes (for example 100,000 to 800,000)",
      "A written analysis states the time and space complexity of each function, presents the measurements in a table, and explains the ratio between successive sizes",
    ],
    milestones: [
      {
        id: "naive-version",
        title: "Write the naive version",
        description: "Implement find_duplicates_naive with nested loops only. Before coding, write down how many comparisons it makes in the worst case, as a formula in n.",
        checks: [
          "Returns [('a@x.com', 3), ('b@x.com', 2)] for ['a@x.com', 'b@x.com', 'a@x.com', 'c@x.com', 'b@x.com', 'a@x.com']",
          "Returns [] for an empty list and for a list with no repeated values",
          "Contains no dict, set, Counter, sort() or sorted()",
          "Your comment states its worst-case time as O(n²) and its extra space",
        ],
      },
      {
        id: "fast-version",
        title: "Write the hash-table and sorting versions, and the top-k report",
        description: "Implement find_duplicates_fast with one pass that counts occurrences in a dict, then builds the result in first-appearance order. Explain why a dict preserves that order. Then write find_duplicates_sorted: sort (value, position) pairs, count each run of equal values, and put the results back in order of first position. Finally, write top_duplicates with heapq, starting from the output of the fast version.",
        checks: [
          "Returns the same output as the naive version on every example from milestone 1",
          "Makes a single pass over the input to count (plus one pass over the dict)",
          "Your comment states its time as O(n) on average and its extra space as O(n)",
          "find_duplicates_sorted matches the naive version without a dict or set, and your comment states its time as O(n log n) and its extra space",
          "top_duplicates uses heapq, and your comment states the time to pick the top k from d duplicates, after the O(n) average count: O(d log k) with nlargest or a heap of k items, or O(d + k log d) if you heapify all d and pop k",
        ],
      },
      {
        id: "agreement-tests",
        title: "Prove the versions agree",
        description: "Write test_find_duplicates() that runs hand-written edge cases and randomly generated lists through all three functions and asserts the results match and the input is unchanged.",
        checks: [
          "At least six hand-written cases, including empty input, no duplicates, all identical and case-differing values",
          "At least five random lists, generated with a fixed seed, mixing repeated and unique values",
          "Each test asserts that the input list is unchanged after every call",
          "At least two cases for top_duplicates, one of them with a tie",
          "Running the file reports that all tests pass",
        ],
      },
      {
        id: "benchmark",
        title: "Benchmark fairly",
        description: "Generate input of sizes 1,000, 2,000, 4,000 and 8,000 with a fixed seed and roughly 10% duplicates. Time each function at least three times per size with time.perf_counter and keep the minimum. The dict version finishes in under a millisecond at these sizes, so also time it and the sorting version on 100,000 to 800,000 rows, without the naive version.",
        checks: [
          "All find_ functions run at a given size are timed on identical input",
          "The benchmark prints tables of size, time for each version and the ratio to the previous size",
          "The naive version's time grows by roughly 4 times per doubling and the fast version's by roughly 2 times (small variations are expected), with the sorting version a little over 2 times on the larger sizes",
        ],
      },
      {
        id: "analysis",
        title: "Explain and recommend",
        description: "Write a short report that connects your measurements to the complexity of each approach and recommends one for the team, including when either of the other two might still be acceptable.",
        checks: [
          "States time and extra-space complexity for all four functions, with a one-sentence reason for each",
          "Explains the measured doubling ratios using O(n²), O(n log n) and O(n)",
          "Estimates how long the naive version would take on 200,000 rows, based on your measurements",
          "Mentions at least one limitation of your benchmark, such as machine noise or the duplicate ratio",
        ],
      },
    ],
    testCases: [
      {
        name: "Typical duplicates",
        steps: "Call all three functions with ['a@x.com', 'b@x.com', 'a@x.com', 'c@x.com', 'b@x.com', 'a@x.com'].",
        expected: "All return [('a@x.com', 3), ('b@x.com', 2)]: a@x.com first because it appears first, and c@x.com excluded because it appears once.",
      },
      {
        name: "No duplicates and empty input",
        steps: "Call all three functions with ['x', 'y', 'z'], then with [].",
        expected: "All return [] in both cases, without errors.",
      },
      {
        name: "All identical",
        steps: "Call all three functions with ['z'] * 5.",
        expected: "All return [('z', 5)].",
      },
      {
        name: "Exact matching",
        steps: "Call all three functions with ['A@x.com', 'a@x.com'].",
        expected: "All return [], because matching is exact (unless you have implemented the normalisation stretch goal and documented it).",
      },
      {
        name: "Top k with a tie",
        steps: "Call top_duplicates(['b', 'a', 'c', 'b', 'a', 'c', 'd', 'd', 'd', 'e'], 2), then the same list with k = 9.",
        expected: "The first call returns [('d', 3), ('b', 2)]: b, a and c tie on 2, and b appears first. The second returns all four duplicates, [('d', 3), ('b', 2), ('a', 2), ('c', 2)], without an error. If the tied values come out in alphabetical or reverse alphabetical order, your heap is comparing the values instead of their positions.",
      },
      {
        name: "Input is not modified",
        steps: "Store data = ['b', 'a', 'b'] and a copy of it. Call all three functions with data, then compare data with the copy.",
        expected: "data is unchanged: ['b', 'a', 'b'].",
      },
      {
        name: "Growth under doubling",
        steps: "Run the benchmark for sizes 1,000, 2,000, 4,000 and 8,000, then the two faster versions for 100,000 to 800,000.",
        expected: "The naive version's time multiplies by roughly 4 per doubling, with the fast version far quicker at 8,000. On the larger sizes the fast version grows by roughly 2 per doubling and the sorting version by a little more.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness and testing",
        levels: {
          excellent: "All four functions pass every test case, the agreement tests cover edge cases and random input, and the input is verified unchanged.",
          proficient: "All functions are correct on the hand-written cases; random testing or input-mutation checks are limited.",
          developing: "A function is missing or gives wrong results on some cases, or the versions are not compared systematically.",
        },
      },
      {
        criterion: "Complexity analysis",
        levels: {
          excellent: "Time and space are stated correctly for all three versions and the heap report, with clear reasoning that points to the specific loops, dict operations and heap size, including average versus worst case for the dict.",
          proficient: "Correct Big-O classes are stated with brief reasoning; minor gaps such as omitting space or the average-case qualifier.",
          developing: "Complexity is missing, incorrect, or asserted without reasoning.",
        },
      },
      {
        criterion: "Benchmark method",
        levels: {
          excellent: "Fixed seed, identical inputs, repeated runs with the minimum taken, doubling sizes, and a ratio column; results are interpreted with their limitations.",
          proficient: "A sound benchmark on several sizes, but missing one element such as repetition or a fixed seed.",
          developing: "Single runs, different inputs for each function, or sizes too small to show a trend.",
        },
      },
      {
        criterion: "Communication and code quality",
        levels: {
          excellent: "Clear names, short docstrings, and a concise report whose recommendation follows from the evidence.",
          proficient: "Readable code and a report that states a recommendation, with some explanations left implicit.",
          developing: "Hard-to-follow code or a report that does not connect measurements to a recommendation.",
        },
      },
    ],
    estimatedMinutes: 270,
    stretch: [
      "Normalise addresses before comparing (trim whitespace, compare case-insensitively) and test the new behaviour",
      "Measure peak memory for each approach with the tracemalloc module and add it to your report",
      "Generalise the fast version into a word-frequency index that maps each word in a text to the line numbers where it appears",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "A function has a loop over n items, and inside it a second loop over the same n items doing O(1) work. What is its time complexity?",
        options: ["O(n²)", "O(n)", "O(2n)", "O(n log n)"],
        answer: 0,
        feedback: [
          "Correct: nested loops multiply, n x n.",
          "That would need the inner work to be O(1) in total, not a full loop.",
          "Sequential loops add to 2n, which is O(n). These loops are nested, so they multiply.",
          "Nothing halves here; a full inner loop gives n, not log n.",
        ],
        explain: "Nested loops over the same input multiply their costs: O(n) x O(n) = O(n²).",
      },
      {
        type: "scenario",
        scenario: "You must check a list of 500,000 transaction IDs for repeats. Approach A compares every pair and uses no extra memory. Approach B records seen IDs in a set.",
        prompt: "Which statement best compares them?",
        options: [
          "B is usually better: O(n) average time for O(n) extra memory",
          "Both are O(n), so choose A to save memory",
          "B is O(n²) because sets have to be searched",
          "A is faster, because it avoids the cost of allocating a large set",
        ],
        answer: 0,
        feedback: [
          "Correct: A is O(n²) time with O(1) extra space; B spends O(n) memory to avoid about 125 billion comparisons.",
          "A compares all pairs, which is O(n²), not O(n).",
          "Set membership is average O(1); no search through the set is needed.",
          "Saving memory doesn't make A faster; its comparisons grow quadratically.",
        ],
        explain: "Trading O(n) memory for a drop from O(n²) to O(n) time is usually an excellent bargain.",
      },
      {
        type: "multi",
        prompt: "Which operations on a Python list of n items are O(n)? Select all that apply.",
        options: ["items.insert(0, x)", "items.pop(0)", "x in items", "items.append(x)"],
        answers: [0, 1, 2],
        feedback: [
          "Yes: every item shifts right.",
          "Yes: every remaining item shifts left.",
          "Yes: membership scans the list.",
          "No: append is amortised O(1).",
        ],
        explain: "Changes at the front shift every item, and membership scans. Appending at the end is amortised O(1).",
      },
      {
        type: "fill",
        prompt: "A stack removes items in last in, first out order, which is abbreviated ____.",
        accept: ["LIFO", "lifo"],
        explain: "Last in, first out (LIFO) is the stack rule; queues are first in, first out (FIFO).",
      },
      {
        type: "single",
        prompt: "How should you describe the cost of looking up a key in a Python dict?",
        options: [
          "O(1) on average, O(n) in the worst case",
          "Always exactly O(1)",
          "O(log n), because dicts are sorted trees",
          "O(n), because every key is checked",
        ],
        answer: 0,
        feedback: [
          "Correct: hashing goes straight to one bucket, unless many keys collide there.",
          "Collisions can make individual lookups slower; O(1) is the average.",
          "Python dicts are hash tables, not trees.",
          "Only the keys in one bucket are compared, which is a handful on average.",
        ],
        explain: "Hash tables give average O(1) lookups; heavy collisions degrade them to O(n).",
      },
      {
        type: "debug",
        language: "python",
        prompt: "This binary search sometimes misses a target that is present, for example the last item. Click the faulty line.",
        code: `def binary_search(items, target):
    lo, hi = 0, len(items) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
        answerLine: 3,
        fix: "    while lo <= hi:",
        explain: "With an inclusive range, lo == hi still leaves one candidate. The loop must run while lo <= hi.",
      },
      {
        type: "scenario",
        scenario: "A spreadsheet export is already sorted by surname. You need it sorted by city, with people in the same city still in surname order.",
        prompt: "What is the simplest correct approach in Python?",
        options: [
          "Call sorted(rows, key=lambda r: r['city']) once",
          "Sort by city using a quicksort you write yourself, keyed on city",
          "Sort by city, then sort by surname again to restore the ties",
          "Use a set to group rows by city",
        ],
        answer: 0,
        feedback: [
          "Correct: Python's sort is stable, so rows with equal cities keep their existing surname order.",
          "Typical quicksorts are unstable and could scramble surnames within a city.",
          "The second sort would undo the city order and leave the rows sorted by surname.",
          "Sets are unordered and can't hold dict rows, which are unhashable.",
        ],
        explain: "Stable sorting lets you rely on existing order as the tie-breaker.",
      },
      {
        type: "single",
        prompt: "Which sorting algorithm runs in O(n log n) time in every case?",
        options: ["Merge sort", "Quicksort", "Insertion sort", "Bubble sort"],
        answer: 0,
        feedback: [
          "Correct: its even splits give log n levels of O(n) merging whatever the input.",
          "Quicksort's worst case is O(n²) when pivots split badly.",
          "Insertion sort is O(n²) in the worst case.",
          "Bubble sort is O(n²) in the worst case.",
        ],
        explain: "Merge sort's split doesn't depend on the data, so every case costs O(n log n).",
      },
      {
        type: "code",
        language: "python",
        prompt: "Complete the decorator name so that results of this pure recursive function are cached automatically.",
        code: `from functools import cache

@____
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)`,
        accept: ["cache", "functools.cache"],
        explain: "functools.cache stores each result keyed by the arguments, turning the exponential recursion into O(n) calls.",
      },
      {
        type: "single",
        prompt: "Keys arrive in ascending order and are inserted into a plain binary search tree. What is the cost of searching the tree afterwards?",
        options: [
          "O(n), because the tree becomes a chain",
          "O(log n), because BSTs are always balanced",
          "O(1), because the keys were sorted",
          "O(n log n), because it must be re-sorted first",
        ],
        answer: 0,
        feedback: [
          "Correct: each key attaches to the right of the last one, so the height is n.",
          "Plain BSTs do not rebalance themselves; their shape depends on insertion order.",
          "Sorted input doesn't give direct access to keys in a tree.",
          "A BST search follows one path; no sorting is involved.",
        ],
        explain: "BST operations cost O(height), and sorted insertion produces the maximum height, n.",
      },
      {
        type: "multi",
        prompt: "Which statements about BFS and DFS are true? Select all that apply.",
        options: [
          "BFS uses a queue and finds fewest-edge paths in unweighted graphs",
          "Only DFS needs a visited set; BFS handles cycles by itself",
          "Both run in O(V + E) on an adjacency list",
          "DFS always finds the shortest path because it explores deeply",
        ],
        answers: [0, 2],
        feedback: [
          "True: BFS explores in order of distance.",
          "False: without a visited set, BFS keeps re-enqueueing vertices around a cycle.",
          "True: each vertex and edge is handled a constant number of times.",
          "False: DFS returns whichever path it tries first, which may be long.",
        ],
        explain: "BFS gives shortest paths in unweighted graphs. DFS is for reachability, components, cycles and ordering.",
      },
      {
        type: "scenario",
        scenario: "A cycling app stores paths as edges weighted by kilometres. It needs the shortest total distance from the user's location to every café in town.",
        prompt: "Which algorithm should it use?",
        options: [
          "Dijkstra's algorithm, since distances are non-negative",
          "Breadth-first search",
          "Binary search on the list of cafés",
          "Depth-first search",
        ],
        answer: 0,
        feedback: [
          "Correct: Dijkstra's algorithm finds cheapest distances from one start to all vertices when weights are non-negative.",
          "BFS counts edges, not kilometres.",
          "Binary search finds items in sorted data; it knows nothing about routes.",
          "DFS finds some path, not the shortest one.",
        ],
        explain: "Weighted shortest paths with non-negative weights are exactly what Dijkstra's algorithm solves.",
      },
      {
        type: "order",
        prompt: "Order these from fewest to most comparisons when searching for a value known to be the last item of a sorted list of 1,000,000 items.",
        items: [
          "Binary search",
          "Linear search from the start",
          "Comparing every pair of items",
        ],
        explain: "Binary search needs about 20 comparisons (O(log n)), linear search 1,000,000 (O(n)), and comparing every pair about 500 billion (O(n²)). The gaps become enormous at a million items.",
      },
      {
        type: "short",
        prompt: "A teammate says: \"Our recursive function is slow, so let's add @cache to it.\" In two or three sentences, explain when this will help and when it won't.",
        modelAnswer:
          "Caching helps when the function is pure and is called repeatedly with the same hashable arguments, so-called overlapping subproblems, as in naive Fibonacci or grid path counting; then each distinct subproblem is computed once. It won't help if the recursive calls never repeat arguments, as in merge sort, where it only wastes memory, and it gives wrong answers if the function depends on anything other than its arguments.",
        keyPoints: [
          "Helps only with repeated calls on the same arguments (overlapping subproblems)",
          "The function must be pure and its arguments hashable",
          "No benefit, only memory cost, when subproblems don't repeat",
        ],
      },
    ],
  },
};
