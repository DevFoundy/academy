On your laptop every `ALTER TABLE` finishes instantly. In production the same statement can freeze an application for minutes. The difference is not the SQL; it is **locks** and **table size**. This lesson teaches you to read a migration the way PostgreSQL executes it.

## Transactional DDL is your safety net

In PostgreSQL, most schema changes (CREATE, ALTER, DROP of tables, columns, constraints and ordinary indexes) are transactional. You can wrap a whole migration in a transaction, and if any step fails, nothing is applied:

```sql
CREATE TABLE customers (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email text NOT NULL);
INSERT INTO customers (email) SELECT 'user' || g || '@example.com' FROM generate_series(1, 1000) g;

BEGIN;
ALTER TABLE customers ADD COLUMN phone text;
ALTER TABLE customers ADD CONSTRAINT email_has_at CHECK (email LIKE '%@%');
ROLLBACK;   -- both changes disappear together
```

Many other databases commit DDL implicitly, so this is a real PostgreSQL advantage. Not everything can run inside a transaction block, though: `CREATE INDEX CONCURRENTLY`, `DROP INDEX CONCURRENTLY`, `DETACH PARTITION ... CONCURRENTLY` and `VACUUM` are the usual exceptions. Migration tools that wrap every file in a transaction need an escape hatch for these.

## The lock queue: why a "quick" ALTER causes an outage

Most forms of `ALTER TABLE` take an **ACCESS EXCLUSIVE** lock, which conflicts with everything, including plain SELECT. Even if the change itself takes a millisecond, it must *wait* for every transaction already using the table. While it waits, it sits in the lock queue, and every new query on that table queues *behind it*. One long-running report plus one innocent `ALTER TABLE` can stall all traffic.

The defence is to give up quickly rather than wait:

```sql
SET lock_timeout = '3s';          -- fail fast instead of blocking the queue
SET statement_timeout = '15min';  -- an upper bound for the whole statement
ALTER TABLE customers ADD COLUMN marketing_opt_in boolean NOT NULL DEFAULT false;
```

If the lock cannot be acquired within three seconds, the statement fails, traffic resumes, and your deploy tool retries a little later.

## Adding columns with defaults

Adding a column with a **non-volatile** default (a constant such as `false`, or an expression like `now()` evaluated once) does not rewrite the table. PostgreSQL stores the default in the catalogue and returns it for old rows. This has been true since PostgreSQL 11, so all supported versions behave this way. A **volatile** default such as `clock_timestamp()` or `random()` must be computed per row, so it rewrites the whole table and its indexes under an ACCESS EXCLUSIVE lock.

## Indexes without blocking writes

A plain `CREATE INDEX` blocks INSERT, UPDATE and DELETE on the table for the whole build. On a large, busy table use the concurrent form:

```sql
-- Must run outside a transaction block
CREATE INDEX CONCURRENTLY customers_email_idx ON customers (email);
```

It takes longer and scans the table twice, but writes continue. Two rules: it cannot run inside a transaction block, and if it fails (for example on a duplicate value for a UNIQUE index) it leaves an **INVALID** index behind. `\d customers` shows it; drop it and retry, or use `REINDEX INDEX CONCURRENTLY`.

## Constraints in two steps: NOT VALID, then VALIDATE

Adding a foreign key or CHECK constraint normally scans the whole table to prove existing rows comply, while holding a lock. Split it:

```sql
ALTER TABLE customers
  ADD CONSTRAINT email_lowercase CHECK (email = lower(email)) NOT VALID;  -- quick: new rows checked from now on
ALTER TABLE customers
  VALIDATE CONSTRAINT email_lowercase;   -- scans old rows under a weaker SHARE UPDATE EXCLUSIVE lock
```

The first statement is fast because it skips the scan; it still enforces the rule for every new or updated row. The second scans existing rows while still allowing normal reads and writes. If validation finds a bad row, it fails, and you fix the data and validate again. `NOT VALID` currently applies to foreign-key, CHECK and (with `ALTER TABLE`) NOT NULL constraints.

## Expand, migrate, contract

Renaming or retyping a column that application code uses cannot be done in one step without downtime, because old and new versions of your application run side by side during a deploy. Use the **expand and contract** pattern:

1. **Expand**: add the new column (nullable, or with a constant default). Deploy code that writes to both columns.
2. **Migrate**: backfill old rows in small batches, for example 5,000 rows per transaction, so no single transaction holds locks for long or generates huge WAL bursts.
3. **Switch**: deploy code that reads from the new column.
4. **Contract**: once nothing reads the old column, drop it in a later release.

```sql
ALTER TABLE customers ADD COLUMN email_normalised text;
UPDATE customers SET email_normalised = lower(email)
WHERE id IN (SELECT id FROM customers WHERE email_normalised IS NULL ORDER BY id LIMIT 500);
SELECT count(*) AS remaining FROM customers WHERE email_normalised IS NULL;   -- 500
```

## A misconception

"The migration passed in staging, so it is safe." Staging rarely has production's row counts or its long-running transactions. Judge a migration by its lock level and whether it rewrites or scans the table, not by how fast it ran on a small copy.

:::note Version-specific behaviour
The no-rewrite `ADD COLUMN ... DEFAULT` optimisation dates from PostgreSQL 11, so it applies to every supported release. Check the lock level of a specific `ALTER TABLE` form in the current [ALTER TABLE documentation](https://www.postgresql.org/docs/current/sql-altertable.html), which lists the exceptions to ACCESS EXCLUSIVE.
:::
