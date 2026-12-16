`GROUP BY` answers "what is the total per clinic?" by collapsing each group into one row. Very often you want the total *and* the individual rows: each appointment next to its clinic's average, a running total of revenue, the top three services per clinic. **Window functions** compute values across a set of related rows while keeping every row in the output.

## The OVER clause

A window function is any aggregate or ranking function followed by `OVER (...)`. Inside the parentheses:

- `PARTITION BY` splits rows into groups, like GROUP BY, but without collapsing them.
- `ORDER BY` orders rows within each partition, which ranking and running totals need.
- A **frame** clause (`ROWS BETWEEN ...`) chooses exactly which rows around the current one are included.

```sql
CREATE TABLE visits (
  clinic  text NOT NULL,
  day     date NOT NULL,
  revenue numeric(8,2) NOT NULL
);
INSERT INTO visits VALUES
 ('North', '2026-11-01', 120), ('North', '2026-11-02', 80), ('North', '2026-11-03', 150),
 ('North', '2026-11-04', 80),  ('South', '2026-11-01', 60), ('South', '2026-11-02', 200),
 ('South', '2026-11-03', 90);

SELECT clinic, day, revenue,
       avg(revenue) OVER (PARTITION BY clinic)                  AS clinic_avg,
       revenue - avg(revenue) OVER (PARTITION BY clinic)        AS vs_avg
FROM visits
ORDER BY clinic, day;
```

Each row keeps its own revenue and also sees its clinic's average. Doing this with GROUP BY would need a subquery and a join.

## Ranking: row_number, rank and dense_rank

The three ranking functions differ only in how they treat ties:

```sql
SELECT clinic, day, revenue,
       row_number() OVER w AS row_num,     -- 1,2,3,4: ties broken arbitrarily
       rank()       OVER w AS rnk,         -- 1,2,3,3: ties share, then a gap
       dense_rank() OVER w AS dense_rnk    -- 1,2,3,3: ties share, no gap
FROM visits
WHERE clinic = 'North'
WINDOW w AS (PARTITION BY clinic ORDER BY revenue DESC);
```

North has two days with revenue 80. `rank()` gives both 3 (the next value would be 5), `dense_rank()` gives both 3 (next would be 4), and `row_number()` gives them 3 and 4 in an unspecified order. If you need a deterministic `row_number()`, add a tie-breaker to the ORDER BY, such as `ORDER BY revenue DESC, day`. The `WINDOW w AS (...)` clause names a window so you do not repeat it.

"Top N per group" is the classic use: rank inside a subquery or CTE, then filter, because window functions are computed after WHERE and cannot appear in it.

```sql
WITH ranked AS (
  SELECT clinic, day, revenue,
         row_number() OVER (PARTITION BY clinic ORDER BY revenue DESC, day) AS rn
  FROM visits
)
SELECT clinic, day, revenue FROM ranked WHERE rn = 1 ORDER BY clinic;   -- best day per clinic
```

## Running totals and frames

Add `ORDER BY` to an aggregate's window and it becomes cumulative:

```sql
SELECT clinic, day, revenue,
       sum(revenue) OVER (PARTITION BY clinic ORDER BY day) AS running_total,
       avg(revenue) OVER (PARTITION BY clinic ORDER BY day
                          ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS two_day_avg
FROM visits
ORDER BY clinic, day;
```

The frame needs care. When a window has ORDER BY but no frame clause, the default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. With `RANGE`, rows that tie on the ORDER BY value are **peers** and are all included together. If two rows had the same `day`, both would show the same running total, the sum including both. Use `ROWS` when you want strictly row-by-row behaviour; use the default when peers should be treated as one step.

## Comparing with neighbours: lag and lead

`lag()` and `lead()` read a value from the previous or next row in the window, which makes period-over-period changes easy:

```sql
SELECT clinic, day, revenue,
       revenue - lag(revenue) OVER (PARTITION BY clinic ORDER BY day) AS change_vs_prev
FROM visits
ORDER BY clinic, day;
```

The first row of each partition has no previous row, so `lag` returns NULL and so does the subtraction. Pass a default as the third argument, `lag(revenue, 1, 0)`, if a zero is more useful.

## Where window functions run

Window functions are evaluated after FROM, WHERE, GROUP BY and HAVING, and before the final ORDER BY and LIMIT. Two practical consequences: you cannot filter on a window result in the same query's WHERE (wrap it in a CTE), and you *can* apply a window function to the output of GROUP BY, for example `sum(count(*)) OVER ()` to compute each group's share of the total.

:::note Portability
Window functions are standard SQL and SQLite supports them, including named windows and frames, so this lesson's exercise runs in the browser.
:::
