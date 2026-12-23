# PostgreSQL and Relational Database Engineering: references and verification

Course file: `content/courses/postgresql-engineering.js` (status `draft`).
All sources accessed **2026-12-16**. Verification scripts and logs live in the session scratchpad under `verify/postgresql-engineering/` (`run-lessons.mjs`, `claims.mjs`, `claims2.mjs`, `explain-probe.mjs`, `sqlite-starters.mjs`, `lesson-run.log`, `claims.log`).

## Version baseline

- Verification engine: `@electric-sql/pglite` 0.6.3. `SELECT version()` reports **PostgreSQL 19.0 (PGlite 0.6.3) on wasm32-unknown-emscripten**.
- Supported majors as of December 2026 (versioning page): **15, 16, 17, 18, 19**. 19.0 released 2026-11-19 (EOL 2031-11-19); 18 EOL 2030-11-14; 17 EOL 2029-11-08; 16 EOL 2028-11-09; 15 EOL 2027-11-11. **14 reached EOL on 2026-11-12.** Policy: five years of support per major.
- The course targets supported releases (15+). Every feature newer than 15 is flagged in a `:::note` with its minimum version.

## Sources

| # | URL | Claim(s) supported |
|---|---|---|
| 1 | https://www.postgresql.org/support/versioning/ | Supported majors 15-19, EOL dates, 14 EOL Nov 2026, five-year policy |
| 2 | https://www.postgresql.org/docs/18/release-18.html | PG 18 (2025-09-25): BUFFERS automatic with EXPLAIN ANALYZE; virtual generated columns and VIRTUAL default; `uuidv7()`; OLD/NEW in RETURNING; temporal WITHOUT OVERLAPS constraints; ALTER TABLE can set NOT VALID on NOT NULL constraints |
| 3 | https://www.postgresql.org/docs/19/release-19.html | PG 19 (2026-11-19): REPACK command replaces VACUUM FULL/CLUSTER; `INSERT ... ON CONFLICT DO SELECT ... RETURNING`; autovacuum scoring/prioritisation and parallel index vacuuming |
| 4 | https://www.postgresql.org/docs/15/release-15.html | UNIQUE NULLS NOT DISTINCT added in 15; PUBLIC CREATE removed from public schema; public schema owned by pg_database_owner (new clusters/databases only) |
| 5 | https://www.postgresql.org/docs/14/release-14.html | pg_read_all_data / pg_write_all_data added in 14 |
| 6 | https://www.postgresql.org/docs/13/release-13.html | `gen_random_uuid()` in core since 13 |
| 7 | https://www.postgresql.org/docs/12/release-12.html | CTE inlining (single-reference, side-effect-free, non-recursive) since 12 |
| 8 | https://www.postgresql.org/docs/11/release-11.html | ADD COLUMN with constant default without rewrite (11); INCLUDE covering indexes (11) |
| 9 | https://www.postgresql.org/docs/current/sql-createtable.html | NULLS [NOT] DISTINCT, EXCLUDE, DEFERRABLE (only UNIQUE, PK, EXCLUDE, FK deferrable; NOT NULL/CHECK not), deferrable constraints cannot be ON CONFLICT arbiters, GENERATED ... STORED/VIRTUAL with VIRTUAL default, identity syntax |
| 10 | https://www.postgresql.org/docs/current/sql-altertable.html | ACCESS EXCLUSIVE unless noted; NOT VALID for FK/CHECK/NOT NULL; VALIDATE takes SHARE UPDATE EXCLUSIVE; volatile default rewrites table; DETACH PARTITION CONCURRENTLY cannot run in a transaction block or with a default partition |
| 11 | https://www.postgresql.org/docs/current/sql-createindex.html | CONCURRENTLY not allowed in a transaction block; failure leaves INVALID index; INCLUDE supported by B-tree, GiST, SP-GiST |
| 12 | https://www.postgresql.org/docs/current/ddl-schemas.html | search_path; upgraded-from-14 databases keep PUBLIC CREATE; `REVOKE CREATE ON SCHEMA public FROM PUBLIC` |
| 13 | https://www.postgresql.org/docs/current/btree-gist.html | btree_gist enables GiST on scalar types; trusted extension |
| 14 | https://www.postgresql.org/docs/current/queries-with.html | MATERIALIZED / NOT MATERIALIZED; inlining rule; CYCLE clause |
| 15 | https://www.postgresql.org/docs/current/datatype-datetime.html | timestamptz stored in UTC, displayed in TimeZone |
| 16 | https://www.postgresql.org/docs/current/datatype-numeric.html | float inexact; numeric recommended for money |
| 17 | https://www.postgresql.org/docs/current/datatype-character.html | No performance difference among text/varchar/char apart from padding |
| 18 | https://www.postgresql.org/docs/current/functions-uuid.html | gen_random_uuid (v4), uuidv7 (time-ordered) built in |
| 19 | https://www.postgresql.org/docs/current/datatype-enum.html | Enum values can be added/renamed but not removed without recreating the type |
| 20 | https://www.postgresql.org/docs/current/ddl-identity-columns.html | GENERATED ALWAYS requires OVERRIDING SYSTEM VALUE for explicit values |
| 21 | https://www.postgresql.org/docs/current/datatype-json.html | json vs jsonb; prefer jsonb; GIN jsonb_ops vs jsonb_path_ops (path_ops lacks ? operators) |
| 22 | https://www.postgresql.org/docs/current/functions-json.html | ->, ->>, @>, ? semantics |
| 23 | https://www.postgresql.org/docs/current/textsearch-controls.html | to_tsvector, websearch_to_tsquery never raises syntax errors, ts_rank, ts_headline |
| 24 | https://www.postgresql.org/docs/current/textsearch-tables.html | Generated tsvector column + GIN; only 2-argument to_tsvector usable in index expressions |
| 25 | https://www.postgresql.org/docs/current/sql-insert.html | ON CONFLICT DO NOTHING/UPDATE, EXCLUDED, atomic outcome guarantee, unique index inference, DO SELECT present in current docs |
| 26 | https://www.postgresql.org/docs/current/queries-table-expressions.html | LATERAL may reference preceding FROM items |
| 27 | https://www.postgresql.org/docs/current/using-explain.html | Reading plans; ANALYZE implicitly enables BUFFERS; BEGIN/ROLLBACK for data-modifying statements |
| 28 | https://www.postgresql.org/docs/current/sql-explain.html | ANALYZE executes the statement; BUFFERS default with ANALYZE |
| 29 | https://www.postgresql.org/docs/current/indexes-types.html | B-tree, Hash, GiST, SP-GiST, GIN, BRIN uses |
| 30 | https://www.postgresql.org/docs/current/indexes-multicolumn.html | Leading-column efficiency; use multicolumn indexes sparingly; hash not multicolumn |
| 31 | https://www.postgresql.org/docs/current/indexes-partial.html, https://www.postgresql.org/docs/current/indexes-expressional.html | Partial and expression indexes |
| 32 | https://www.postgresql.org/docs/current/indexes-index-only-scans.html | INCLUDE, visibility map, GIN cannot do index-only scans |
| 33 | https://www.postgresql.org/docs/current/routine-vacuuming.html | Dead tuples, VACUUM FULL ACCESS EXCLUSIVE rewrite, vacuum every table at least once every two billion transactions, autovacuum, ANALYZE statistics, autovacuum does not ANALYZE partitioned parents |
| 34 | https://www.postgresql.org/docs/current/pgstatstatements.html | shared_preload_libraries + CREATE EXTENSION; calls, total_exec_time, mean_exec_time, rows, shared_blks_hit/read |
| 35 | https://www.postgresql.org/docs/current/ddl-partitioning.html | Range/list/hash; lower bound inclusive, upper exclusive; pruning; unique keys must include partition key; DETACH CONCURRENTLY |
| 36 | https://www.postgresql.org/docs/current/runtime-config-connection.html | max_connections "typically 100" |
| 37 | https://www.pgbouncer.org/config.html, https://www.pgbouncer.org/features.html, https://www.pgbouncer.org/changelog.html | pool_mode session (default)/transaction/statement; features incompatible with transaction pooling; protocol prepared statements from 1.21 with max_prepared_statements; default 200 since 1.24 |
| 38 | https://www.postgresql.org/docs/current/transaction-iso.html | Read Committed default; Read Uncommitted behaves as Read Committed; Repeatable Read prevents phantoms; 40001 and retry whole transaction; SSI |
| 39 | https://www.postgresql.org/docs/current/mvcc-intro.html | Reading never blocks writing and vice versa |
| 40 | https://www.postgresql.org/docs/current/explicit-locking.html | Table and row lock modes, deadlock detection, advisory locks |
| 41 | https://www.postgresql.org/docs/current/sql-select.html | NOWAIT, SKIP LOCKED (inconsistent view, queue use) |
| 42 | https://www.postgresql.org/docs/current/errcodes-appendix.html | 40001, 40P01, 23505, 23P01, 55P03 |
| 43 | https://www.postgresql.org/docs/current/runtime-config-locks.html | deadlock_timeout default 1s |
| 44 | https://www.postgresql.org/docs/current/ddl-rowsecurity.html | ENABLE RLS, default deny, owners bypass unless FORCE, superusers/BYPASSRLS bypass, USING vs WITH CHECK |
| 45 | https://www.postgresql.org/docs/current/sql-createpolicy.html | Permissive default (OR), RESTRICTIVE (AND), commands ALL/SELECT/INSERT/UPDATE/DELETE |
| 46 | https://www.postgresql.org/docs/current/ddl-priv.html, https://www.postgresql.org/docs/current/sql-alterdefaultprivileges.html | GRANT/REVOKE; default privileges affect future objects only |
| 47 | https://www.postgresql.org/docs/current/predefined-roles.html | pg_read_all_data does not bypass RLS |
| 48 | https://www.postgresql.org/docs/current/libpq-connect.html | Connection URI format; passfile defaults to ~/.pgpass |
| 49 | https://www.postgresql.org/docs/current/libpq-ssl.html | sslmode values; default prefer "not recommended in secure deployments"; verify-full for MITM protection |
| 50 | https://www.postgresql.org/docs/current/libpq-envars.html | PGPASSWORD "not recommended for security reasons" |
| 51 | https://www.postgresql.org/docs/current/backup.html, https://www.postgresql.org/docs/current/app-pgdump.html | pg_dump consistent, non-blocking; formats p/c/d/t; custom/directory compressed; pg_restore; pg_dumpall for globals |
| 52 | https://www.postgresql.org/docs/current/continuous-archiving.html | Base backup + continuous WAL archive; wal_level replica, archive_mode, archive_command/archive_library; pg_basebackup; pg_dump cannot be used for PITR |
| 53 | https://www.postgresql.org/docs/current/runtime-config-wal.html | recovery_target_time; fsync off risks unrecoverable corruption |
| 54 | https://www.postgresql.org/docs/current/warm-standby.html, https://www.postgresql.org/docs/current/logical-replication.html | Streaming replication; logical replication publish/subscribe |
| 55 | https://www.postgresql.org/docs/current/pgcrypto.html | pgp_sym_encrypt/decrypt; functions run in the server so data and passwords travel in clear text unless the connection is protected |
| 56 | https://www.postgresql.org/docs/current/app-psql.html | ON_ERROR_STOP, --single-transaction, -E, \x auto, \timing; psql works best with same-or-older server |
| 57 | https://www.postgresql.org/docs/current/tutorial-arch.html | Server program `postgres`; a new process per connection |
| 58 | https://www.postgresql.org/docs/current/wal-intro.html | WAL flushed before data files; data pages need not be flushed at commit |
| 59 | https://www.postgresql.org/download/ | Official packages/installers for Linux, macOS, Windows, BSD |
| 60 | https://postgresapp.com/ | "Full-featured PostgreSQL installation packaged as a standard Mac app"; maintained outside the PostgreSQL project |
| 61 | https://hub.docker.com/_/postgres | Major-version tags (e.g. 18, 19); POSTGRES_PASSWORD required |
| 62 | https://www.postgresql.org/docs/current/datatype-money.html | money output and precision depend on lc_monetary (locale-sensitive) |
| 63 | https://www.postgresql.org/docs/current/storage-hot.html | HOT requires the update not to modify columns referenced by (non-summarizing) indexes |
| 64 | https://www.postgresql.org/docs/current/sql-createindex.html | CREATE INDEX CONCURRENTLY performs two scans of the table |

