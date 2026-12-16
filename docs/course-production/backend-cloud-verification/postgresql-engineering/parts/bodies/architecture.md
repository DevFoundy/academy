In [Databases and SQL](#/course/databases-sql) you treated the database as one box that answers queries. That model is enough for writing SELECT statements. It breaks down the first time you have to answer questions like "why can this user see that table?", "why did my migration hang?" or "what exactly does a backup contain?". This lesson gives you the map of a PostgreSQL server that the rest of the course builds on.

## From cluster to column

A PostgreSQL installation runs one **server process** that manages one **cluster**. A cluster is not a group of machines here: it is the PostgreSQL word for one data directory plus the server that owns it. Inside a cluster the hierarchy is:

| Level | What it is | Shared with |
|---|---|---|
| Cluster | One data directory, one port, one set of roles | Everything below |
| Database | An isolated namespace you connect to | Nothing: a connection sees exactly one database |
| Schema | A folder of tables, views, functions inside a database | Other schemas in the same database |
| Table | Rows and columns | Indexes, constraints, policies |

Two consequences surprise people. First, **roles belong to the cluster, not to a database**. The role `app_user` exists in every database on that server, although its privileges are granted per object. Second, a query cannot join tables across two databases in the same cluster. If two parts of your system need to join their data, they belong in two schemas of one database, not in two databases.

## Schemas and the search_path

When you write `SELECT * FROM invoices`, PostgreSQL has to decide *which* `invoices`. It walks the `search_path` setting, a list of schemas, and uses the first schema that contains a matching name.

```sql
CREATE SCHEMA billing;
CREATE TABLE billing.invoices (id bigint PRIMARY KEY, total numeric(12,2) NOT NULL);
CREATE TABLE public.invoices (id bigint PRIMARY KEY, note text);

SHOW search_path;                       -- "$user", public
SELECT count(*) FROM invoices;          -- resolves to public.invoices

SET search_path = billing, public;
SELECT count(*) FROM invoices;          -- now resolves to billing.invoices
SELECT current_schema();                -- billing
```

The default `search_path` is `"$user", public`: a schema named after the current role if one exists, then `public`. This is convenient and also a trap. Code that works in your session can read a different table when another role, with another `search_path`, runs it. Production code, and especially functions marked `SECURITY DEFINER`, should schema-qualify names (`billing.invoices`) or pin `search_path` explicitly.

## Processes, memory and the WAL

PostgreSQL uses a **process per connection**. When a client connects, the main server process (historically called the postmaster) starts a dedicated **backend** process for it. Background processes run alongside: the checkpointer, the background writer, the WAL writer, autovacuum workers and, if configured, WAL senders for replicas.

Each backend has its own private memory for sorting and hashing (sized by `work_mem`), and all backends share a block cache called **shared buffers**. Because every connection is a real operating-system process with its own memory, thousands of idle connections are expensive. That single fact is why connection pooling, covered in Module 4, exists.

When a transaction changes a row, PostgreSQL does not write the changed table page to disk immediately. It first appends a description of the change to the **write-ahead log (WAL)** and, at commit, makes sure that log record is durable. The modified data pages are written later, in bulk, at a **checkpoint**. If the server crashes, it replays the WAL from the last checkpoint to rebuild any change that had committed. The same WAL stream is what replicas consume and what point-in-time recovery replays, so you will meet it again in the operations lesson.

```sql
SELECT pg_current_wal_lsn();            -- current position in the WAL, e.g. 0/1A2B3C8
SELECT current_database(), current_user;
```

## A common misconception

"PostgreSQL writes every change to the table file before it says COMMIT" is a natural assumption and it is wrong. The commit is durable because the *log* is on disk, not because the table is. This is why turning off `fsync` to "speed things up" risks corrupting the whole cluster after a power cut: the WAL is the source of truth during recovery.

:::note Versions in this course
Every SQL example in the lessons was run on PostgreSQL 19.0 (through PGlite, a WebAssembly build). As of December 2026 the PostgreSQL project supports major versions 15, 16, 17, 18 and 19, each for five years after its first release ([versioning policy](https://www.postgresql.org/support/versioning/)). Version 14 reached end of life in November 2026. When a feature needs a newer major version than 15, a note says so.
:::

:::tip Where the in-app exercises run
The browser exercises in this course run on SQLite, not PostgreSQL. Only portable SQL is used there, and each exercise says so. PostgreSQL-only behaviour is practised through prediction, classification and debugging tasks instead.
:::
