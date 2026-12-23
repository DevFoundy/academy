# Core Computer Science expansion — completion report

Branch `courses/core-computer-science-expansion`, from `origin/main` 79f17d5. Rules: [core-computer-science-brief.md](core-computer-science-brief.md). Checker: [check-core-cs-course.mjs](check-core-cs-course.mjs). Regression test: `tests/core-cs.test.mjs`.

**Status: all four courses are `status: "draft"`.** The catalogue lists them as "In development" and the app refuses their lesson routes. Nothing is merged or deployed. Each course already passes the full publication bar (zero schema errors and warnings with `status` forced to `published`), so publishing is a one-field change after human review.

## Educational scope

| Course (id) | Level | Lessons (per module) | Prose words | Capstone |
|---|---|---|---|---|
| Operating Systems Fundamentals (`operating-systems-fundamentals`) | intermediate | 20 (4/4/4/4/4) | 14,211 | OS simulator lab: schedulers and page replacement |
| Computer Networking (`computer-networks`) | intermediate | 20 (4/4/4/4/4) | 13,652 | Network diagnostics toolkit and fault report |
| Compiler and Interpreter Fundamentals (`compilers-interpreters`) | intermediate | 20 (4/4/4/4/4) | 14,698 | Build a complete small language (Kite) |
| Advanced Data Structures and Algorithms (`advanced-algorithms-data-structures`) | advanced | 21 (4/4/4/4/5) | 15,970 | Algorithm engineering portfolio: a depot logistics planner |
| **Total** | | **81** | **58,531** | |

Modules:
- **OS:** kernel/user mode, system calls and processes · CPU scheduling (FCFS/SJF/SRTF/RR/MLFQ, CFS/EEVDF) · concurrency (races, locks, semaphores, condition variables, deadlock, banker's algorithm) · memory (segmentation, paging, multi-level tables, TLB/EAT, replacement and Belady) · storage, file systems, journaling, protection, VMs and containers.
- **Networking:** delays, layering, error detection, Ethernet/ARP · IPv4/CIDR, longest-prefix match, link-state vs distance-vector routing, NAT/ICMP/IPv6 · UDP, reliable delivery, TCP, congestion control · DNS, HTTP/1.1–3, sockets, caching/CDNs · TLS, attacks and defences, firewalls/VPNs, troubleshooting.
- **Compilers:** pipeline, regular languages, finite automata, lexing · grammars, ambiguity, recursive descent, Pratt/shift-reduce · ASTs, scope, type checking, tree-walking interpreter · IR/SSA, bytecode VM, stack frames, register allocation · optimisation, liveness, garbage collection, JIT.
- **Advanced DSA:** recurrences/master theorem, amortised and randomised analysis, lower bounds · heaps, AVL/red-black, B-trees, union–find · tries, segment and Fenwick trees, KMP/Rabin–Karp · greedy proofs, DP (LCS, edit distance, knapsack), divide and conquer · topological sort/SCC, MST, Bellman–Ford/Floyd–Warshall, max flow, NP-completeness.

Every lesson has objectives, key terms, a `text` diagram, a `## Worked example`, cost and trade-off discussion, a named real-world system, an exercise, knowledge checks and takeaways.

## Duplicate subjects replaced

- `computer-networks` draft outline → removed. The full course uses the same id, so roster and pathway links still work.
- `cs-fundamentals` draft outline → its "Operating systems" and "Compilers and interpreters" units removed, its summary and project narrowed to representation, logic, memory and the CPU.
- `algorithms-data-structures` (published, intermediate) is **unchanged**. Changing a published course would break saved progress and certificates. The advanced course lists it as its prerequisite and repeats none of its lesson topics; a test enforces this.
- All four ids added to `content/roster.js` and the `cs-foundations` pathway.

## Assessments

| Course | Checks | Module assessments | Final | single | scenario | multi | fill | code | debug | order | short |
|---|---|---|---|---|---|---|---|---|---|---|---|
| OS | 40 | 30 (5 × 6) | 14 | 32 | 19 | 5 | 13 | 4 | 4 | 5 | 2 |
| Networking | 40 | 30 | 14 | 23 | 22 | 11 | 15 | 4 | 4 | 4 | 1 |
| Compilers | 40 | 30 | 14 | 37 | 18 | 5 | 7 | 6 | 6 | 4 | 1 |
| Advanced DSA | 42 | 30 | 14 | 31 | 20 | 9 | 14 | 3 | 3 | 5 | 1 |

That is 338 questions in total, with a pass mark of 0.7 throughout. Exercises: 81 in total, 59 of them runnable code (Python and JavaScript), plus predict, order, match and classify.

### Assessment accuracy

- **Executed answers:**
  - Every code exercise solution passes its own tests, and no starter passes them (`validate-content.mjs`).
  - All 100 lesson-body programs run.
  - 105 shown outputs and predict answers equal the real program output (checker).
  - Capstone test-case expectations come from a reference implementation that each writer ran.
- **Independent key review:** a separate reviewer, who did not write the courses, read every key, explain and feedback string in all 360 items. That is the 338 questions plus the 22 predict, order, match and classify exercises. The reviewer recomputed the numeric answers in Python.
  - No key was wrong.
  - It fixed 20 defects: answers that depended on unstated assumptions (page-table depth, round-robin tie rule, DNS latency, straight-line vs looping code), order exercises whose steps could be swapped, a wrong accepted form (`5.25` for 5.2428) and missing accepted forms.
  - `short` key points were read, not tested.
  - **Three items left unchanged** for a human to judge:
    - Compilers M5 assessment 5: the keyed fix drops a guard, but it matches the lesson's own mark loop.
    - Networking M1 assessment 6: two ARP steps could arguably swap.
    - Advanced DSA M4 assessment 2: the explanation shows one valid Huffman tree, though the 23-bit total holds for every tie-break.
- **Cue checks (enforced):**
  - The correct answer's length rank is spread 10–40% per rank, and no assessment can be passed by always picking one length rank.
  - The correct answer is the longest option in 15/51, 15/45, 19/55 and 18/51 choice questions (all ≤ 40%).
  - At most 40% of multi-selects have exactly one wrong option.
  - Per-option feedback exists everywhere and never names an option by letter or position.
  - The unmerged `fix/audit-remediation` assessment lint reports no failing check for any of the four courses.

## Validation results

| Check | Result |
|---|---|
| `node scripts/build-catalog.mjs --check` | ✓ catalogue up to date |
| `node scripts/validate-content.mjs` | ✓ all 58 course files valid |
| `node --test "tests/*.test.mjs"` | ✓ 114/114 (106 before, plus 8 in `tests/core-cs.test.mjs`) |
| `check-core-cs-course.mjs` × 4 | ✓ zero errors |
| Headless Playwright smoke test (local server, Firebase stubbed) | ✓ four "In development" course pages; lesson route returns "Not available"; track filter lists all four; `algorithms-data-structures` still published; no console errors |

All of the above ran under Python 3.12 (CI's version). Code exercises run in Pyodide in the browser; that runtime was not exercised, because draft lessons are not served.

## Not done / for human review

- **No DFA catalogue codes.** The School C codes are not in the repo, so none were invented.
- **AI review only.** The content and the key review were written by AI agents. A subject-matter expert should read each course before it is published.
- **Lesson-page rendering.** It was not checked in the browser, because the app refuses draft lessons. The bodies use only the documented markdown subset.
