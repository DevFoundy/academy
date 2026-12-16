A long query with three levels of nested subqueries is hard to read and harder to debug. **Common table expressions** (CTEs), written with `WITH`, let you name each step and read the query top to bottom. A **recursive** CTE goes further: it can walk hierarchies such as category trees, org charts and threaded comments, which plain joins cannot do without knowing the depth in advance.

## CTEs as named steps

Here is a monthly revenue report for a booking system, written as a pipeline:

```sql
CREATE TABLE appointments (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  clinic      text NOT NULL,
  starts_at   timestamptz NOT NULL,
  price       numeric(8,2) NOT NULL,
  status      text NOT NULL CHECK (status IN ('booked', 'completed', 'cancelled'))
);
INSERT INTO appointments (clinic, starts_at, price, status) VALUES
 ('North', '2026-10-03 09:00+00', 60, 'completed'),
 ('North', '2026-10-17 10:00+00', 60, 'cancelled'),
 ('North', '2026-11-05 09:00+00', 80, 'completed'),
 ('South', '2026-10-09 14:00+00', 45, 'completed'),
 ('South', '2026-11-12 15:00+00', 45, 'completed'),
 ('South', '2026-11-20 16:00+00', 90, 'completed');

WITH completed AS (
  SELECT clinic, date_trunc('month', starts_at) AS month, price
  FROM appointments
  WHERE status = 'completed'
),
monthly AS (
  SELECT clinic, month, sum(price) AS revenue, count(*) AS visits
  FROM completed
  GROUP BY clinic, month
)
SELECT clinic, to_char(month, 'YYYY-MM') AS month, revenue, visits
FROM monthly
ORDER BY clinic, month;
```

Each CTE is a temporary named result that later steps can reference. When something looks wrong, you can debug one step at a time by selecting from it directly.

## Are CTEs an optimisation fence?

Older advice says "CTEs are always materialised, so they block optimisation". That was true before PostgreSQL 12 and is outdated now. Today, a non-recursive CTE without side effects that is referenced **once** is inlined into the main query, so the planner can push filters into it. A CTE referenced more than once is computed once and reused. You can override either default:

```sql
WITH recent AS MATERIALIZED (
  SELECT * FROM appointments WHERE starts_at >= '2026-11-01'
)
SELECT count(*) FROM recent WHERE clinic = 'South';
```

Use `MATERIALIZED` when computing an expensive step once and reusing it is cheaper, and `NOT MATERIALIZED` to force inlining of a CTE referenced several times. Always confirm with `EXPLAIN` (Module 4) rather than guessing.

## Recursive CTEs

A recursive CTE has two parts joined by `UNION ALL`: an **anchor** query that produces the starting rows, and a **recursive** query that references the CTE itself to produce the next level. PostgreSQL repeats the recursive part, feeding it only the rows produced by the previous round, until a round produces no rows.

```sql
CREATE TABLE categories (
  id        int PRIMARY KEY,
  parent_id int REFERENCES categories(id),
  name      text NOT NULL
);
INSERT INTO categories VALUES
 (1, NULL, 'Therapies'), (2, 1, 'Physiotherapy'), (3, 2, 'Sports injuries'),
 (4, 2, 'Back pain'), (5, 1, 'Massage'), (6, NULL, 'Consultations');

WITH RECURSIVE tree AS (
  SELECT id, name, 1 AS depth, name AS path        -- anchor: the root we start from
  FROM categories WHERE id = 1
  UNION ALL
  SELECT c.id, c.name, t.depth + 1, t.path || ' > ' || c.name   -- recursive step
  FROM categories c
  JOIN tree t ON c.parent_id = t.id
)
SELECT id, depth, path FROM tree ORDER BY path;
```

The result lists `Therapies`, then `Therapies > Massage`, `Therapies > Physiotherapy`, and the two physiotherapy subcategories at depth 3. Building `path` as you go is a common trick for both display and sorting.

## Guarding against cycles

If bad data makes a category its own ancestor, the recursion never ends. Two defences:

- Add a depth limit in the recursive part: `WHERE t.depth < 20`.
- Track visited ids and stop when you revisit one. PostgreSQL has a `CYCLE` clause for this; a portable version keeps an array or delimited path of visited ids and checks it.

```sql
WITH RECURSIVE tree AS (
  SELECT id, parent_id, ARRAY[id] AS seen FROM categories WHERE id = 1
  UNION ALL
  SELECT c.id, c.parent_id, t.seen || c.id
  FROM categories c JOIN tree t ON c.parent_id = t.id
  WHERE c.id <> ALL (t.seen) AND cardinality(t.seen) < 20
)
SELECT count(*) AS nodes FROM tree;   -- 5
```

## A misconception about UNION versus UNION ALL

With `UNION` (no ALL), each round discards rows identical to rows already produced. That can stop some cycles, but it costs a comparison against all previous rows and hides data problems. Prefer `UNION ALL` plus an explicit guard, so that a cycle in your data shows up as a depth-limit hit you can investigate.

:::note Portability
CTEs and recursive CTEs are standard SQL and run on SQLite too, which is why this lesson's exercise is runnable in the browser. Arrays, `cardinality` and the `CYCLE` clause are PostgreSQL features; the exercise uses a portable depth column instead.
:::
