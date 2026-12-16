Graphical clients are pleasant, but every PostgreSQL engineer eventually lands on a server with nothing but a terminal. `psql`, the interactive client that ships with PostgreSQL, is the tool you can rely on being there. It is also the fastest way to answer "what does this table actually look like?" because it asks the system catalogues directly instead of trusting your migration files.

## Getting a free local server

You need a local PostgreSQL to follow the capstone. None of these options needs a paid account:

- **Native packages.** The PostgreSQL download page links official packages and installers for Linux distributions, macOS and Windows. On Linux, the project's own package repositories (linked from that page) let you choose a specific major version instead of whatever your distribution happens to ship.
- **Postgres.app** on macOS: a full PostgreSQL installation packaged as a standard Mac app. It is maintained outside the PostgreSQL project, so check its site for the versions it currently offers.
- **Docker** with the official `postgres` image, if you already use containers. Pin a major version tag such as `postgres:18` rather than `latest`, so an image update never silently moves you to a new major version.
- **PGlite** for quick experiments: PostgreSQL compiled to WebAssembly, run from Node.js or a browser with no server. It is single-user and single-connection, so it cannot demonstrate locking between sessions, but every single-session example in this course was checked on it.

```bash
# Docker: a throwaway local server. The password is a local development value only.
docker run --name pg-dev -e POSTGRES_PASSWORD=dev-only-change-me \
  -p 5432:5432 -d postgres:18

psql "postgresql://postgres@localhost:5432/postgres"
```

:::warning Managed hosting is optional
Cloud providers sell managed PostgreSQL, and some have free tiers whose limits change often. Nothing in this course requires one. If you choose to try a host, check its current pricing page first and never put a production connection string into a learning project.
:::

## Connection strings

Drivers, ORMs and `psql` all accept a connection URI:

```text
postgresql://app_user:change-me@localhost:5432/app?sslmode=verify-full
            └─ user ─┘└ pass ─┘ └─ host ─┘└port┘└db┘└─ parameters ─┘
```

Treat the whole string as a secret, because it usually contains the password. Keep it in an environment variable such as `DATABASE_URL`, loaded from a git-ignored file in development and from your platform's secret store in production. `psql` can also read passwords from a `~/.pgpass` file so they never appear on the command line or in shell history. The `sslmode` parameter controls whether the connection is encrypted and whether the server's certificate is checked; the security lesson in Module 5 explains which value to use.

## The meta-commands you will use daily

Lines that start with a backslash are **meta-commands**. `psql` handles them itself, usually by running catalogue queries for you; the server never sees the backslash.

```text
\l                 list databases
\c app             connect to database "app"
\dn                list schemas
\dt billing.*      list tables in schema billing
\d billing.invoices   columns, types, defaults, indexes, constraints, policies
\di                list indexes
\du                list roles and their attributes
\x auto            switch to expanded output for wide rows
\timing on         print how long each statement took
\e                 edit the last query in $EDITOR
\i schema.sql      run a file
\q                 quit
```

`\d tablename` is the single most useful one. It shows the table as the server sees it right now, including indexes marked `INVALID` after a failed concurrent build, which your migration files will never show you.

Add `+` for more detail (`\d+`, `\dt+`) such as storage sizes and descriptions. If you want to learn the catalogues, start `psql` with `-E` and it prints the SQL behind each meta-command.

## Running scripts safely

For migration and seed files, three flags prevent half-applied changes:

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 --single-transaction -f migrate_001.sql
```

`ON_ERROR_STOP=1` makes `psql` stop at the first error instead of carrying on and running later statements against a broken schema. `--single-transaction` wraps the whole file in one transaction, so a failure rolls everything back. Without these flags, `psql` reports an error and continues, which is the opposite of what you want from a migration.

## A misconception about tools

"My ORM shows the schema, so I don't need `psql`." The ORM shows what its model files *say* the schema is. `\d` shows what the database *is*. When those disagree, for example after a hotfix applied by hand, only the second one tells you why production behaves differently from your laptop.

:::note psql versions
A newer `psql` can usually connect to older servers, but meta-commands are tied to catalogue layouts. Use a `psql` whose major version is at least the server's.
:::
