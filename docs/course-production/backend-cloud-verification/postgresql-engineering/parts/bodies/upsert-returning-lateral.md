Three features remove whole categories of application code: **upsert** replaces "select, then insert or update" logic, **RETURNING** replaces "write, then read it back", and **LATERAL** replaces loops that run one query per parent row. Each one also removes a race condition or a round trip.

## Upsert with ON CONFLICT

The naive way to "insert or update" is to SELECT first and branch in application code. Like check-then-insert in the constraints lesson, it races: two requests can both see "no row" and both INSERT, and one fails with a unique violation. `INSERT ... ON CONFLICT` makes the decision atomically inside the database.

```sql
CREATE TABLE daily_usage (
  tenant_id bigint NOT NULL,
  day       date   NOT NULL,
  api_calls int    NOT NULL DEFAULT 0,
  PRIMARY KEY (tenant_id, day)
);

INSERT INTO daily_usage (tenant_id, day, api_calls)
VALUES (7, '2026-12-16', 1)
ON CONFLICT (tenant_id, day)
DO UPDATE SET api_calls = daily_usage.api_calls + EXCLUDED.api_calls
RETURNING tenant_id, day, api_calls;          -- first call: api_calls = 1

INSERT INTO daily_usage (tenant_id, day, api_calls)
VALUES (7, '2026-12-16', 5)
ON CONFLICT (tenant_id, day)
DO UPDATE SET api_calls = daily_usage.api_calls + EXCLUDED.api_calls
RETURNING tenant_id, day, api_calls;          -- second call: api_calls = 6
```

Key points:

- The **conflict target** `(tenant_id, day)` must match a unique index or constraint. PostgreSQL uses it to decide what counts as "the same row".
- `EXCLUDED` is the row you *tried* to insert. `daily_usage.api_calls` is the existing row's value.
- `ON CONFLICT DO NOTHING` skips the row instead, which suits idempotent event ingestion: insert by event id and ignore repeats.
- You can add `WHERE` to the DO UPDATE to update only when something actually changed, which avoids pointless row versions and WAL.

:::note Version-specific additions
PostgreSQL 18 lets `RETURNING` refer to `old` and `new` explicitly (for example `RETURNING old.api_calls, new.api_calls`). PostgreSQL 19 adds `ON CONFLICT DO SELECT`, which returns the existing conflicting row instead of updating it. Neither works on 15 to 17, so check your oldest server before using them.
:::

A common mistake is relying on ON CONFLICT for rows that conflict *within the same statement*. If one multi-row INSERT contains two rows with the same key, `DO UPDATE` raises an error ("cannot affect row a second time"). Deduplicate the input first.

## RETURNING: get generated values without a second query

Any INSERT, UPDATE or DELETE can return columns from the rows it touched. That gives you generated ids, defaults and computed values in one round trip, and it is the only race-free way to learn exactly which rows a statement changed.

```sql
UPDATE daily_usage SET api_calls = 0
WHERE day < '2026-12-01'
RETURNING tenant_id, day;               -- the rows that were reset

DELETE FROM daily_usage
WHERE tenant_id = 7 AND day = '2026-12-16'
RETURNING api_calls;                    -- 6: the value just before deletion
```

Combined with a CTE, RETURNING lets one statement move rows between tables, for example archiving deleted records:

```sql
CREATE TABLE usage_archive (LIKE daily_usage);
INSERT INTO daily_usage VALUES (8, '2026-11-30', 40), (8, '2026-12-01', 12);
WITH moved AS (
  DELETE FROM daily_usage WHERE day < '2026-12-01' RETURNING *
)
INSERT INTO usage_archive SELECT * FROM moved;
SELECT count(*) FROM usage_archive;   -- 1
```

Both the DELETE and the INSERT happen in one statement, so the row can never be lost between the two.

## LATERAL: a subquery per row, done by the database

Suppose you need each clinic's three most recent appointments. Without LATERAL, application code often loads the clinics and then runs one query per clinic: the **N+1 query** problem. A `LATERAL` subquery may refer to columns of tables earlier in the FROM list, so the database runs the "per clinic" query for you:

```sql
CREATE TABLE clinics (id int PRIMARY KEY, name text NOT NULL);
CREATE TABLE visits (
  clinic_id int NOT NULL REFERENCES clinics(id),
  at        timestamptz NOT NULL,
  patient   text NOT NULL
);
INSERT INTO clinics VALUES (1, 'North'), (2, 'South'), (3, 'East');
INSERT INTO visits VALUES
 (1, '2026-12-01 09:00+00', 'P1'), (1, '2026-12-02 09:00+00', 'P2'),
 (1, '2026-12-03 09:00+00', 'P3'), (1, '2026-12-04 09:00+00', 'P4'),
 (2, '2026-12-02 11:00+00', 'P5');

SELECT c.name, v.at, v.patient
FROM clinics c
CROSS JOIN LATERAL (
  SELECT at, patient FROM visits
  WHERE visits.clinic_id = c.id
  ORDER BY at DESC
  LIMIT 3
) v
ORDER BY c.name, v.at DESC;
```

North returns three rows, South one, and East none, because `CROSS JOIN` drops clinics whose subquery is empty. To keep East with NULLs, use `LEFT JOIN LATERAL (...) v ON true`. With an index on `visits (clinic_id, at DESC)`, each per-clinic lookup reads only three index entries.

:::note Portability
`ON CONFLICT ... DO UPDATE` and `RETURNING` also exist in SQLite with the same syntax, so this lesson's exercise runs in the browser. `LATERAL`, `LIKE` table copies and data-modifying CTEs are PostgreSQL features.
:::
