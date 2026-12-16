"The database is slow" is not a diagnosis. `EXPLAIN` shows you the **plan** PostgreSQL chose for a query, and `EXPLAIN ANALYZE` runs the query and reports what actually happened at every step. Reading plans is the single most valuable performance skill in this course, because every later decision (which index, whether to rewrite a query, whether statistics are stale) starts from one.

## A table to experiment with

```sql
CREATE TABLE appointments (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  clinic_id   int NOT NULL,
  patient_id  int NOT NULL,
  starts_at   timestamptz NOT NULL,
  status      text NOT NULL
);
INSERT INTO appointments (clinic_id, patient_id, starts_at, status)
SELECT g % 50, g % 20000, timestamptz '2026-01-01' + (g || ' minutes')::interval,
       CASE WHEN g % 20 = 0 THEN 'cancelled' ELSE 'completed' END
FROM generate_series(1, 200000) g;
ANALYZE appointments;

EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM appointments WHERE patient_id = 4242;
```

On the PostgreSQL 19 build used to check this course, the output looked like this (your numbers will differ):

```text
Seq Scan on appointments  (cost=0.00..4167.00 rows=10 width=34) (actual time=0.712..21.042 rows=10.00 loops=1)
  Filter: (patient_id = 4242)
  Rows Removed by Filter: 199990
  Buffers: shared hit=3333 dirtied=1 written=1
Planning Time: 0.182 ms
Execution Time: 21.154 ms
```

## Reading a plan node

A plan is a tree. Each line starting with a node name (`Seq Scan`, `Index Scan`, `Hash Join`, `Sort`) is one step; indented `->` children feed their parent. Read from the innermost nodes outwards. On each node:

- **cost=0.00..4167.00** is the planner's *estimate* in arbitrary units: startup cost, then total cost. Use it to compare plans, not as time.
- **rows=10** (in the cost part) is the *estimated* row count. **rows=10.00** in the actual part is what really came out, averaged per loop.
- **actual time=0.712..21.042** is milliseconds to the first row and to the last row, per loop.
- **loops=1** says how many times the node ran. A node inside a nested loop may run thousands of times; multiply time and rows by loops.
- **Rows Removed by Filter: 199990** is the giveaway here: PostgreSQL read 200,000 rows to return 10.
- **Buffers: shared hit=3333** counts 8 kB pages found in shared buffers; `read` would count pages fetched from the operating system or disk. Buffers measure *work*, which is more stable than timings that depend on caching and machine load.

## The two questions to ask

**1. Where do estimates and actuals disagree?** If a node estimated 10 rows and produced 50,000, every decision above it (join method, memory for hashing, index choice) was made on wrong information. The usual causes are stale statistics (run `ANALYZE`), correlated columns the planner assumes are independent, or expressions it cannot estimate. Fix the estimate and the plan often fixes itself.

**2. Where does the time or buffer count jump?** Compare each node's actual time and buffers with its children's. The node where the numbers jump is the one to fix, often a sequential scan that discards most rows, a sort that spills to disk (`Sort Method: external merge`), or a nested loop with a huge `loops` count.

Here the answer is clear: a sequential scan discarding 99.995 % of the rows. An index on `patient_id` changes the plan:

```sql
CREATE INDEX appointments_patient_idx ON appointments (patient_id);
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM appointments WHERE patient_id = 4242;
```

```text
Bitmap Heap Scan on appointments  (cost=4.37..42.17 rows=10 width=34) (actual time=0.029..0.042 rows=10.00 loops=1)
  Recheck Cond: (patient_id = 4242)
  Heap Blocks: exact=10
  Buffers: shared hit=10 read=2
  ->  Bitmap Index Scan on appointments_patient_idx  (cost=0.00..4.37 rows=10 width=0) (actual time=0.017..0.017 rows=10.00 loops=1)
        Index Cond: (patient_id = 4242)
Execution Time: 0.067 ms
```

Buffers dropped from 3,333 pages to 12. A **bitmap** scan first collects matching row locations from the index, then visits the table pages in physical order; PostgreSQL picks it when several rows match. For a single row it usually picks a plain **Index Scan**, and when every needed column is in the index, an **Index Only Scan**.

## Safety and honesty rules

- `EXPLAIN ANALYZE` **executes** the statement. For INSERT, UPDATE or DELETE, wrap it: `BEGIN; EXPLAIN ANALYZE UPDATE ...; ROLLBACK;`.
- Test on realistic data volumes. A 100-row development table is scanned sequentially because that *is* the fastest plan for 100 rows, so you learn nothing about production.
- A sequential scan is not automatically bad. Reading most of a table is faster sequentially than through an index.
- Plans and costs vary between versions, configurations and data. Compare before and after on the same machine.

```sql
BEGIN;
EXPLAIN (ANALYZE, BUFFERS) UPDATE appointments SET status = 'cancelled' WHERE patient_id = 4242;
ROLLBACK;
SELECT count(*) FROM appointments WHERE patient_id = 4242 AND status = 'cancelled';   -- unchanged by the rollback
```

:::note BUFFERS by version
From PostgreSQL 18, `EXPLAIN ANALYZE` includes buffer counts automatically. On versions 15 to 17 write `EXPLAIN (ANALYZE, BUFFERS)` explicitly; writing it on 18 and later is harmless, so the explicit form works everywhere. Recent versions, including the 19 build used here, also print fractional actual row counts such as `rows=10.00`.
:::

For sharing plans with teammates, `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` produces machine-readable output that plan-visualisation tools accept. Paste plans into tickets rather than screenshots, so others can read the numbers.
