[Databases and SQL](#/course/databases-sql) showed that an index speeds up lookups and slows down writes. In PostgreSQL the real skill is choosing the *kind* of index and its *shape*: which index type, which columns in which order, which rows, and which extra columns. A well-chosen index can turn a 20 ms query into 0.1 ms; three badly chosen ones can slow every insert while never being used.

## Index types and what they are for

| Type | Good for | Typical example |
|---|---|---|
| B-tree (default) | Equality and ranges on sortable values; ORDER BY | `WHERE email = $1`, `WHERE starts_at >= $1 ORDER BY starts_at` |
| Hash | Equality only | Rarely better than B-tree; cannot do ranges, sorting or multiple columns |
| GIN | Values containing many elements | `jsonb @>`, arrays, full-text `tsvector`, `pg_trgm` similarity |
| GiST | Overlap, containment, nearest-neighbour, geometric data | Range overlap `&&`, exclusion constraints, PostGIS |
| SP-GiST | Space-partitioned structures | Quadtrees, radix trees for points or prefixes |
| BRIN | Huge tables where values follow physical order | Append-only event logs filtered by time |

**BRIN** (block range index) deserves a closer look because it is tiny. It stores only the minimum and maximum value for each range of table blocks. If rows are inserted in time order, the blocks for "last Tuesday" are contiguous, so a BRIN index on `created_at` lets PostgreSQL skip almost every block while being a fraction of the size of a B-tree. If the values are scattered randomly across the table, BRIN is useless.

```sql
CREATE TABLE audit_log (
  id         bigint GENERATED ALWAYS AS IDENTITY,
  created_at timestamptz NOT NULL,
  tenant_id  int NOT NULL,
  action     text NOT NULL
);
INSERT INTO audit_log (created_at, tenant_id, action)
SELECT timestamptz '2026-01-01' + (g || ' seconds')::interval, g % 100, 'login'
FROM generate_series(1, 100000) g;
CREATE INDEX audit_log_created_brin ON audit_log USING brin (created_at);
CREATE INDEX audit_log_created_btree ON audit_log (created_at);
SELECT relname, pg_size_pretty(pg_relation_size(oid)) AS size
FROM pg_class WHERE relname LIKE 'audit_log_created%' ORDER BY relname;
```

In the check for this course, the BRIN index was 24 kB against roughly 2 MB for the B-tree on the same 100,000 rows.

## Multicolumn indexes: order matters

A B-tree on `(clinic_id, starts_at)` is sorted by clinic first, then by time within each clinic. It is most efficient when the query constrains the **leading** column:

- `WHERE clinic_id = 7 AND starts_at >= ...` uses both columns: jump to clinic 7, then scan the time range.
- `WHERE clinic_id = 7 ORDER BY starts_at` can return rows already sorted, with no Sort node.
- `WHERE starts_at >= ...` alone cannot use the clinic ordering; the planner may still read the index, but much less efficiently than an index led by `starts_at`.

The rule of thumb: put columns tested with **equality first**, then the column used for a **range or ORDER BY**. The documentation adds that multicolumn indexes should be used sparingly; one well-ordered index often serves several queries.

## Partial indexes: index only the rows you query

If 95 % of appointments are completed and your hot query looks for the few that are still booked, index only those:

```sql
CREATE TABLE bookings (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  clinic_id int NOT NULL,
  starts_at timestamptz NOT NULL,
  status    text NOT NULL
);
INSERT INTO bookings (clinic_id, starts_at, status)
SELECT g % 20, timestamptz '2026-01-01' + (g || ' minutes')::interval,
       CASE WHEN g % 20 = 0 THEN 'booked' ELSE 'completed' END
FROM generate_series(1, 50000) g;
CREATE INDEX bookings_upcoming_idx ON bookings (clinic_id, starts_at)
  WHERE status = 'booked';

EXPLAIN SELECT id FROM bookings
WHERE status = 'booked' AND clinic_id = 3 AND starts_at > now();
```

The index is smaller and cheaper to maintain, and it is used only when the query's WHERE clause implies the index predicate. A query for `status = 'completed'` cannot use it.

## Expression indexes

An index on a column does not help a query on a *function* of that column. Case-insensitive email lookup is the classic example:

```sql
CREATE TABLE users (id bigint PRIMARY KEY, email text NOT NULL);
CREATE UNIQUE INDEX users_email_lower ON users (lower(email));
SELECT id FROM users WHERE lower(email) = lower('Ana@Example.com');
```

The unique expression index also enforces "no two accounts whose emails differ only by case".

## Covering indexes with INCLUDE

An **index-only scan** answers a query from the index alone, without visiting the table. That requires every needed column to be in the index and the table pages to be marked all-visible (VACUUM maintains this, as the next lesson explains). `INCLUDE` adds payload columns that are stored in the index but are not part of the search key:

```sql
CREATE INDEX bookings_clinic_time_cover ON bookings (clinic_id, starts_at) INCLUDE (status);
VACUUM ANALYZE bookings;   -- updates statistics and the visibility map
EXPLAIN SELECT starts_at, status FROM bookings WHERE clinic_id = 3 ORDER BY starts_at;
-- Index Only Scan using bookings_clinic_time_cover on bookings ... Index Cond: (clinic_id = 3)
```

Included columns do not affect sort order or uniqueness, so they are a cheap way to cover a hot query. `INCLUDE` works with B-tree, GiST and SP-GiST indexes.

## Every index has a price

Each index must be updated on every INSERT and on UPDATEs that change indexed columns, it takes disk and cache space, and it can stop PostgreSQL from using cheap **HOT** (heap-only tuple) updates. Before adding an index, find the query it serves in `pg_stat_statements`; after adding it, check `pg_stat_user_indexes.idx_scan` to confirm it is used, and drop indexes that stay at zero.

```sql
SELECT indexrelname, idx_scan FROM pg_stat_user_indexes WHERE relname = 'bookings';
```
