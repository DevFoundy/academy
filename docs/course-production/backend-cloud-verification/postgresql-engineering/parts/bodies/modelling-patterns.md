Normalisation, from [Databases and SQL](#/course/databases-sql), tells you how to split data into tables. It does not tell you what to do when a customer deletes their account, when an auditor asks who changed a price, or when your product starts serving a second company. This lesson covers three patterns that almost every backend needs, with the trade-offs that decide between them.

## Deleting data: soft delete or archive

**Soft delete** adds a `deleted_at timestamptz` column and hides rows where it is set. It makes "undo" easy, but it has costs that teams discover late:

- Every query, view and join must remember `WHERE deleted_at IS NULL`. Forgetting it once leaks deleted data.
- Uniqueness breaks: a user who deletes an account cannot sign up again with the same email if `email` is simply UNIQUE.
- Deleted personal data is still in the table, which may conflict with a privacy promise or a legal erasure request.

The uniqueness problem has a clean fix: a **partial unique index** that only covers live rows.

```sql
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
```

A view such as `live_accounts` gives application code one safe place to read from.

**Archiving** moves deleted rows to a separate table (or deletes them and relies on an audit log). Live tables stay small and every query is correct by default; restoring is a deliberate operation. Prefer archiving when deletions are rare and undo is an admin task, and when deleted personal data should leave the hot path. Prefer soft delete when users routinely undo, for example a "trash" folder with a 30-day restore window, and pair it with a scheduled job that hard-deletes after the window.

## Audit tables: who changed what

An audit trail answers "who changed this price, from what, to what, and when". A trigger can write it in the same transaction as the change, so the audit row exists if and only if the change committed.

```sql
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
```

Note `current_user` records the *database* role. If your application connects as one shared role, that column says the same thing for every change; pass the real end-user id from the application (for example in a transaction-local setting, shown in Module 5) when you need it. Keep audit tables append-only by granting the application INSERT but not UPDATE or DELETE on them.

## Multi-tenant designs

A **tenant** is one customer organisation sharing your system. There are three common layouts:

| Design | How | Strengths | Costs |
|---|---|---|---|
| Shared tables | Every table has `tenant_id`; every query filters on it | One schema to migrate; scales to many small tenants; easy cross-tenant analytics | One missing filter leaks data, unless row-level security enforces it |
| Schema per tenant | Same tables repeated in `tenant_a`, `tenant_b`, ... | Strong logical separation; per-tenant restore is easier | Migrations run once per schema; thousands of schemas strain catalogues and tooling |
| Database per tenant | Separate database (or cluster) each | Strongest isolation; per-tenant tuning and placement | Highest operational cost; connection pools per tenant; no cross-tenant queries |

For most SaaS products with many small customers, shared tables are the pragmatic default. Make `tenant_id` part of every key and index that is queried per tenant, and include it in foreign keys so a row can never reference another tenant's row:

```sql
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
```

The composite foreign key turns "a task belongs to a project of the same tenant" into a rule the database enforces. Module 5 adds row-level security so the database also filters reads by tenant.
