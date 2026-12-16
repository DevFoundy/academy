PostgreSQL's concurrency model (MVCC, covered in Module 5) has a side effect: an UPDATE or DELETE does not remove the old row version immediately. Someone has to clean up later, and the planner needs up-to-date statistics to choose good plans. Both jobs belong to **VACUUM**, **ANALYZE** and the **autovacuum** daemon that runs them for you. When they fall behind, queries slow down, tables grow without limit, and in the extreme the database stops accepting writes to protect itself.

## Dead tuples and bloat

Every UPDATE writes a new version of the row and marks the old one as dead once no transaction can still see it. DELETE only marks rows dead. These **dead tuples** occupy space until VACUUM finds them and marks the space reusable.

```sql
CREATE TABLE sessions (id int PRIMARY KEY, last_seen timestamptz NOT NULL, data text);
ALTER TABLE sessions SET (autovacuum_enabled = false);   -- only so we can watch dead tuples accumulate
INSERT INTO sessions SELECT g, now(), repeat('x', 100) FROM generate_series(1, 10000) g;
UPDATE sessions SET last_seen = now();       -- 10,000 new versions, 10,000 dead ones
SELECT pg_stat_force_next_flush();
SELECT n_live_tup, n_dead_tup FROM pg_stat_user_tables WHERE relname = 'sessions';
VACUUM (VERBOSE) sessions;
SELECT pg_size_pretty(pg_relation_size('sessions')) AS size_after_vacuum;
```

After the UPDATE, the statistics show about 10,000 live and 10,000 dead tuples. Plain `VACUUM` makes the dead space reusable by future inserts and updates, but it generally does **not** shrink the file: the table stays roughly twice the size it needs to be. That surplus is **bloat**. A little bloat is normal and even useful, because updates can reuse the free space. Bloat becomes a problem when it keeps growing, usually because vacuum cannot keep up or is being blocked.

## What blocks cleanup

VACUUM can only remove a dead tuple once *no* running transaction could still need to see it. One transaction left open for hours, for example an idle session that ran `BEGIN` and never committed, holds back cleanup across the whole database. Find them with:

```sql
SELECT pid, state, xact_start, now() - xact_start AS open_for, left(query, 60) AS query
FROM pg_stat_activity
WHERE xact_start IS NOT NULL
ORDER BY xact_start
LIMIT 5;
```

Setting `idle_in_transaction_session_timeout` on application roles ends such sessions automatically. Long-running analytics queries and abandoned replication slots have the same effect.

## VACUUM FULL is not routine maintenance

`VACUUM FULL` rewrites the table into a new, compact file. It returns space to the operating system, but it holds an **ACCESS EXCLUSIVE** lock for the whole rewrite, blocking all reads and writes. Treat it as an emergency tool for a table that bloated once and will not grow back, run in a maintenance window.

:::note New in PostgreSQL 19
PostgreSQL 19 adds a `REPACK` command that replaces `VACUUM FULL` and `CLUSTER` for rewriting tables. Check the [PostgreSQL 19 release notes](https://www.postgresql.org/docs/19/release-19.html) for its locking behaviour before relying on it; on versions 15 to 18, `VACUUM FULL` remains the built-in option.
:::

## Transaction ID wraparound

PostgreSQL identifies transactions with 32-bit IDs, which wrap around after about four billion. VACUUM **freezes** old rows so their IDs no longer matter. The documentation states that every table must be vacuumed at least once every two billion transactions; if that does not happen, PostgreSQL eventually refuses new transactions to prevent data loss. Autovacuum handles this automatically, which is one reason never to disable it globally.

## ANALYZE and planner statistics

The planner estimates row counts from statistics: the most common values in each column, a histogram of the rest, the fraction of NULLs, and how well the physical order correlates with the column order. `ANALYZE` samples the table and refreshes them; autovacuum runs it as data changes.

```sql
ANALYZE sessions;
SELECT attname, n_distinct, null_frac FROM pg_stats WHERE tablename = 'sessions' ORDER BY attname;
```

Run `ANALYZE` yourself after a bulk load or a large backfill, before the first queries hit the new data. The planner assumes columns are independent; when two columns are correlated (city and postcode, for example), `CREATE STATISTICS` can teach it otherwise.

## Tuning autovacuum

By default autovacuum vacuums a table when its dead tuples exceed a threshold plus a fraction of the table size (`autovacuum_vacuum_scale_factor`). For a billion-row table, a fixed fraction means waiting for a huge number of dead rows. Lower the factor per table rather than globally:

```sql
ALTER TABLE sessions SET (autovacuum_vacuum_scale_factor = 0.02, autovacuum_enabled = true);
```

PostgreSQL 19 adds settings that control the order in which autovacuum processes tables and lets it vacuum a table's indexes with parallel workers; see the release notes if you run 19.

## Finding the queries that matter: pg_stat_statements

Tuning starts with knowing which queries cost the most in total, not which one felt slow once. The `pg_stat_statements` extension records normalised statistics for every statement. It must be listed in `shared_preload_libraries` (which requires a restart), and then created in the database:

```sql
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;
SELECT calls, round(total_exec_time::numeric, 1) AS total_ms,
       round(mean_exec_time::numeric, 2) AS mean_ms, rows,
       shared_blks_hit, shared_blks_read, left(query, 60) AS query
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 5;
```

A query that takes 2 ms but runs 3 million times a day usually matters more than a 5-second report that runs once. Sort by `total_exec_time` first, then look at the top entries with EXPLAIN.
