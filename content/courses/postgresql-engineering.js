/*
 * PostgreSQL and Relational Database Engineering (draft).
 * Single-session SQL in lesson bodies verified on PGlite (PostgreSQL 19.0, later edits on 17.5); see
 * docs/course-production/postgresql-engineering-references.md.
 */
export default {
  id: "postgresql-engineering",
  version: 1,
  status: "published",
  title: "PostgreSQL and Relational Database Engineering",
  subtitle: "Design, query, tune and secure PostgreSQL for production systems",
  summary: "Go beyond basic SQL: engineer PostgreSQL schemas with real constraints, change them safely, read query plans, handle concurrency correctly and lock data down with roles and row-level security.",
  description: `You already know how to query and design a small relational database. This course teaches what changes when that database runs a real product: many users at once, tables with millions of rows, schema changes during business hours, several customers sharing one system, and personal data that must stay private.

You will work with PostgreSQL itself: its architecture and tooling, its type system and jsonb, constraints that enforce multi-row rules, migrations that do not lock out users, CTEs and window functions, full-text search, EXPLAIN plans, index design, vacuum, pooling, partitioning, isolation levels, row locks, roles, row-level security, backups and encrypted connections.

Every single-session SQL example in the lessons was run on a PostgreSQL 17 or 19 build. Browser exercises run on SQLite, so runnable exercises use portable SQL and PostgreSQL-only features are practised through prediction, classification and debugging. The capstone is a multi-tenant appointment-booking database built on a free local PostgreSQL install; no paid service is required.`,
  school: "cs",
  track: "Backend & Cloud",
  level: "intermediate",
  audience: "Developers who know basic SQL and want to design, operate and secure PostgreSQL databases behind real applications.",
  updated: "2026-12",
  tags: [
    "postgresql",
    "sql",
    "databases",
    "indexing",
    "explain",
    "transactions",
    "row-level security",
    "backups",
    "jsonb",
    "performance",
  ],
  skills: [
    "Design PostgreSQL schemas with types and constraints that enforce business rules",
    "Plan and run schema migrations without blocking production traffic",
    "Write CTEs, recursive queries, window functions, upserts and full-text search",
    "Diagnose slow queries with EXPLAIN (ANALYZE, BUFFERS) and design indexes",
    "Handle concurrency with the right isolation level, row locks and retries",
    "Secure PostgreSQL with least-privilege roles, row-level security, backups and TLS",
  ],
  objectives: [
    "Explain how a PostgreSQL cluster, its databases, schemas, processes and WAL fit together",
    "Choose data types and constraints, including exclusion constraints, that keep data correct under concurrency",
    "Apply schema changes safely using transactional DDL, lock timeouts, CONCURRENTLY and NOT VALID",
    "Read query plans and choose B-tree, GIN, GiST, BRIN, partial, expression and covering indexes",
    "Select isolation levels, use SKIP LOCKED queues and retry serialization failures correctly",
    "Build multi-tenant isolation with roles and row-level security, and plan backups, PITR and privacy controls",
  ],
  prerequisites: {
    courses: ["databases-sql"],
    knowledge: [
      "Comfortable writing SELECT queries with joins, GROUP BY and basic INSERT/UPDATE/DELETE",
      "Able to run commands in a terminal",
    ],
  },
  resources: [
    {
      title: "PostgreSQL documentation (current)",
      url: "https://www.postgresql.org/docs/current/",
      note: "The official manual for the latest release",
    },
    {
      title: "PostgreSQL versioning policy",
      url: "https://www.postgresql.org/support/versioning/",
      note: "Which major versions are supported and until when",
    },
    {
      title: "PostgreSQL release notes",
      url: "https://www.postgresql.org/docs/release/",
      note: "What changed in each version",
    },
    {
      title: "PostgreSQL downloads",
      url: "https://www.postgresql.org/download/",
      note: "Official packages and installers",
    },
    {
      title: "PgBouncer documentation",
      url: "https://www.pgbouncer.org/config.html",
      note: "Connection pooler configuration",
    },
    {
      title: "PGlite",
      url: "https://pglite.dev/",
      note: "PostgreSQL in WebAssembly for single-connection experiments",
    },
  ],
  glossary: [
    {
      term: "Cluster",
      definition: "One PostgreSQL data directory and server; it contains many databases and one set of roles.",
    },
    {
      term: "WAL",
      definition: "Write-ahead log: the durable record of changes used for crash recovery, replication and point-in-time recovery.",
    },
    {
      term: "MVCC",
      definition: "Multi-version concurrency control: updates create new row versions and transactions read from snapshots.",
    },
    {
      term: "Exclusion constraint",
      definition: "A constraint forbidding any two rows for which all listed operator comparisons are true, such as overlapping bookings for one room.",
    },
    {
      term: "GIN index",
      definition: "An inverted index over the elements inside values such as jsonb documents, arrays and tsvectors.",
    },
    {
      term: "BRIN index",
      definition: "A tiny index of per-block-range summaries, effective when values follow the table's physical order.",
    },
    {
      term: "Partial index",
      definition: "An index over only the rows that satisfy a WHERE condition.",
    },
    {
      term: "Row-level security",
      definition: "Per-table policies that restrict which rows each role can read or write.",
    },
    {
      term: "Serialization failure",
      definition: "SQLSTATE 40001: a transaction aborted to preserve isolation, to be retried from the start.",
    },
    {
      term: "Point-in-time recovery",
      definition: "Restoring a base backup and replaying archived WAL up to a chosen moment.",
    },
    {
      term: "Connection pooler",
      definition: "A proxy such as PgBouncer that shares a few server connections among many clients.",
    },
    {
      term: "Bloat",
      definition: "Table or index space held by dead or reusable row versions beyond what live data needs.",
    },
  ],
  modules: [
    {
      id: "postgres-in-practice",
      title: "PostgreSQL in practice",
      summary: "How a PostgreSQL server is organised, how to work with it from psql, and the types and JSON features that shape every schema.",
      lessons: [
        {
          id: "architecture",
          title: "Clusters, databases, schemas and the WAL",
          objectives: [
            "Describe the cluster, database, schema and table hierarchy and what each level shares",
            "Predict how search_path resolves an unqualified table name",
            "Explain why the write-ahead log makes commits durable",
          ],
          body: `In [Databases and SQL](#/course/databases-sql) you treated the database as one box that answers queries. That model is enough for writing SELECT statements. It breaks down the first time you have to answer questions like "why can this user see that table?", "why did my migration hang?" or "what exactly does a backup contain?". This lesson gives you the map of a PostgreSQL server that the rest of the course builds on.

## From cluster to column

A running PostgreSQL **server** manages one **cluster**. A cluster is not a group of machines here: it is the PostgreSQL word for one data directory plus the server that owns it. Inside a cluster the hierarchy is:

| Level | What it is | Shared with |
|---|---|---|
| Cluster | One data directory, one port, one set of roles | Everything below |
| Database | An isolated namespace you connect to | Nothing: a connection sees exactly one database |
| Schema | A folder of tables, views, functions inside a database | Other schemas in the same database |
| Table | Rows and columns | Indexes, constraints, policies |

Two consequences surprise people. First, **roles belong to the cluster, not to a database**. The role \`app_user\` exists in every database on that server, although its privileges are granted per object. Second, a query cannot join tables across two databases in the same cluster, unless you add an extension such as \`postgres_fdw\`, which works like a remote connection. If two parts of your system need to join their data, they belong in two schemas of one database, not in two databases.

## Schemas and the search_path

When you write \`SELECT * FROM invoices\`, PostgreSQL has to decide *which* \`invoices\`. It walks the \`search_path\` setting, a list of schemas, and uses the first schema that contains a matching name.

\`\`\`sql
CREATE SCHEMA billing;
CREATE TABLE billing.invoices (id bigint PRIMARY KEY, total numeric(12,2) NOT NULL);
CREATE TABLE public.invoices (id bigint PRIMARY KEY, note text);

SHOW search_path;                       -- "$user", public
SELECT count(*) FROM invoices;          -- resolves to public.invoices

SET search_path = billing, public;
SELECT count(*) FROM invoices;          -- now resolves to billing.invoices
SELECT current_schema();                -- billing
\`\`\`

The default \`search_path\` is \`"$user", public\`: a schema named after the current role if one exists, then \`public\`. This is convenient and also a trap. Code that works in your session can read a different table when another role, with another \`search_path\`, runs it. Production code, and especially functions marked \`SECURITY DEFINER\`, should schema-qualify names (\`billing.invoices\`) or pin \`search_path\` explicitly.

## Processes, memory and the WAL

PostgreSQL uses a **process per connection**. When a client connects, the main server process (historically called the postmaster) starts a dedicated **backend** process for it. Background processes run alongside: the checkpointer, the background writer, the WAL writer, autovacuum workers and, if configured, WAL senders for replicas.

Each backend has its own private memory for sorting and hashing (sized by \`work_mem\`), and all backends share a block cache called **shared buffers**. Because every connection is a real operating-system process with its own memory, thousands of idle connections are expensive. That single fact is why connection pooling, covered in Module 4, exists.

When a transaction changes a row, PostgreSQL does not write the changed table page to disk immediately. It first appends a description of the change to the **write-ahead log (WAL)** and, at commit, makes sure that log record is durable. The modified data pages are written later, in bulk, at a **checkpoint**. If the server crashes, it replays the WAL from the last checkpoint to rebuild any change that had committed. The same WAL stream is what replicas consume and what point-in-time recovery replays, so you will meet it again in the operations lesson.

\`\`\`sql
SELECT pg_current_wal_lsn();            -- current position in the WAL, e.g. 0/1A2B3C8
SELECT current_database(), current_user;
\`\`\`

## A common misconception

"PostgreSQL writes every change to the table file before it says COMMIT" is a natural assumption and it is wrong. The commit is durable because the *log* is on disk, not because the table is. This is why turning off \`fsync\` to "speed things up" risks corrupting the whole cluster after a power cut: the WAL is the source of truth during recovery.

:::note Versions in this course
Every single-session SQL example in the lessons was run on PostgreSQL 17 or 19 (through PGlite, a WebAssembly build). Examples that need two sessions, or a server set up in a special way, say so. As of December 2026 the PostgreSQL project supports major versions 15, 16, 17, 18 and 19, each for five years after its first release ([versioning policy](https://www.postgresql.org/support/versioning/)). Version 14 reached end of life in November 2026. When a feature needs a newer major version than 15, a note says so.
:::

:::tip Where the in-app exercises run
The browser exercises in this course run on SQLite, not PostgreSQL. Only portable SQL is used there, and each exercise says so. PostgreSQL-only behaviour is practised through prediction, classification and debugging tasks instead.
:::`,
          keyTerms: [
            {
              term: "Cluster",
              definition: "One PostgreSQL data directory and the server that manages it; it holds many databases and one set of roles.",
            },
            {
              term: "search_path",
              definition: "The ordered list of schemas PostgreSQL searches to resolve an unqualified object name.",
            },
            {
              term: "Write-ahead log (WAL)",
              definition: "An append-only log of changes that is made durable before the data files, used for crash recovery, replication and point-in-time recovery.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each component to its job",
            prompt: "Match each part of a PostgreSQL server to what it does.",
            pairs: [
              ["Backend process", "Serves exactly one client connection"],
              ["Shared buffers", "Block cache shared by every connection"],
              ["Write-ahead log", "Durable record of changes, replayed after a crash"],
              ["Checkpointer", "Periodically flushes changed data pages to the table files"],
              ["search_path", "Decides which schema an unqualified table name refers to"],
              ["Role", "Cluster-wide identity that privileges are granted to"],
            ],
            explain: "Connections get their own backend process; the cache is shared; commits are durable through the WAL, while data pages are written later at checkpoints. search_path resolves names, and roles exist once per cluster.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Which query runs, and against which table?",
              scenario: "A database has `billing.invoices` and `public.invoices`. A reporting role runs `SELECT count(*) FROM invoices;` with `search_path` set to `\"$user\", public`. No schema is named after the reporting role.",
              options: [
                "It counts rows in public.invoices, the first match on the path",
                "It counts rows in billing.invoices, because that schema was created first",
                "It fails with an ambiguity error because two tables share the name",
                "It counts rows in both tables, because unqualified names union matches",
              ],
              answer: 0,
              feedback: [
                "Correct. \"$user\" matches no schema, so public is the first schema on the path that contains invoices.",
                "Creation order is irrelevant. Only the order of schemas in search_path matters.",
                "PostgreSQL never reports ambiguity here. It takes the first match in search_path order.",
                "Name resolution picks a single object. It never combines tables.",
              ],
              explain: "search_path is walked in order and the first schema containing the name wins. Schema-qualify names in production code so the answer never depends on a session setting.",
            },
            {
              type: "single",
              prompt: "A transaction commits successfully and the server loses power one second later. Why is the committed change not lost?",
              options: [
                "The table page was written to disk before COMMIT returned to the client",
                "The WAL record for the change was flushed to disk before COMMIT returned",
                "A replica always receives the change before the primary acknowledges it",
                "Shared buffers survive a power cut because they are stored in a file",
              ],
              answer: 1,
              feedback: [
                "Data pages are written later, at checkpoints. Durability comes from the log, not the table file.",
                "Correct. Crash recovery replays the WAL from the last checkpoint, restoring every committed change.",
                "Replication is optional and asynchronous by default. A single server is still durable on its own.",
                "Shared buffers are memory. Their contents are lost on power failure.",
              ],
              explain: "PostgreSQL makes the WAL durable at commit and writes table pages later. Recovery rebuilds data pages from the WAL.",
            },
          ],
          takeaways: [
            "Roles are cluster-wide; databases are isolated; schemas organise objects inside one database.",
            "search_path picks the first matching schema, so qualify names in production code.",
            "Each connection is an operating-system process, which is why pooling matters.",
            "Commits are durable because the WAL is flushed; data pages follow at checkpoints.",
          ],
          resources: [
            {
              title: "Schemas (PostgreSQL docs)",
              url: "https://www.postgresql.org/docs/current/ddl-schemas.html",
              note: "search_path and the public schema",
            },
            {
              title: "Reliability and the Write-Ahead Log",
              url: "https://www.postgresql.org/docs/current/wal-intro.html",
              note: "Why WAL makes commits durable",
            },
          ],
        },
        {
          id: "psql-and-tooling",
          title: "psql, connection strings and a free local server",
          objectives: [
            "Set up a free local PostgreSQL with native packages, Postgres.app, Docker or PGlite",
            "Read a connection URI and keep it out of source control",
            "Use psql meta-commands to inspect what the database actually contains",
            "Run migration scripts so that a failure stops and rolls back",
          ],
          body: `Graphical clients are pleasant, but every PostgreSQL engineer eventually lands on a server with nothing but a terminal. \`psql\`, the interactive client that ships with PostgreSQL, is the tool you can rely on being there. It is also the fastest way to answer "what does this table actually look like?" because it asks the system catalogues directly instead of trusting your migration files.

## Getting a free local server

You need a local PostgreSQL to follow the capstone. None of these options needs a paid account:

- **Native packages.** The PostgreSQL download page links official packages and installers for Linux distributions, macOS and Windows. On Linux, the project's own package repositories (linked from that page) let you choose a specific major version instead of whatever your distribution happens to ship.
- **Postgres.app** on macOS: a full PostgreSQL installation packaged as a standard Mac app. It is maintained outside the PostgreSQL project, so check its site for the versions it currently offers.
- **Docker** with the official \`postgres\` image, if you already use containers. Pin a major version tag such as \`postgres:18\` rather than \`latest\`, so an image update never silently moves you to a new major version.
- **PGlite** for quick experiments: PostgreSQL compiled to WebAssembly, run from Node.js or a browser with no server. It is single-user and single-connection, so it cannot demonstrate locking between sessions, but every single-session example in this course was checked on it.

\`\`\`bash
# Docker: a throwaway local server. The password is a local development value only.
docker run --name pg-dev -e POSTGRES_PASSWORD=dev-only-change-me \\
  -p 127.0.0.1:5432:5432 -d postgres:18   # 127.0.0.1 keeps the port private to this computer

psql "postgresql://postgres@localhost:5432/postgres"
\`\`\`

Give each lesson its own database, because table names such as \`appointments\` and \`events\` repeat with different columns. In \`psql\`:

\`\`\`text
CREATE DATABASE lesson_jsonb;
\\c lesson_jsonb
\`\`\`

:::warning Managed hosting is optional
Cloud providers sell managed PostgreSQL, and some have free tiers whose limits change often. Nothing in this course requires one. If you choose to try a host, check its current pricing page first and never put a production connection string into a learning project.
:::

## Connection strings

Drivers, ORMs and \`psql\` all accept a connection URI:

\`\`\`text
postgresql://app_user:change-me@localhost:5432/app?sslmode=verify-full
            └─ user ─┘└ pass ─┘ └─ host ─┘└port┘└db┘└─ parameters ─┘
\`\`\`

Treat the whole string as a secret, because it usually contains the password. Keep it in an environment variable such as \`DATABASE_URL\`, loaded from a git-ignored file in development and from your platform's secret store in production. \`psql\` can also read passwords from a \`~/.pgpass\` file so they never appear on the command line or in shell history. The shell expands \`"$DATABASE_URL"\` before \`psql\` starts, so on a shared machine leave the password out of that variable and put it in \`~/.pgpass\` (run \`chmod 600\` on it, or libpq ignores the file). The \`sslmode\` parameter controls whether the connection is encrypted and whether the server's certificate is checked; the security lesson in Module 5 explains which value to use.

## The meta-commands you will use daily

Lines that start with a backslash are **meta-commands**. \`psql\` handles them itself, usually by running catalogue queries for you; the server never sees the backslash.

\`\`\`text
\\l                 list databases
\\c app             connect to database "app"
\\dn                list schemas
\\dt billing.*      list tables in schema billing
\\d billing.invoices   columns, types, defaults, indexes, constraints, policies
\\di                list indexes
\\du                list roles and their attributes
\\x auto            switch to expanded output for wide rows
\\timing on         print how long each statement took
\\e                 edit the last query in $EDITOR
\\i schema.sql      run a file
\\q                 quit
\`\`\`

\`\\d tablename\` is the single most useful one. It shows the table as the server sees it right now, including indexes marked \`INVALID\` after a failed concurrent build, which your migration files will never show you.

Add \`+\` for more detail (\`\\d+\`, \`\\dt+\`) such as storage sizes and descriptions. If you want to learn the catalogues, start \`psql\` with \`-E\` and it prints the SQL behind each meta-command.

## Running scripts safely

For migration and seed files, two flags prevent half-applied changes:

\`\`\`bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 --single-transaction -f migrate_001.sql
\`\`\`

\`ON_ERROR_STOP=1\` makes \`psql\` stop at the first error instead of carrying on and running later statements against a broken schema. \`--single-transaction\` wraps the whole file in one transaction, so a failure rolls everything back. Without these flags, \`psql\` reports an error and continues, which is the opposite of what you want from a migration.

## A misconception about tools

"My ORM shows the schema, so I don't need \`psql\`." The ORM shows what its model files *say* the schema is. \`\\d\` shows what the database *is*. When those disagree, for example after a hotfix applied by hand, only the second one tells you why production behaves differently from your laptop.

:::note psql versions
A newer \`psql\` can usually connect to older servers, but meta-commands are tied to catalogue layouts. Use a \`psql\` whose major version is at least the server's.
:::`,
          keyTerms: [
            {
              term: "Meta-command",
              definition: "A psql command starting with a backslash, handled by psql itself rather than sent to the server as SQL.",
            },
            {
              term: "Connection URI",
              definition: "A string such as postgresql://user:pass@host:5432/db that holds everything a client needs to connect, often including a secret.",
            },
            {
              term: "ON_ERROR_STOP",
              definition: "A psql variable that makes script execution stop at the first error.",
            },
          ],
          exercise: {
            type: "match",
            title: "Pick the right psql command",
            prompt: "Match each task to the psql meta-command or option that does it.",
            pairs: [
              ["See columns, indexes and constraints of one table", "\\d table_name"],
              ["List roles and their attributes", "\\du"],
              ["Switch to expanded output for very wide rows", "\\x auto"],
              ["Show the catalogue SQL behind backslash commands", "psql -E"],
              ["Stop a script at the first failing statement", "-v ON_ERROR_STOP=1"],
              ["Show how long each statement took", "\\timing on"],
            ],
            explain: "\\d describes an object as the server sees it; \\du lists roles; \\x auto expands wide output; -E echoes hidden catalogue queries; ON_ERROR_STOP halts scripts on error; \\timing reports durations.",
          },
          check: [
            {
              type: "single",
              prompt: "A teammate runs `psql \"$DATABASE_URL\" -f migrate.sql`. Statement 3 of 10 fails. What happens by default?",
              options: [
                "psql reports the error and keeps running statements 4 to 10",
                "psql stops immediately and rolls back statements 1 and 2",
                "psql stops immediately but keeps statements 1 and 2 committed",
                "psql retries statement 3 until it succeeds, then continues",
              ],
              answer: 0,
              feedback: [
                "Correct. Without ON_ERROR_STOP, psql prints the error and carries on, which can leave a half-applied migration.",
                "That needs both -v ON_ERROR_STOP=1 and --single-transaction. Neither is the default.",
                "Stopping requires ON_ERROR_STOP=1. By default psql does not stop at all.",
                "psql never retries statements automatically.",
              ],
              explain: "Use -v ON_ERROR_STOP=1 and --single-transaction for migrations so a failure stops the script and rolls the whole file back.",
            },
            {
              type: "multi",
              prompt: "Which practices keep a PostgreSQL connection string safe? Select all that apply.",
              options: [
                "Load it from an environment variable such as DATABASE_URL",
                "Keep the development value in a git-ignored file",
                "Commit it to the README so new developers can connect quickly",
                "Type the full URI as a psql argument on a shared server",
                "Use a ~/.pgpass file instead of typing the password on the command line",
              ],
              answers: [0, 1, 4],
              feedback: [
                "Correct. The code reads the value at run time and never contains it.",
                "Correct. Development values still leak if committed, so keep them out of git.",
                "A committed password is exposed to everyone with repository access, forever, in history.",
                "Arguments can appear in shell history and process listings, where other users may read them.",
                "Correct. Command-line arguments can appear in shell history and process listings.",
              ],
              explain: "A connection URI usually contains a password, so it is a secret: keep it in environment variables, git-ignored files or a password file, never in the repository.",
            },
          ],
          takeaways: [
            "Native packages, Postgres.app, Docker and PGlite all give you PostgreSQL without a paid account.",
            "A connection string is a secret: environment variable in, repository out.",
            "\\d shows the real schema, including invalid indexes your migrations never mention.",
            "Run migrations with ON_ERROR_STOP and --single-transaction.",
          ],
          resources: [
            {
              title: "psql reference",
              url: "https://www.postgresql.org/docs/current/app-psql.html",
              note: "Every meta-command and option",
            },
            {
              title: "Connection strings (libpq)",
              url: "https://www.postgresql.org/docs/current/libpq-connect.html",
              note: "URI format and parameters such as sslmode",
            },
          ],
        },
        {
          id: "data-types",
          title: "Data types that prevent bugs",
          objectives: [
            "Choose numeric or integer cents for money and explain why float is wrong",
            "Use timestamptz for instants and explain what plain timestamp loses",
            "Choose between identity columns, UUIDs, enums, lookup tables and arrays",
          ],
          body: `SQLite, which you used in [Databases and SQL](#/course/databases-sql), is relaxed about types: it will happily store text in an INTEGER column. PostgreSQL is strict, and its type system is one of its biggest strengths. Picking the right type is a design decision that is expensive to reverse once a table holds millions of rows, so this lesson concentrates on the choices that cause real production bugs.

## Money: numeric, never float

\`real\` and \`double precision\` are binary floating-point types. They are fast and fine for measurements, but they cannot represent most decimal fractions exactly.

\`\`\`sql
SELECT 0.1::float8 + 0.2::float8 = 0.3::float8 AS float_equal,     -- false
       0.1::numeric + 0.2::numeric = 0.3::numeric AS numeric_equal;  -- true
SELECT sum(0.1::float8) FROM generate_series(1, 10);                 -- 0.9999999999999999
SELECT sum(0.1::numeric) FROM generate_series(1, 10);                -- 1.0
\`\`\`

The PostgreSQL documentation says it directly: for exact storage and calculations, such as monetary amounts, use \`numeric\`. Declare a precision and scale, for example \`numeric(12,2)\`, so that the database rejects a value with too many digits rather than you discovering it in a reconciliation report. Storing integer cents in a \`bigint\` is an equally sound choice when every amount has the same currency scale. Avoid the \`money\` type: its output depends on the \`lc_monetary\` locale setting, which makes it awkward across environments.

## text versus varchar(n)

In PostgreSQL, \`text\`, \`varchar(n)\` and \`char(n)\` share the same storage, and the documentation states there is no performance difference among them apart from the blank-padding of \`char(n)\`. So choose on meaning, not speed. \`varchar(255)\` copied from another database is not an optimisation; it is an arbitrary limit that will one day reject a legitimate value. When a limit is a real business rule, write it as a named CHECK so the error message explains itself:

\`\`\`sql
CREATE TABLE customers (
  id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name     text NOT NULL,
  country  text NOT NULL CONSTRAINT country_is_iso2 CHECK (country ~ '^[A-Z]{2}$')
);
\`\`\`

## timestamptz versus timestamp

This is the most common type bug in PostgreSQL applications. \`timestamp with time zone\` (\`timestamptz\`) represents an absolute instant: PostgreSQL converts the input to UTC for storage and converts it back to the session's \`TimeZone\` when displaying it. \`timestamp\` (without time zone) is a wall-clock reading with no zone at all.

\`\`\`sql
SET TimeZone = 'UTC';
SELECT '2026-03-29 09:00:00+02'::timestamptz;   -- 2026-03-29 07:00:00+00
SET TimeZone = 'Asia/Tokyo';
SELECT '2026-03-29 09:00:00+02'::timestamptz;   -- 2026-03-29 16:00:00+09 (same instant)
SELECT '2026-03-29 09:00:00+02'::timestamp;     -- 2026-03-29 09:00:00 (offset silently ignored)
\`\`\`

The last line shows the danger: the \`+02\` offset is discarded without an error. Use \`timestamptz\` for events that happened at an instant (created, paid, booked). Use \`date\` for calendar dates such as a birthday. Plain \`timestamp\` is right only for genuine wall-clock values such as "the shop opens at 09:00 local time", usually stored together with a time-zone name.

## Keys: identity columns and UUIDs

For integer keys, prefer the SQL-standard identity syntax to the older \`serial\` pseudo-type:

\`\`\`sql
CREATE TABLE orders (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  public_id   uuid NOT NULL DEFAULT gen_random_uuid() UNIQUE,
  placed_at   timestamptz NOT NULL DEFAULT now()
);
INSERT INTO orders DEFAULT VALUES RETURNING id, placed_at;
INSERT INTO orders (id) VALUES (999);  -- ERROR: cannot insert a non-DEFAULT value into column "id"
\`\`\`

\`GENERATED ALWAYS\` rejects hand-written ids unless the statement says \`OVERRIDING SYSTEM VALUE\`, which protects you from scripts that collide with the sequence. Use \`bigint\`, not \`integer\`: running out of 2.1 billion ids on a busy table is a real outage. A UUID is useful when ids must be generated outside the database or exposed publicly without revealing how many rows exist.

:::note UUID functions by version
\`gen_random_uuid()\` (random, version 4) is built in on every supported release. \`uuidv7()\`, which produces time-ordered UUIDs that keep B-tree inserts close together, was added in PostgreSQL 18.
:::

## Enums, lookup tables and arrays

An \`enum\` type is compact and validated, but you can only add or rename values; you cannot remove a value without recreating the type. Use an enum for small sets that only grow, such as a status column. Use a **lookup table** with a foreign key when the values carry attributes (a display label, a sort order) or when non-developers need to change them. A \`CHECK (status IN (...))\` is a third, migration-friendly option.

\`\`\`sql
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'cancelled');
ALTER TYPE booking_status ADD VALUE 'no_show';
SELECT enum_range(NULL::booking_status);
\`\`\`

Arrays (\`text[]\`, \`int[]\`) are fine for small, ordered values that you always read together, such as a post's tags. Once you need to query "which rows contain X" across many rows, add a GIN index or, if the elements have their own attributes, move them into a child table.`,
          keyTerms: [
            {
              term: "numeric",
              definition: "An exact decimal type with user-specified precision and scale, recommended for money.",
            },
            {
              term: "timestamptz",
              definition: "timestamp with time zone: an absolute instant stored in UTC and displayed in the session time zone.",
            },
            {
              term: "Identity column",
              definition: "An integer column filled from an implicit sequence, declared with GENERATED ALWAYS or BY DEFAULT AS IDENTITY.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict the floating-point result",
            language: "sql",
            code: "SELECT 0.1::float8 + 0.2::float8 = 0.3::float8;",
            prompt: "In psql, PostgreSQL prints booleans as `t` or `f`. What does this query print?",
            accept: ["f", "false"],
            explain: "Binary floating point cannot represent 0.1, 0.2 or 0.3 exactly, so the sum differs from 0.3 in the last bits and the comparison is false. The same comparison with numeric is true.",
          },
          check: [
            {
              type: "scenario",
              prompt: "What went wrong?",
              scenario: "A booking API stores `starts_at` in a `timestamp` (without time zone) column. A client in Berlin sends `2026-06-01 10:00:00+02`. A client in Tokyo later reads the booking as 10:00 local time and joins seven hours early.",
              options: [
                "The +02 offset was discarded, so the stored value is a bare wall-clock time",
                "The Tokyo client's session TimeZone converted the value from UTC incorrectly",
                "timestamp stores UTC, so the API should have added the offset before storing",
                "The column needed timestamp(0) to round away the seconds and the offset",
              ],
              answer: 0,
              feedback: [
                "Correct. Casting to timestamp ignores the offset, so 10:00 with no zone is stored. timestamptz would have stored the instant.",
                "Plain timestamp involves no conversion at all; that is exactly the problem.",
                "It is timestamptz that is stored as UTC. Plain timestamp stores no zone information.",
                "Precision controls fractional seconds. It has nothing to do with time zones.",
              ],
              explain: "Use timestamptz for instants. Plain timestamp silently drops offsets and stores a wall-clock reading.",
            },
            {
              type: "single",
              prompt: "Your `status` values will grow over time, and product managers want to rename labels and add a sort order without a deployment. Which design fits best?",
              options: [
                "A Postgres enum type, because enum values can be renamed and reordered later",
                "A lookup table with a foreign key, because its rows can carry labels and order",
                "A varchar(20) column, because the length limit validates the allowed values",
                "A text[] array column, because each row can then hold every possible status",
              ],
              answer: 1,
              feedback: [
                "Enum values can be renamed but not removed or reordered without recreating the type, and they carry no extra attributes.",
                "Correct. A lookup table holds attributes such as label and sort order, and data changes need no schema migration.",
                "A length limit does not restrict which words are allowed.",
                "An array per row stores many values. It does not model one status from an allowed set.",
              ],
              explain: "Lookup tables suit value sets that carry attributes or are edited as data. Enums suit small sets that only grow.",
            },
          ],
          takeaways: [
            "Use numeric(p,s) or integer cents for money; floats are inexact.",
            "Use timestamptz for instants; plain timestamp silently drops offsets.",
            "Prefer bigint identity columns; use UUIDs when ids are generated outside the database or exposed.",
            "Enums only grow; lookup tables carry attributes; arrays suit small values read together.",
          ],
          resources: [
            {
              title: "Numeric types",
              url: "https://www.postgresql.org/docs/current/datatype-numeric.html",
              note: "Why float is inexact and numeric is exact",
            },
            {
              title: "Date/time types",
              url: "https://www.postgresql.org/docs/current/datatype-datetime.html",
              note: "How timestamptz is stored and displayed",
            },
          ],
        },
        {
          id: "jsonb",
          title: "jsonb: flexible data without losing control",
          objectives: [
            "Query jsonb with ->, ->>, @> and ? and avoid the -> versus ->> trap",
            "Choose between a GIN index, jsonb_path_ops and an expression index",
            "Decide when a JSON key should become a real column",
          ],
          body: `PostgreSQL can store JSON documents and query inside them with indexes. That makes it tempting to skip schema design altogether and put everything in one \`data jsonb\` column. This lesson shows what \`jsonb\` is genuinely good at, how to query and index it, and the signals that a value should have been a real column.

## json versus jsonb

PostgreSQL has two JSON types. \`json\` stores an exact copy of the input text, including whitespace and duplicate keys, and re-parses it on every access. \`jsonb\` stores a decomposed binary form: slightly slower to write, much faster to query, and indexable. The documentation recommends that most applications use \`jsonb\`. Note that \`jsonb\` does not preserve key order or duplicate keys (the last duplicate wins).

## The operators you need

\`\`\`sql
CREATE TABLE events (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id  bigint NOT NULL,
  kind       text NOT NULL,
  payload    jsonb NOT NULL
);
INSERT INTO events (tenant_id, kind, payload) VALUES
 (1, 'signup',   '{"plan": "pro",  "referrer": {"source": "newsletter"}, "tags": ["beta"]}'),
 (1, 'signup',   '{"plan": "free", "referrer": {"source": "search"}}'),
 (2, 'checkout', '{"plan": "pro",  "amount": 49.00, "tags": ["beta", "eu"]}');

SELECT payload -> 'referrer'                AS referrer_json,   -- jsonb: {"source": "newsletter"}
       payload ->> 'plan'                   AS plan_text,       -- text: pro
       payload #>> '{referrer,source}'      AS source_text      -- text at a path: newsletter
FROM events WHERE id = 1;

SELECT id FROM events WHERE payload @> '{"plan": "pro"}';       -- containment: ids 1 and 3
SELECT id FROM events WHERE payload ? 'amount';                 -- key exists: id 3
SELECT id FROM events WHERE payload -> 'tags' ? 'eu';           -- array element exists: id 3
\`\`\`

The difference between \`->\` and \`->>\` causes many bugs. \`->\` returns \`jsonb\`, so \`payload -> 'plan' = 'pro'\` makes PostgreSQL read \`'pro'\` as JSON, which it is not, and fails with an error, while \`payload ->> 'plan' = 'pro'\` compares text with text. Numbers need a cast: \`(payload ->> 'amount')::numeric > 40\`.

## Indexing jsonb with GIN

A B-tree index cannot help with "which documents contain this key-value pair". A **GIN** (generalised inverted) index can: it indexes every key and value inside each document.

\`\`\`sql
CREATE INDEX events_payload_gin ON events USING gin (payload);
-- supports @>, ?, ?| and ?&

CREATE INDEX events_payload_path ON events USING gin (payload jsonb_path_ops);
-- smaller and faster for @> (and the jsonpath operators @? and @@), but not for ? key-exists
\`\`\`

Pick the operator class from the queries you actually run. If every query is a containment check (\`@>\`), \`jsonb_path_ops\` is usually the better index. If you only ever filter on one field, an ordinary B-tree **expression index** is smaller still:

\`\`\`sql
CREATE INDEX events_plan_idx ON events ((payload ->> 'plan'));
SELECT count(*) FROM events WHERE payload ->> 'plan' = 'pro';
\`\`\`

The query must use the same expression as the index (\`payload ->> 'plan'\`) for the planner to consider it.

## Column or jsonb? A decision rule

\`jsonb\` is a strong fit for data whose shape you do not control or that varies per row: webhook payloads stored for auditing, third-party API responses, per-tenant custom fields, feature-flag settings. It is a poor fit for data that your application logic depends on. Move a key into a real column when any of these is true:

- You filter, join or sort on it in hot queries.
- It needs a constraint: NOT NULL, a foreign key, a uniqueness rule or a CHECK.
- It needs a declared type, such as \`numeric(12,2)\` or \`timestamptz\`, that \`jsonb\` will not enforce.
- Many rows repeat the same keys, so you pay the key-name storage in every row.

A hybrid is common and healthy: real columns for the identity, ownership and money fields, plus a \`jsonb\` column for genuinely flexible extras.

\`\`\`sql
ALTER TABLE events
  ADD CONSTRAINT payload_is_object CHECK (jsonb_typeof(payload) = 'object');
\`\`\`

That CHECK costs very little and stops arrays or bare strings from slipping into a column whose consumers expect an object.

## A misconception

"\`jsonb\` is schemaless, so migrations are free." The schema still exists; it has moved into every piece of code that reads the documents. Renaming a key means updating every row *and* every reader, without the database's help. With a real column, \`ALTER TABLE ... RENAME COLUMN\` is a quick catalogue change, views that use the column keep working, and \`DROP COLUMN\` refuses to run while a view still depends on it.

:::note Portability
\`jsonb\`, its operators and GIN indexes are PostgreSQL features. SQLite has JSON functions with different names and no GIN indexes, so this lesson's exercise is a classification task rather than runnable SQL.
:::`,
          keyTerms: [
            {
              term: "jsonb",
              definition: "PostgreSQL's binary JSON type: decomposed on write, fast to query and indexable.",
            },
            {
              term: "GIN index",
              definition: "Generalised inverted index: indexes every element inside composite values such as jsonb documents, arrays and tsvectors.",
            },
            {
              term: "Containment (@>)",
              definition: "An operator that tests whether one jsonb value contains another.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Real column or jsonb?",
            prompt: "An appointments product stores data about each booking. Classify each value as better stored in a real column or in a jsonb column.",
            categories: ["Real column", "jsonb column"],
            items: [
              {
                text: "The booking's tenant id, used in every query and every policy",
                category: "Real column",
              },
              {
                text: "The price charged, which finance sums every night",
                category: "Real column",
              },
              {
                text: "The raw webhook body from the payment provider, kept for audits",
                category: "jsonb column",
              },
              {
                text: "Optional per-tenant custom intake fields that differ for every clinic",
                category: "jsonb column",
              },
              {
                text: "The start time, used in an exclusion constraint against double booking",
                category: "Real column",
              },
              {
                text: "A third-party calendar sync response whose shape the vendor controls",
                category: "jsonb column",
              },
            ],
            explain: "Values that need constraints, declared types or hot-path filtering belong in columns. Shapes you do not control, or that vary per tenant, fit jsonb.",
          },
          check: [
            {
              type: "debug",
              prompt: "This query should return pro-plan signups but fails. Click the faulty line.",
              language: "sql",
              code: `SELECT id, payload ->> 'plan' AS plan
FROM events
WHERE kind = 'signup'
  AND payload -> 'plan' = 'pro';`,
              answerLine: 4,
              fix: "  AND payload ->> 'plan' = 'pro';",
              explain: "-> returns jsonb, so the comparison tries to parse 'pro' as JSON and fails. ->> returns text, which compares cleanly with a text literal.",
            },
            {
              type: "single",
              prompt: "Every query on `events.payload` is a containment check such as `payload @> '{\"plan\": \"pro\"}'`. Which index is the best fit?",
              options: [
                "A B-tree index on payload, the default index type",
                "A GIN index using the jsonb_path_ops operator class",
                "A hash index on payload, since the test is an equality",
                "A BRIN index on payload, since documents are inserted in order",
              ],
              answer: 1,
              feedback: [
                "B-tree compares whole values. It cannot answer whether a document contains a key-value pair.",
                "Correct. jsonb_path_ops supports @> with a smaller, faster index than the default GIN operator class.",
                "Containment is not equality of whole documents, so a hash index cannot help.",
                "BRIN summarises value ranges per block. It does not index keys inside documents.",
              ],
              explain: "GIN indexes the contents of composite values. jsonb_path_ops is specialised for containment and jsonpath operators but does not support the ? key-exists operators.",
            },
          ],
          takeaways: [
            "Use jsonb, not json, for data you query.",
            "-> returns jsonb and ->> returns text; cast ->> results for numbers.",
            "GIN (jsonb_ops or jsonb_path_ops) for containment; a B-tree expression index for one hot field.",
            "Promote keys to columns when they need constraints, declared types or hot-path filtering.",
          ],
          resources: [
            {
              title: "JSON types",
              url: "https://www.postgresql.org/docs/current/datatype-json.html",
              note: "jsonb storage, containment and GIN indexing",
            },
            {
              title: "JSON functions and operators",
              url: "https://www.postgresql.org/docs/current/functions-json.html",
              note: "Operator reference",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Which change fixes the problem?",
            scenario: "Two services, `orders` and `inventory`, were put in two separate databases on the same PostgreSQL cluster. A report now needs to join orders to stock levels in one query, and it fails.",
            options: [
              "Move both into separate schemas of one database",
              "Grant the reporting role CONNECT on both databases",
              "Set search_path to include the other database's name",
              "Qualify the table names as database.schema.table",
            ],
            answer: 0,
            feedback: [
              "Correct. A connection sees one database; schemas in the same database can be joined freely.",
              "Connecting to both still means two separate connections. A single query cannot span them.",
              "search_path lists schemas within the current database, not other databases.",
              "PostgreSQL rejects cross-database references in a query.",
            ],
            explain: "A PostgreSQL query runs inside one database. Data that must be joined belongs in schemas of the same database.",
          },
          {
            type: "single",
            prompt: "Why does a server with 3,000 mostly idle direct connections struggle, even when few queries run?",
            options: [
              "Each connection holds a table lock until the client disconnects",
              "Idle connections keep the WAL from being flushed at each commit",
              "Each connection is a separate process with its own memory and overhead",
              "PostgreSQL pauses autovacuum entirely while any connections are idle",
            ],
            answer: 2,
            feedback: [
              "Idle sessions outside a transaction hold no table locks.",
              "WAL flushing at commit is not blocked by idle sessions.",
              "Correct. Process-per-connection means memory and scheduling cost for every connection, busy or not.",
              "Autovacuum runs regardless of idle sessions, although long-open transactions can hold back cleanup.",
            ],
            explain: "PostgreSQL starts one backend process per connection. Large numbers of connections cost memory and context switches, which is why poolers exist.",
          },
          {
            type: "single",
            prompt: "Which column definition is the best choice for an invoice total in euros?",
            options: [
              "total double precision NOT NULL",
              "total numeric(12,2) NOT NULL",
              "total money NOT NULL",
              "total varchar(12) NOT NULL",
            ],
            answer: 1,
            feedback: [
              "Binary floating point cannot represent most decimal amounts exactly, so sums drift.",
              "Correct. numeric is exact, and the precision and scale reject values that do not fit.",
              "The money type formats output according to the lc_monetary locale, which complicates portability.",
              "Storing numbers as text prevents arithmetic and lets invalid values in.",
            ],
            explain: "Use numeric with an explicit precision and scale (or integer cents) for money.",
          },
          {
            type: "debug",
            prompt: "This migration is meant to record when a payment happened. Click the line that will cause time-zone bugs.",
            language: "sql",
            code: `CREATE TABLE payments (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  amount numeric(12,2) NOT NULL CHECK (amount > 0),
  paid_at timestamp NOT NULL DEFAULT now(),
  reference text NOT NULL UNIQUE
);`,
            answerLine: 4,
            fix: "  paid_at timestamptz NOT NULL DEFAULT now(),",
            explain: "A payment is an instant, so it needs timestamptz. Plain timestamp discards offsets and depends on whichever session time zone wrote the row.",
          },
          {
            type: "order",
            prompt: "Put these steps in order for safely running a migration file against a local database.",
            items: [
              "Export DATABASE_URL from a git-ignored .env file",
              "Inspect the current table with \\d to confirm the starting schema",
              "Run psql with -v ON_ERROR_STOP=1 --single-transaction -f migrate.sql",
              "Run \\d again to confirm the new columns and indexes exist",
            ],
            explain: "Load the secret from the environment, check the real starting state, apply the file atomically with stop-on-error, then confirm the result from the catalogue.",
          },
          {
            type: "scenario",
            prompt: "What is the most likely reason the index is not used?",
            scenario: "A team adds `CREATE INDEX ON events ((payload ->> 'plan'));`. Their query is `SELECT * FROM events WHERE payload @> '{\"plan\": \"pro\"}';` and EXPLAIN still shows a sequential scan.",
            options: [
              "Expression indexes only work when the table also has a GIN index",
              "The query's @> containment test does not match the indexed expression",
              "->> returns text, and B-tree indexes cannot store text values",
              "The index must be rebuilt with REINDEX before it is ever used",
            ],
            answer: 1,
            feedback: [
              "Expression indexes do not depend on other indexes.",
              "Correct. The planner can only use the index for the expression payload ->> 'plan'. Rewrite the filter as payload ->> 'plan' = 'pro', or add a GIN index for @>.",
              "B-tree indexes handle text perfectly well.",
              "A newly created index is usable immediately. REINDEX is for corruption or bloat.",
            ],
            explain: "An expression index is used only when the query contains the same expression. Containment needs a GIN index instead.",
          },
          {
            type: "fill",
            prompt: "A `GENERATED ALWAYS AS IDENTITY` column rejects explicit values unless the INSERT says OVERRIDING ____ VALUE.",
            accept: ["system", "SYSTEM"],
            explain: "OVERRIDING SYSTEM VALUE lets an INSERT supply its own value for a GENERATED ALWAYS identity column, for example when restoring data.",
          },
        ],
      },
    },
    {
      id: "schema-engineering",
      title: "Schema engineering",
      summary: "Enforce multi-row rules in the database, change schemas without outages, and choose patterns for deletion, auditing and multi-tenancy.",
      lessons: [
        {
          id: "constraints-advanced",
          title: "Constraints beyond the basics",
          objectives: [
            "Explain why constraints beat application checks under concurrency",
            "Use UNIQUE NULLS NOT DISTINCT, exclusion constraints and deferrable foreign keys",
            "Use generated columns and know the STORED versus VIRTUAL default by version",
          ],
          body: `[Databases and SQL](#/course/databases-sql) introduced PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL and simple CHECK constraints. Those cover single-row rules. Real systems also have rules about *combinations* of rows ("no two bookings for the same room may overlap") and about *timing* ("the parent and child are inserted in the same transaction"). PostgreSQL can enforce many of these in the database itself, which matters because application checks have a race window and constraints do not.

## Why the database, not just the application

Imagine the application checks "is the room free?" and then inserts a booking. Two requests arrive at the same moment. Both check, both see a free room, both insert. The check-then-insert pattern is a **race condition**, and adding more application code does not fix it. A constraint is evaluated inside the database, where concurrent inserts are serialised against the index that enforces it. One insert wins; the other gets an error you can turn into a friendly "that slot was just taken".

## CHECK constraints with names

Name your constraints. The name appears in the error message and in your migration history, and it is what you use to drop or validate the constraint later.

\`\`\`sql
CREATE TABLE rooms (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name      text NOT NULL,
  capacity  int  NOT NULL CONSTRAINT capacity_positive CHECK (capacity > 0)
);
INSERT INTO rooms (name, capacity) VALUES ('Studio A', 4), ('Studio B', 2);
INSERT INTO rooms (name, capacity) VALUES ('Broken', 0);  -- ERROR: violates check constraint "capacity_positive"
\`\`\`

A CHECK can only look at the current row. Do not try to call a function that queries other tables from a CHECK: PostgreSQL will not re-check it when those other rows change, so it gives a false sense of safety.

## UNIQUE and NULL: NULLS NOT DISTINCT

By default, a UNIQUE constraint treats NULLs as distinct from each other, so any number of rows may have \`NULL\` in a unique column. Usually that is what you want. Sometimes it is not: "each tenant may have at most one default address" where the address key is \`(tenant_id, label)\` and \`label\` is NULL for the default.

\`\`\`sql
CREATE TABLE addresses (
  tenant_id bigint NOT NULL,
  label     text,
  line1     text NOT NULL,
  CONSTRAINT one_label_per_tenant UNIQUE NULLS NOT DISTINCT (tenant_id, label)
);
INSERT INTO addresses VALUES (1, NULL, '1 Main St');
INSERT INTO addresses VALUES (1, NULL, '2 Side St');  -- ERROR: duplicate key value violates unique constraint
\`\`\`

:::note Minimum version
\`UNIQUE NULLS NOT DISTINCT\` was added in PostgreSQL 15, so it is available in every release supported as of December 2026. On older servers a partial unique index on \`(tenant_id) WHERE label IS NULL\` achieves the same rule.
:::

## Exclusion constraints: no overlapping ranges

An **exclusion constraint** generalises UNIQUE. Instead of "no two rows are equal", it says "no two rows satisfy *all* these operator comparisons". The classic use is preventing double-booking with a range type and the overlap operator \`&&\`.

\`\`\`sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE bookings (
  id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  room_id  bigint NOT NULL REFERENCES rooms(id),
  during   tstzrange NOT NULL,
  CONSTRAINT no_double_booking EXCLUDE USING gist (room_id WITH =, during WITH &&)
);
INSERT INTO bookings (room_id, during)
VALUES (1, '[2026-12-01 09:00+00, 2026-12-01 10:00+00)');
INSERT INTO bookings (room_id, during)
VALUES (1, '[2026-12-01 10:00+00, 2026-12-01 11:00+00)');   -- fine: [) ranges only touch
INSERT INTO bookings (room_id, during)
VALUES (1, '[2026-12-01 09:30+00, 2026-12-01 10:30+00)');   -- ERROR: conflicting key value violates exclusion constraint
\`\`\`

Three details matter. The \`btree_gist\` extension lets a GiST index handle plain \`=\` on \`bigint\`; it is a trusted extension, so a database owner can install it without superuser rights. The range bound \`[)\` means "includes the start, excludes the end", so back-to-back bookings do not overlap. And the error has its own SQLSTATE, \`23P01\` (exclusion_violation), which your API can map to an HTTP 409 Conflict.

## Deferrable foreign keys

Foreign keys are normally checked at the end of each statement, and UNIQUE and PRIMARY KEY row by row, so even \`UPDATE t SET position = position + 1\` can fail part-way. A **deferrable** constraint can be checked at COMMIT instead, which helps with circular references or bulk reorderings.

\`\`\`sql
CREATE TABLE teams (
  id         bigint PRIMARY KEY,
  captain_id bigint NOT NULL
);
CREATE TABLE players (
  id      bigint PRIMARY KEY,
  team_id bigint NOT NULL REFERENCES teams(id) DEFERRABLE INITIALLY DEFERRED
);
ALTER TABLE teams ADD CONSTRAINT captain_fk FOREIGN KEY (captain_id)
  REFERENCES players(id) DEFERRABLE INITIALLY DEFERRED;

BEGIN;
INSERT INTO teams VALUES (1, 10);     -- player 10 does not exist yet
INSERT INTO players VALUES (10, 1);
COMMIT;                               -- both checks pass at commit
\`\`\`

This foreign key proves only that the captain is an existing player, not that the player belongs to this team. Only UNIQUE, PRIMARY KEY, EXCLUDE and foreign-key constraints can be deferred; NOT NULL and CHECK always run immediately. Deferrable unique constraints also cannot be the target of \`INSERT ... ON CONFLICT\`.

## Generated columns

A **generated column** is computed from other columns of the same row, so it can never drift out of sync:

\`\`\`sql
CREATE TABLE order_lines (
  qty        int NOT NULL CHECK (qty > 0),
  unit_price numeric(10,2) NOT NULL,
  line_total numeric(12,2) GENERATED ALWAYS AS (qty * unit_price) STORED
);
INSERT INTO order_lines (qty, unit_price) VALUES (3, 4.50) RETURNING line_total;  -- 13.50
\`\`\`

:::note Stored versus virtual
\`STORED\` computes the value on write and keeps it on disk. PostgreSQL 18 added \`VIRTUAL\` generated columns, computed on read, and made \`VIRTUAL\` the default when neither keyword is given. Write \`STORED\` explicitly when you want the value materialised (for example, to index it) and whenever your servers include versions before 18, which only support \`STORED\`.
:::`,
          keyTerms: [
            {
              term: "Exclusion constraint",
              definition: "A constraint that forbids any two rows for which all listed operator comparisons are true, for example equal room and overlapping time range.",
            },
            {
              term: "Deferrable constraint",
              definition: "A constraint that can be checked at commit rather than while each statement runs.",
            },
            {
              term: "Generated column",
              definition: "A column computed from other columns of the same row; STORED on disk or VIRTUAL on read.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which constraint enforces the rule?",
            prompt: "For each business rule, choose the PostgreSQL feature that enforces it most directly.",
            categories: [
              "CHECK",
              "UNIQUE NULLS NOT DISTINCT",
              "Exclusion constraint",
              "Deferrable foreign key",
              "Generated column",
            ],
            items: [
              {
                text: "A booking's end must be after its start",
                category: "CHECK",
              },
              {
                text: "A therapist cannot have two appointments with overlapping times",
                category: "Exclusion constraint",
              },
              {
                text: "Each tenant has at most one default address, stored with label NULL",
                category: "UNIQUE NULLS NOT DISTINCT",
              },
              {
                text: "A team must name an existing player as captain, each player needs an existing team, and both rows are inserted in one transaction",
                category: "Deferrable foreign key",
              },
              {
                text: "line_total must always equal qty times unit_price",
                category: "Generated column",
              },
              {
                text: "A discount percentage must lie between 0 and 100",
                category: "CHECK",
              },
            ],
            explain: "CHECK handles single-row rules; NULLS NOT DISTINCT makes NULLs collide in a unique key; exclusion constraints forbid overlaps; deferrable foreign keys allow circular inserts within a transaction; generated columns derive values so they cannot drift.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Why does the bug happen, and what fixes it?",
              scenario: "A booking service runs `SELECT ... WHERE room_id = $1 AND during && $2` and, if no rows come back, inserts the booking. Under load, two overlapping bookings for the same room occasionally appear.",
              options: [
                "The SELECT needs an index; add one so the check runs faster than the insert",
                "Both requests can pass the check before either inserts; add an EXCLUDE",
                "The && operator is unreliable for ranges; compare start and end columns instead",
                "Read Committed hides uncommitted rows; switch only the SELECT to a stronger level",
              ],
              answer: 1,
              feedback: [
                "A faster check narrows the race window but never closes it.",
                "Correct. Check-then-insert is a race. EXCLUDE USING gist (room_id WITH =, during WITH &&) makes the database reject the second insert.",
                "&& is the correct overlap test. Splitting into columns does not remove the race.",
                "Changing the level of one statement is not possible, and isolation tuning is not the direct fix. A constraint closes the race regardless of level.",
              ],
              explain: "Rules about combinations of rows must be enforced by a constraint, because concurrent transactions can each pass an application-side check.",
            },
            {
              type: "single",
              prompt: "On PostgreSQL 18, a migration declares `total numeric GENERATED ALWAYS AS (qty * price)` with neither STORED nor VIRTUAL. What do you get?",
              options: [
                "A stored column, because STORED has always been the default",
                "A virtual column, computed when rows are read",
                "An error, because one of the two keywords is mandatory",
                "A stored column on primary servers and a virtual one on replicas",
              ],
              answer: 1,
              feedback: [
                "Before 18 only STORED existed and had to be written explicitly. Version 18 made VIRTUAL the default.",
                "Correct. PostgreSQL 18 added virtual generated columns and made VIRTUAL the default.",
                "Since 18 the keyword is optional; omitting it means VIRTUAL.",
                "Replicas replay the primary's data. The column kind is part of the table definition.",
              ],
              explain: "From PostgreSQL 18, generated columns are VIRTUAL unless you write STORED. Write the keyword explicitly so behaviour is clear across versions.",
            },
            {
              type: "fill",
              prompt: "An exclusion constraint on `(room_id WITH =, during WITH &&)` needs the ____ extension so a GiST index can handle plain equality on bigint.",
              accept: ["btree_gist", "btree-gist"],
              explain: "btree_gist provides GiST operator classes for ordinary scalar types, so equality and range overlap can share one GiST index.",
            },
          ],
          takeaways: [
            "Rules about combinations of rows belong in constraints; application checks race.",
            "UNIQUE NULLS NOT DISTINCT (PostgreSQL 15+) makes NULLs collide in unique keys.",
            "EXCLUDE USING gist with btree_gist prevents overlapping ranges, with SQLSTATE 23P01.",
            "Deferrable constraints are checked at commit; generated columns default to VIRTUAL from version 18.",
          ],
          resources: [
            {
              title: "CREATE TABLE",
              url: "https://www.postgresql.org/docs/current/sql-createtable.html",
              note: "EXCLUDE, DEFERRABLE, NULLS NOT DISTINCT and generated columns",
            },
            {
              title: "btree_gist",
              url: "https://www.postgresql.org/docs/current/btree-gist.html",
              note: "GiST operator classes for scalar types",
            },
          ],
        },
        {
          id: "safe-migrations",
          title: "Migrations and safe schema changes",
          objectives: [
            "Use transactional DDL and know which commands cannot run in a transaction",
            "Explain how the lock queue turns a fast ALTER into an outage, and use lock_timeout",
            "Add indexes and constraints without long blocking with CONCURRENTLY and NOT VALID",
            "Plan an expand-migrate-contract change",
          ],
          body: `On your laptop every \`ALTER TABLE\` finishes instantly. In production the same statement can freeze an application for minutes. The difference is not the SQL; it is **locks** and **table size**. This lesson teaches you to read a migration the way PostgreSQL executes it.

## Transactional DDL is your safety net

In PostgreSQL, most schema changes (CREATE, ALTER, DROP of tables, columns, constraints and ordinary indexes) are transactional. You can wrap a whole migration in a transaction, and if any step fails, nothing is applied:

\`\`\`sql
CREATE TABLE customers (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email text NOT NULL);
INSERT INTO customers (email) SELECT 'user' || g || '@example.com' FROM generate_series(1, 1000) g;

BEGIN;
ALTER TABLE customers ADD COLUMN phone text;
ALTER TABLE customers ADD CONSTRAINT email_has_at CHECK (email LIKE '%@%');
ROLLBACK;   -- both changes disappear together
\`\`\`

Many other databases commit DDL implicitly, so this is a real PostgreSQL advantage. Not everything can run inside a transaction block, though: \`CREATE INDEX CONCURRENTLY\`, \`DROP INDEX CONCURRENTLY\`, \`DETACH PARTITION ... CONCURRENTLY\` and \`VACUUM\` are the usual exceptions. Migration tools that wrap every file in a transaction need an escape hatch for these.

## The lock queue: why a "quick" ALTER causes an outage

Most forms of \`ALTER TABLE\` take an **ACCESS EXCLUSIVE** lock, which conflicts with everything, including plain SELECT. Even if the change itself takes a millisecond, it must *wait* for every transaction already using the table. While it waits, it sits in the lock queue, and every new query on that table queues *behind it*. One long-running report plus one innocent \`ALTER TABLE\` can stall all traffic.

The defence is to give up quickly rather than wait:

\`\`\`sql
SET lock_timeout = '3s';          -- fail fast instead of blocking the queue
SET statement_timeout = '15min';  -- an upper bound for the whole statement
ALTER TABLE customers ADD COLUMN marketing_opt_in boolean NOT NULL DEFAULT false;
\`\`\`

If the lock cannot be acquired within three seconds, the statement fails, traffic resumes, and your deploy tool retries a little later.

## Adding columns with defaults

Adding a column with a **non-volatile** default (a constant such as \`false\`, or an expression like \`now()\` evaluated once) does not rewrite the table. PostgreSQL stores the default in the catalogue and returns it for old rows. This has been true since PostgreSQL 11, so all supported versions behave this way. A **volatile** default such as \`clock_timestamp()\` or \`random()\` must be computed per row, so it rewrites the whole table and its indexes under an ACCESS EXCLUSIVE lock.

## Indexes without blocking writes

A plain \`CREATE INDEX\` blocks INSERT, UPDATE and DELETE on the table for the whole build. On a large, busy table use the concurrent form:

\`\`\`sql
-- Must run outside a transaction block
SET lock_timeout = 0;        -- no limit: this build has to wait for older transactions
SET statement_timeout = 0;
CREATE INDEX CONCURRENTLY customers_email_idx ON customers (email);
\`\`\`

It takes longer and scans the table twice, but writes continue. Do not keep a short \`lock_timeout\` for these builds. They wait for older transactions to finish without blocking reads or writes, and a timeout cancels the build. Two more rules: it cannot run inside a transaction block, and if it fails (on a timeout, or a duplicate value for a UNIQUE index) it leaves an **INVALID** index behind. \`\\d customers\` shows it; drop it and retry, or use \`REINDEX INDEX CONCURRENTLY\`.

## Constraints in two steps: NOT VALID, then VALIDATE

Adding a foreign key or CHECK constraint normally scans the whole table to prove existing rows comply, while holding a lock. Split it:

\`\`\`sql
SET lock_timeout = '3s';   -- ALTER TABLE should fail fast again
ALTER TABLE customers
  ADD CONSTRAINT email_lowercase CHECK (email = lower(email)) NOT VALID;  -- quick: new rows checked from now on
ALTER TABLE customers
  VALIDATE CONSTRAINT email_lowercase;   -- scans old rows under a weaker SHARE UPDATE EXCLUSIVE lock
\`\`\`

The first statement is fast because it skips the scan; it still enforces the rule for every new or updated row. The second scans existing rows while still allowing normal reads and writes. If validation finds a bad row, it fails, and you fix the data and validate again. \`NOT VALID\` applies to foreign-key and CHECK constraints on every supported version, and to NOT NULL constraints from PostgreSQL 18.

## Expand, migrate, contract

Renaming or retyping a column that application code uses cannot be done in one step without downtime, because old and new versions of your application run side by side during a deploy. Use the **expand and contract** pattern:

1. **Expand**: add the new column (nullable, or with a constant default). Deploy code that writes to both columns.
2. **Migrate**: backfill old rows in small batches, for example 5,000 rows per transaction, so no single transaction holds locks for long or generates huge WAL bursts.
3. **Switch**: deploy code that reads from the new column but still writes both, so you can roll back.
4. **Contract**: deploy code that no longer reads or writes the old column. If that column is NOT NULL without a default, drop its NOT NULL first, or inserts that skip it fail. Wait until no old instances are running, then drop the column in a later release.

\`\`\`sql
ALTER TABLE customers ADD COLUMN email_normalised text;
UPDATE customers SET email_normalised = lower(email)
WHERE id IN (SELECT id FROM customers WHERE email_normalised IS NULL ORDER BY id LIMIT 500);
SELECT count(*) AS remaining FROM customers WHERE email_normalised IS NULL;   -- 500
\`\`\`

## A misconception

"The migration passed in staging, so it is safe." Staging rarely has production's row counts or its long-running transactions. Judge a migration by its lock level and whether it rewrites or scans the table, not by how fast it ran on a small copy.

:::note Version-specific behaviour
The no-rewrite \`ADD COLUMN ... DEFAULT\` optimisation dates from PostgreSQL 11, so it applies to every supported release. Check the lock level of a specific \`ALTER TABLE\` form in the current [ALTER TABLE documentation](https://www.postgresql.org/docs/current/sql-altertable.html), which lists the exceptions to ACCESS EXCLUSIVE.
:::`,
          keyTerms: [
            {
              term: "ACCESS EXCLUSIVE lock",
              definition: "The strongest table lock; it conflicts with every other lock, including the one taken by SELECT.",
            },
            {
              term: "NOT VALID",
              definition: "Adds a foreign-key or CHECK constraint that is enforced for new rows without scanning existing rows; VALIDATE CONSTRAINT checks them later.",
            },
            {
              term: "Expand and contract",
              definition: "A migration pattern that adds new structures, moves data, readers and writers over, and removes old structures in a later release.",
            },
          ],
          exercise: {
            type: "order",
            title: "Add a foreign key to a busy table",
            prompt: "The 40-million-row `appointments` table needs a foreign key to `clinics`. Build the index first. Order the steps so the change never blocks traffic for long.",
            items: [
              "CREATE INDEX CONCURRENTLY on appointments (clinic_id), in its own session with lock_timeout = 0",
              "SET lock_timeout = '3s' in a new session for the ALTER TABLE steps",
              "ALTER TABLE appointments ADD CONSTRAINT ... FOREIGN KEY (clinic_id) REFERENCES clinics (id) NOT VALID",
              "Find and fix orphaned appointment rows, now that no new ones can appear",
              "ALTER TABLE appointments VALIDATE CONSTRAINT appointments_clinic_fk",
            ],
            explain: "Build the supporting index without blocking writes, and without a short lock_timeout that could cancel it and leave an INVALID index. Then fail fast on locks, add the constraint without scanning, clean the data, and validate under the weaker SHARE UPDATE EXCLUSIVE lock.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Why did the whole application stall?",
              scenario: "A nightly report holds a long transaction that reads `orders`. During a deploy, `ALTER TABLE orders ADD COLUMN note text;` starts. Within seconds every API request touching `orders` hangs until the report finishes.",
              options: [
                "Adding a nullable column rewrites the whole table, which blocks all access",
                "The ALTER waits for an ACCESS EXCLUSIVE lock, and new queries queue behind it",
                "The report's SELECT took an exclusive lock that the ALTER statement inherited",
                "PostgreSQL pauses all connections during any DDL statement on any table",
              ],
              answer: 1,
              feedback: [
                "Adding a nullable column without a default changes only the catalogue. It is fast once it has its lock.",
                "Correct. The ALTER cannot get its lock while the report runs, and every later query waits behind it in the lock queue. lock_timeout prevents this.",
                "A SELECT takes ACCESS SHARE, the weakest lock. Locks are not inherited.",
                "Only sessions that need a conflicting lock on that table wait.",
              ],
              explain: "Even an instant ALTER must queue for ACCESS EXCLUSIVE. Set lock_timeout so the migration gives up and retries instead of blocking all traffic.",
            },
            {
              type: "single",
              prompt: "A `CREATE UNIQUE INDEX CONCURRENTLY` fails halfway because of a duplicate value. What state is the database in?",
              options: [
                "No trace remains, because the failed statement rolled back cleanly",
                "An INVALID index remains; drop it, fix the data and build again",
                "A valid index exists but ignores the rows that were duplicates",
                "The table is locked until the index build is restarted by hand",
              ],
              answer: 1,
              feedback: [
                "The concurrent build cannot run in a transaction, so it cannot roll back atomically.",
                "Correct. \\d shows the index as INVALID. It is not used for queries but still costs on writes until dropped.",
                "PostgreSQL never builds a partial unique index silently.",
                "A failed concurrent build releases its locks; the leftover is the invalid index.",
              ],
              explain: "Failed concurrent builds leave INVALID indexes behind. Check with \\d after any failure and drop or reindex them.",
            },
          ],
          takeaways: [
            "Wrap migrations in transactions; CONCURRENTLY commands and VACUUM are the exceptions.",
            "A fast ALTER can still block everyone while it waits in the lock queue: set lock_timeout.",
            "Use CREATE INDEX CONCURRENTLY (without a short lock_timeout) and NOT VALID plus VALIDATE CONSTRAINT on large tables.",
            "Change columns in use with expand, migrate in batches, switch, contract.",
          ],
          resources: [
            {
              title: "ALTER TABLE",
              url: "https://www.postgresql.org/docs/current/sql-altertable.html",
              note: "Lock level of each form, NOT VALID and VALIDATE",
            },
            {
              title: "Explicit locking",
              url: "https://www.postgresql.org/docs/current/explicit-locking.html",
              note: "Table lock modes and conflicts",
            },
          ],
        },
        {
          id: "modelling-patterns",
          title: "Modelling patterns: deletion, audit and multi-tenancy",
          objectives: [
            "Choose between soft delete and archiving, and fix soft-delete uniqueness with a partial index",
            "Build an append-only audit table maintained by a trigger",
            "Compare shared-table, schema-per-tenant and database-per-tenant designs",
          ],
          body: `Normalisation, from [Databases and SQL](#/course/databases-sql), tells you how to split data into tables. It does not tell you what to do when a customer deletes their account, when an auditor asks who changed a price, or when your product starts serving a second company. This lesson covers three patterns that almost every backend needs, with the trade-offs that decide between them.

## Deleting data: soft delete or archive

**Soft delete** adds a \`deleted_at timestamptz\` column and hides rows where it is set. It makes "undo" easy, but it has costs that teams discover late:

- Every query, view and join must remember \`WHERE deleted_at IS NULL\`. Forgetting it once leaks deleted data.
- Uniqueness breaks: a user who deletes an account cannot sign up again with the same email if \`email\` is simply UNIQUE.
- Deleted personal data is still in the table, which may conflict with a privacy promise or a legal erasure request.

The uniqueness problem has a clean fix: a **partial unique index** that only covers live rows.

\`\`\`sql
CREATE TABLE accounts (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      text NOT NULL,
  deleted_at timestamptz
);
CREATE UNIQUE INDEX accounts_live_email ON accounts (email) WHERE deleted_at IS NULL;

INSERT INTO accounts (email) VALUES ('ana@example.com');
UPDATE accounts SET deleted_at = now() WHERE email = 'ana@example.com';
INSERT INTO accounts (email) VALUES ('ana@example.com');    -- allowed: the old row is deleted
INSERT INTO accounts (email) VALUES ('ana@example.com');    -- ERROR: duplicate key value violates unique constraint
CREATE VIEW live_accounts AS SELECT id, email FROM accounts WHERE deleted_at IS NULL;
\`\`\`

A view such as \`live_accounts\` gives application code one safe place to read from. If the table uses row-level security, create the view as Module 5 shows, or it can bypass the policies.

**Archiving** moves deleted rows to a separate table (or deletes them and relies on an audit log). Live tables stay small and every query is correct by default; restoring is a deliberate operation. Prefer archiving when deletions are rare and undo is an admin task, and when deleted personal data should leave the hot path. Prefer soft delete when users routinely undo, for example a "trash" folder with a 30-day restore window, and pair it with a scheduled job that hard-deletes after the window.

## Audit tables: who changed what

An audit trail answers "who changed this price, from what, to what, and when". A trigger can write it in the same transaction as the change, so the audit row exists if and only if the change committed. This example covers UPDATE only; add INSERT and DELETE triggers if the audit must show those too.

\`\`\`sql
CREATE TABLE prices (
  product_id bigint PRIMARY KEY,
  amount     numeric(10,2) NOT NULL
);
CREATE TABLE price_audit (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id  bigint NOT NULL,
  old_amount  numeric(10,2),
  new_amount  numeric(10,2),
  changed_by  text NOT NULL DEFAULT current_user,
  changed_at  timestamptz NOT NULL DEFAULT now()
);
CREATE FUNCTION log_price_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO price_audit (product_id, old_amount, new_amount)
  VALUES (NEW.product_id, OLD.amount, NEW.amount);
  RETURN NEW;
END $$;
CREATE TRIGGER prices_audit AFTER UPDATE ON prices
  FOR EACH ROW WHEN (OLD.amount IS DISTINCT FROM NEW.amount)
  EXECUTE FUNCTION log_price_change();

INSERT INTO prices VALUES (1, 10.00);
UPDATE prices SET amount = 12.50 WHERE product_id = 1;
SELECT product_id, old_amount, new_amount, changed_by FROM price_audit;   -- 1 | 10.00 | 12.50 | postgres
\`\`\`

Note \`current_user\` records the *database* role. If your application connects as one shared role, that column says the same thing for every change; pass the real end-user id from the application (for example in a transaction-local setting, shown in Module 5) when you need it. Keep audit tables append-only by granting the application INSERT but not UPDATE or DELETE on them.

## Multi-tenant designs

A **tenant** is one customer organisation sharing your system. There are three common layouts:

| Design | How | Strengths | Costs |
|---|---|---|---|
| Shared tables | Every table has \`tenant_id\`; every query filters on it | One schema to migrate; scales to many small tenants; easy cross-tenant analytics | One missing filter leaks data, unless row-level security enforces it |
| Schema per tenant | Same tables repeated in \`tenant_a\`, \`tenant_b\`, ... | Strong logical separation; per-tenant restore is easier | Migrations run once per schema; thousands of schemas strain catalogues and tooling |
| Database per tenant | Separate database (or cluster) each | Strongest isolation; per-tenant tuning and placement | Highest operational cost; connection pools per tenant; no cross-tenant queries |

For most SaaS products with many small customers, shared tables are the pragmatic default. Make \`tenant_id\` part of every key and index that is queried per tenant, and include it in foreign keys so a row can never reference another tenant's row:

\`\`\`sql
CREATE TABLE tenants (id bigint PRIMARY KEY, name text NOT NULL);
CREATE TABLE projects (
  tenant_id bigint NOT NULL REFERENCES tenants(id),
  id        bigint NOT NULL,
  name      text NOT NULL,
  PRIMARY KEY (tenant_id, id)
);
CREATE TABLE tasks (
  tenant_id  bigint NOT NULL,
  id         bigint NOT NULL,
  project_id bigint NOT NULL,
  PRIMARY KEY (tenant_id, id),
  FOREIGN KEY (tenant_id, project_id) REFERENCES projects (tenant_id, id)
);
INSERT INTO tenants VALUES (1, 'Clinic North'), (2, 'Clinic South');
INSERT INTO projects VALUES (1, 100, 'Intake');
INSERT INTO tasks VALUES (2, 1, 100);   -- ERROR: tenant 2 cannot point at tenant 1's project
\`\`\`

The composite foreign key turns "a task belongs to a project of the same tenant" into a rule the database enforces. Module 5 adds row-level security so the database also filters reads by tenant.`,
          keyTerms: [
            {
              term: "Soft delete",
              definition: "Marking a row as deleted with a column such as deleted_at instead of removing it.",
            },
            {
              term: "Partial index",
              definition: "An index built only over rows matching a WHERE condition.",
            },
            {
              term: "Tenant",
              definition: "One customer organisation whose data shares a system with other customers.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Let deleted users sign up again",
            prompt: `This exercise runs on **SQLite** in your browser. SQLite supports partial indexes with the same syntax as PostgreSQL; here \`deleted_at\` is TEXT because SQLite has no \`timestamptz\`.

The starter makes \`email\` UNIQUE, so a person whose account was soft-deleted cannot sign up again and the second INSERT fails. Change the schema so that only **live** accounts (where \`deleted_at IS NULL\`) must have unique emails. Keep the final SELECT as it is.`,
            starter: `CREATE TABLE accounts (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  deleted_at TEXT
);

INSERT INTO accounts (email, deleted_at) VALUES ('ana@example.com', '2026-11-01');
INSERT INTO accounts (email) VALUES ('ana@example.com');
INSERT INTO accounts (email) VALUES ('ben@example.com');

SELECT email FROM accounts WHERE deleted_at IS NULL ORDER BY email;`,
            solution: `CREATE TABLE accounts (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL,
  deleted_at TEXT
);
CREATE UNIQUE INDEX accounts_live_email ON accounts (email) WHERE deleted_at IS NULL;

INSERT INTO accounts (email, deleted_at) VALUES ('ana@example.com', '2026-11-01');
INSERT INTO accounts (email) VALUES ('ana@example.com');
INSERT INTO accounts (email) VALUES ('ben@example.com');

SELECT email FROM accounts WHERE deleted_at IS NULL ORDER BY email;`,
            verify: "SELECT (SELECT group_concat(email, ',') FROM (SELECT email FROM accounts WHERE deleted_at IS NULL ORDER BY email)) AS live_emails, (SELECT count(*) > 0 FROM pragma_index_list('accounts') AS l JOIN sqlite_master AS m ON m.name = l.name WHERE l.\"unique\" = 1 AND l.partial = 1 AND m.sql LIKE '%WHERE%deleted_at%IS NULL%' AND (SELECT group_concat(i.name) FROM pragma_index_info(l.name) AS i) = 'email') AS live_emails_are_unique",
            hints: [
              "Remove UNIQUE from the column definition: it applies to deleted rows too.",
              "Add CREATE UNIQUE INDEX ... ON accounts (email) WHERE deleted_at IS NULL after the table.",
              "The check also confirms that a partial index on email exists and is UNIQUE, so dropping UNIQUE or adding a plain index is not enough.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An audit trigger writes `changed_by DEFAULT current_user`. Every audit row says `app_service`. Why?",
              options: [
                "The trigger runs as the table owner, so it records the owner's name",
                "current_user is the database role, and the app connects as one shared role",
                "current_user is only set correctly inside SECURITY DEFINER functions",
                "Audit triggers cannot see user information until the transaction commits",
              ],
              answer: 1,
              feedback: [
                "A normal trigger function runs with the privileges of the role that fired it, not the owner.",
                "Correct. The database only knows the connection's role. Pass the end user's id from the application, for example as a transaction-local setting.",
                "SECURITY DEFINER would change current_user to the function owner, making it less useful, not more.",
                "Session information is available immediately; the problem is which identity the session has.",
              ],
              explain: "Database roles are not application users. Record the application's user id explicitly when audits must name people.",
            },
            {
              type: "scenario",
              prompt: "Which design fits best?",
              scenario: "A booking SaaS expects 5,000 small clinics, each with a few thousand rows. The team is three engineers and wants one migration path and cross-clinic analytics.",
              options: [
                "One database per clinic, for the strongest isolation between clinics",
                "Shared tables with tenant_id, enforced by composite keys and row-level security",
                "One schema per clinic, so each clinic has its own copy of every table",
                "A single table per entity without tenant_id, with clinics separated by naming",
              ],
              answer: 1,
              feedback: [
                "5,000 databases means 5,000 migrations, pools and backups for a three-person team.",
                "Correct. Shared tables scale to many small tenants with one migration path; composite keys and RLS close the leak risk.",
                "5,000 schemas multiply migrations and catalogue size, and cross-clinic analytics need dynamic SQL.",
                "Without a tenant column nothing separates clinics' data at all.",
              ],
              explain: "Many small tenants favour shared tables, made safe by tenant-aware keys and row-level security.",
            },
          ],
          takeaways: [
            "Soft delete needs partial unique indexes and a view; archive when undo is rare.",
            "Trigger-written audit rows commit atomically with the change; keep them append-only.",
            "Shared tables with tenant_id suit many small tenants; schema or database per tenant trade scale for isolation.",
            "Composite foreign keys including tenant_id stop cross-tenant references.",
          ],
          resources: [
            {
              title: "Partial indexes",
              url: "https://www.postgresql.org/docs/current/indexes-partial.html",
              note: "Indexes over a subset of rows",
            },
            {
              title: "Trigger functions in PL/pgSQL",
              url: "https://www.postgresql.org/docs/current/plpgsql-trigger.html",
              note: "OLD, NEW and trigger return values",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This migration is meant to prevent double-booking a room. Click the line that will not prevent overlaps.",
            language: "sql",
            code: `CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE TABLE bookings (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  room_id bigint NOT NULL,
  during tstzrange NOT NULL,
  CONSTRAINT no_double_booking UNIQUE (room_id, during)
);`,
            answerLine: 6,
            fix: "  CONSTRAINT no_double_booking EXCLUDE USING gist (room_id WITH =, during WITH &&)",
            explain: "UNIQUE only rejects identical ranges. Overlapping but different ranges need an exclusion constraint with the && operator.",
          },
          {
            type: "single",
            prompt: "Your API catches a database error with SQLSTATE 23P01 when creating a booking. Which HTTP response fits best?",
            options: [
              "500 Internal Server Error, because the database raised an error",
              "409 Conflict, because the slot overlaps an existing booking",
              "400 Bad Request, because the request body failed validation",
              "503 Service Unavailable, so the client retries after a delay",
            ],
            answer: 1,
            feedback: [
              "This error is an expected business outcome, not a server fault.",
              "Correct. 23P01 is exclusion_violation: the request conflicts with the current state of the resource.",
              "The request was well formed; it conflicts with existing data.",
              "Retrying the same overlapping booking will fail again.",
            ],
            explain: "Map constraint violations to meaningful API responses: an exclusion violation is a conflict with existing state.",
          },
          {
            type: "scenario",
            prompt: "Which statement is safe on the 50-million-row table during business hours?",
            scenario: "You need to add a column to `messages`. Peak traffic is constant, and you have set `lock_timeout = '3s'`.",
            options: [
              "ALTER TABLE messages ADD COLUMN created_at timestamptz DEFAULT clock_timestamp()",
              "ALTER TABLE messages ADD COLUMN is_pinned boolean NOT NULL DEFAULT false",
              "ALTER TABLE messages ADD COLUMN token uuid NOT NULL DEFAULT gen_random_uuid()",
              "ALTER TABLE messages ADD COLUMN score float8 NOT NULL DEFAULT random()",
            ],
            answer: 1,
            feedback: [
              "clock_timestamp() is volatile, so every row needs its own value and the table is rewritten.",
              "Correct. A constant default is stored in the catalogue; no rewrite happens.",
              "gen_random_uuid() is volatile, so this rewrites all 50 million rows under an exclusive lock.",
              "random() is volatile and forces a full table rewrite.",
            ],
            explain: "Non-volatile defaults avoid a table rewrite (PostgreSQL 11 and later); volatile defaults rewrite the table and its indexes.",
          },
          {
            type: "order",
            prompt: "Order the expand-and-contract steps for renaming `users.fullname` to `users.display_name` with zero downtime.",
            items: [
              "Add display_name as a nullable column",
              "Deploy code that writes both fullname and display_name",
              "Backfill display_name in small batches",
              "Deploy code that reads display_name but still writes both columns",
              "Deploy code that no longer reads or writes fullname",
              "Drop fullname in a later release",
            ],
            explain: "Expand first, keep both columns in sync, backfill, then switch readers. Stop writing the old column before you drop it, or every write that names it fails.",
          },
          {
            type: "multi",
            prompt: "Which statements about `ADD CONSTRAINT ... NOT VALID` followed by `VALIDATE CONSTRAINT` are true? Select all that apply.",
            options: [
              "New and updated rows are checked as soon as the NOT VALID constraint is added",
              "VALIDATE CONSTRAINT takes a SHARE UPDATE EXCLUSIVE lock, so reads and writes continue",
              "NOT VALID constraints are ignored by the planner and never enforced until validated",
              "Adding a constraint as NOT VALID still scans every existing row first",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. NOT VALID skips only the scan of existing rows.",
              "Correct. Validation uses a weaker lock than adding the constraint with a scan.",
              "NOT VALID constraints are enforced for every new or changed row.",
              "That scan is exactly what NOT VALID skips. VALIDATE CONSTRAINT does it later.",
            ],
            explain: "Split constraint creation: add NOT VALID quickly, then validate existing rows under a lock that does not block normal traffic.",
          },
          {
            type: "single",
            prompt: "A soft-delete table has `email text UNIQUE`. What is the cleanest way to let a deleted user sign up again with the same email?",
            options: [
              "Append a timestamp to the email when deleting so the value stays unique",
              "Drop the constraint and check for duplicates in the application before insert",
              "Replace it with a unique index on (email) WHERE deleted_at IS NULL",
              "Make the constraint DEFERRABLE so duplicates are allowed until commit",
            ],
            answer: 2,
            feedback: [
              "Mangling data works but corrupts the stored email and complicates restores.",
              "Application checks race under concurrency, allowing duplicate live accounts.",
              "Correct. A partial unique index enforces uniqueness among live rows only.",
              "Deferring only moves the check to commit; the duplicate still fails.",
            ],
            explain: "Partial unique indexes express 'unique among live rows' directly in the database.",
          },
          {
            type: "scenario",
            prompt: "What does the composite foreign key prevent?",
            scenario: "`tasks` has `FOREIGN KEY (tenant_id, project_id) REFERENCES projects (tenant_id, id)`. A bug in an API handler builds a task with tenant 2 and a project id that belongs to tenant 1.",
            options: [
              "Nothing; foreign keys only check that the project id exists somewhere",
              "The insert fails, because no project has both tenant 2 and that id",
              "The insert succeeds but row-level security hides the task later",
              "The insert succeeds and tenant_id is corrected to match the project",
            ],
            answer: 1,
            feedback: [
              "A composite foreign key checks the pair of values, not each column separately.",
              "Correct. The pair (2, project_id) does not exist in projects, so the database rejects the row.",
              "No row-level security is involved; the constraint rejects the insert outright.",
              "PostgreSQL never rewrites your values to satisfy a constraint.",
            ],
            explain: "Including tenant_id in foreign keys makes cross-tenant references impossible at the database level.",
          },
        ],
      },
    },
    {
      id: "advanced-querying",
      title: "Advanced querying",
      summary: "Write readable pipelines with CTEs, walk hierarchies, analyse with window functions, write atomically with upsert and RETURNING, and search text properly.",
      lessons: [
        {
          id: "ctes-recursive",
          title: "CTEs and recursive queries",
          objectives: [
            "Structure a complex query as a pipeline of named CTEs",
            "Explain when PostgreSQL inlines or materialises a CTE",
            "Write a recursive CTE with an anchor, a recursive step and a cycle guard",
          ],
          body: `A long query with three levels of nested subqueries is hard to read and harder to debug. **Common table expressions** (CTEs), written with \`WITH\`, let you name each step and read the query top to bottom. A **recursive** CTE goes further: it can walk hierarchies such as category trees, org charts and threaded comments, which plain joins cannot do without knowing the depth in advance.

## CTEs as named steps

Here is a monthly revenue report for a booking system, written as a pipeline:

\`\`\`sql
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
\`\`\`

Each CTE is a temporary named result that later steps can reference. When something looks wrong, you can debug one step at a time by selecting from it directly.

## Are CTEs an optimisation fence?

Older advice says "CTEs are always materialised, so they block optimisation". That was true before PostgreSQL 12 and is outdated now. Today, a non-recursive CTE without side effects that is referenced **once** is inlined into the main query, so the planner can push filters into it. A CTE referenced more than once is computed once and reused. You can override either default:

\`\`\`sql
WITH recent AS MATERIALIZED (
  SELECT * FROM appointments WHERE starts_at >= '2026-11-01'
)
SELECT count(*) FROM recent WHERE clinic = 'South';
\`\`\`

Use \`MATERIALIZED\` when computing an expensive step once and reusing it is cheaper, and \`NOT MATERIALIZED\` to force inlining of a CTE referenced several times. Always confirm with \`EXPLAIN\` (Module 4) rather than guessing.

## Recursive CTEs

A recursive CTE has two parts joined by \`UNION ALL\`: an **anchor** query that produces the starting rows, and a **recursive** query that references the CTE itself to produce the next level. PostgreSQL repeats the recursive part, feeding it only the rows produced by the previous round, until a round produces no rows.

\`\`\`sql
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
\`\`\`

The result lists \`Therapies\`, then \`Therapies > Massage\`, \`Therapies > Physiotherapy\`, and the two physiotherapy subcategories at depth 3. Building \`path\` as you go is a common trick for both display and sorting.

## Guarding against cycles

If bad data makes a category its own ancestor, the recursion never ends. Two guards stop it:

- Add a depth limit in the recursive part: \`WHERE t.depth < 20\`.
- Track visited ids and stop when you revisit one, using an array or a delimited path.

\`\`\`sql
WITH RECURSIVE tree AS (
  SELECT id, parent_id, ARRAY[id] AS seen FROM categories WHERE id = 1
  UNION ALL
  SELECT c.id, c.parent_id, t.seen || c.id
  FROM categories c JOIN tree t ON c.parent_id = t.id
  WHERE c.id <> ALL (t.seen) AND cardinality(t.seen) < 20
)
SELECT count(*) AS nodes FROM tree;   -- 5
\`\`\`

A \`WHERE\` guard stops the loop **silently**: the query returns normal-looking rows and says nothing about the bad data. To find a cycle, use PostgreSQL's \`CYCLE\` clause, which tracks the path for you and marks the row that closes the loop:

\`\`\`sql
WITH RECURSIVE tree AS (
  SELECT id, parent_id FROM categories          -- start everywhere, so no loop is missed
  UNION ALL
  SELECT c.id, c.parent_id FROM categories c JOIN tree t ON c.parent_id = t.id
) CYCLE id SET is_cycle USING path
SELECT id, path FROM tree WHERE is_cycle;       -- no rows: this data has no cycle
\`\`\`

## A misconception about UNION versus UNION ALL

With \`UNION\` (no ALL), each round discards rows identical to rows already produced. That can stop some cycles, but it costs a comparison against all previous rows and hides data problems. Prefer \`UNION ALL\` plus an explicit guard, and run a separate \`CYCLE\` check to find bad data.

:::note Portability
CTEs and recursive CTEs are standard SQL and run on SQLite too, which is why this lesson's exercise is runnable in the browser. Arrays, \`cardinality\` and the \`CYCLE\` clause are PostgreSQL features; the exercise uses a portable depth column instead.
:::`,
          keyTerms: [
            {
              term: "Common table expression (CTE)",
              definition: "A named temporary result defined with WITH and referenced later in the same statement.",
            },
            {
              term: "Recursive CTE",
              definition: "A CTE whose second part references itself, repeated until it produces no new rows; used for hierarchies and graphs.",
            },
            {
              term: "Anchor member",
              definition: "The non-recursive part of a recursive CTE that produces the starting rows.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "List every subcategory of Physiotherapy",
            prompt: `This exercise runs on **SQLite** in your browser. Recursive CTEs use the same syntax in SQLite and PostgreSQL; the starter creates its own \`categories\` table.

The recursive query should return **Physiotherapy (id 2) and every category below it at any depth**, with its \`depth\` (Physiotherapy is depth 1). The starter's recursive step joins the wrong way round, so it walks *up* the tree instead of down. Fix it. Return \`id\`, \`name\` and \`depth\`.`,
            starter: `CREATE TABLE categories (id INTEGER PRIMARY KEY, parent_id INTEGER, name TEXT NOT NULL);
INSERT INTO categories VALUES (1, NULL, 'Therapies'), (2, 1, 'Physiotherapy'), (3, 2, 'Sports injuries'), (4, 2, 'Back pain'), (5, 1, 'Massage'), (7, 3, 'Running injuries');

WITH RECURSIVE tree AS (
  SELECT id, name, parent_id, 1 AS depth FROM categories WHERE id = 2
  UNION ALL
  SELECT c.id, c.name, c.parent_id, t.depth + 1
  FROM categories c
  JOIN tree t ON c.id = t.parent_id
  WHERE t.depth < 20
)
SELECT id, name, depth FROM tree;`,
            solution: `CREATE TABLE categories (id INTEGER PRIMARY KEY, parent_id INTEGER, name TEXT NOT NULL);
INSERT INTO categories VALUES (1, NULL, 'Therapies'), (2, 1, 'Physiotherapy'), (3, 2, 'Sports injuries'), (4, 2, 'Back pain'), (5, 1, 'Massage'), (7, 3, 'Running injuries');

WITH RECURSIVE tree AS (
  SELECT id, name, parent_id, 1 AS depth FROM categories WHERE id = 2
  UNION ALL
  SELECT c.id, c.name, c.parent_id, t.depth + 1
  FROM categories c
  JOIN tree t ON c.parent_id = t.id
  WHERE t.depth < 20
)
SELECT id, name, depth FROM tree;`,
            hints: [
              "Run the starter: it returns Physiotherapy and Therapies. Therapies is the parent, not a child.",
              "A child row is one whose parent_id equals the id of a row already in the tree.",
              "The join condition should be c.parent_id = t.id. Expect four rows: ids 2, 3, 4 and 7.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "On PostgreSQL 16, a CTE without side effects is referenced exactly once in the main query. What does the planner do by default?",
              options: [
                "It always materialises the CTE first, acting as an optimisation fence",
                "It inlines the CTE so filters from the outer query can be pushed into it",
                "It caches the CTE result across sessions until the source table changes",
                "It refuses to plan the CTE until it is marked MATERIALIZED or NOT MATERIALIZED",
              ],
              answer: 1,
              feedback: [
                "That was the behaviour before PostgreSQL 12. Modern versions inline single-use CTEs.",
                "Correct. Non-recursive, side-effect-free CTEs referenced once are folded into the parent query.",
                "CTE results exist only for the duration of one statement.",
                "The keywords are optional overrides, not requirements.",
              ],
              explain: "Since PostgreSQL 12, single-reference CTEs are inlined; use MATERIALIZED or NOT MATERIALIZED only to override the default.",
            },
            {
              type: "scenario",
              prompt: "What is the most robust fix?",
              scenario: "A recursive CTE over `employees (id, manager_id)` runs forever in production. Investigation shows that a data-entry error made two employees each other's manager.",
              options: [
                "Switch UNION ALL to UNION, which removes duplicate rows between rounds",
                "Track visited ids and add a depth limit, then fix the bad data",
                "Add an index on manager_id so each recursive step finishes faster",
                "Wrap the query in a transaction so that it can be rolled back",
              ],
              answer: 1,
              feedback: [
                "UNION can stop some cycles but hides the problem and compares against every previous row.",
                "Correct. An explicit guard stops the loop, and the tracked ids let you find the rows to repair.",
                "A faster infinite loop is still infinite.",
                "A transaction does not stop a query that never finishes.",
              ],
              explain: "Guard recursive queries with visited-id tracking (or PostgreSQL's CYCLE clause) and a depth limit. A WHERE guard stops silently, so check for cycles separately and repair them.",
            },
          ],
          takeaways: [
            "CTEs turn nested subqueries into a readable, debuggable pipeline.",
            "Single-use CTEs are inlined since PostgreSQL 12; MATERIALIZED and NOT MATERIALIZED override.",
            "Recursive CTEs need an anchor, a recursive step joined the right way, and a cycle guard.",
          ],
          resources: [
            {
              title: "WITH queries",
              url: "https://www.postgresql.org/docs/current/queries-with.html",
              note: "CTEs, recursion, CYCLE and materialisation",
            },
            {
              title: "SQLite WITH clause",
              url: "https://www.sqlite.org/lang_with.html",
              note: "How the in-app runner handles CTEs",
            },
          ],
        },
        {
          id: "window-functions",
          title: "Window functions: ranking, running totals and frames",
          objectives: [
            "Use PARTITION BY and ORDER BY in an OVER clause",
            "Choose between row_number, rank and dense_rank when ties exist",
            "Explain the default RANGE frame and when to use ROWS instead",
            "Solve top-N-per-group and period-over-period questions",
          ],
          body: `\`GROUP BY\` answers "what is the total per clinic?" by collapsing each group into one row. Very often you want the total *and* the individual rows: each appointment next to its clinic's average, a running total of revenue, the top three services per clinic. **Window functions** compute values across a set of related rows while keeping every row in the output.

## The OVER clause

A window function is any aggregate or ranking function followed by \`OVER (...)\`. Inside the parentheses:

- \`PARTITION BY\` splits rows into groups, like GROUP BY, but without collapsing them.
- \`ORDER BY\` orders rows within each partition, which ranking and running totals need.
- A **frame** clause (\`ROWS BETWEEN ...\`) chooses exactly which rows around the current one are included.

\`\`\`sql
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
\`\`\`

Each row keeps its own revenue and also sees its clinic's average. Doing this with GROUP BY would need a subquery and a join.

## Ranking: row_number, rank and dense_rank

The three ranking functions differ only in how they treat ties:

\`\`\`sql
SELECT clinic, day, revenue,
       row_number() OVER w AS row_num,     -- 1,2,3,4: ties broken arbitrarily
       rank()       OVER w AS rnk,         -- 1,2,3,3: ties share, then a gap
       dense_rank() OVER w AS dense_rnk    -- 1,2,3,3: ties share, no gap
FROM visits
WHERE clinic = 'North'
WINDOW w AS (PARTITION BY clinic ORDER BY revenue DESC);
\`\`\`

North has two days with revenue 80. \`rank()\` gives both 3 (the next value would be 5), \`dense_rank()\` gives both 3 (next would be 4), and \`row_number()\` gives them 3 and 4 in an unspecified order. If you need a deterministic \`row_number()\`, add a tie-breaker to the ORDER BY, such as \`ORDER BY revenue DESC, day\`. The \`WINDOW w AS (...)\` clause names a window so you do not repeat it.

"Top N per group" is the classic use: rank inside a subquery or CTE, then filter, because window functions are computed after WHERE and cannot appear in it.

\`\`\`sql
WITH ranked AS (
  SELECT clinic, day, revenue,
         row_number() OVER (PARTITION BY clinic ORDER BY revenue DESC, day) AS rn
  FROM visits
)
SELECT clinic, day, revenue FROM ranked WHERE rn = 1 ORDER BY clinic;   -- best day per clinic
\`\`\`

## Running totals and frames

Add \`ORDER BY\` to an aggregate's window and it becomes cumulative:

\`\`\`sql
SELECT clinic, day, revenue,
       sum(revenue) OVER (PARTITION BY clinic ORDER BY day) AS running_total,
       avg(revenue) OVER (PARTITION BY clinic ORDER BY day
                          ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS two_day_avg
FROM visits
ORDER BY clinic, day;
\`\`\`

The frame needs care. When a window has ORDER BY but no frame clause, the default frame is \`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\`. With \`RANGE\`, rows that tie on the ORDER BY value are **peers** and are all included together. If two rows had the same \`day\`, both would show the same running total, the sum including both. Use \`ROWS\` when you want strictly row-by-row behaviour; use the default when peers should be treated as one step.

## Comparing with neighbours: lag and lead

\`lag()\` and \`lead()\` read a value from the previous or next row in the window, which makes period-over-period changes easy:

\`\`\`sql
SELECT clinic, day, revenue,
       revenue - lag(revenue) OVER (PARTITION BY clinic ORDER BY day) AS change_vs_prev
FROM visits
ORDER BY clinic, day;
\`\`\`

The first row of each partition has no previous row, so \`lag\` returns NULL and so does the subtraction. Pass a default as the third argument, \`lag(revenue, 1, 0)\`, if a zero is more useful.

## Where window functions run

Window functions are evaluated after FROM, WHERE, GROUP BY and HAVING, and before the final ORDER BY and LIMIT. Two practical consequences: you cannot filter on a window result in the same query's WHERE (wrap it in a CTE), and you *can* apply a window function to the output of GROUP BY, for example \`sum(count(*)) OVER ()\` to compute each group's share of the total.

:::note Portability
Window functions are standard SQL and SQLite supports them, including named windows and frames, so this lesson's exercise runs in the browser.
:::`,
          keyTerms: [
            {
              term: "Window function",
              definition: "A function computed over a set of rows related to the current row, without collapsing them into one row.",
            },
            {
              term: "Partition",
              definition: "The group of rows a window function considers, defined by PARTITION BY.",
            },
            {
              term: "Frame",
              definition: "The subset of the partition, relative to the current row, that an aggregate window function includes.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Number each customer's orders",
            prompt: `This exercise runs on **SQLite** in your browser with the \`shop\` dataset (\`orders\` has \`id\`, \`customer_id\`, \`ordered_on\`, \`status\`). Window functions use the same syntax in SQLite and PostgreSQL.

For every order, return \`id\`, \`customer_id\`, \`ordered_on\` and \`order_number\`: 1 for that customer's earliest order, 2 for their next, and so on. The starter puts 1 on every row.`,
            starter: `SELECT id, customer_id, ordered_on,
       1 AS order_number
FROM orders;`,
            solution: `SELECT id, customer_id, ordered_on,
       row_number() OVER (PARTITION BY customer_id ORDER BY ordered_on, id) AS order_number
FROM orders;`,
            hints: [
              "You need a numbering that restarts for each customer.",
              "row_number() OVER (PARTITION BY ... ORDER BY ...) does exactly that.",
              "Partition by customer_id and order by ordered_on (add id as a tie-breaker).",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "Revenue values ordered descending are 150, 120, 80, 80, 60. `rank()` gives the 60 row rank 5. What does `dense_rank()` give it? Answer with a number: ____",
              accept: ["4"],
              explain: "dense_rank gives tied rows the same rank and leaves no gap: 1, 2, 3, 3, 4. rank leaves a gap after ties: 1, 2, 3, 3, 5.",
            },
            {
              type: "scenario",
              prompt: "Why do two rows show the same running total?",
              scenario: "`sum(amount) OVER (ORDER BY paid_on)` shows 300 on both of the two payments made on 2026-12-02, instead of 250 and then 300.",
              options: [
                "sum() ignores row order unless the window also has PARTITION BY",
                "The default RANGE frame treats rows with equal paid_on as peers",
                "The two payments were summed twice because of a duplicated join",
                "Window functions run before WHERE, so the filter is not applied",
              ],
              answer: 1,
              feedback: [
                "ORDER BY alone makes the sum cumulative; PARTITION BY is not needed.",
                "Correct. With ORDER BY and no frame clause, peers are included together. Use ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW for row-by-row totals.",
                "A duplicated join would change the totals themselves, not make two rows equal at the second payment's value.",
                "Window functions run after WHERE.",
              ],
              explain: "The default frame is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, which includes all peers of the current row.",
            },
          ],
          takeaways: [
            "Window functions keep every row while computing across related rows.",
            "row_number, rank and dense_rank differ only in how they handle ties.",
            "With ORDER BY and no frame, the default RANGE frame includes peers; use ROWS for strict row-by-row.",
            "Filter on window results in an outer query or CTE, never in the same WHERE.",
          ],
          resources: [
            {
              title: "Window functions tutorial",
              url: "https://www.postgresql.org/docs/current/tutorial-window.html",
              note: "Gentle introduction",
            },
            {
              title: "Window function calls",
              url: "https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-WINDOW-FUNCTIONS",
              note: "Frame clause reference",
            },
          ],
        },
        {
          id: "upsert-returning-lateral",
          title: "Upsert, RETURNING and LATERAL",
          objectives: [
            "Replace select-then-write logic with INSERT ... ON CONFLICT",
            "Use RETURNING to get changed rows without a second query",
            "Use LATERAL to fetch top-N rows per parent and avoid N+1 queries",
          ],
          body: `Three features remove whole categories of application code: **upsert** replaces "select, then insert or update" logic, **RETURNING** replaces "write, then read it back", and **LATERAL** replaces loops that run one query per parent row. Each one also removes a race condition or a round trip.

## Upsert with ON CONFLICT

The naive way to "insert or update" is to SELECT first and branch in application code. Like check-then-insert in the constraints lesson, it races: two requests can both see "no row" and both INSERT, and one fails with a unique violation. \`INSERT ... ON CONFLICT\` makes the decision atomically inside the database.

\`\`\`sql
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
\`\`\`

Key points:

- The **conflict target** \`(tenant_id, day)\` must match a unique index or constraint. PostgreSQL uses it to decide what counts as "the same row".
- \`EXCLUDED\` is the row you *tried* to insert. \`daily_usage.api_calls\` is the existing row's value.
- \`ON CONFLICT DO NOTHING\` skips the row instead, which suits idempotent event ingestion: insert by event id and ignore repeats.
- You can add \`WHERE\` to the DO UPDATE to update only when something actually changed, which avoids pointless row versions and WAL.

:::note Version-specific additions
PostgreSQL 18 lets \`RETURNING\` refer to \`old\` and \`new\` explicitly (for example \`RETURNING old.api_calls, new.api_calls\`). PostgreSQL 19 adds \`ON CONFLICT DO SELECT\`, which returns the existing conflicting row instead of updating it. Neither works on 15 to 17, so check your oldest server before using them.
:::

A common mistake is relying on ON CONFLICT for rows that conflict *within the same statement*. If one multi-row INSERT contains two rows with the same key, \`DO UPDATE\` raises an error ("cannot affect row a second time"). Deduplicate the input first.

## RETURNING: get generated values without a second query

Any INSERT, UPDATE or DELETE can return columns from the rows it touched. That gives you generated ids, defaults and computed values in one round trip, and it is the only race-free way to learn exactly which rows a statement changed.

\`\`\`sql
UPDATE daily_usage SET api_calls = 0
WHERE day < '2026-12-01'
RETURNING tenant_id, day;               -- the rows that were reset

DELETE FROM daily_usage
WHERE tenant_id = 7 AND day = '2026-12-16'
RETURNING api_calls;                    -- 6: the value just before deletion
\`\`\`

Combined with a CTE, RETURNING lets one statement move rows between tables, for example archiving deleted records:

\`\`\`sql
CREATE TABLE usage_archive (LIKE daily_usage);
INSERT INTO daily_usage VALUES (8, '2026-11-30', 40), (8, '2026-12-01', 12);
WITH moved AS (
  DELETE FROM daily_usage WHERE day < '2026-12-01' RETURNING *
)
INSERT INTO usage_archive SELECT * FROM moved;
SELECT count(*) FROM usage_archive;   -- 1
\`\`\`

Both the DELETE and the INSERT happen in one statement, so the row can never be lost between the two.

## LATERAL: a subquery per row, done by the database

Suppose you need each clinic's three most recent appointments. Without LATERAL, application code often loads the clinics and then runs one query per clinic: the **N+1 query** problem. A \`LATERAL\` subquery may refer to columns of tables earlier in the FROM list, so the database runs the "per clinic" query for you:

\`\`\`sql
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
\`\`\`

North returns three rows, South one, and East none, because \`CROSS JOIN\` drops clinics whose subquery is empty. To keep East with NULLs, use \`LEFT JOIN LATERAL (...) v ON true\`. With an index on \`visits (clinic_id, at DESC)\`, each per-clinic lookup reads only three index entries.

:::note Portability
\`ON CONFLICT ... DO UPDATE\` and \`RETURNING\` also exist in SQLite with the same syntax, so this lesson's exercise runs in the browser. \`LATERAL\`, \`LIKE\` table copies and data-modifying CTEs are PostgreSQL features.
:::`,
          keyTerms: [
            {
              term: "Upsert",
              definition: "Insert a row, or update the existing row if it would violate a unique constraint, in one atomic statement.",
            },
            {
              term: "EXCLUDED",
              definition: "In ON CONFLICT DO UPDATE, the row that was proposed for insertion.",
            },
            {
              term: "LATERAL",
              definition: "A FROM-clause subquery that may reference columns of earlier FROM items, evaluated per row.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Count stock deliveries with an upsert",
            prompt: `This exercise runs on **SQLite** in your browser. SQLite supports \`INSERT ... ON CONFLICT (...) DO UPDATE\` with the same \`excluded\` row as PostgreSQL.

The starter creates four deliveries with random quantities, so you cannot type the totals. The last INSERT copies them into \`stock_levels\`, but product 1 has three deliveries, so it fails with a primary-key violation.

Leave the first three statements alone. Rewrite only the last INSERT so that each delivery **adds** its quantity to an existing row. Apply the deliveries one row at a time, without grouping them first. Keep \`WHERE true\`: SQLite needs it to read \`ON CONFLICT\` correctly after a SELECT. PostgreSQL does not.`,
            starter: `CREATE TABLE stock_levels (product_id INTEGER PRIMARY KEY, qty INTEGER NOT NULL);
CREATE TABLE deliveries (id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL, qty INTEGER NOT NULL);
INSERT INTO deliveries (product_id, qty) VALUES
  (1, 100 + (random() & 1023)), (2, 100 + (random() & 1023)),
  (1, 100 + (random() & 1023)), (1, 100 + (random() & 1023));

-- Rewrite this statement
INSERT INTO stock_levels (product_id, qty)
SELECT product_id, qty FROM deliveries WHERE true ORDER BY id;

SELECT product_id, qty FROM stock_levels ORDER BY product_id;`,
            solution: `CREATE TABLE stock_levels (product_id INTEGER PRIMARY KEY, qty INTEGER NOT NULL);
CREATE TABLE deliveries (id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL, qty INTEGER NOT NULL);
INSERT INTO deliveries (product_id, qty) VALUES
  (1, 100 + (random() & 1023)), (2, 100 + (random() & 1023)),
  (1, 100 + (random() & 1023)), (1, 100 + (random() & 1023));

-- Add each delivery to the stock
INSERT INTO stock_levels (product_id, qty)
SELECT product_id, qty FROM deliveries WHERE true ORDER BY id
ON CONFLICT (product_id) DO UPDATE SET qty = stock_levels.qty + excluded.qty;

SELECT product_id, qty FROM stock_levels ORDER BY product_id;`,
            verify: "SELECT (SELECT count(*) FROM deliveries) AS deliveries, (SELECT count(*) FROM stock_levels AS s WHERE s.qty = (SELECT sum(d.qty) FROM deliveries AS d WHERE d.product_id = s.product_id)) AS products_correct, total_changes() - (SELECT count(*) FROM customers) - (SELECT count(*) FROM products) - (SELECT count(*) FROM orders) - (SELECT count(*) FROM order_items) - (SELECT count(*) FROM deliveries) AS deliveries_applied",
            hints: [
              "Add an ON CONFLICT (product_id) clause at the end of the last INSERT, after ORDER BY id.",
              "In DO UPDATE, excluded.qty is the quantity you tried to insert.",
              "SET qty = stock_levels.qty + excluded.qty adds the delivery to the existing stock. The check expects 4 deliveries applied and 2 products with the correct total.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is `INSERT ... ON CONFLICT DO UPDATE` safer than running SELECT and then choosing INSERT or UPDATE in application code?",
              options: [
                "It is faster because it skips writing the change to the WAL",
                "It decides atomically, so two concurrent requests cannot both insert",
                "It disables the unique constraint for the length of the statement",
                "It retries automatically when another transaction holds a lock",
              ],
              answer: 1,
              feedback: [
                "Upserts are WAL-logged like any other write.",
                "Correct. The documentation guarantees an atomic insert-or-update outcome; check-then-write races.",
                "The unique index is exactly what it relies on to detect the conflict.",
                "It may wait for a conflicting transaction, but it does not retry statements for you.",
              ],
              explain: "Select-then-write has a race window between the check and the write. ON CONFLICT resolves it inside the database using the unique index.",
            },
            {
              type: "scenario",
              prompt: "What does the query return for the East clinic?",
              scenario: "`SELECT c.name, v.at FROM clinics c CROSS JOIN LATERAL (SELECT at FROM visits WHERE visits.clinic_id = c.id ORDER BY at DESC LIMIT 3) v;` The East clinic has no visits.",
              options: [
                "One row for East with a NULL visit time",
                "No rows for East, because the lateral subquery is empty",
                "An error, because LATERAL needs at least one matching row",
                "Three rows for East, each with a NULL visit time",
              ],
              answer: 1,
              feedback: [
                "That is what LEFT JOIN LATERAL (...) ON true would return.",
                "Correct. CROSS JOIN drops a left row when its lateral subquery returns nothing.",
                "An empty subquery result is valid; it just produces no joined rows.",
                "LIMIT caps rows; it never invents them.",
              ],
              explain: "Use LEFT JOIN LATERAL ... ON true when parents without children must still appear.",
            },
          ],
          takeaways: [
            "ON CONFLICT turns racy select-then-write logic into one atomic statement.",
            "EXCLUDED is the proposed row; the conflict target must match a unique index.",
            "RETURNING gives you exactly the rows a statement changed, in the same round trip.",
            "LATERAL runs a per-row subquery in the database and removes N+1 query loops.",
          ],
          resources: [
            {
              title: "INSERT (ON CONFLICT)",
              url: "https://www.postgresql.org/docs/current/sql-insert.html",
              note: "Conflict targets, EXCLUDED and RETURNING",
            },
            {
              title: "Table expressions (LATERAL)",
              url: "https://www.postgresql.org/docs/current/queries-table-expressions.html",
              note: "LATERAL subqueries",
            },
          ],
        },
        {
          id: "full-text-search",
          title: "Full-text search in PostgreSQL",
          objectives: [
            "Explain why LIKE '%word%' is not search",
            "Build tsvectors and tsqueries and choose websearch_to_tsquery for user input",
            "Store a weighted tsvector in a generated column with a GIN index and rank results",
          ],
          body: `\`WHERE description LIKE '%running%'\` looks like search, but it is not. It misses "runs" and "run", it matches "overrunning", it cannot rank results by relevance, and a leading \`%\` stops a B-tree index from being used, so every search scans the whole table. PostgreSQL has built-in **full-text search** that solves all four problems. It is often enough to postpone adding a separate search engine for a long time.

## Documents become tsvectors

Full-text search works on processed text. \`to_tsvector\` parses a document into words, drops common **stop words** such as "the" and "were", and reduces each word to a **lexeme**, a normalised stem, using a language configuration:

\`\`\`sql
SELECT to_tsvector('english', 'The runners were running quickly to the clinics');
-- 'clinic':8 'quick':5 'run':4 'runner':2
\`\`\`

The numbers are word positions, which ranking and phrase search use. Note that "runners" and "running" become different lexemes (\`runner\` and \`run\`): stemming is linguistic, not magic.

## Queries become tsqueries

The search side is a \`tsquery\`, matched with the \`@@\` operator. There are several ways to build one:

\`\`\`sql
SELECT to_tsvector('english', 'Physiotherapy for running injuries') @@ to_tsquery('english', 'run & injury');           -- true
SELECT websearch_to_tsquery('english', 'running injuries -knee');                    -- 'run' & 'injuri' & !'knee'
SELECT websearch_to_tsquery('english', '"sports massage" or physio');                -- 'sport' <-> 'massag' | 'physio'
\`\`\`

\`to_tsquery\` expects operator syntax (\`&\`, \`|\`, \`!\`, \`<->\`) and raises an error on malformed input, so never pass raw user input to it. \`websearch_to_tsquery\` accepts the kind of text people type into a search box, with quotes for phrases, \`or\`, and \`-\` for exclusion, and it never raises a syntax error. Use it for user-facing search. \`plainto_tsquery\` simply ANDs all the words.

## A searchable table

In production, store the tsvector in a generated column and index it with GIN, so it is computed once on write rather than on every query:

\`\`\`sql
CREATE TABLE services (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title       text NOT NULL,
  description text NOT NULL,
  search      tsvector GENERATED ALWAYS AS (
                setweight(to_tsvector('english', title), 'A') ||
                setweight(to_tsvector('english', description), 'B')
              ) STORED
);
CREATE INDEX services_search_idx ON services USING gin (search);

INSERT INTO services (title, description) VALUES
 ('Sports massage', 'Deep tissue massage for runners and cyclists recovering from training'),
 ('Running injury assessment', 'Physiotherapy assessment of knee and ankle injuries from running'),
 ('Back pain clinic', 'Treatment for lower back pain, including desk workers'),
 ('Post-surgery rehab', 'Guided recovery after knee surgery, with progress reviews');

SELECT title,
       round(ts_rank(search, q)::numeric, 3) AS rank
FROM services, websearch_to_tsquery('english', 'running knee') AS q
WHERE search @@ q
ORDER BY rank DESC;
\`\`\`

Only "Running injury assessment" contains both lexemes, so it is the single match. \`setweight\` labels title words with weight A and description words with B, and \`ts_rank\` scores A matches higher, so a hit in the title outranks a hit buried in the description. The language configuration must be the same on both sides: a document indexed with \`'english'\` and a query parsed with \`'simple'\` produce different lexemes and miss each other.

:::note Expression index alternative
Instead of a generated column you can index the expression directly: \`CREATE INDEX ... USING gin (to_tsvector('english', description))\`. The query must then repeat exactly the same expression, and the documentation notes that only the two-argument form of \`to_tsvector\`, with an explicit configuration, can be used in an index expression.
:::

## Highlighting results

\`ts_headline\` returns a snippet with the matched words marked, which is useful for search result pages:

\`\`\`sql
SELECT ts_headline('english', description, websearch_to_tsquery('english', 'knee'),
                   'StartSel=<b>, StopSel=</b>, MaxWords=12, MinWords=4') AS snippet
FROM services WHERE search @@ websearch_to_tsquery('english', 'knee');
\`\`\`

Treat the output as HTML only after escaping the original text: the function inserts your markers into the raw description, so a description containing markup would be passed through.

## When full-text search is not enough

PostgreSQL's built-in search handles stemming, ranking, phrases and weights well. It does not offer typo tolerance out of the box (the \`pg_trgm\` extension adds similarity matching), and very large corpora with complex relevance tuning, facets or many languages per document may justify a dedicated search service. Start with the database you already run, measure, and move only when a concrete requirement demands it.

:::note Portability
\`tsvector\`, \`tsquery\`, \`@@\` and GIN indexes are PostgreSQL features. SQLite's FTS5 extension works differently, so this lesson's exercise asks you to predict PostgreSQL's output instead of running SQL.
:::`,
          keyTerms: [
            {
              term: "tsvector",
              definition: "A processed document: a sorted list of lexemes with their positions.",
            },
            {
              term: "tsquery",
              definition: "A processed search query of lexemes combined with &, |, ! and <-> operators.",
            },
            {
              term: "Lexeme",
              definition: "A normalised word form produced by a text-search configuration, for example 'run' from 'running'.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict the tsvector",
            language: "sql",
            code: "SELECT to_tsvector('english', 'The runners were running');",
            prompt: "What text does PostgreSQL print for this query? Write it exactly as psql would show it.",
            accept: ["'run':4 'runner':2"],
            explain: "'The' and 'were' are English stop words and are dropped, though they still count for positions. 'runners' stems to 'runner' (position 2) and 'running' to 'run' (position 4). Lexemes are listed in sorted order.",
          },
          check: [
            {
              type: "single",
              prompt: "A search box passes user text straight into `to_tsquery('english', $1)`. Users report errors when they type `knee pain`. What should you change?",
              options: [
                "Escape the space as a backslash before calling to_tsquery",
                "Use websearch_to_tsquery, which is built for raw search-box text",
                "Wrap the call in a LIKE comparison so that plain text matches as well",
                "Switch the configuration from 'english' to 'simple' so that spaces are allowed",
              ],
              answer: 1,
              feedback: [
                "Escaping does not turn free text into valid tsquery operator syntax.",
                "Correct. websearch_to_tsquery is designed for raw search-box input, supporting quotes, or, and -.",
                "LIKE brings back every problem full-text search solves.",
                "The configuration controls stemming, not the query syntax.",
              ],
              explain: "to_tsquery expects operator syntax; websearch_to_tsquery parses what people actually type.",
            },
            {
              type: "multi",
              prompt: "Which choices make a production full-text search on `services` fast and relevant? Select all that apply.",
              options: [
                "A STORED generated tsvector column built from title and description",
                "A GIN index on that tsvector column",
                "setweight so title matches rank above description matches",
                "A B-tree index on description so LIKE '%term%' can use it",
                "to_tsquery applied directly to whatever users type",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct. The vector is computed once on write rather than on every query.",
                "Correct. GIN indexes each lexeme for fast @@ matching.",
                "Correct. Weights let ts_rank prefer title hits.",
                "A leading wildcard prevents a B-tree index from being used.",
                "to_tsquery raises an error on malformed input. Use websearch_to_tsquery for text that people type.",
              ],
              explain: "Store a weighted tsvector, index it with GIN, and rank with ts_rank.",
            },
          ],
          takeaways: [
            "LIKE '%word%' misses word forms, cannot rank and cannot use a B-tree index.",
            "to_tsvector produces lexemes; websearch_to_tsquery safely parses user input.",
            "Store a weighted tsvector in a generated column, index it with GIN, rank with ts_rank.",
            "Use the same text-search configuration for documents and queries.",
          ],
          resources: [
            {
              title: "Full text search: tables and indexes",
              url: "https://www.postgresql.org/docs/current/textsearch-tables.html",
              note: "Generated tsvector columns and GIN",
            },
            {
              title: "Controlling text search",
              url: "https://www.postgresql.org/docs/current/textsearch-controls.html",
              note: "Parsing queries, ranking and highlighting",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            prompt: "Complete the window so each row shows the running total of revenue per clinic in date order, strictly row by row even when two rows share a date.",
            language: "sql",
            code: `SELECT clinic, day, revenue,
  sum(revenue) OVER (PARTITION BY clinic ORDER BY day
    ____ BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM visits;`,
            accept: ["ROWS", "rows"],
            explain: "ROWS counts physical rows, so tied dates get successive totals. The default RANGE frame would include all peers together.",
          },
          {
            type: "scenario",
            prompt: "Which query returns the most expensive service per clinic, one row each?",
            scenario: "`services (clinic, name, price)`. Ties should be broken by name.",
            options: [
              "SELECT clinic, name, price FROM services WHERE row_number() OVER (PARTITION BY clinic ORDER BY price DESC, name) = 1",
              "WITH r AS (SELECT *, row_number() OVER (PARTITION BY clinic ORDER BY price DESC, name) AS n FROM services) SELECT clinic, name, price FROM r WHERE n = 1",
              "WITH r AS (SELECT *, row_number() OVER (ORDER BY clinic, price DESC, name) AS n FROM services) SELECT clinic, name, price FROM r WHERE n = 1",
              "WITH r AS (SELECT *, rank() OVER (PARTITION BY clinic ORDER BY price DESC) AS n FROM services) SELECT clinic, name, price FROM r WHERE n = 1",
            ],
            answer: 1,
            feedback: [
              "Window functions cannot appear in WHERE; they are computed after it.",
              "Correct. Rank inside each clinic with a deterministic tie-breaker, then filter in the outer query.",
              "Without PARTITION BY the numbering never restarts, so only one row comes back for the whole table.",
              "rank() gives tied services the same number, so a clinic with a tie returns more than one row.",
            ],
            explain: "Top-N per group: rank in a CTE with PARTITION BY, then filter on the rank outside.",
          },
          {
            type: "debug",
            prompt: "This upsert should add new API calls to today's counter. Click the line with the bug.",
            language: "sql",
            code: `INSERT INTO daily_usage (tenant_id, day, api_calls)
VALUES (7, current_date, 3)
ON CONFLICT (tenant_id, day)
DO UPDATE SET api_calls = EXCLUDED.api_calls
RETURNING api_calls;`,
            answerLine: 4,
            fix: "DO UPDATE SET api_calls = daily_usage.api_calls + EXCLUDED.api_calls",
            explain: "Setting the column to EXCLUDED.api_calls overwrites the counter with 3. Add the existing value to the proposed one.",
          },
          {
            type: "single",
            prompt: "You must move expired sessions to `sessions_archive` so a row is never lost or duplicated if the process crashes. Which approach fits?",
            options: [
              "SELECT the expired rows into the application, INSERT them, then DELETE them",
              "One statement: a DELETE ... RETURNING CTE feeding the INSERT",
              "DELETE the expired rows first, then INSERT the copies held in application memory",
              "A trigger on sessions_archive that deletes the matching row after each insert",
            ],
            answer: 1,
            feedback: [
              "Three statements without a transaction can crash between steps and leave duplicates.",
              "Correct. One statement deletes and inserts atomically.",
              "A crash after the DELETE loses the rows permanently.",
              "Possible but convoluted, and the archive insert still has to be issued and kept in sync separately.",
            ],
            explain: "A data-modifying CTE with RETURNING moves rows atomically in one statement.",
          },
          {
            type: "order",
            prompt: "Order the steps PostgreSQL takes to evaluate a recursive CTE.",
            items: [
              "Run the anchor query and keep its rows as the working set",
              "Run the recursive query against the working set only",
              "Add the new rows to the result and make them the next working set",
              "Repeat until the recursive query produces no rows, then return the result",
            ],
            explain: "Each round feeds only the previous round's rows to the recursive part, which is why a cycle without a guard never ends.",
          },
          {
            type: "scenario",
            prompt: "Why does the search for `running` miss the document?",
            scenario: "Documents are indexed with `to_tsvector('english', body)`. The search uses `to_tsvector('english', body) @@ to_tsquery('simple', 'running')`.",
            options: [
              "'simple' keeps 'running' unstemmed, but the documents contain the lexeme 'run'",
              "to_tsquery cannot search for a single word and needs at least two terms",
              "GIN indexes only work with the 'simple' configuration on both sides",
              "The @@ operator is case-sensitive, so 'Running' and 'running' differ",
            ],
            answer: 0,
            feedback: [
              "Correct. Mismatched configurations produce different lexemes, so they never match.",
              "Single-term queries are fine.",
              "GIN works with any configuration, as long as queries use the same expression.",
              "Both configurations lowercase words, so case is not the issue.",
            ],
            explain: "Always parse queries with the same text-search configuration used to build the document vectors.",
          },
          {
            type: "single",
            prompt: "A team still writes `WITH x AS MATERIALIZED (...)` on every CTE because 'CTEs are always fences'. On PostgreSQL 17, what is the likely effect on a CTE used once with a selective outer filter?",
            options: [
              "No effect, because MATERIALIZED is ignored for CTEs that are only referenced once",
              "It can be slower, because the outer filter can no longer be pushed into the CTE",
              "It is always faster, because a materialised result is cached for later queries",
              "It raises a warning, and PostgreSQL then inlines the CTE anyway",
            ],
            answer: 1,
            feedback: [
              "MATERIALIZED is honoured; it forces the fence the team believes in.",
              "Correct. Forcing materialisation computes the whole CTE before filtering, undoing the inlining PostgreSQL 12+ would do.",
              "Materialised CTEs live only for one statement.",
              "PostgreSQL does not warn; it does what MATERIALIZED says.",
            ],
            explain: "Default inlining is usually best for single-use CTEs; use MATERIALIZED only when EXPLAIN shows it helps.",
          },
        ],
      },
    },
    {
      id: "performance",
      title: "Performance",
      summary: "Read query plans, choose index types and shapes, keep vacuum and statistics healthy, and scale connections and large tables.",
      lessons: [
        {
          id: "explain-analyze",
          title: "Reading EXPLAIN (ANALYZE, BUFFERS)",
          objectives: [
            "Read cost, rows, actual time, loops and buffers on a plan node",
            "Find the node where estimates and actuals diverge or work jumps",
            "Run EXPLAIN ANALYZE safely on data-modifying statements",
          ],
          body: `"The database is slow" is not a diagnosis. \`EXPLAIN\` shows you the **plan** PostgreSQL chose for a query, and \`EXPLAIN ANALYZE\` runs the query and reports what actually happened at every step. Reading plans is the single most valuable performance skill in this course, because every later decision (which index, whether to rewrite a query, whether statistics are stale) starts from one.

## A table to experiment with

\`\`\`sql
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
\`\`\`

On the PostgreSQL 19 build used to check this course, the output looked like this (your numbers will differ):

\`\`\`text
Seq Scan on appointments  (cost=0.00..4167.00 rows=10 width=34) (actual time=0.712..21.042 rows=10.00 loops=1)
  Filter: (patient_id = 4242)
  Rows Removed by Filter: 199990
  Buffers: shared hit=3333 dirtied=1 written=1
Planning Time: 0.182 ms
Execution Time: 21.154 ms
\`\`\`

## Reading a plan node

A plan is a tree. Each line starting with a node name (\`Seq Scan\`, \`Index Scan\`, \`Hash Join\`, \`Sort\`) is one step; indented \`->\` children feed their parent. Read from the innermost nodes outwards. On each node:

- **cost=0.00..4167.00** is the planner's *estimate* in arbitrary units: startup cost, then total cost. Use it to compare plans, not as time.
- **rows=10** (in the cost part) is the *estimated* row count. **rows=10.00** in the actual part is what really came out, averaged per loop.
- **actual time=0.712..21.042** is milliseconds to the first row and to the last row, per loop.
- **loops=1** says how many times the node ran. A node inside a nested loop may run thousands of times; multiply time and rows by loops.
- **Rows Removed by Filter: 199990** is the giveaway here: PostgreSQL read 200,000 rows to return 10.
- **Buffers: shared hit=3333** counts buffer accesses (8 kB each) served from shared buffers; \`read\` would count those fetched from the operating system or disk. The same page can be counted more than once, so this is not the table's size. Buffers measure *work*, which is more stable than timings that depend on caching and machine load.

## The two questions to ask

**1. Where do estimates and actuals disagree?** If a node estimated 10 rows and produced 50,000, every decision above it (join method, memory for hashing, index choice) was made on wrong information. The usual causes are stale statistics (run \`ANALYZE\`), correlated columns the planner assumes are independent, or expressions it cannot estimate. Fix the estimate and the plan often fixes itself.

**2. Where does the time or buffer count jump?** Compare each node's actual time and buffers with its children's. The node where the numbers jump is the one to fix, often a sequential scan that discards most rows, a sort that spills to disk (\`Sort Method: external merge\`), or a nested loop with a huge \`loops\` count.

Here the answer is clear: a sequential scan discarding 99.995 % of the rows. An index on \`patient_id\` changes the plan:

\`\`\`sql
CREATE INDEX appointments_patient_idx ON appointments (patient_id);
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM appointments WHERE patient_id = 4242;
\`\`\`

\`\`\`text
Bitmap Heap Scan on appointments  (cost=4.37..42.17 rows=10 width=34) (actual time=0.029..0.042 rows=10.00 loops=1)
  Recheck Cond: (patient_id = 4242)
  Heap Blocks: exact=10
  Buffers: shared hit=10 read=2
  ->  Bitmap Index Scan on appointments_patient_idx  (cost=0.00..4.37 rows=10 width=0) (actual time=0.017..0.017 rows=10.00 loops=1)
        Index Cond: (patient_id = 4242)
Execution Time: 0.067 ms
\`\`\`

Buffer accesses dropped from 3,333 to 12. A **bitmap** scan first collects matching row locations from the index, then visits the table pages in physical order; PostgreSQL picks it when several rows match. For a single row it usually picks a plain **Index Scan**, and when every needed column is in the index, an **Index Only Scan**.

## Safety and honesty rules

- \`EXPLAIN ANALYZE\` **executes** the statement. For INSERT, UPDATE or DELETE, wrap it: \`BEGIN; EXPLAIN ANALYZE UPDATE ...; ROLLBACK;\`.
- Test on realistic data volumes. A 100-row development table is scanned sequentially because that *is* the fastest plan for 100 rows, so you learn nothing about production.
- A sequential scan is not automatically bad. Reading most of a table is faster sequentially than through an index.
- Plans and costs vary between versions, configurations and data. Compare before and after on the same machine.

\`\`\`sql
BEGIN;
EXPLAIN (ANALYZE, BUFFERS) UPDATE appointments SET status = 'cancelled' WHERE patient_id = 4242;
ROLLBACK;
SELECT count(*) FROM appointments WHERE patient_id = 4242 AND status = 'cancelled';   -- unchanged by the rollback
\`\`\`

:::note BUFFERS by version
From PostgreSQL 18, \`EXPLAIN ANALYZE\` includes buffer counts automatically. On versions 15 to 17 write \`EXPLAIN (ANALYZE, BUFFERS)\` explicitly; writing it on 18 and later is harmless, so the explicit form works everywhere. Recent versions, including the 19 build used here, also print fractional actual row counts such as \`rows=10.00\`.
:::

For sharing plans with teammates, \`EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\` produces machine-readable output that plan-visualisation tools accept. Paste plans into tickets rather than screenshots, so others can read the numbers.`,
          keyTerms: [
            {
              term: "Query plan",
              definition: "The tree of steps (scans, joins, sorts) PostgreSQL chooses to execute a statement.",
            },
            {
              term: "EXPLAIN ANALYZE",
              definition: "Executes a statement and reports actual rows, time and loops for each plan node next to the estimates.",
            },
            {
              term: "Buffers",
              definition: "Counts of 8 kB buffer accesses by a node, split into hits in shared buffers and reads from outside.",
            },
          ],
          exercise: {
            type: "match",
            title: "Read the plan line",
            prompt: "Match each piece of EXPLAIN (ANALYZE, BUFFERS) output to what it tells you.",
            pairs: [
              [
                "cost=0.00..4167.00",
                "The planner's estimated startup and total cost, in arbitrary units",
              ],
              [
                "rows=10 (inside the cost parentheses)",
                "The planner's estimate of rows the node will produce",
              ],
              ["actual time=0.712..21.042", "Milliseconds to the first and last row, per loop"],
              ["loops=1200", "How many times the node ran; multiply per-loop figures by it"],
              [
                "Rows Removed by Filter: 199990",
                "Rows read and then discarded, a sign an index may help",
              ],
              [
                "Buffers: shared hit=3333 read=40",
                "Page accesses served from cache versus fetched from outside shared buffers",
              ],
            ],
            explain: "Costs and the first rows figure are estimates; actual time, actual rows and loops describe real execution; buffers count the page accesses.",
          },
          check: [
            {
              type: "scenario",
              prompt: "What should you look at first?",
              scenario: "A join is slow. In EXPLAIN ANALYZE, an Index Scan inside a Nested Loop shows `rows=1` estimated, `actual ... rows=1.00 loops=48000`, and the plan's total time is 9 seconds.",
              options: [
                "Nothing is wrong, because each loop returns exactly the one row estimated",
                "The outer side's estimate: it produced 48,000 rows",
                "The index scan is broken and should be replaced by a sequential scan",
                "The buffers line, because cache hits are always the cause of slow joins",
              ],
              answer: 1,
              feedback: [
                "Per-loop figures look fine, but 48,000 loops multiply the cost. The question is why there are so many.",
                "Correct. A nested loop is cheap only for few outer rows. If the planner expected far fewer than 48,000, the outer estimate is the root cause, often stale statistics.",
                "Each index lookup is fast; the problem is how many times it runs.",
                "Cache hits are cheap. Look for estimate errors before blaming buffers.",
              ],
              explain: "Multiply per-loop numbers by loops, and trace the misestimate that made the planner choose a nested loop.",
            },
            {
              type: "single",
              prompt: "You want to see the plan of `DELETE FROM sessions WHERE last_seen < now() - interval '30 days'` with real timings, on production, without deleting anything. What do you run?",
              options: [
                "EXPLAIN DELETE ...; on its own, because EXPLAIN never touches any rows",
                "BEGIN; EXPLAIN ANALYZE DELETE ...; ROLLBACK;",
                "EXPLAIN ANALYZE DELETE ...; since ANALYZE runs in a read-only mode",
                "SET default_transaction_read_only = on; then EXPLAIN ANALYZE DELETE ...;",
              ],
              answer: 1,
              feedback: [
                "Plain EXPLAIN is safe but shows only estimates, not real timings.",
                "Correct. ANALYZE executes the DELETE; the rollback undoes it. Beware that it still takes locks while it runs.",
                "ANALYZE really executes the statement, including its side effects.",
                "A read-only transaction makes the DELETE fail, so you get an error instead of timings.",
              ],
              explain: "EXPLAIN ANALYZE executes the statement. Wrap data-modifying statements in a transaction and roll back.",
            },
          ],
          takeaways: [
            "Costs are estimates; actual rows, time and loops are reality. Compare them.",
            "Find the node where work jumps or estimates go wrong; fix that node.",
            "Buffers measure work more reliably than timings; BUFFERS is automatic with ANALYZE from version 18.",
            "EXPLAIN ANALYZE executes the statement: wrap writes in BEGIN ... ROLLBACK.",
          ],
          resources: [
            {
              title: "Using EXPLAIN",
              url: "https://www.postgresql.org/docs/current/using-explain.html",
              note: "Worked examples of reading plans",
            },
            {
              title: "EXPLAIN reference",
              url: "https://www.postgresql.org/docs/current/sql-explain.html",
              note: "All options, including BUFFERS and FORMAT",
            },
          ],
        },
        {
          id: "index-strategies",
          title: "Index types and strategies",
          objectives: [
            "Choose between B-tree, hash, GIN, GiST, SP-GiST and BRIN for a workload",
            "Order multicolumn index keys: equality first, then range or sort",
            "Use partial, expression and covering (INCLUDE) indexes",
            "Weigh an index's write and storage cost and review indexes that look unused",
          ],
          body: `[Databases and SQL](#/course/databases-sql) showed that an index speeds up lookups and slows down writes. In PostgreSQL the real skill is choosing the *kind* of index and its *shape*: which index type, which columns in which order, which rows, and which extra columns. A well-chosen index can turn a 20 ms query into 0.1 ms; three badly chosen ones can slow every insert while never being used.

## Index types and what they are for

| Type | Good for | Typical example |
|---|---|---|
| B-tree (default) | Equality and ranges on sortable values; ORDER BY | \`WHERE email = $1\`, \`WHERE starts_at >= $1 ORDER BY starts_at\` |
| Hash | Equality only | Rarely better than B-tree; cannot do ranges, sorting or multiple columns |
| GIN | Values containing many elements | \`jsonb @>\`, arrays, full-text \`tsvector\`, \`pg_trgm\` similarity |
| GiST | Overlap, containment, nearest-neighbour, geometric data | Range overlap \`&&\`, exclusion constraints, PostGIS |
| SP-GiST | Space-partitioned structures | Quadtrees, radix trees for points or prefixes |
| BRIN | Huge tables where values follow physical order | Append-only event logs filtered by time |

**BRIN** (block range index) deserves a closer look because it is tiny. It stores only the minimum and maximum value for each range of table blocks. If rows are inserted in time order, the blocks for "last Tuesday" are contiguous, so a BRIN index on \`created_at\` lets PostgreSQL skip almost every block while being a fraction of the size of a B-tree. If the values are scattered randomly across the table, BRIN is useless.

\`\`\`sql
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
\`\`\`

In the check for this course, the BRIN index was 24 kB against roughly 2 MB for the B-tree on the same 100,000 rows.

## Multicolumn indexes: order matters

A B-tree on \`(clinic_id, starts_at)\` is sorted by clinic first, then by time within each clinic. It is most efficient when the query constrains the **leading** column:

- \`WHERE clinic_id = 7 AND starts_at >= ...\` uses both columns: jump to clinic 7, then scan the time range.
- \`WHERE clinic_id = 7 ORDER BY starts_at\` can return rows already sorted, with no Sort node.
- \`WHERE starts_at >= ...\` alone cannot use the clinic ordering; the planner may still read the index, but usually much less efficiently than an index led by \`starts_at\`. From PostgreSQL 18, **skip scan** can make this efficient when the leading column has few distinct values, so check with EXPLAIN.

The rule of thumb: put columns tested with **equality first**, then the column used for a **range or ORDER BY**. The documentation adds that multicolumn indexes should be used sparingly; one well-ordered index often serves several queries.

## Partial indexes: index only the rows you query

If about 95 % of appointments are completed and your hot query looks for the few that are still booked, index only those:

\`\`\`sql
CREATE TABLE bookings (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  clinic_id int NOT NULL,
  starts_at timestamptz NOT NULL,
  status    text NOT NULL
);
INSERT INTO bookings (clinic_id, starts_at, status)
SELECT g % 20, now() - interval '10 days' + (g || ' minutes')::interval,
       CASE WHEN g % 19 = 0 THEN 'booked' ELSE 'completed' END
FROM generate_series(1, 50000) g;
CREATE INDEX bookings_upcoming_idx ON bookings (clinic_id, starts_at)
  WHERE status = 'booked';

EXPLAIN SELECT id FROM bookings
WHERE status = 'booked' AND clinic_id = 3 AND starts_at > now();
\`\`\`

The index is smaller and cheaper to maintain, and it is used only when the query's WHERE clause implies the index predicate. A query for \`status = 'completed'\` cannot use it.

## Expression indexes

An index on a column does not help a query on a *function* of that column. Case-insensitive email lookup is the classic example:

\`\`\`sql
CREATE TABLE users (id bigint PRIMARY KEY, email text NOT NULL);
CREATE UNIQUE INDEX users_email_lower ON users (lower(email));
SELECT id FROM users WHERE lower(email) = lower('Ana@Example.com');
\`\`\`

The unique expression index also enforces "no two accounts whose emails differ only by case".

## Covering indexes with INCLUDE

An **index-only scan** answers a query from the index alone, without visiting the table. That requires every needed column to be in the index and the table pages to be marked all-visible (VACUUM maintains this, as the next lesson explains). \`INCLUDE\` adds payload columns that are stored in the index but are not part of the search key:

\`\`\`sql
CREATE INDEX bookings_clinic_time_cover ON bookings (clinic_id, starts_at) INCLUDE (status);
VACUUM ANALYZE bookings;   -- updates statistics and the visibility map
EXPLAIN SELECT starts_at, status FROM bookings WHERE clinic_id = 3 ORDER BY starts_at;
-- Index Only Scan using bookings_clinic_time_cover on bookings ... Index Cond: (clinic_id = 3)
\`\`\`

Included columns do not affect sort order or uniqueness, so they are a cheap way to cover a hot query. \`INCLUDE\` works with B-tree, GiST and SP-GiST indexes.

## Every index has a price

Each index must be updated on every INSERT and on UPDATEs that change indexed columns, it takes disk and cache space, and it can stop PostgreSQL from using cheap **HOT** (heap-only tuple) updates. Before adding an index, find the query it serves in \`pg_stat_statements\`; after adding it, check \`pg_stat_user_indexes.idx_scan\` to confirm it is used.

Treat a zero as a question, not a verdict:

- Never drop a primary-key, UNIQUE or exclusion index on this evidence. Rejecting a duplicate does not count as a scan, so \`accounts_live_email\` from the modelling lesson can sit at zero while it does essential work.
- Each server keeps its own counts, so check read replicas too.
- Look over a period that covers monthly jobs, and remember that a statistics reset restarts the count.

Only then remove the index, with \`DROP INDEX CONCURRENTLY\`. An index on a partitioned table cannot be dropped concurrently; use a plain \`DROP INDEX\` on the parent index with a short \`lock_timeout\`.

\`\`\`sql
SELECT s.indexrelname, s.idx_scan, i.indisunique OR i.indisexclusion AS enforces_a_rule
FROM pg_stat_user_indexes s JOIN pg_index i ON i.indexrelid = s.indexrelid
WHERE s.relname = 'bookings';
\`\`\``,
          keyTerms: [
            {
              term: "BRIN",
              definition: "Block range index: stores summary values per range of table blocks; tiny and effective when values follow physical order.",
            },
            {
              term: "Covering index",
              definition: "An index containing every column a query needs, enabling an index-only scan; INCLUDE adds non-key payload columns.",
            },
            {
              term: "Index-only scan",
              definition: "A scan that answers a query from the index without visiting the table, for pages marked all-visible.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Pick the index type",
            prompt: "For each query pattern, choose the index type PostgreSQL offers that fits best.",
            categories: ["B-tree", "GIN", "GiST", "BRIN"],
            items: [
              {
                text: "WHERE email = $1 on a users table",
                category: "B-tree",
              },
              {
                text: "WHERE clinic_id = $1 AND starts_at >= $2 ORDER BY starts_at",
                category: "B-tree",
              },
              {
                text: "WHERE payload @> '{\"plan\": \"pro\"}' on a jsonb column",
                category: "GIN",
              },
              {
                text: "WHERE search @@ websearch_to_tsquery('english', $1)",
                category: "GIN",
              },
              {
                text: "Exclusion constraint forbidding overlapping tstzrange bookings",
                category: "GiST",
              },
              {
                text: "Time filter on a 2-billion-row append-only log inserted in time order",
                category: "BRIN",
              },
            ],
            explain: "B-tree covers equality, ranges and sorting; GIN indexes the elements inside jsonb and tsvector values; GiST handles overlap for ranges and exclusion constraints; BRIN suits huge tables whose values follow physical order.",
          },
          check: [
            {
              type: "single",
              prompt: "Which single index best serves `WHERE tenant_id = $1 AND status = 'open' ORDER BY created_at DESC LIMIT 20`, where open rows are 2 % of the table?",
              options: [
                "CREATE INDEX ON tickets (created_at, tenant_id) WHERE status = 'open'",
                "CREATE INDEX ON tickets (tenant_id, created_at) WHERE status = 'open'",
                "CREATE INDEX ON tickets USING hash (tenant_id)",
                "CREATE INDEX ON tickets USING brin (created_at, tenant_id, status)",
              ],
              answer: 1,
              feedback: [
                "Leading with created_at means the tenant equality cannot narrow the scan first.",
                "Correct. Equality column first, then the sort column, and the partial predicate keeps only the 2 % of open rows.",
                "Hash supports equality only, so the sort still needs a separate step, and it ignores status.",
                "BRIN summarises block ranges; it cannot return rows in created_at order for one tenant.",
              ],
              explain: "Put equality columns first, then the range or ORDER BY column, and use a partial index when queries target a small, fixed subset.",
            },
            {
              type: "scenario",
              prompt: "Why is the index not used?",
              scenario: "`users` has `CREATE INDEX ON users (email)`. The login query is `SELECT id FROM users WHERE lower(email) = lower($1)` and EXPLAIN shows a sequential scan on a large table.",
              options: [
                "B-tree indexes cannot store text values with mixed case",
                "The filter is on lower(email), which that index does not cover",
                "The planner never uses indexes for queries that take parameters",
                "The index must be declared UNIQUE before a login query can use it",
              ],
              answer: 1,
              feedback: [
                "B-tree indexes store text of any case.",
                "Correct. Create an expression index on (lower(email)); unique, it also blocks case-variant duplicates.",
                "Parameterised queries use indexes all the time.",
                "Uniqueness is unrelated to whether the planner can use an index.",
              ],
              explain: "An index on a column does not help a filter on a function of that column. Index the expression itself.",
            },
          ],
          takeaways: [
            "B-tree for equality, ranges and sorting; GIN for elements inside values; GiST for overlap; BRIN for huge, naturally ordered tables.",
            "Multicolumn order: equality columns first, then range or sort columns.",
            "Partial, expression and INCLUDE indexes target real queries cheaply.",
            "Every index costs writes and space: verify use with idx_scan and review idle ones, but never drop one that enforces a rule.",
          ],
          resources: [
            {
              title: "Index types",
              url: "https://www.postgresql.org/docs/current/indexes-types.html",
              note: "What each access method supports",
            },
            {
              title: "Index-only scans and covering indexes",
              url: "https://www.postgresql.org/docs/current/indexes-index-only-scans.html",
              note: "INCLUDE and the visibility map",
            },
          ],
        },
        {
          id: "vacuum-statistics",
          title: "VACUUM, statistics and pg_stat_statements",
          objectives: [
            "Explain dead tuples, bloat and what blocks vacuum from cleaning up",
            "Distinguish VACUUM, VACUUM FULL and ANALYZE and when to run each",
            "Explain transaction ID wraparound and why autovacuum must stay on",
            "Use pg_stat_statements to find the queries worth tuning",
          ],
          body: `PostgreSQL's concurrency model (MVCC, covered in Module 5) has a side effect: an UPDATE or DELETE does not remove the old row version immediately. Someone has to clean up later, and the planner needs up-to-date statistics to choose good plans. Both jobs belong to **VACUUM**, **ANALYZE** and the **autovacuum** daemon that runs them for you. When they fall behind, queries slow down, tables grow without limit, and in the extreme the database stops accepting writes to protect itself.

## Dead tuples and bloat

Every UPDATE writes a new version of the row and marks the old one as dead once no transaction can still see it. DELETE only marks rows dead. These **dead tuples** occupy space until VACUUM finds them and marks the space reusable.

\`\`\`sql
CREATE TABLE sessions (id int PRIMARY KEY, last_seen timestamptz NOT NULL, data text);
ALTER TABLE sessions SET (autovacuum_enabled = false);   -- only so we can watch dead tuples accumulate
INSERT INTO sessions SELECT g, now(), repeat('x', 100) FROM generate_series(1, 10000) g;
UPDATE sessions SET last_seen = now();       -- 10,000 new versions, 10,000 dead ones
SELECT pg_stat_force_next_flush();
SELECT n_live_tup, n_dead_tup FROM pg_stat_user_tables WHERE relname = 'sessions';
VACUUM (VERBOSE) sessions;
SELECT pg_size_pretty(pg_relation_size('sessions')) AS size_after_vacuum;
\`\`\`

After the UPDATE, the statistics show about 10,000 live and 10,000 dead tuples. Plain \`VACUUM\` makes the dead space reusable by future inserts and updates, but it generally does **not** shrink the file: the table stays roughly twice the size it needs to be. That surplus is **bloat**. A little bloat is normal and even useful, because updates can reuse the free space. Bloat becomes a problem when it keeps growing, usually because vacuum cannot keep up or is being blocked.

## What blocks cleanup

VACUUM can only remove a dead tuple once *no* running transaction could still need to see it. One transaction left open for hours, for example an idle session that ran \`BEGIN\` and never committed, holds back cleanup across the whole database. Find them with:

\`\`\`sql
SELECT pid, state, xact_start, now() - xact_start AS open_for, left(query, 60) AS query
FROM pg_stat_activity
WHERE xact_start IS NOT NULL
ORDER BY xact_start
LIMIT 5;
\`\`\`

Setting \`idle_in_transaction_session_timeout\` on application roles ends such sessions automatically. Long-running analytics queries have the same effect. So can a replication slot: an abandoned physical slot whose standby used \`hot_standby_feedback\` keeps an old \`xmin\` (see \`pg_replication_slots\`), and any abandoned slot also makes WAL pile up on disk.

## VACUUM FULL is not routine maintenance

\`VACUUM FULL\` rewrites the table into a new, compact file. It returns space to the operating system, but it holds an **ACCESS EXCLUSIVE** lock for the whole rewrite, blocking all reads and writes. Treat it as an emergency tool for a table that bloated once and will not grow back, run in a maintenance window.

:::note New in PostgreSQL 19
PostgreSQL 19 adds a \`REPACK\` command that replaces \`VACUUM FULL\` and \`CLUSTER\` for rewriting tables. Plain \`REPACK\` takes an ACCESS EXCLUSIVE lock, like \`VACUUM FULL\`. [\`REPACK (CONCURRENTLY)\`](https://www.postgresql.org/docs/19/sql-repack.html) allows reads and writes during the rebuild and takes that lock only briefly at the end. \`VACUUM FULL\` still works in 19, and it remains the built-in option on versions 15 to 18.
:::

## Transaction ID wraparound

PostgreSQL identifies transactions with 32-bit IDs, which wrap around after about four billion. VACUUM **freezes** old rows so their IDs no longer matter. The documentation states that every table must be vacuumed at least once every two billion transactions; if that does not happen, PostgreSQL eventually refuses new transactions to prevent data loss. Autovacuum handles this automatically, which is one reason never to disable it globally.

## ANALYZE and planner statistics

The planner estimates row counts from statistics: the most common values in each column, a histogram of the rest, the fraction of NULLs, and how well the physical order correlates with the column order. \`ANALYZE\` samples the table and refreshes them; autovacuum runs it as data changes.

\`\`\`sql
ANALYZE sessions;
SELECT attname, n_distinct, null_frac FROM pg_stats WHERE tablename = 'sessions' ORDER BY attname;
\`\`\`

Run \`ANALYZE\` yourself after a bulk load or a large backfill, before the first queries hit the new data. The planner assumes columns are independent; when two columns are correlated (city and postcode, for example), \`CREATE STATISTICS\` can teach it otherwise.

## Tuning autovacuum

By default autovacuum vacuums a table when its dead tuples exceed a threshold plus a fraction of the table size (\`autovacuum_vacuum_scale_factor\`). For a billion-row table, a fixed fraction means waiting for a huge number of dead rows. Lower the factor per table rather than globally:

\`\`\`sql
ALTER TABLE sessions SET (autovacuum_vacuum_scale_factor = 0.02, autovacuum_enabled = true);
\`\`\`

PostgreSQL 19 adds settings that control the order in which autovacuum processes tables and lets it vacuum a table's indexes with parallel workers; see the release notes if you run 19.

## Finding the queries that matter: pg_stat_statements

Tuning starts with knowing which queries cost the most in total, not which one felt slow once. The \`pg_stat_statements\` extension records normalised statistics for every statement. It must be listed in \`shared_preload_libraries\` (which requires a restart), and then created in the database:

\`\`\`sql
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;
SELECT calls, round(total_exec_time::numeric, 1) AS total_ms,
       round(mean_exec_time::numeric, 2) AS mean_ms, rows,
       shared_blks_hit, shared_blks_read, left(query, 60) AS query
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 5;
\`\`\`

A query that takes 2 ms but runs 3 million times a day usually matters more than a 5-second report that runs once. Sort by \`total_exec_time\` first, then look at the top entries with EXPLAIN.`,
          keyTerms: [
            {
              term: "Dead tuple",
              definition: "An old row version left by UPDATE or DELETE that no transaction can see any more; VACUUM reclaims its space.",
            },
            {
              term: "Bloat",
              definition: "Space in a table or index occupied by dead or reusable tuples beyond what the live data needs.",
            },
            {
              term: "Autovacuum",
              definition: "A background process that runs VACUUM and ANALYZE automatically as tables change.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Diagnose a bloating table",
            prompt: "A `job_runs` table is updated constantly. Its live data is about 2 GB, but the table has grown to 40 GB over three months and keeps growing. Autovacuum is enabled. Write a short diagnosis plan: what you would check, in what order, what each finding would mean, and what you would change. Mention at least one thing you would *not* do as a first step and why.",
            guidance: `A strong answer:

- Checks \`pg_stat_activity\` for long-open or idle-in-transaction sessions, and \`pg_replication_slots\` for a slot with an old \`xmin\`, because they hold back cleanup across the database.
- Checks \`pg_stat_user_tables\` (\`n_dead_tup\`, \`last_autovacuum\`) to see whether autovacuum runs on this table and keeps up.
- Considers per-table autovacuum settings such as a lower \`autovacuum_vacuum_scale_factor\` for a hot table.
- Sets \`idle_in_transaction_session_timeout\` for application roles if abandoned transactions are found.
- Explains that plain VACUUM makes space reusable but usually does not shrink the file, so growth stopping is the first success signal.
- Warns against reaching for \`VACUUM FULL\` (or \`REPACK\` on 19) first: it does not fix the cause, and without \`CONCURRENTLY\` it blocks all access during the rewrite.`,
          },
          check: [
            {
              type: "single",
              prompt: "After deleting 60 % of a table's rows and running plain `VACUUM`, the table file is the same size. Why?",
              options: [
                "VACUUM only runs ANALYZE and does not touch dead rows at all",
                "The space is reusable, but plain VACUUM rarely shrinks the file",
                "The DELETE has not committed yet, because DELETE needs an explicit COMMIT",
                "The rows are still visible to the replication process",
              ],
              answer: 1,
              feedback: [
                "VACUUM reclaims dead tuples; ANALYZE is a separate step.",
                "Correct. Future inserts and updates reuse the space. Only a rewrite such as VACUUM FULL shrinks the file.",
                "In autocommit mode, a DELETE commits immediately.",
                "A replication slot can delay cleanup, but even when every dead row is removed, plain VACUUM rarely shrinks the file.",
              ],
              explain: "VACUUM recycles space inside the file; returning it to the operating system requires rewriting the table.",
            },
            {
              type: "scenario",
              prompt: "Which query should you tune first?",
              scenario: "pg_stat_statements shows: query A, calls 3,100,000, mean 2.1 ms; query B, calls 12, mean 4,800 ms; query C, calls 900, mean 35 ms.",
              options: [
                "Query B, because its mean time is by far the highest",
                "Query A, because its total time is about 6,500 seconds",
                "Query C, because it sits in the middle on both measures",
                "None, because averages below 5 seconds are acceptable",
              ],
              answer: 1,
              feedback: [
                "B totals about 58 seconds. Slow per call, but a small share of total load.",
                "Correct. 3.1 million calls at 2.1 ms is roughly 6,500 seconds of database time, far more than the others.",
                "C totals about 32 seconds.",
                "Total load matters more than any per-query threshold.",
              ],
              explain: "Rank by total_exec_time (calls times mean): frequent cheap queries often dominate the load.",
            },
          ],
          takeaways: [
            "UPDATE and DELETE leave dead tuples; VACUUM makes their space reusable.",
            "Long-open transactions block cleanup everywhere; time them out.",
            "VACUUM FULL rewrites under an exclusive lock: an emergency tool, not maintenance.",
            "ANALYZE after bulk loads; find load with pg_stat_statements ordered by total time.",
          ],
          resources: [
            {
              title: "Routine vacuuming",
              url: "https://www.postgresql.org/docs/current/routine-vacuuming.html",
              note: "Dead tuples, wraparound and autovacuum",
            },
            {
              title: "pg_stat_statements",
              url: "https://www.postgresql.org/docs/current/pgstatstatements.html",
              note: "Setup and columns",
            },
          ],
        },
        {
          id: "pooling-partitioning",
          title: "Connection pooling and partitioning",
          objectives: [
            "Explain why many direct connections hurt and how a pooler helps",
            "Choose a PgBouncer pool mode and list what breaks in transaction mode",
            "Create range partitions, confirm pruning and drop old data by partition",
          ],
          body: `Two scaling problems appear in almost every growing PostgreSQL deployment. The first is **too many connections**: serverless functions and auto-scaled app servers each open their own, and PostgreSQL's process-per-connection model does not like thousands of them. The second is **tables too big to maintain comfortably**: a billion-row event table where deleting old data takes hours and every vacuum is a marathon. Connection pooling solves the first; declarative partitioning helps with the second.

## Why connections are expensive

Recall from the first lesson that every connection is a separate backend process with its own memory. \`max_connections\` caps them, and the documentation describes its default as typically 100. Raising it to 5,000 is not a solution: thousands of processes compete for CPU and memory even when idle, and query performance falls well before the limit. Most applications need far fewer *active* connections than they open.

## PgBouncer and its pooling modes

A **connection pooler** such as PgBouncer sits between the application and PostgreSQL. Applications open many cheap client connections to the pooler; the pooler multiplexes them onto a small number of real server connections. PgBouncer offers three modes:

| Mode | A server connection is returned to the pool... | Trade-off |
|---|---|---|
| \`session\` (default) | when the client disconnects | Fully compatible, but saves little for long-lived clients |
| \`transaction\` | when each transaction ends | Big savings; breaks features that depend on session state |
| \`statement\` | after each statement | Multi-statement transactions are disallowed |

**Transaction mode** is the usual production choice, and its trade-off is the important part. Between your transactions, the next transaction may run on a *different* server connection. Anything that lives in the session rather than the transaction is therefore unreliable:

- \`SET search_path = ...\` or other session-level \`SET\` (use \`SET LOCAL\` inside a transaction instead).
- Session-level advisory locks (\`pg_advisory_lock\`); use the transaction-level \`pg_advisory_xact_lock\`.
- \`LISTEN\` for notifications, \`WITH HOLD\` cursors, and temporary tables kept across transactions.
- SQL-level \`PREPARE\` and \`EXECUTE\`.

Protocol-level prepared statements, which most drivers use automatically, are supported in transaction mode since PgBouncer 1.21 when \`max_prepared_statements\` is non-zero; since 1.24 its default is 200. Check your PgBouncer version's [configuration reference](https://www.pgbouncer.org/config.html).

\`\`\`sql
-- Safe under transaction pooling: the setting ends with the transaction
BEGIN;
SET LOCAL statement_timeout = '5s';
SELECT current_setting('statement_timeout');   -- 5s
COMMIT;
SELECT current_setting('statement_timeout');   -- back to the default (0)
\`\`\`

The row-level security pattern in Module 5 uses \`set_config(..., true)\`, the function form of \`SET LOCAL\`, for exactly this reason.

:::warning Managed poolers
Many hosted PostgreSQL services include a built-in pooler, sometimes only on paid plans. Everything in this lesson works with PgBouncer installed locally from your operating system's package manager, at no cost.
:::

## Declarative partitioning

**Partitioning** splits one logical table into several physical tables (partitions) by a partition key. Queries still use the parent table name; PostgreSQL routes rows to the right partition and skips irrelevant partitions when the WHERE clause allows it (**partition pruning**).

\`\`\`sql
CREATE TABLE events (
  tenant_id  bigint NOT NULL,
  id         uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL,
  kind       text NOT NULL,
  PRIMARY KEY (tenant_id, id, created_at)
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_11 PARTITION OF events
  FOR VALUES FROM ('2026-11-01') TO ('2026-12-01');
CREATE TABLE events_2026_12 PARTITION OF events
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');

INSERT INTO events (tenant_id, created_at, kind) VALUES
 (1, '2026-11-15 10:00+00', 'login'), (1, '2026-12-03 09:00+00', 'login');
SELECT tableoid::regclass AS partition, created_at FROM events ORDER BY created_at;

EXPLAIN SELECT count(*) FROM events WHERE created_at >= '2026-12-01' AND created_at < '2026-12-08';
-- the plan scans only events_2026_12
\`\`\`

Range bounds include the lower bound and exclude the upper one, so adjacent months never overlap. PostgreSQL also supports \`LIST\` partitioning (for example by region) and \`HASH\` partitioning (spreading rows evenly by a modulus).

Rules that shape your design:

- A primary key or unique constraint on a partitioned table must include all partition key columns. That is why \`created_at\` is in the key above; \`id\` keeps two events at the same instant apart.
- An exclusion constraint must compare the partition columns with \`=\` (and before PostgreSQL 17 a partitioned table cannot have one). A no-overlap rule therefore cannot span partitions split by start time, so keep such a table unpartitioned.
- Inserting a row with no matching partition fails, unless you create a \`DEFAULT\` partition.
- Autovacuum does not run ANALYZE on the partitioned parent itself, so analyse the parent manually after big loads if queries depend on its statistics.

## The real payoff: retention

Partitioning rarely makes individual indexed queries much faster. Its biggest win is lifecycle management. Deleting a month of data from a single huge table is a long DELETE that creates millions of dead tuples. With monthly partitions it is a metadata operation:

\`\`\`sql
ALTER TABLE events DETACH PARTITION events_2026_11;
DROP TABLE events_2026_11;          -- or archive it first with pg_dump -t events_2026_11
SELECT count(*) FROM events;        -- 1
\`\`\`

\`DETACH PARTITION ... CONCURRENTLY\` takes a weaker lock on the parent so traffic continues, but it cannot run inside a transaction block and is not allowed when the table has a default partition.

## When not to partition

Partitioning adds planning overhead, constraint limitations and operational work (creating future partitions on schedule). For tables of a few million rows, good indexes are almost always enough. Consider partitioning when a table is large enough that maintenance or retention, not single-query speed, has become the pain.`,
          keyTerms: [
            {
              term: "Connection pooler",
              definition: "A proxy that multiplexes many client connections onto fewer server connections.",
            },
            {
              term: "Transaction pooling",
              definition: "A pool mode where a server connection is assigned per transaction, so session state does not persist between transactions.",
            },
            {
              term: "Partition pruning",
              definition: "The planner skipping partitions that cannot contain rows matching the query.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Safe under transaction pooling?",
            prompt: "Your app moves behind PgBouncer in `transaction` pool mode. Classify each pattern as safe or as likely to break.",
            categories: ["Safe in transaction mode", "Breaks in transaction mode"],
            items: [
              {
                text: "BEGIN; SET LOCAL statement_timeout = '5s'; ...; COMMIT;",
                category: "Safe in transaction mode",
              },
              {
                text: "SET search_path = tenant_42 once after connecting",
                category: "Breaks in transaction mode",
              },
              {
                text: "SELECT set_config('app.tenant_id', '42', true) inside each transaction",
                category: "Safe in transaction mode",
              },
              {
                text: "pg_advisory_lock(42) held across several transactions",
                category: "Breaks in transaction mode",
              },
              {
                text: "LISTEN new_bookings to receive notifications",
                category: "Breaks in transaction mode",
              },
              {
                text: "pg_advisory_xact_lock(42) inside one transaction",
                category: "Safe in transaction mode",
              },
            ],
            explain: "Anything scoped to the transaction survives transaction pooling. Session state (SET, session advisory locks, LISTEN) may end up on a different server connection than the next transaction.",
          },
          check: [
            {
              type: "single",
              prompt: "Why must the primary key of a table partitioned by `created_at` include `created_at`?",
              options: [
                "Partitioned tables only allow composite primary keys of any kind",
                "Uniqueness is enforced per partition, so the key must include the partition key",
                "created_at must be unique by itself in every partitioned table",
                "PostgreSQL adds created_at automatically and rejects keys without it",
              ],
              answer: 1,
              feedback: [
                "A single-column key is allowed if that column is the partition key.",
                "Correct. Each partition has its own index; including the partition key guarantees a duplicate could only collide inside one partition.",
                "The key must include the partition column, not consist of it alone or be unique by itself.",
                "PostgreSQL does not rewrite your key; it rejects the definition.",
              ],
              explain: "Unique and primary-key constraints on partitioned tables must include all partition key columns.",
            },
            {
              type: "scenario",
              prompt: "What is the main benefit partitioning brings here?",
              scenario: "An `events` table grows by 300 million rows a month. Policy keeps 13 months. Today a nightly job runs `DELETE ... WHERE created_at < now() - interval '13 months'` for hours.",
              options: [
                "Every indexed lookup by primary key becomes several times faster",
                "Old months can be detached and dropped instead of deleted row by row",
                "Partitioned tables never need vacuuming because they are append-only",
                "The total storage used by the table is roughly halved",
              ],
              answer: 1,
              feedback: [
                "Indexed point lookups gain little; partitioning is not mainly a query accelerator.",
                "Correct. Dropping a partition is a metadata operation with no dead tuples, unlike a mass DELETE.",
                "Partitions are ordinary tables and still need vacuum and analyze.",
                "Partitioning does not compress data.",
              ],
              explain: "Partitioning's strongest benefit is lifecycle management: retention becomes DETACH and DROP.",
            },
          ],
          takeaways: [
            "Each connection is a process; pool them instead of raising max_connections.",
            "Transaction pooling breaks session state: use SET LOCAL, set_config(..., true) and xact advisory locks.",
            "Partition keys must be part of unique keys; pruning skips irrelevant partitions.",
            "Partition for retention and maintenance, not as a substitute for indexes.",
          ],
          resources: [
            {
              title: "Table partitioning",
              url: "https://www.postgresql.org/docs/current/ddl-partitioning.html",
              note: "Range, list and hash partitioning and pruning",
            },
            {
              title: "PgBouncer configuration",
              url: "https://www.pgbouncer.org/config.html",
              note: "pool_mode and max_prepared_statements",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "What is the most likely cause and first fix?",
            scenario: "After a bulk import of 5 million rows into `orders`, a query plan shows `rows=120` estimated but `rows=1,800,000` actual on a scan of `orders`, followed by a slow Nested Loop.",
            options: [
              "Rebuild every index with REINDEX, since the import corrupted them",
              "Run ANALYZE orders, since statistics predate the import",
              "Raise work_mem, since the join is running out of memory",
              "Run VACUUM FULL orders, to compact the newly imported rows",
            ],
            answer: 1,
            feedback: [
              "Imports do not corrupt indexes; the estimate is the problem.",
              "Correct. Stale statistics produced a huge misestimate and the wrong join method. Refresh them first.",
              "Memory may matter later, but the plan was chosen on a wrong row estimate.",
              "Fresh inserts create no dead tuples; a rewrite fixes nothing here.",
            ],
            explain: "Large estimate-versus-actual gaps after bulk changes usually mean stale statistics: run ANALYZE.",
          },
          {
            type: "code",
            prompt: "Complete the statement so the index stores `status` as a payload column for index-only scans without making it part of the key.",
            language: "sql",
            code: "CREATE INDEX bookings_clinic_time ON bookings (clinic_id, starts_at) ____ (status);",
            accept: ["INCLUDE", "include"],
            explain: "INCLUDE adds non-key columns to a B-tree (or GiST or SP-GiST) index so queries reading them can use an index-only scan.",
          },
          {
            type: "single",
            prompt: "Which table is the best candidate for a BRIN index on `created_at`?",
            options: [
              "A 3-billion-row sensor log appended in time order and queried by time window",
              "A 50,000-row users table queried by exact signup timestamp",
              "A table whose created_at values are randomly backfilled from many sources",
              "A jsonb document table queried by keys inside each document",
            ],
            answer: 0,
            feedback: [
              "Correct. Values follow physical order, so per-block min and max summaries skip almost everything.",
              "A small table with exact lookups is a B-tree job.",
              "Random physical order makes every block range span all values, so BRIN cannot skip blocks.",
              "Keys inside documents need GIN.",
            ],
            explain: "BRIN works when column values correlate with physical row order, typically huge append-only time series.",
          },
          {
            type: "multi",
            prompt: "Which of these hold back VACUUM from removing dead tuples? Select all that apply.",
            options: [
              "A session that ran BEGIN hours ago and is idle in transaction",
              "An abandoned physical replication slot whose standby used hot_standby_feedback",
              "A long analytics query that has been running for six hours",
              "A large number of indexes on the table",
              "An autovacuum scale factor left at its default on a large table",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct. Its snapshot may still need old row versions.",
              "Correct. Its xmin holds back cleanup. Any abandoned slot also makes WAL pile up on disk.",
              "Correct. A long-running query holds an old snapshot.",
              "Indexes make vacuum slower but do not prevent dead tuples from being removed.",
              "That delays when a vacuum starts. Once it runs, it can still remove the dead tuples.",
            ],
            explain: "Anything holding an old snapshot or transaction horizon prevents cleanup across the database.",
          },
          {
            type: "debug",
            prompt: "This code runs behind PgBouncer in transaction pool mode and sometimes reads another tenant's schema. Click the line causing it.",
            language: "sql",
            code: `-- on connect
SET search_path = tenant_42, public;
-- per request
BEGIN;
SELECT * FROM appointments WHERE starts_at > now();
COMMIT;`,
            answerLine: 2,
            fix: "-- inside each transaction instead: SET LOCAL search_path = tenant_42, public;",
            explain: "A session-level SET applies to whichever server connection ran it. The next transaction may run on another connection with another tenant's search_path. Use SET LOCAL inside the transaction.",
          },
          {
            type: "order",
            prompt: "Order these steps for investigating a slow endpoint.",
            items: [
              "Find the statements with the highest total_exec_time in pg_stat_statements",
              "Run EXPLAIN (ANALYZE, BUFFERS) on the top statement with realistic parameters",
              "Locate the node where estimates diverge or buffers jump",
              "Apply one change, such as an index or ANALYZE, and compare the new plan",
            ],
            explain: "Measure where load comes from, read the plan, find the guilty node, then change one thing and compare.",
          },
          {
            type: "single",
            prompt: "A team removes rows older than a year from a monthly range-partitioned table. Which approach generates the least vacuum work?",
            options: [
              "DELETE FROM events WHERE created_at < now() - interval '1 year'",
              "Detach the old month's partition, then drop it",
              "UPDATE events SET kind = 'expired' for the old rows and filter them out",
              "TRUNCATE events, then re-insert the rows from the last twelve months",
            ],
            answer: 1,
            feedback: [
              "Deleting row by row leaves millions of dead tuples to vacuum.",
              "Correct. Detaching and dropping a partition removes the data as a whole file, with no dead tuples.",
              "Updates create a new version of every row, doubling the dead tuples.",
              "Rewriting a year of data is slow and risky.",
            ],
            explain: "Partition-wise retention replaces mass DELETE with metadata operations.",
          },
        ],
      },
    },
    {
      id: "concurrency-security-operations",
      title: "Concurrency, security and operations",
      summary: "Reason about MVCC and isolation, lock rows and build queues, lock down access with roles and row-level security, and protect data with backups, privacy practices and encrypted connections.",
      lessons: [
        {
          id: "mvcc-isolation",
          title: "MVCC, isolation levels and retries",
          objectives: [
            "Explain how MVCC snapshots let readers and writers proceed without blocking each other",
            "Compare Read Committed, Repeatable Read and Serializable and the anomalies each allows",
            "Fix lost updates and write skew, and retry serialization failures correctly",
          ],
          body: `[Databases and SQL](#/course/databases-sql) taught transactions as "all or nothing". That is atomicity. The harder question is **isolation**: what one transaction sees while others are changing the same data at the same time. PostgreSQL's answer is MVCC plus a choice of isolation levels, and choosing correctly is the difference between correct balances and an occasional, unreproducible money bug.

:::note About the examples in this lesson
Isolation effects need two sessions running at once. The verification build used for this course (PGlite) has a single connection, so the two-session timelines below are illustrative and were not executed. Reproduce them yourself with two \`psql\` windows on a local server.
:::

## MVCC in one paragraph

**Multi-version concurrency control** means an UPDATE writes a new version of the row instead of overwriting it, and each transaction reads from a **snapshot**: the set of transactions that had committed when the snapshot was taken. Readers see a consistent picture without locking anything, so in PostgreSQL reading never blocks writing and writing never blocks reading. Writers still block other writers *of the same row*. The cost of this design is the dead row versions that VACUUM must clean up, as the previous module showed.

## The three levels you can actually get

The SQL standard defines four levels. In PostgreSQL, Read Uncommitted behaves exactly like Read Committed, so there are three distinct behaviours:

| Level | Snapshot taken | Prevents | Still possible |
|---|---|---|---|
| Read Committed (default) | At the start of **each statement** | Dirty reads | Non-repeatable reads, phantoms, lost updates in read-modify-write code |
| Repeatable Read | At the **first statement** of the transaction | Dirty, non-repeatable and phantom reads | Write skew; concurrent updates of the same row fail with a serialization error |
| Serializable | As Repeatable Read, plus dependency tracking | Every anomaly: the result equals some serial order | Transactions may fail with a serialization error and must be retried |

PostgreSQL's Repeatable Read is stronger than the standard demands: it also prevents phantom reads.

## Anomaly 1: the lost update under Read Committed

Two requests add a payment to the same balance using read-modify-write in application code:

\`\`\`sql
-- Not executed: two concurrent sessions (illustrative)
-- Session A                                   -- Session B
BEGIN;                                         BEGIN;
SELECT balance FROM accounts WHERE id = 1;     SELECT balance FROM accounts WHERE id = 1;
-- both read 100
UPDATE accounts SET balance = 150 WHERE id = 1;
                                               UPDATE accounts SET balance = 130 WHERE id = 1;  -- waits for A
COMMIT;
                                               -- proceeds after A commits
                                               COMMIT;  -- final balance 130: A's +50 is lost
\`\`\`

Each transaction computed the new value from a stale read. Three fixes, from simplest:

1. **Let the database do the arithmetic**: \`UPDATE accounts SET balance = balance + 50 WHERE id = 1\`. Under Read Committed, a waiting UPDATE re-reads the latest committed row version before applying its change, so both increments survive.
2. **Lock the row while reading**: \`SELECT ... FOR UPDATE\` (next lesson).
3. **Use Repeatable Read or Serializable**: session B's UPDATE fails with a serialization error instead of overwriting, and the application retries.

## Anomaly 2: write skew

Write skew is subtler. A clinic rule says at least one doctor must be on call. Two doctors are on call; each, at the same moment, asks to go off call:

\`\`\`sql
-- Not executed: two concurrent sessions at REPEATABLE READ (illustrative)
-- Each session runs:
SELECT count(*) FROM on_call WHERE shift_id = 9 AND active;     -- both see 2
UPDATE on_call SET active = false WHERE shift_id = 9 AND doctor_id = $me;
COMMIT;                                                          -- both commit: nobody on call
\`\`\`

The two transactions update *different* rows, so no row conflict occurs, and both snapshots said "2 on call". Repeatable Read allows this. **Serializable** detects that the two transactions read data the other wrote, which no serial order could produce, and aborts one with SQLSTATE \`40001\`. PostgreSQL implements this with Serializable Snapshot Isolation, which adds tracking overhead but no extra blocking of readers.

## Retrying is part of the contract

At Repeatable Read and Serializable, serialization failures are not bugs; they are how the database protects correctness. The documentation's advice is to abort and **retry the whole transaction from the beginning**, including the reads, because the decision logic must see fresh data. In a generic wrapper, retry only on SQLSTATE \`40001\` (serialization_failure) and \`40P01\` (deadlock_detected), with a small limit and some jitter. The documentation notes that retrying a unique or exclusion violation is also right in some cases, such as when the transaction chose a new key after reading the existing ones, but only the calling code can know that. Never retry a transaction that already had external side effects, such as sending an email, unless those effects are idempotent.

\`\`\`sql
SET default_transaction_isolation = 'serializable';   -- per session or per role
BEGIN ISOLATION LEVEL REPEATABLE READ;                 -- or per transaction
SHOW transaction_isolation;                            -- repeatable read
COMMIT;
\`\`\`

## Choosing a level

Keep Read Committed as the default and write statements that are safe under it: in-database arithmetic, constraints, \`ON CONFLICT\`, and explicit row locks where needed. Use Serializable for transactions that enforce rules across multiple rows, as in the on-call example, when a constraint cannot express the rule. Every transaction that reads or writes the rows behind the rule must run at Serializable, not just one of them. If you do this, every such transaction must run through a retry wrapper; this lesson's exercise builds one.`,
          keyTerms: [
            {
              term: "MVCC",
              definition: "Multi-version concurrency control: writers create new row versions and each transaction reads from a snapshot.",
            },
            {
              term: "Write skew",
              definition: "An anomaly where two transactions read overlapping data, update different rows, and together break a rule neither broke alone.",
            },
            {
              term: "Serialization failure",
              definition: "SQLSTATE 40001: the database aborted a transaction to preserve isolation; retry the whole transaction.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write a transaction retry wrapper",
            prompt: `Database drivers report errors with a SQLSTATE \`code\`. This exercise runs plain synchronous JavaScript: \`attempt(n)\` stands in for running one whole transaction (attempt number \`n\`, starting at 1). It either returns a result or throws an object such as \`{ code: "40001" }\`.

Write \`runWithRetry(attempt, maxAttempts)\` that:

- returns \`{ result, attempts }\` as soon as an attempt succeeds;
- retries only on \`40001\` (serialization_failure) and \`40P01\` (deadlock_detected);
- rethrows any other error immediately, without retrying;
- after \`maxAttempts\` retryable failures, rethrows the last error.

A real wrapper would also wait with jittered backoff between attempts; that is left out because the exercise runs without timers.`,
            starter: `function runWithRetry(attempt, maxAttempts) {
  // Runs the transaction once and gives up on any error.
  return { result: attempt(1), attempts: 1 };
}`,
            solution: `const RETRYABLE = new Set(["40001", "40P01"]);

function runWithRetry(attempt, maxAttempts) {
  let lastError;
  for (let n = 1; n <= maxAttempts; n++) {
    try {
      return { result: attempt(n), attempts: n };
    } catch (err) {
      if (!err || !RETRYABLE.has(err.code)) throw err;
      lastError = err;
    }
  }
  throw lastError;
}`,
            tests: [
              {
                name: "returns the first successful result",
                check: "(() => { const r = runWithRetry(() => 'ok', 3); return r.result === 'ok' && r.attempts === 1; })()",
              },
              {
                name: "retries serialization failures",
                check: "(() => { let n = 0; const r = runWithRetry(() => { n++; if (n < 3) throw { code: '40001' }; return 'done'; }, 5); return r.result === 'done' && r.attempts === 3; })()",
              },
              {
                name: "retries deadlocks",
                check: "(() => { let n = 0; const r = runWithRetry(() => { n++; if (n === 1) throw { code: '40P01' }; return n; }, 3); return r.result === 2 && r.attempts === 2; })()",
              },
              {
                name: "does not retry a unique violation",
                check: "(() => { let n = 0; try { runWithRetry(() => { n++; throw { code: '23505' }; }, 5); return false; } catch (e) { return e.code === '23505' && n === 1; } })()",
              },
              {
                name: "does not retry other errors, with or without a code",
                check: "(() => { const errors = [{ code: '23P01' }, { code: '40003' }, new Error('plain')]; return errors.every((error) => { let n = 0; try { runWithRetry(() => { n++; throw error; }, 4); return false; } catch (e) { return e === error && n === 1; } }); })()",
              },
              {
                name: "passes the attempt number to attempt",
                check: "(() => { const seen = []; runWithRetry((n) => { seen.push(n); if (seen.length < 3) throw { code: '40001' }; return 'ok'; }, 5); return seen.join(',') === '1,2,3'; })()",
              },
              {
                name: "rethrows the last error, not the first",
                check: "(() => { let n = 0; try { runWithRetry(() => { n++; throw { code: '40001', n }; }, 3); return false; } catch (e) { return e.code === '40001' && e.n === 3; } })()",
              },
              {
                name: "gives up after maxAttempts",
                check: "(() => { let n = 0; try { runWithRetry(() => { n++; throw { code: '40001' }; }, 4); return false; } catch (e) { return e.code === '40001' && n === 4; } })()",
              },
            ],
            hints: [
              "Loop from 1 to maxAttempts and wrap each attempt in try/catch.",
              "In the catch block, rethrow immediately unless err.code is 40001 or 40P01.",
              "Remember the last retryable error and throw it after the loop ends.",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "Which change fixes the lost update with the least machinery?",
              scenario: "At Read Committed, an endpoint runs `SELECT stock FROM products WHERE id = $1`, computes `stock - qty` in application code, then runs `UPDATE products SET stock = $new WHERE id = $1`. Under load, stock counts drift upward.",
              options: [
                "Switch every transaction in the system to Serializable with no retry logic",
                "UPDATE products SET stock = stock - $qty WHERE id = $1 AND stock >= $qty",
                "Add an index on products.id so the two statements run closer together",
                "Run the SELECT twice and use the second value, which is fresher",
              ],
              answer: 1,
              feedback: [
                "Serializable would detect the conflict, but without retries requests just fail.",
                "Correct. The database computes from the latest committed value, and the condition prevents overselling.",
                "Speed narrows the race window but cannot close it.",
                "Any read in application code can be stale by the time the write lands.",
              ],
              explain: "Let the UPDATE do the arithmetic. A waiting update re-reads the latest committed row under Read Committed, so no increment is lost.",
            },
            {
              type: "single",
              prompt: "Which isolation level in PostgreSQL prevents the on-call write-skew anomaly without any application-level locking?",
              options: [
                "Read Uncommitted, because it sees other transactions' writes immediately",
                "Read Committed, because each statement takes a fresh snapshot",
                "Repeatable Read, because the snapshot is fixed for the whole transaction",
                "Serializable, because it aborts transactions that no serial order explains",
              ],
              answer: 3,
              feedback: [
                "PostgreSQL treats Read Uncommitted as Read Committed; it never shows uncommitted data.",
                "Fresh snapshots per statement still let both transactions see two doctors on call.",
                "Both transactions update different rows, so Repeatable Read finds no conflict and allows the skew.",
                "Correct. Serializable Snapshot Isolation detects the read-write dependency cycle and raises 40001 for one transaction.",
              ],
              explain: "Write skew needs Serializable (or explicit locking of the rows the decision depends on).",
            },
          ],
          takeaways: [
            "MVCC: readers never block writers and writers never block readers; same-row writers still wait.",
            "Read Committed is the default; Read Uncommitted behaves like it in PostgreSQL.",
            "Fix lost updates with in-database arithmetic, row locks or stronger isolation.",
            "Serializable prevents write skew; retry 40001 and 40P01 by re-running the whole transaction.",
          ],
          resources: [
            {
              title: "Transaction isolation",
              url: "https://www.postgresql.org/docs/current/transaction-iso.html",
              note: "Levels, anomalies and retry advice",
            },
            {
              title: "MVCC introduction",
              url: "https://www.postgresql.org/docs/current/mvcc-intro.html",
              note: "How snapshots work",
            },
          ],
        },
        {
          id: "row-locks-queues",
          title: "Row locks, SKIP LOCKED queues and deadlocks",
          objectives: [
            "Use SELECT ... FOR UPDATE and choose a row-lock strength",
            "Fail fast with NOWAIT or lock_timeout",
            "Build a multi-worker job queue with FOR UPDATE SKIP LOCKED",
            "Prevent deadlocks by ordering lock acquisition",
          ],
          body: `MVCC lets readers and writers ignore each other, but sometimes you need the opposite: "nobody else may change this row until I decide". PostgreSQL provides explicit row locks for that, plus two options, \`NOWAIT\` and \`SKIP LOCKED\`, that turn the database into a dependable job queue. This lesson also covers deadlocks: why they happen and how to design them away.

:::note Single-session verification
The single-session statements below were run on PGlite. Waiting, blocking and deadlocks need two concurrent sessions, so those timelines are illustrative; try them with two \`psql\` windows.
:::

## SELECT ... FOR UPDATE

\`FOR UPDATE\` locks the selected rows as if they were about to be updated. Other transactions that try to update, delete or lock those rows wait until you commit or roll back. Plain SELECTs are not blocked: they keep reading the last committed version.

\`\`\`sql
CREATE TABLE seats (
  id        int PRIMARY KEY,
  event_id  int NOT NULL,
  held_by   text
);
INSERT INTO seats SELECT g, 1, NULL FROM generate_series(1, 5) g;

BEGIN;
SELECT id, held_by FROM seats WHERE id = 3 FOR UPDATE;   -- row 3 is now locked by us
UPDATE seats SET held_by = 'order-981' WHERE id = 3 AND held_by IS NULL;
COMMIT;
SELECT id, held_by FROM seats WHERE id = 3;              -- 3 | order-981
\`\`\`

A concurrent transaction running the same \`SELECT ... FOR UPDATE\` on seat 3 waits; when it continues, it sees the seat is held and can report "already taken". This is the read-modify-write fix from the previous lesson.

There are four row-lock strengths. \`FOR UPDATE\` is the strongest. \`FOR NO KEY UPDATE\` (taken automatically by UPDATEs that do not change key columns) still lets other transactions insert rows that reference this one through a foreign key. \`FOR SHARE\` and \`FOR KEY SHARE\` let several transactions hold the lock together, to stop a row changing while you rely on it. Use the weakest lock that protects your invariant; \`FOR UPDATE\` blocks foreign-key checks from other transactions that \`FOR NO KEY UPDATE\` would allow.

## NOWAIT and lock_timeout

Waiting is not always acceptable. \`NOWAIT\` makes the lock attempt fail immediately with SQLSTATE \`55P03\` (lock_not_available) if any selected row is already locked, so an API can answer "this item is being edited" at once:

\`\`\`sql
BEGIN;
SELECT id FROM seats WHERE id = 4 FOR UPDATE NOWAIT;
COMMIT;
\`\`\`

\`SET lock_timeout = '2s'\` is the gentler version: wait at most two seconds, then fail with the same error code.

## SKIP LOCKED: a job queue in a table

Many systems need a work queue: emails to send, images to resize. With several workers, a naive \`SELECT ... LIMIT 1 FOR UPDATE\` makes every worker queue up behind the same first row. \`SKIP LOCKED\` tells each worker to skip rows another transaction has locked and take the next free one:

\`\`\`sql
CREATE TABLE jobs (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  kind        text NOT NULL,
  payload     jsonb NOT NULL,
  status      text NOT NULL DEFAULT 'queued',
  attempts    int  NOT NULL DEFAULT 0,
  run_after   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX jobs_ready_idx ON jobs (run_after) WHERE status = 'queued';
INSERT INTO jobs (kind, payload) VALUES
 ('email', '{"to": "user1@example.com"}'), ('email', '{"to": "user2@example.com"}'),
 ('resize', '{"image": 77}');

-- One worker claims up to two jobs in a single atomic statement
WITH next AS (
  SELECT id FROM jobs
  WHERE status = 'queued' AND run_after <= now()
  ORDER BY run_after
  LIMIT 2
  FOR UPDATE SKIP LOCKED
)
UPDATE jobs SET status = 'running', attempts = attempts + 1
FROM next WHERE jobs.id = next.id
RETURNING jobs.id, jobs.kind;
\`\`\`

Two workers running this at the same moment receive *different* jobs, and neither waits for the other. The documentation notes that \`SKIP LOCKED\` gives an inconsistent view of the data on purpose, which is why it suits queues and not general queries such as reports. A worker that crashes mid-job leaves its row in \`running\`; pair the queue with a reaper that re-queues jobs stuck in \`running\` longer than a timeout.

This gives **at-least-once** processing: a job can run again after a crash, or when a slow worker outlives the timeout. Make handlers idempotent, for example by passing the job id to the email or payment provider as an idempotency key.

## Deadlocks

A **deadlock** happens when two transactions each hold a lock the other needs:

\`\`\`sql
-- Not executed: two concurrent sessions (illustrative)
-- Session A                                   -- Session B
BEGIN;                                         BEGIN;
UPDATE seats SET held_by = 'a' WHERE id = 1;   UPDATE seats SET held_by = 'b' WHERE id = 2;
UPDATE seats SET held_by = 'a' WHERE id = 2;   -- waits for B
                                               UPDATE seats SET held_by = 'b' WHERE id = 1;  -- waits for A: deadlock
-- After deadlock_timeout (default 1s), PostgreSQL aborts one transaction:
-- ERROR: deadlock detected (SQLSTATE 40P01)
\`\`\`

PostgreSQL detects the cycle and aborts one transaction so the other can finish. The victim should retry, but the better fix is prevention: **acquire locks in a consistent order**. If every transaction that touches several seats locks them in ascending id order, for example with \`SELECT ... WHERE id = ANY($1) ORDER BY id FOR UPDATE\`, a cycle cannot form. Keep transactions short, and never wait for user input or a slow HTTP call while holding row locks.

## Advisory locks

Sometimes the thing to protect is not a row: "only one instance may run the nightly billing job". **Advisory locks** are application-defined locks on a number:

\`\`\`sql
SELECT pg_try_advisory_lock(424242) AS got_lock;   -- true: we are the only runner
SELECT pg_advisory_unlock(424242);
\`\`\`

Use \`pg_advisory_xact_lock\` when you run behind a transaction-mode pooler, because a session-level advisory lock could be held by a pooled connection your next transaction never uses.`,
          keyTerms: [
            {
              term: "Row lock",
              definition: "A lock on individual rows taken by UPDATE, DELETE or SELECT ... FOR UPDATE/SHARE variants.",
            },
            {
              term: "SKIP LOCKED",
              definition: "A locking option that skips rows already locked by other transactions instead of waiting.",
            },
            {
              term: "Deadlock",
              definition: "Two or more transactions each waiting for a lock another holds; PostgreSQL aborts one with SQLSTATE 40P01.",
            },
          ],
          exercise: {
            type: "order",
            title: "Claim and finish a job safely",
            prompt: "Order the steps a queue worker should follow so that two workers never claim the same queued job at once and a crash does not lose one.",
            items: [
              "BEGIN a short transaction",
              "SELECT the oldest ready job ... FOR UPDATE SKIP LOCKED LIMIT 1",
              "UPDATE that job to status 'running' with attempts + 1, then COMMIT",
              "Do the slow work (send the email) outside any open transaction",
              "UPDATE the job to 'done', or back to 'queued' with a later run_after on failure",
            ],
            explain: "Claim atomically with SKIP LOCKED and commit quickly, so no locks are held during slow work. A reaper re-queues jobs stuck in 'running' if a worker crashes, so a job can run more than once and its handler must be idempotent.",
          },
          check: [
            {
              type: "single",
              prompt: "Five workers run `SELECT id FROM jobs WHERE status = 'queued' ORDER BY id LIMIT 1 FOR UPDATE` at the same time. What happens?",
              options: [
                "Each worker receives a different job immediately",
                "Four workers wait behind the first worker's lock on the same row",
                "Four workers get an error because the row is locked",
                "All five workers lock and process the same job",
              ],
              answer: 1,
              feedback: [
                "That is the behaviour of FOR UPDATE SKIP LOCKED, not plain FOR UPDATE.",
                "Correct. They all target the same first row and queue on its lock; throughput collapses to one worker.",
                "An immediate error is what NOWAIT does.",
                "The lock guarantees only one holder at a time.",
              ],
              explain: "Add SKIP LOCKED so each worker passes over locked rows and claims the next free one.",
            },
            {
              type: "scenario",
              prompt: "What prevents this deadlock by design?",
              scenario: "A transfer endpoint locks the source account row, then the destination row. Transfers A to B and B to A sometimes run at the same moment and one fails with SQLSTATE 40P01.",
              options: [
                "Raise deadlock_timeout so PostgreSQL waits longer before aborting either transaction",
                "Always lock both account rows in ascending id order, whatever the transfer direction",
                "Use NOWAIT on the second lock so the transfer fails without ever waiting",
                "Run the two UPDATE statements outside a transaction so each commits alone",
              ],
              answer: 1,
              feedback: [
                "A longer timeout only delays detection; the cycle still exists.",
                "Correct. With a consistent lock order, no two transactions can each hold what the other needs.",
                "This avoids waiting but turns many normal contention cases into failures.",
                "Without a transaction, a failure between the updates loses or creates money.",
              ],
              explain: "Deadlocks come from inconsistent lock order. Lock rows in a canonical order, for example by id.",
            },
          ],
          takeaways: [
            "FOR UPDATE serialises read-modify-write on specific rows; plain reads are not blocked.",
            "NOWAIT and lock_timeout fail fast with SQLSTATE 55P03 instead of queueing.",
            "FOR UPDATE SKIP LOCKED turns a table into a multi-worker queue; processing is at-least-once, so make jobs idempotent.",
            "Prevent deadlocks with a consistent lock order and short transactions.",
          ],
          resources: [
            {
              title: "Explicit locking",
              url: "https://www.postgresql.org/docs/current/explicit-locking.html",
              note: "Row-lock modes, deadlocks and advisory locks",
            },
            {
              title: "SELECT: the locking clause",
              url: "https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE",
              note: "NOWAIT and SKIP LOCKED",
            },
          ],
        },
        {
          id: "roles-rls",
          title: "Roles, least privilege and row-level security",
          objectives: [
            "Separate owner, application and human roles and grant the minimum each needs",
            "Explain the PostgreSQL 15 change to the public schema and harden upgraded databases",
            "Write tenant-isolation policies with USING and WITH CHECK that fail closed",
          ],
          body: `Most applications connect to PostgreSQL as one all-powerful user, often the one that owns every table. Then a single SQL injection or a leaked connection string gives an attacker everything: every tenant's data, the ability to drop tables, and sometimes the server itself. [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) introduced least privilege as a principle; this lesson applies it to PostgreSQL with roles, grants and row-level security.

## Roles: owners, applications and humans

In PostgreSQL, users and groups are both **roles**. A role with \`LOGIN\` can connect; a role without it is a group you grant to others. A sound baseline uses three kinds of role:

\`\`\`sql
CREATE ROLE app_owner NOLOGIN;             -- owns schema objects; used only by migrations
CREATE ROLE app_rw NOLOGIN;                -- group: read/write data, no DDL
CREATE ROLE app_user LOGIN IN ROLE app_rw; -- the application's login (password set separately)

CREATE SCHEMA app AUTHORIZATION app_owner;
REVOKE ALL ON SCHEMA app FROM PUBLIC;
GRANT USAGE ON SCHEMA app TO app_rw;

SET ROLE app_owner;
CREATE TABLE app.appointments (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id  bigint NOT NULL,
  patient    text NOT NULL,
  starts_at  timestamptz NOT NULL
);
RESET ROLE;

GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA app TO app_rw;
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_rw;
\`\`\`

The application can read and write rows but cannot create, alter or drop tables, so an injection cannot destroy the schema. \`ALTER DEFAULT PRIVILEGES\` matters because \`GRANT ... ON ALL TABLES\` only affects tables that exist *now*; default privileges cover tables the owner creates later. Set login passwords with \`\\password app_user\` in psql or through your secret manager rather than writing them into migration files.

Never let the application connect as a superuser: superusers bypass every permission check, including row-level security.

:::note The public schema changed in PostgreSQL 15
Before version 15, every role could create objects in the \`public\` schema by default, a long-standing hardening gap. PostgreSQL 15 removed that default for new databases and made the schema owned by the \`pg_database_owner\` role. Databases *upgraded* from 14 or earlier keep the old permissions, so on those run \`REVOKE CREATE ON SCHEMA public FROM PUBLIC;\` yourself.
:::

## Row-level security for multi-tenancy

Grants work per table. Multi-tenant tables need a per-**row** rule: a request for tenant 7 must only ever see tenant 7's rows, even if a developer forgets \`WHERE tenant_id = ...\`. **Row-level security** (RLS) attaches policies to a table that PostgreSQL adds to every query automatically.

\`\`\`sql
ALTER TABLE app.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE app.appointments FORCE ROW LEVEL SECURITY;   -- apply to the owner too

CREATE POLICY tenant_isolation ON app.appointments
  USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint)
  WITH CHECK (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint);

INSERT INTO app.appointments (tenant_id, patient, starts_at) VALUES
 (7, 'P-100', '2026-12-20 09:00+00'), (7, 'P-101', '2026-12-20 10:00+00'),
 (8, 'P-200', '2026-12-20 09:00+00');
\`\`\`

The superuser running this setup bypasses RLS, so the seed rows for both tenants go in. Now act as the application. In each request's transaction, the application sets the tenant with \`set_config(..., true)\`, the transaction-local form that is safe behind a transaction-mode pooler:

\`\`\`sql
SET ROLE app_user;
SELECT count(*) FROM app.appointments;                        -- 0: no tenant set, so nothing is visible

BEGIN;
SELECT set_config('app.tenant_id', '7', true);
SELECT patient FROM app.appointments ORDER BY patient;        -- P-100, P-101 only
INSERT INTO app.appointments (tenant_id, patient, starts_at)
VALUES (8, 'P-999', '2026-12-21 09:00+00');                   -- ERROR: new row violates row-level security policy
ROLLBACK;
RESET ROLE;
\`\`\`

How the pieces fit:

- \`USING\` filters which existing rows are visible to SELECT, UPDATE and DELETE.
- \`WITH CHECK\` validates rows being inserted or updated, so tenant 7 cannot write a row for tenant 8.
- \`current_setting('app.tenant_id', true)\` returns NULL instead of raising an error when the setting has never been set. There is a trap: once a session has set the value, even with \`set_config(..., true)\`, the setting reverts to an empty string, not NULL, after that transaction ends, and \`''::bigint\` raises an error. \`nullif(..., '')\` turns both cases into NULL. \`tenant_id = NULL\` is never true, so a request that forgets to set the tenant sees **nothing**: the safe failure.
- If RLS is enabled and no policy exists, the default is deny: no rows are visible.
- Table owners bypass RLS unless \`FORCE ROW LEVEL SECURITY\` is set; superusers and roles with \`BYPASSRLS\` always bypass it. The predefined role \`pg_read_all_data\` does *not* bypass RLS.

## What RLS does not do

RLS trusts whatever value the application puts in \`app.tenant_id\`, so that value must come from the authenticated session on the server, never from a request parameter. RLS policies also add a predicate to every query, so index \`tenant_id\` (usually as the leading column) and check plans with EXPLAIN. Finally, RLS protects rows, not the database: keep roles minimal as well.

**Views are the easiest leak.** A view runs with its owner's rights by default, so one created by a superuser or a \`BYPASSRLS\` role returns every tenant's rows. Create views over tenant tables with \`security_invoker\` (PostgreSQL 15 and later) and test them as the application role:

\`\`\`sql
CREATE VIEW app.appointment_list WITH (security_invoker = true) AS
  SELECT id, tenant_id, patient, starts_at FROM app.appointments;
GRANT SELECT ON app.appointment_list TO app_rw;
SET ROLE app_user;
SELECT count(*) FROM app.appointment_list;   -- 0 with no tenant set; without security_invoker it would be 3
RESET ROLE;
\`\`\`

:::tip Policy types
Policies are permissive by default and combine with OR. A \`RESTRICTIVE\` policy combines with AND, which is useful for an extra rule that must always hold, such as "the API role never sees rows of a suspended tenant", on top of the tenant policy. Do not use one to hide soft-deleted rows: when the application's UPDATE sets \`deleted_at\`, the new row is no longer visible to it and the statement fails. Hide deleted rows in a view instead.
:::`,
          keyTerms: [
            {
              term: "Role",
              definition: "A PostgreSQL identity that can own objects and receive privileges; with LOGIN it can connect.",
            },
            {
              term: "Row-level security (RLS)",
              definition: "Per-table policies that PostgreSQL adds to every query to restrict which rows a role can see or write.",
            },
            {
              term: "Default privileges",
              definition: "Privileges automatically granted on objects a role creates in the future, set with ALTER DEFAULT PRIVILEGES.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict what the application sees",
            language: "sql",
            code: `-- RLS is enabled and forced on app.appointments with:
--   USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint)
-- The table holds 2 rows for tenant 7 and 1 row for tenant 8.
SET ROLE app_user;
BEGIN;
SELECT set_config('app.tenant_id', '8', true);
COMMIT;
SELECT count(*) FROM app.appointments;`,
            prompt: "What number does the final `SELECT count(*)` return?",
            accept: ["0"],
            explain: "The third argument true makes set_config transaction-local, so the setting disappears at COMMIT. The final query runs in a new transaction where the setting is back to an empty string; nullif turns it into NULL, the policy compares tenant_id = NULL, and no rows are visible. Without nullif, ''::bigint would raise an error instead. Failing closed is exactly what you want.",
          },
          check: [
            {
              type: "single",
              prompt: "RLS is enabled on `appointments`, but a developer connected as the table's owner still sees every tenant's rows. Why?",
              options: [
                "Policies only apply to UPDATE and DELETE statements, never to SELECT",
                "Table owners bypass RLS unless FORCE ROW LEVEL SECURITY is set",
                "RLS takes effect only after the server has been restarted",
                "The owner holds pg_read_all_data, which always bypasses RLS",
              ],
              answer: 1,
              feedback: [
                "USING clauses filter SELECT as well.",
                "Correct. Owners are exempt by default. FORCE applies the policies to the owner too; superusers and BYPASSRLS roles still bypass.",
                "Policies apply immediately.",
                "pg_read_all_data explicitly does not bypass RLS.",
              ],
              explain: "Use a non-owner role for the application, and FORCE ROW LEVEL SECURITY if the owner must also be restricted.",
            },
            {
              type: "debug",
              prompt: "This policy should stop tenants from writing rows for other tenants. Which line lets the API read the tenant from an untrusted place?",
              language: "sql",
              code: `CREATE POLICY tenant_isolation ON app.appointments
  USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint)
  WITH CHECK (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint);
-- API handler, per request:
BEGIN;
SELECT set_config('app.tenant_id', $request_query_param_tenant, true);`,
              answerLine: 6,
              fix: "SELECT set_config('app.tenant_id', $authenticated_session_tenant_id, true);",
              explain: "RLS trusts the setting. Taking it from a query parameter lets any user choose any tenant. Derive it from the authenticated session on the server.",
            },
          ],
          takeaways: [
            "Separate owner, application and human roles; the application gets DML only.",
            "Use ALTER DEFAULT PRIVILEGES so future tables get the right grants.",
            "PostgreSQL 15 removed public CREATE on the public schema for new databases; revoke it on upgraded ones.",
            "Views bypass RLS with their owner's rights unless created with security_invoker = true.",
            "Policies using nullif(current_setting(..., true), '') with set_config(..., true) fail closed and work behind transaction pooling.",
          ],
          resources: [
            {
              title: "Row security policies",
              url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html",
              note: "USING, WITH CHECK, FORCE and bypass rules",
            },
            {
              title: "Privileges",
              url: "https://www.postgresql.org/docs/current/ddl-priv.html",
              note: "GRANT, REVOKE and object ownership",
            },
          ],
        },
        {
          id: "backups-privacy",
          title: "Backups, replication, privacy and secrets",
          objectives: [
            "Choose between pg_dump and physical backups with WAL archiving for a recovery goal",
            "Explain why replication is not a backup and why restores must be tested",
            "Apply data minimisation, retention and column encryption trade-offs",
            "Protect connection secrets and require verified TLS with sslmode",
          ],
          body: `A backup you have never restored is a hope, not a backup. This lesson covers PostgreSQL's two families of backup, how point-in-time recovery works, what replication does and does not protect against, and the privacy and secrets practices that decide how much damage a leaked copy of your data can do.

## Logical backups: pg_dump

\`pg_dump\` exports one database as SQL or as an archive that \`pg_restore\` can read. The documentation states that it produces consistent exports even while the database is in use, without blocking readers or writers.

\`\`\`bash
# Custom-format archive (compressed, restorable selectively)
pg_dump "$DATABASE_URL" -Fc -f app_2026-12-16.dump

# Restore into a fresh, empty database
createdb app_restore_test
pg_restore -d app_restore_test --no-owner app_2026-12-16.dump

# Roles and tablespaces live outside any single database
pg_dumpall --globals-only -f globals.sql

# In a new cluster, load the roles before the dump
psql -f globals.sql postgres
\`\`\`

The formats: plain SQL (\`-Fp\`, the default), custom (\`-Fc\`), directory (\`-Fd\`, which can dump in parallel with \`-j\`) and tar. Custom and directory are compressed by default and let \`pg_restore\` restore single tables or reorder steps. Because roles are cluster-wide, \`pg_dump\` does not include them; dump them separately with \`pg_dumpall --globals-only\`. Load that file into a **new cluster**, such as a second container, where the roles do not exist yet. An error that the built-in superuser already exists is harmless.

Run \`pg_dump\` as a superuser or a \`BYPASSRLS\` role. If row-level security applies to its role, the dump stops with an error.

Logical dumps are portable across major versions and architectures, which makes them the standard tool for upgrades, copying a database to another machine, and exporting selected tables or schemas. (\`pg_dump\` has no row filter, so with shared tables export one tenant with \`COPY (SELECT ... WHERE tenant_id = ...) TO ...\`.) Their limits: restoring a large database takes a long time (indexes are rebuilt), and a nightly dump can lose up to a day of changes.

## Physical backups and point-in-time recovery

A **physical backup** copies the cluster's data files. On its own it is a snapshot; combined with an archive of the WAL, it becomes **point-in-time recovery (PITR)**:

1. Configure WAL archiving: \`wal_level = replica\` (or higher), \`archive_mode = on\`, and an \`archive_command\` or \`archive_library\` that copies each completed WAL segment somewhere safe.
2. Take a **base backup** with \`pg_basebackup\`.
3. To recover, restore the base backup into an empty data directory. Set \`restore_command\` (how to fetch archived WAL) and a target such as \`recovery_target_time = '2026-12-16 14:02:00+00'\`, which must be later than the end of the base backup. Create an empty \`recovery.signal\` file in the data directory, then start the server.
4. PostgreSQL replays WAL up to that moment and, by default, pauses read-only. Check the data, then run \`SELECT pg_wal_replay_resume();\` to finish recovery and accept writes.

\`\`\`bash
# Not executed in this course's checks: needs a running server with archiving configured
pg_basebackup -D /backups/base_2026-12-16 -Ft -z -P
\`\`\`

PITR answers the question every incident eventually asks: "can we get back to 14:02, one minute before someone ran \`DELETE\` without a WHERE clause?" A nightly \`pg_dump\` cannot. Note that \`pg_dump\` output cannot be combined with WAL archives; PITR needs a physical base backup.

## Replication is not a backup

**Streaming replication** sends WAL from a primary to one or more standbys that replay it continuously. Standbys give you fast failover and can serve read-only queries. **Logical replication** publishes changes for selected tables to subscribers, which suits migrations between major versions and feeding other systems.

Neither protects you from mistakes: a \`DROP TABLE\` reaches every streaming standby within seconds, and logical replication copies a mistaken \`DELETE\` just as faithfully. Keep backups (ideally PITR) in addition to replicas, store them somewhere the database credentials cannot delete, encrypt them, and **test restores on a schedule** by restoring into a scratch database and running a few sanity queries.

## Privacy: collect less, keep it shorter, protect the rest

The safest personal data is data you never stored. Before adding a column, ask whether the feature needs it, at what precision (a birth year instead of a birth date?), and for how long.

- **Minimise**: store a postcode prefix rather than a full address if that is all a report needs.
- **Retain deliberately**: give every personal-data table a retention rule and enforce it with a scheduled job or partition drops.
- **Separate**: keep sensitive columns in their own table with tighter grants, so most roles never see them.
- **Remember the copies**: backups, replicas, logs and analytics exports contain the same personal data. A deleted row lives on in last week's dumps until they expire.

For column-level encryption, the \`pgcrypto\` extension offers functions such as \`pgp_sym_encrypt\` and \`pgp_sym_decrypt\`:

\`\`\`sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
SELECT pgp_sym_decrypt(pgp_sym_encrypt('allergy: penicillin', 'dev-only-change-me'),
                       'dev-only-change-me') AS round_trip;
\`\`\`

Read the trade-off carefully. pgcrypto runs **inside the server**, so the key travels to the database with every call and can appear in the server log (for example with \`log_statement\`) or in \`pg_stat_activity\`, to anyone allowed to see running queries. The documentation itself warns that data and passwords move between client and pgcrypto in clear text unless the connection is protected. Encrypting in the application, with keys held in a secret manager, keeps the key away from the database entirely; the database then stores opaque bytes it cannot search. Choose based on who you are defending against.

## Secrets and transport

- Keep connection strings in environment variables or a secret manager, never in the repository, and give each service its own role and password so you can rotate one without touching the others.
- Prefer a \`~/.pgpass\` file or a secret store to the \`PGPASSWORD\` environment variable, which the documentation discourages because some systems let other users see process environments.
- Encrypt connections. libpq's default \`sslmode\` is \`prefer\`, which the documentation describes as kept only for backward compatibility and not recommended in secure deployments: it can silently fall back to an unencrypted connection and does not check the server's identity. Use \`sslmode=verify-full\` with the server's CA certificate so that the client both encrypts the connection and verifies it is talking to the right host. [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) explains why certificate verification is what stops a man-in-the-middle.

\`\`\`text
postgresql://app_user:change-me@db.internal.example:5432/app?sslmode=verify-full&sslrootcert=/etc/ssl/app-ca.pem
\`\`\``,
          keyTerms: [
            {
              term: "Point-in-time recovery (PITR)",
              definition: "Restoring a physical base backup and replaying archived WAL up to a chosen moment.",
            },
            {
              term: "Logical backup",
              definition: "An export of database objects and data as SQL or an archive, produced by pg_dump.",
            },
            {
              term: "sslmode=verify-full",
              definition: "A libpq setting that requires TLS and verifies both the server certificate and the host name.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which backup answers the need?",
            prompt: "Classify each recovery or data-movement need by the tool that fits it best.",
            categories: ["pg_dump / pg_restore", "Base backup + WAL archive (PITR)", "Streaming replica"],
            items: [
              {
                text: "Undo an accidental DELETE run at 14:03 by recovering to 14:02",
                category: "Base backup + WAL archive (PITR)",
              },
              {
                text: "Move a small database to a new server running a newer major version",
                category: "pg_dump / pg_restore",
              },
              {
                text: "Fail over within a minute if the primary server's disk dies",
                category: "Streaming replica",
              },
              {
                text: "Keep a portable weekly archive of a small database for compliance",
                category: "pg_dump / pg_restore",
              },
              {
                text: "Recover a 2 TB cluster to the state just before a bad deploy last night",
                category: "Base backup + WAL archive (PITR)",
              },
              {
                text: "Offload read-only reporting queries from the primary",
                category: "Streaming replica",
              },
            ],
            explain: "PITR recovers to any moment; pg_dump is portable and selective; replicas provide availability and read scaling but copy mistakes instantly.",
          },
          check: [
            {
              type: "single",
              prompt: "A team relies on a streaming replica as its only backup. Which incident does it fail to protect against?",
              options: [
                "The primary server's hardware fails during peak traffic",
                "A migration runs DROP TABLE appointments by mistake",
                "The primary's data centre loses power for an hour",
                "Read traffic grows faster than one server can handle",
              ],
              answer: 1,
              feedback: [
                "Hardware failure is exactly what a replica is for: promote it.",
                "Correct. The DROP replicates to the standby within seconds. Only a backup, ideally PITR, brings the table back.",
                "A replica in another location covers this case.",
                "Replicas can serve read-only queries to spread load.",
              ],
              explain: "Replication copies mistakes as faithfully as data. Keep independent, tested backups.",
            },
            {
              type: "scenario",
              prompt: "Which connection setting closes the gap?",
              scenario: "A service connects with `postgresql://app_user:...@db.internal:5432/app` and no other parameters. A security review asks you to guarantee the connection is encrypted and reaches the real database server.",
              options: [
                "sslmode=require, because it guarantees encryption and identity",
                "sslmode=verify-full, with the server's CA certificate configured",
                "sslmode=prefer, because it is the default and already encrypts",
                "sslmode=allow, because it negotiates the strongest option available",
              ],
              answer: 1,
              feedback: [
                "require encrypts but does not verify the certificate, so a man-in-the-middle can still present its own.",
                "Correct. verify-full encrypts and checks that the certificate is trusted and matches the host name.",
                "prefer is the default but can fall back to plain text and never verifies identity.",
                "allow tries unencrypted first; it is weaker still.",
              ],
              explain: "Only verify-full provides both encryption and server identity verification.",
            },
          ],
          takeaways: [
            "pg_dump is consistent, portable and selective; roles need pg_dumpall --globals-only.",
            "PITR needs a base backup, archived WAL, restore_command and a recovery.signal file, and recovers to any archived moment after the backup.",
            "Replicas give availability, not protection from mistakes; test restores on a schedule.",
            "Minimise and expire personal data; use sslmode=verify-full and keep secrets out of code.",
          ],
          resources: [
            {
              title: "Backup and restore",
              url: "https://www.postgresql.org/docs/current/backup.html",
              note: "SQL dumps, file-system backups and PITR",
            },
            {
              title: "SSL support in libpq",
              url: "https://www.postgresql.org/docs/current/libpq-ssl.html",
              note: "What each sslmode protects against",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "In PostgreSQL, what does a long-running SELECT at Read Committed block?",
            options: [
              "All UPDATEs to any row the SELECT has already read",
              "Nothing that only reads or writes rows; it blocks DDL needing exclusive locks",
              "Every INSERT into the table until the SELECT finishes",
              "Other SELECTs that read the same rows at the same time",
            ],
            answer: 1,
            feedback: [
              "MVCC lets writers create new versions while the reader keeps its snapshot.",
              "Correct. Reads and writes do not block each other, but the SELECT's ACCESS SHARE lock conflicts with ACCESS EXCLUSIVE, so ALTER TABLE waits.",
              "Inserts proceed; the SELECT simply does not see them.",
              "Readers never block readers.",
            ],
            explain: "MVCC removes reader-writer blocking. Table-level locks still matter for DDL.",
          },
          {
            type: "multi",
            prompt: "Which errors should a generic transaction retry wrapper retry? Select all that apply.",
            options: [
              "40001 serialization_failure",
              "40P01 deadlock_detected",
              "23505 unique_violation",
              "23P01 exclusion_violation",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. The documentation advises retrying the whole transaction.",
              "Correct. The victim transaction can succeed when re-run.",
              "Usually the same duplicate fails again, so report it as a business outcome.",
              "Usually the same booking overlaps again, so report a conflict.",
            ],
            explain: "A generic wrapper retries serialization failures and deadlocks. The documentation adds that retrying 23505 or 23P01 is right in some cases, for example when the application picks a new key after reading the existing ones; that is a decision for the calling code.",
          },
          {
            type: "scenario",
            prompt: "What is the most likely cause?",
            scenario: "After moving to row-level security, every API request returns empty lists, although the data is present. Requests run through PgBouncer in transaction mode. The connection setup code runs `SELECT set_config('app.tenant_id', $1, false)` once after connecting.",
            options: [
              "RLS policies cannot read custom settings such as app.tenant_id at all",
              "The setting is session-level, but later transactions use other server connections",
              "set_config with false makes the value transaction-local, so it disappears immediately",
              "PgBouncer strips every custom setting from the connection",
            ],
            answer: 1,
            feedback: [
              "current_setting reads custom settings fine; that is the standard pattern.",
              "Correct. Under transaction pooling, set the tenant inside each transaction with set_config(..., true).",
              "It is the reverse: false means session-level, true means transaction-local.",
              "PgBouncer forwards statements; the issue is which server connection runs them.",
            ],
            explain: "Behind transaction pooling, transaction-scoped settings are the only reliable ones.",
          },
          {
            type: "debug",
            prompt: "This grant script is meant to give the application data access only. Click the line that breaks least privilege.",
            language: "sql",
            code: `CREATE ROLE app_user LOGIN;
GRANT USAGE ON SCHEMA app TO app_user;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA app TO app_user;
ALTER ROLE app_user BYPASSRLS;
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_user;`,
            answerLine: 4,
            fix: "-- remove: the application role must never bypass row-level security",
            explain: "BYPASSRLS disables every tenant policy for the application, defeating row-level security entirely.",
          },
          {
            type: "order",
            prompt: "Order the steps to recover from `DELETE FROM appointments;` run by mistake at 14:03, using PITR.",
            items: [
              "Stop writes and note the time just before the mistake (14:02)",
              "Restore the most recent base backup taken before 14:02 to a new data directory",
              "Set restore_command and recovery_target_time = 14:02, and create recovery.signal",
              "Start the server and let it replay WAL up to the target",
              "Verify the appointments data, resume to end recovery, then repoint the application",
            ],
            explain: "PITR restores a base backup and replays archived WAL to a chosen moment. The server pauses there read-only by default: verify, run pg_wal_replay_resume(), then switch traffic.",
          },
          {
            type: "single",
            prompt: "Why might application-side encryption be preferable to pgcrypto for a column of medical notes?",
            options: [
              "pgcrypto is unable to encrypt text values longer than 255 characters",
              "With pgcrypto the key reaches the server and can surface in logs or pg_stat_activity",
              "Application-side encryption lets PostgreSQL index and search the plaintext",
              "pgcrypto stores the encryption key in the table next to the ciphertext",
            ],
            answer: 1,
            feedback: [
              "There is no such length limit.",
              "Correct. Keys passed in SQL travel to and through the server; application-side keys never do.",
              "The database sees only ciphertext, so it cannot search the plaintext either way.",
              "pgcrypto does not store keys; you pass them in each call, which is the exposure.",
            ],
            explain: "Decide where keys live. pgcrypto keys pass through the server; application-side encryption keeps them in your secret manager.",
          },
          {
            type: "fill",
            prompt: "To export roles and tablespaces, which `pg_dump` does not include, run `pg_dumpall --____`.",
            accept: ["globals-only", "--globals-only"],
            explain: "Roles and tablespaces are cluster-wide objects; pg_dumpall --globals-only exports them.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Multi-tenant appointment-booking database",
    brief: `Build the PostgreSQL database behind a booking product used by several independent clinics. Each clinic (tenant) has practitioners, rooms, clients and appointments. Two appointments may never overlap for the same practitioner or the same room, each clinic must only ever see its own data, and the database must survive a bad migration or an accidental DELETE.

You will deliver a repository containing numbered migration files, seed data, a set of representative queries with EXPLAIN evidence, role and row-level security setup, and a backup and restore runbook you have actually executed.

Use a free local PostgreSQL (native package, Postgres.app or the official Docker image), any version from 15 upwards; note in your README which version you used and which features need 18 or later if you use them. PGlite is a zero-install option for checking schema and query work, but concurrency tests, roles with separate logins and backups need a real server. No cloud account or paid service is required.`,
    requirements: [
      "Migrations create a dedicated schema owned by a NOLOGIN owner role, and apply cleanly with psql -v ON_ERROR_STOP=1 --single-transaction (except any statement that must run outside a transaction, kept in its own file)",
      "Every tenant-scoped table has tenant_id as part of its primary key, and foreign keys include tenant_id so cross-tenant references are impossible",
      "Exclusion constraints using btree_gist prevent overlapping appointments for the same practitioner and for the same room within a tenant",
      "Types are deliberate: timestamptz or tstzrange for times, numeric for prices, identity or uuid keys, and CHECK constraints with names for business rules",
      "An application role with LOGIN has only USAGE and DML privileges, set through a group role and ALTER DEFAULT PRIVILEGES, and never owns tables",
      "Row-level security is enabled and forced on every tenant table, with USING and WITH CHECK policies reading nullif(current_setting('app.tenant_id', true), '')",
      "Seed data covers at least three tenants and at least 50,000 appointments generated with generate_series, then ANALYZE is run",
      "At least four workload queries (including a window function and a LATERAL or recursive query) are indexed and justified with before-and-after EXPLAIN (ANALYZE, BUFFERS) output",
      "A runbook documents and records an executed pg_dump and pg_restore into a fresh cluster (for example a second container), including roles via pg_dumpall --globals-only, plus a written PITR plan",
      "No real credentials are committed: connection strings come from environment variables and the repository includes only an example env file with placeholder values",
    ],
    milestones: [
      {
        id: "schema-and-constraints",
        title: "Schema and constraints",
        description: "Write the first migrations: schema, owner role, tenants, practitioners, rooms, clients and appointments with all constraints.",
        checks: [
          "Inserting an appointment that overlaps another for the same practitioner fails with SQLSTATE 23P01",
          "Back-to-back appointments using [) ranges both succeed",
          "An appointment referencing another tenant's room is rejected by a foreign key",
          "\\d app.appointments shows every named constraint and index",
        ],
      },
      {
        id: "safe-migration",
        title: "A production-style migration",
        description: "After seeding, write a migration that adds a new constrained column and an index to the large appointments table without long blocking.",
        checks: [
          "The migration sets lock_timeout before any ALTER TABLE",
          "The index is built with CREATE INDEX CONCURRENTLY in a separate file, without a short lock_timeout",
          "A new CHECK or foreign key is added NOT VALID and then validated",
          "Re-running the migration suite on an empty database succeeds",
        ],
      },
      {
        id: "roles-and-rls",
        title: "Roles and row-level security",
        description: "Create the owner, read-write group and application login roles, grant least privilege and add tenant policies.",
        checks: [
          "Connected as the application role with no tenant set, every tenant table returns zero rows",
          "With app.tenant_id set via set_config(..., true), only that tenant's rows are visible",
          "Inserting a row for another tenant fails with a row-level security error",
          "The application role cannot CREATE or DROP tables in the schema",
          "Every view over a tenant table uses security_invoker = true and returns zero rows to the application role with no tenant set",
        ],
      },
      {
        id: "query-workload",
        title: "Indexed query workload",
        description: "Write the product's key queries and design indexes for them using EXPLAIN evidence.",
        checks: [
          "Each query has saved EXPLAIN (ANALYZE, BUFFERS) output before and after indexing",
          "At least one partial or covering (INCLUDE) index is justified by a plan",
          "pg_stat_user_indexes shows every index added for a query has been used at least once",
          "Queries run as the application role, so plans include the RLS predicate",
        ],
      },
      {
        id: "backup-runbook",
        title: "Backup and restore runbook",
        description: "Back up the database, restore it elsewhere, and document recovery procedures.",
        checks: [
          "pg_dump -Fc (run as a superuser or BYPASSRLS role) and pg_dumpall --globals-only outputs restore into a fresh local cluster, for example a second container",
          "A sanity query comparing appointment counts per tenant matches between source and restore",
          "The runbook explains how PITR with a base backup and WAL archive would recover to a chosen time",
          "The runbook lists where personal data lives (tables, backups, logs) and its retention rule",
        ],
      },
    ],
    testCases: [
      {
        name: "Double-booking is impossible",
        steps: "As the application role with tenant 1 set, insert a 09:00-10:00 appointment for practitioner 5, then try 09:30-10:30 for the same practitioner in a different room.",
        expected: "The second insert fails with SQLSTATE 23P01 (exclusion_violation); the first remains.",
      },
      {
        name: "Tenant isolation fails closed",
        steps: "Connect as the application role, do not set app.tenant_id, and run SELECT count(*) on appointments, clients and rooms.",
        expected: "All three counts are 0, while the same query as the owner with FORCE disabled in a test shows data exists.",
      },
      {
        name: "Cross-tenant write is blocked",
        steps: "Set app.tenant_id to 1 with set_config(..., true) and insert an appointment with tenant_id 2.",
        expected: "The insert fails with a new row violates row-level security policy error.",
      },
      {
        name: "Concurrent booking race",
        steps: "In two psql sessions as the application role, BEGIN, insert overlapping appointments for the same room, then COMMIT both.",
        expected: "The second session's insert waits, then fails with 23P01 once the first commits; exactly one appointment exists.",
      },
      {
        name: "Restore matches source",
        steps: "Run the runbook: pg_dumpall --globals-only and pg_dump -Fc, start a fresh cluster, load the roles, create a database, restore, and compare per-tenant appointment counts.",
        expected: "Counts match exactly and the restored application role can log in with a newly set password.",
      },
    ],
    rubric: [
      {
        criterion: "Data integrity",
        levels: {
          excellent: "Every business rule that can live in the database does: exclusion, tenant-aware foreign keys, named CHECKs, correct types; tests prove each one.",
          proficient: "Core rules are enforced by constraints; one or two rules rely on application code without a stated reason.",
          developing: "Overlaps or cross-tenant references are possible, or times and money use unsafe types.",
        },
      },
      {
        criterion: "Safe change management",
        levels: {
          excellent: "Migrations are ordered, idempotent to re-run from empty, use lock_timeout, CONCURRENTLY and NOT VALID where appropriate, and explain lock levels.",
          proficient: "Migrations apply cleanly and use at least one non-blocking technique, with minor gaps in explanation.",
          developing: "Migrations are manual, unordered, or would take long exclusive locks on large tables.",
        },
      },
      {
        criterion: "Security and privacy",
        levels: {
          excellent: "Least-privilege roles, forced RLS that fails closed, no committed secrets, sslmode guidance, and a documented personal-data inventory with retention.",
          proficient: "Roles and RLS work; minor gaps such as missing default privileges or retention notes.",
          developing: "The application connects as owner or superuser, RLS can be bypassed, or credentials are committed.",
        },
      },
      {
        criterion: "Performance evidence",
        levels: {
          excellent: "Each index is justified by before-and-after plans with buffers, usage is confirmed, and unused or redundant indexes that enforce no rule are removed.",
          proficient: "Indexes are justified with EXPLAIN output for most queries.",
          developing: "Indexes are added by guesswork without plan evidence.",
        },
      },
      {
        criterion: "Recoverability",
        levels: {
          excellent: "Backup and restore were executed and verified with data checks; PITR and replication roles are explained accurately.",
          proficient: "A dump and restore were executed; the PITR plan is outlined.",
          developing: "Backups are described but never restored.",
        },
      },
    ],
    estimatedMinutes: 720,
    stretch: [
      "Add a SKIP LOCKED reminder-notification queue with a reaper for stuck jobs",
      "Add an append-only, monthly-partitioned appointment_events (audit) table and drop an old partition as part of a retention job; keep appointments itself unpartitioned, because its no-overlap constraint cannot span partitions",
      "Configure WAL archiving locally and perform an actual point-in-time recovery",
      "Put PgBouncer in transaction mode in front of the database and prove the RLS pattern still isolates tenants",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which statement about roles and databases in one PostgreSQL cluster is true?",
        options: [
          "Each database keeps its own separate set of roles",
          "Roles are cluster-wide; privileges are granted per object",
          "A role created in one database cannot log in to another",
          "Roles are stored inside the public schema of each database",
        ],
        answer: 1,
        feedback: [
          "Roles exist once for the whole cluster.",
          "Correct. One set of roles serves every database; what they can do is decided by grants on each object.",
          "Login rights come from LOGIN and CONNECT privileges, not from where the role was created.",
          "Roles are cluster-level catalogue entries, not schema objects.",
        ],
        explain: "Roles belong to the cluster, which is also why pg_dump does not include them.",
      },
      {
        type: "scenario",
        prompt: "Which column type should `booked_at` use?",
        scenario: "A booking platform serves clinics in Lisbon, Bangkok and Toronto. `booked_at` records the instant a client confirmed the booking.",
        options: [
          "timestamp, storing each clinic's local wall-clock time",
          "timestamptz, storing the absolute instant",
          "date, because the time of day is not needed",
          "text in ISO 8601 format, to keep the offset",
        ],
        answer: 1,
        feedback: [
          "Wall-clock values from three time zones cannot be compared or ordered correctly.",
          "Correct. timestamptz stores an absolute instant and displays it in any session's zone.",
          "The time of confirmation matters for ordering and audits.",
          "Text cannot be compared, range-checked or indexed as time reliably.",
        ],
        explain: "Instants belong in timestamptz.",
      },
      {
        type: "debug",
        prompt: "This migration runs on a 200-million-row table during the day. Click the line that will block writes for a long time.",
        language: "sql",
        code: `SET lock_timeout = '3s';
ALTER TABLE visits ADD COLUMN source text;
CREATE INDEX visits_source_idx ON visits (source);
ALTER TABLE visits ADD CONSTRAINT source_known CHECK (source IN ('web', 'app', 'phone')) NOT VALID;`,
        answerLine: 3,
        fix: "CREATE INDEX CONCURRENTLY visits_source_idx ON visits (source);  -- in its own session, with lock_timeout = 0",
        explain: "A plain CREATE INDEX blocks inserts, updates and deletes for the whole build. CONCURRENTLY lets writes continue.",
      },
      {
        type: "single",
        prompt: "Which feature enforces 'a room cannot have two overlapping bookings' even when two requests arrive at the same instant?",
        options: [
          "A trigger that checks for overlaps before each insert",
          "An exclusion constraint using GiST with = and &&",
          "A UNIQUE constraint on (room_id, starts_at)",
          "A CHECK constraint comparing starts_at and ends_at",
        ],
        answer: 1,
        feedback: [
          "A trigger's check can race with a concurrent insert it cannot yet see.",
          "Correct. The exclusion constraint's index serialises conflicting inserts, so one always fails.",
          "UNIQUE only rejects identical start times, not overlaps.",
          "CHECK sees one row at a time.",
        ],
        explain: "Exclusion constraints are the database-level tool for non-overlap rules.",
      },
      {
        type: "scenario",
        prompt: "What is the best approach?",
        scenario: "You need the three most recent invoices for each of 2,000 customers in one API call. The current code loads customers and then runs one query per customer.",
        options: [
          "Keep the loop but run the per-customer queries in parallel threads",
          "One LATERAL query with ORDER BY issued_at DESC LIMIT 3",
          "Load every invoice into memory and filter the latest three in code",
          "Add a jsonb column on customers that caches their latest invoices",
        ],
        answer: 1,
        feedback: [
          "2,000 queries are still 2,000 round trips and connections' worth of load.",
          "Correct. One statement; each per-customer lookup reads three index entries.",
          "Loading every invoice scales with total history, not with the answer size.",
          "A cache needs invalidation logic and can go stale.",
        ],
        explain: "LATERAL removes N+1 queries by running the per-row subquery inside the database.",
      },
      {
        type: "code",
        prompt: "Complete the upsert so that a repeated event id is silently ignored.",
        language: "sql",
        code: `INSERT INTO webhook_events (event_id, payload)
VALUES ($1, $2)
ON CONFLICT (event_id) DO ____;`,
        accept: ["NOTHING", "nothing"],
        explain: "ON CONFLICT DO NOTHING makes event ingestion idempotent: duplicates are skipped without an error.",
      },
      {
        type: "single",
        prompt: "In an EXPLAIN ANALYZE plan, which observation most directly suggests stale statistics?",
        options: [
          "A Seq Scan on a 50-row lookup table",
          "Estimated rows=40 but actual rows=380,000 on a scan",
          "Planning time is higher than execution time",
          "Buffers show more shared hits than reads",
        ],
        answer: 1,
        feedback: [
          "Sequential scans of tiny tables are the right plan.",
          "Correct. A huge gap between estimate and reality points to statistics that no longer describe the data.",
          "Short queries often plan longer than they execute.",
          "High hit ratios simply mean the data is cached.",
        ],
        explain: "Compare estimated and actual rows; large gaps usually call for ANALYZE.",
      },
      {
        type: "multi",
        prompt: "Which indexes match their workload well? Select all that apply.",
        options: [
          "GIN on a jsonb column queried with @>",
          "BRIN on created_at of an append-only, time-ordered log",
          "Hash on starts_at for queries with BETWEEN ranges",
          "B-tree on (lower(email)) for case-insensitive login",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Correct. GIN indexes keys and values inside documents.",
          "Correct. Values follow physical order, so block summaries are selective.",
          "Hash indexes support equality only, not ranges.",
          "Correct. An expression index matches a lower(email) filter.",
        ],
        explain: "Match the index type to the operators your queries use.",
      },
      {
        type: "scenario",
        prompt: "What should the team do first?",
        scenario: "The `orders` table keeps growing. `pg_stat_user_tables` shows 40 million dead tuples for it, although `last_autovacuum` was ten minutes ago. `pg_stat_activity` shows one session that updated a row yesterday and is still `idle in transaction`.",
        options: [
          "Lower autovacuum_vacuum_scale_factor on orders so vacuum starts sooner",
          "End the idle session, then fix the code that left its transaction open",
          "Run VACUUM FULL on orders during the day to give the space back",
          "Run ANALYZE on orders so the planner stops counting the dead rows",
        ],
        answer: 1,
        feedback: [
          "Vacuum already runs often. It cannot remove the rows while the old transaction is open.",
          "Correct. The open transaction holds back cleanup. Once it ends, the next vacuum can reclaim the dead tuples.",
          "It blocks all reads and writes during the rewrite and does not fix the cause.",
          "ANALYZE refreshes planner statistics. It does not remove dead tuples.",
        ],
        explain: "Many dead tuples just after an autovacuum mean something is blocking cleanup. End the old transaction, and set idle_in_transaction_session_timeout so it cannot happen again.",
      },
      {
        type: "scenario",
        prompt: "Which isolation choice prevents the bug without changing the schema?",
        scenario: "A rule says a clinic must keep at least one practitioner on duty. Two practitioners mark themselves off duty at the same moment; each transaction counts on-duty staff (2), then updates only its own row.",
        options: [
          "Read Committed, because each statement sees the latest committed data",
          "Serializable, with a retry loop for SQLSTATE 40001",
          "Repeatable Read, because the snapshot stays fixed for the transaction",
          "Read Uncommitted, so each sees the other's change before commit",
        ],
        answer: 1,
        feedback: [
          "Both counts can run before either update commits.",
          "Correct. Serializable detects the write skew and aborts one transaction, which retries and sees one person on duty.",
          "The two updates touch different rows, so Repeatable Read allows the skew.",
          "PostgreSQL never exposes uncommitted data; Read Uncommitted behaves like Read Committed.",
        ],
        explain: "Write skew across rows needs Serializable plus retries, or explicit locks on the rows the rule depends on.",
      },
      {
        type: "order",
        prompt: "Order the statements a queue worker runs to claim a job without blocking other workers.",
        items: [
          "BEGIN;",
          "SELECT id FROM jobs WHERE status = 'queued' AND run_after <= now() ORDER BY run_after LIMIT 1 FOR UPDATE SKIP LOCKED;",
          "UPDATE jobs SET status = 'running', attempts = attempts + 1 WHERE id = $claimed_id;",
          "COMMIT;",
        ],
        explain: "Lock one free job, mark it running, and commit quickly so the slow work happens without holding locks.",
      },
      {
        type: "single",
        prompt: "Which RLS policy expression quietly returns no rows, rather than raising an error or showing everything, when the application forgets to set the tenant?",
        options: [
          "tenant_id = current_setting('app.tenant_id')::bigint",
          "tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint",
          "tenant_id = coalesce(current_setting('app.tenant_id', true)::bigint, tenant_id)",
          "tenant_id IS NOT NULL",
        ],
        answer: 1,
        feedback: [
          "Without the missing_ok argument, an unset parameter raises an error instead of returning no rows.",
          "Correct. Unset or reset-to-empty values become NULL, the comparison is never true, and no rows are visible.",
          "coalesce falls back to tenant_id = tenant_id, which shows every tenant's rows: it fails open.",
          "This allows every row with any tenant.",
        ],
        explain: "current_setting(..., true) avoids the error for a never-set parameter, and nullif(..., '') handles the empty string left after an earlier transaction-local set_config. Both become NULL, so no rows are visible.",
      },
      {
        type: "scenario",
        prompt: "Which plan meets the goal?",
        scenario: "Leadership asks: 'If someone deletes the appointments table at 11:47, can we get back to 11:46 with at most a minute of loss?' Today the team runs a nightly pg_dump and has one streaming replica.",
        options: [
          "Yes: restore last night's pg_dump and replay the replica's WAL on top of it",
          "Not yet: add a base backup with continuous WAL archiving to enable PITR",
          "Yes: promote the streaming replica, which still has the table",
          "Not yet: switch the nightly pg_dump to an hourly schedule",
        ],
        answer: 1,
        feedback: [
          "pg_dump output cannot be combined with WAL replay.",
          "Correct. PITR from a physical base backup plus archived WAL can recover to 11:46.",
          "The DROP replicates to the standby within seconds.",
          "Hourly dumps still risk up to an hour of loss.",
        ],
        explain: "Only point-in-time recovery meets a one-minute recovery point for human error.",
      },
    ],
  },
};
