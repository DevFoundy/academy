Two scaling problems appear in almost every growing PostgreSQL deployment. The first is **too many connections**: serverless functions and auto-scaled app servers each open their own, and PostgreSQL's process-per-connection model does not like thousands of them. The second is **tables too big to maintain comfortably**: a billion-row event table where deleting old data takes hours and every vacuum is a marathon. Connection pooling solves the first; declarative partitioning helps with the second.

## Why connections are expensive

Recall from the first lesson that every connection is a separate backend process with its own memory. `max_connections` caps them, and the documentation describes its default as typically 100. Raising it to 5,000 is not a solution: thousands of processes compete for CPU and memory even when idle, and query performance falls well before the limit. Most applications need far fewer *active* connections than they open.

## PgBouncer and its pooling modes

A **connection pooler** such as PgBouncer sits between the application and PostgreSQL. Applications open many cheap client connections to the pooler; the pooler multiplexes them onto a small number of real server connections. PgBouncer offers three modes:

| Mode | A server connection is returned to the pool... | Trade-off |
|---|---|---|
| `session` (default) | when the client disconnects | Fully compatible, but saves little for long-lived clients |
| `transaction` | when each transaction ends | Big savings; breaks features that depend on session state |
| `statement` | after each statement | Multi-statement transactions are disallowed |

**Transaction mode** is the usual production choice, and its trade-off is the important part. Between your transactions, the next transaction may run on a *different* server connection. Anything that lives in the session rather than the transaction is therefore unreliable:

- `SET search_path = ...` or other session-level `SET` (use `SET LOCAL` inside a transaction instead).
- Session-level advisory locks (`pg_advisory_lock`); use the transaction-level `pg_advisory_xact_lock`.
- `LISTEN` for notifications, `WITH HOLD` cursors, and temporary tables kept across transactions.
- SQL-level `PREPARE` and `EXECUTE`.

Protocol-level prepared statements, which most drivers use automatically, are supported in transaction mode since PgBouncer 1.21 when `max_prepared_statements` is non-zero; since 1.24 its default is 200. Check your PgBouncer version's [configuration reference](https://www.pgbouncer.org/config.html).

```sql
-- Safe under transaction pooling: the setting ends with the transaction
BEGIN;
SET LOCAL statement_timeout = '5s';
SELECT current_setting('statement_timeout');   -- 5s
COMMIT;
SELECT current_setting('statement_timeout');   -- back to the default (0)
```

The row-level security pattern in Module 5 uses `set_config(..., true)`, the function form of `SET LOCAL`, for exactly this reason.

:::warning Managed poolers
Many hosted PostgreSQL services include a built-in pooler, sometimes only on paid plans. Everything in this lesson works with PgBouncer installed locally from your operating system's package manager, at no cost.
:::

## Declarative partitioning

**Partitioning** splits one logical table into several physical tables (partitions) by a partition key. Queries still use the parent table name; PostgreSQL routes rows to the right partition and skips irrelevant partitions when the WHERE clause allows it (**partition pruning**).

```sql
CREATE TABLE events (
  tenant_id  bigint NOT NULL,
  created_at timestamptz NOT NULL,
  kind       text NOT NULL,
  PRIMARY KEY (tenant_id, created_at)
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_11 PARTITION OF events
  FOR VALUES FROM ('2026-11-01') TO ('2026-12-01');
CREATE TABLE events_2026_12 PARTITION OF events
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');

INSERT INTO events VALUES (1, '2026-11-15 10:00+00', 'login'), (1, '2026-12-03 09:00+00', 'login');
SELECT tableoid::regclass AS partition, created_at FROM events ORDER BY created_at;

EXPLAIN SELECT count(*) FROM events WHERE created_at >= '2026-12-01' AND created_at < '2026-12-08';
-- the plan scans only events_2026_12
```

Range bounds include the lower bound and exclude the upper one, so adjacent months never overlap. PostgreSQL also supports `LIST` partitioning (for example by region) and `HASH` partitioning (spreading rows evenly by a modulus).

Rules that shape your design:

- A primary key or unique constraint on a partitioned table must include all partition key columns. That is why the key above is `(tenant_id, created_at)` and not just an id.
- Inserting a row with no matching partition fails, unless you create a `DEFAULT` partition.
- Autovacuum does not run ANALYZE on the partitioned parent itself, so analyse the parent manually after big loads if queries depend on its statistics.

## The real payoff: retention

Partitioning rarely makes individual indexed queries much faster. Its biggest win is lifecycle management. Deleting a month of data from a single huge table is a long DELETE that creates millions of dead tuples. With monthly partitions it is a metadata operation:

```sql
ALTER TABLE events DETACH PARTITION events_2026_11;
DROP TABLE events_2026_11;          -- or archive it first with pg_dump -t events_2026_11
SELECT count(*) FROM events;        -- 1
```

`DETACH PARTITION ... CONCURRENTLY` takes a weaker lock on the parent so traffic continues, but it cannot run inside a transaction block and is not allowed when the table has a default partition.

## When not to partition

Partitioning adds planning overhead, constraint limitations and operational work (creating future partitions on schedule). For tables of a few million rows, good indexes are almost always enough. Consider partitioning when a table is large enough that maintenance or retention, not single-query speed, has become the pain.
