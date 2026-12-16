Most applications connect to PostgreSQL as one all-powerful user, often the one that owns every table. Then a single SQL injection or a leaked connection string gives an attacker everything: every tenant's data, the ability to drop tables, and sometimes the server itself. [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) introduced least privilege as a principle; this lesson applies it to PostgreSQL with roles, grants and row-level security.

## Roles: owners, applications and humans

In PostgreSQL, users and groups are both **roles**. A role with `LOGIN` can connect; a role without it is a group you grant to others. A sound baseline uses three kinds of role:

```sql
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
```

The application can read and write rows but cannot create, alter or drop tables, so an injection cannot destroy the schema. `ALTER DEFAULT PRIVILEGES` matters because `GRANT ... ON ALL TABLES` only affects tables that exist *now*; default privileges cover tables the owner creates later. Set login passwords with `\password app_user` in psql or through your secret manager rather than writing them into migration files.

Never let the application connect as a superuser: superusers bypass every permission check, including row-level security.

:::note The public schema changed in PostgreSQL 15
Before version 15, every role could create objects in the `public` schema by default, a long-standing hardening gap. PostgreSQL 15 removed that default for new databases and made the schema owned by the `pg_database_owner` role. Databases *upgraded* from 14 or earlier keep the old permissions, so on those run `REVOKE CREATE ON SCHEMA public FROM PUBLIC;` yourself.
:::

## Row-level security for multi-tenancy

Grants work per table. Multi-tenant tables need a per-**row** rule: a request for tenant 7 must only ever see tenant 7's rows, even if a developer forgets `WHERE tenant_id = ...`. **Row-level security** (RLS) attaches policies to a table that PostgreSQL adds to every query automatically.

```sql
ALTER TABLE app.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE app.appointments FORCE ROW LEVEL SECURITY;   -- apply to the owner too

CREATE POLICY tenant_isolation ON app.appointments
  USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint)
  WITH CHECK (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint);

INSERT INTO app.appointments (tenant_id, patient, starts_at) VALUES
 (7, 'P-100', '2026-12-20 09:00+00'), (7, 'P-101', '2026-12-20 10:00+00'),
 (8, 'P-200', '2026-12-20 09:00+00');
```

The superuser running this setup bypasses RLS, so the seed rows for both tenants go in. Now act as the application. In each request's transaction, the application sets the tenant with `set_config(..., true)`, the transaction-local form that is safe behind a transaction-mode pooler:

```sql
SET ROLE app_user;
SELECT count(*) FROM app.appointments;                        -- 0: no tenant set, so nothing is visible

BEGIN;
SELECT set_config('app.tenant_id', '7', true);
SELECT patient FROM app.appointments ORDER BY patient;        -- P-100, P-101 only
INSERT INTO app.appointments (tenant_id, patient, starts_at)
VALUES (8, 'P-999', '2026-12-21 09:00+00');                   -- ERROR: new row violates row-level security policy
ROLLBACK;
RESET ROLE;
```

How the pieces fit:

- `USING` filters which existing rows are visible to SELECT, UPDATE and DELETE.
- `WITH CHECK` validates rows being inserted or updated, so tenant 7 cannot write a row for tenant 8.
- `current_setting('app.tenant_id', true)` returns NULL instead of raising an error when the setting has never been set. There is a trap: once a session has set the value, even with `set_config(..., true)`, the setting reverts to an empty string, not NULL, after that transaction ends, and `''::bigint` raises an error. `nullif(..., '')` turns both cases into NULL. `tenant_id = NULL` is never true, so a request that forgets to set the tenant sees **nothing**: the safe failure.
- If RLS is enabled and no policy exists, the default is deny: no rows are visible.
- Table owners bypass RLS unless `FORCE ROW LEVEL SECURITY` is set; superusers and roles with `BYPASSRLS` always bypass it. The predefined role `pg_read_all_data` does *not* bypass RLS.

## What RLS does not do

RLS trusts whatever value the application puts in `app.tenant_id`, so that value must come from the authenticated session on the server, never from a request parameter. RLS policies also add a predicate to every query, so index `tenant_id` (usually as the leading column) and check plans with EXPLAIN. Finally, RLS protects rows, not the database: keep roles minimal as well.

:::tip Policy types
Policies are permissive by default and combine with OR. A `RESTRICTIVE` policy combines with AND, which is useful for an extra rule that must always hold, such as "never show soft-deleted rows", on top of the tenant policy.
:::