## Verified examples (run on PGlite, PostgreSQL 19.0)

`run-lessons.mjs` extracts every ```sql block from every lesson body of the built course file, runs each lesson in a fresh PGlite instance (extensions btree_gist, pgcrypto, pg_stat_statements loaded), statement by statement. Statements annotated `-- ERROR...` must fail. Final run: **228 statements, 7 expected errors (all raised), 0 unexpected errors, 3 blocks skipped as "Not executed"**. Covered:

- Architecture: schemas, search_path resolution, `current_schema()`, `pg_current_wal_lsn()`.
- Data types: float vs numeric (`false`/`true`, `0.9999999999999999` vs `1.0`), timestamptz display in UTC and Asia/Tokyo (`07:00:00+00`, `16:00:00+09`), plain timestamp discarding `+02` (`09:00:00`), identity column rejecting explicit id, enum ADD VALUE.
- jsonb: ->, ->>, #>>, @>, ?, GIN (jsonb_ops, jsonb_path_ops), expression index, CHECK on jsonb_typeof. Separately confirmed `payload -> 'plan' = 'pro'` errors with "invalid input syntax for type json".
- Constraints: named CHECK, UNIQUE NULLS NOT DISTINCT, exclusion constraint with btree_gist (overlap rejected, `[)` adjacency allowed, SQLSTATE 23P01 confirmed), deferrable circular FKs committing, STORED generated column. Confirmed generated column defaults to virtual (`attgenerated = 'v'`), CHECK cannot be DEFERRABLE, deferrable UNIQUE rejected as ON CONFLICT arbiter.
- Migrations: transactional DDL rollback, lock_timeout/statement_timeout, constant-default ADD COLUMN, `CREATE INDEX CONCURRENTLY` (outside a transaction; inside one it errors), NOT VALID + VALIDATE, batched backfill. Confirmed via `pg_relation_filenode` that constant and `now()` defaults do not rewrite the table and `random()` does; confirmed `now()` is stable and `clock_timestamp()`, `gen_random_uuid()`, `random()` are volatile; NOT VALID CHECK is enforced on new rows.
- Modelling: partial unique index for soft delete, audit trigger, composite tenant foreign keys.
- CTEs, recursive CTE with path and cycle guard, MATERIALIZED; window functions (avg over partition, row_number/rank/dense_rank, top-N per group, running totals, ROWS frame, lag). Confirmed rank/dense_rank values (60 -> rank 5, dense_rank 4) and RANGE peers sharing a running total.
- Upsert with EXCLUDED and RETURNING, DELETE ... RETURNING, data-modifying CTE archive, CROSS JOIN LATERAL. Confirmed "ON CONFLICT DO UPDATE command cannot affect row a second time", `RETURNING old.v, new.v` (18+) and `ON CONFLICT DO SELECT RETURNING` (19) work on 19.
- Full-text search: to_tsvector output `'clinic':8 'quick':5 'run':4 'runner':2`, websearch_to_tsquery outputs, weighted generated tsvector + GIN, ts_rank, ts_headline. Confirmed to_tsquery raises a syntax error on `knee pain` and websearch_to_tsquery does not on malformed input.
- EXPLAIN (ANALYZE, BUFFERS) before/after index; plan text in the lesson is copied from `explain-probe.mjs` output; BEGIN/EXPLAIN ANALYZE UPDATE/ROLLBACK leaves data unchanged.
- Indexes: BRIN 24 kB vs B-tree 2208 kB on 100,000 rows; partial index used (Index Scan); covering INCLUDE index producing an Index Only Scan after VACUUM ANALYZE; pg_stat_user_indexes.
- VACUUM: 10,000 live / 10,000 dead tuples after UPDATE (autovacuum disabled on the table), VACUUM VERBOSE, pg_stats, per-table autovacuum settings, pg_stat_statements query (PGlite preloads the library when the extension is registered).
- SET LOCAL scope; range partitioning, partition pruning in EXPLAIN, DETACH + DROP.
- Isolation level commands; FOR UPDATE, NOWAIT, SKIP LOCKED queue claim CTE, advisory locks (single session).
- Roles, schema ownership, grants, default privileges, RLS ENABLE/FORCE, policies, set_config(..., true), WITH CHECK violation, zero rows with no tenant set. PG 15+ defaults confirmed on a fresh database: public schema owned by pg_database_owner, PUBLIC lacks CREATE.
- pgcrypto pgp_sym_encrypt/decrypt round trip.
- Predict exercises: float comparison prints false (`f` in psql), `to_tsvector('english', 'The runners were running')` = `'run':4 'runner':2`, RLS predict returns 0.
- SQLite exercises: `scripts/validate-content.mjs` executes all four SQL solutions on node:sqlite; `sqlite-starters.mjs` confirms each starter fails or returns a different result (two raise UNIQUE errors, two return wrong rows). The JS retry exercise solution passes its five tests; the starter fails them.

### Findings that changed the content

- **RLS empty-string trap.** After a session has run `set_config('app.tenant_id', ..., true)` once, the parameter reverts to `''` (not NULL) when the transaction ends, so `current_setting('app.tenant_id', true)::bigint` raises `invalid input syntax for type bigint: ""` on later transactions. All policies, the predict exercise, the final question and the capstone now use `nullif(current_setting('app.tenant_id', true), '')::bigint`, verified to return 0 rows in both the never-set and reset cases.
- PGlite's default `search_path` is `public`, while stock PostgreSQL's default is `"$user", public` (the lesson states the stock default; the PGlite difference is noted here only).

## Not executed (with reasons)

- **Two-session concurrency timelines** (mvcc-isolation: lost update, write skew; row-locks-queues: deadlock). PGlite is single-user, single-connection, so blocking, serialization failures between sessions and deadlock detection cannot be demonstrated. Marked "Not executed ... illustrative" in the lesson bodies. Behaviour described from source 38, 40, 41.
- **Waiting behaviour** of FOR UPDATE, SKIP LOCKED across workers, lock_timeout expiry and the lock queue stall in safe-migrations: single-session statements were executed, the cross-session effects were not.
- **Shell commands**: `docker run`, `psql` invocations and meta-commands, `pg_dump`, `pg_restore`, `createdb`, `pg_dumpall`, `pg_basebackup` (bash/text blocks). No server process or archive target in the verification environment; syntax checked against sources 51, 52, 56.
- **PITR, WAL archiving, streaming and logical replication**: need a running server cluster with archiving; described from sources 52-54.
- **PgBouncer** pooling modes: no PgBouncer in the environment; described from source 37. The SET LOCAL behaviour it relies on was executed.
- **`sslmode` / TLS** connection strings: no TLS server; described from sources 48-50.
- **Browser sql.js runner**: SQL exercises were executed by the Node validator on node:sqlite, not in the browser's sql.js 1.13.0; the features used (partial indexes, recursive CTEs, window functions, ON CONFLICT DO UPDATE) are long-standing SQLite features.

## Unverified or softened claims

- psql, Postgres.app: Postgres.app's pricing and multi-version support were not confirmed, so the lesson only says it packages PostgreSQL as a Mac app and to check its site for versions.
- "A newer psql connects best to same-or-older servers": paraphrase of source 56.
- REPACK (PG 19) locking behaviour was not read in detail; the lesson tells learners to check the release notes before relying on it.
