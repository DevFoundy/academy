[Databases and SQL](#/course/databases-sql) introduced PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL and simple CHECK constraints. Those cover single-row rules. Real systems also have rules about *combinations* of rows ("no two bookings for the same room may overlap") and about *timing* ("the parent and child are inserted in the same transaction"). PostgreSQL can enforce many of these in the database itself, which matters because application checks have a race window and constraints do not.

## Why the database, not just the application

Imagine the application checks "is the room free?" and then inserts a booking. Two requests arrive at the same moment. Both check, both see a free room, both insert. The check-then-insert pattern is a **race condition**, and adding more application code does not fix it. A constraint is evaluated inside the database, where concurrent inserts are serialised against the index that enforces it. One insert wins; the other gets an error you can turn into a friendly "that slot was just taken".

## CHECK constraints with names

Name your constraints. The name appears in the error message and in your migration history, and it is what you use to drop or validate the constraint later.

```sql
CREATE TABLE rooms (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name      text NOT NULL,
  capacity  int  NOT NULL CONSTRAINT capacity_positive CHECK (capacity > 0)
);
INSERT INTO rooms (name, capacity) VALUES ('Studio A', 4), ('Studio B', 2);
INSERT INTO rooms (name, capacity) VALUES ('Broken', 0);  -- ERROR: violates check constraint "capacity_positive"
```

A CHECK can only look at the current row. Do not try to call a function that queries other tables from a CHECK: PostgreSQL will not re-check it when those other rows change, so it gives a false sense of safety.

## UNIQUE and NULL: NULLS NOT DISTINCT

By default, a UNIQUE constraint treats NULLs as distinct from each other, so any number of rows may have `NULL` in a unique column. Usually that is what you want. Sometimes it is not: "each tenant may have at most one default address" where the address key is `(tenant_id, label)` and `label` is NULL for the default.

```sql
CREATE TABLE addresses (
  tenant_id bigint NOT NULL,
  label     text,
  line1     text NOT NULL,
  CONSTRAINT one_label_per_tenant UNIQUE NULLS NOT DISTINCT (tenant_id, label)
);
INSERT INTO addresses VALUES (1, NULL, '1 Main St');
INSERT INTO addresses VALUES (1, NULL, '2 Side St');  -- ERROR: duplicate key value violates unique constraint
```

:::note Minimum version
`UNIQUE NULLS NOT DISTINCT` was added in PostgreSQL 15, so it is available in every release supported as of December 2026. On older servers a partial unique index on `(tenant_id) WHERE label IS NULL` achieves the same rule.
:::

## Exclusion constraints: no overlapping ranges

An **exclusion constraint** generalises UNIQUE. Instead of "no two rows are equal", it says "no two rows satisfy *all* these operator comparisons". The classic use is preventing double-booking with a range type and the overlap operator `&&`.

```sql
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
```

Three details matter. The `btree_gist` extension lets a GiST index handle plain `=` on `bigint`; it is a trusted extension, so a database owner can install it without superuser rights. The range bound `[)` means "includes the start, excludes the end", so back-to-back bookings do not overlap. And the error has its own SQLSTATE, `23P01` (exclusion_violation), which your API can map to an HTTP 409 Conflict.

## Deferrable foreign keys

Normally a constraint is checked at the end of every statement. A **deferrable** constraint can be checked at COMMIT instead, which helps with circular references or bulk reorderings.

```sql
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
```

Only UNIQUE, PRIMARY KEY, EXCLUDE and foreign-key constraints can be deferred; NOT NULL and CHECK always run immediately. Deferrable unique constraints also cannot be the target of `INSERT ... ON CONFLICT`.

## Generated columns

A **generated column** is computed from other columns of the same row, so it can never drift out of sync:

```sql
CREATE TABLE order_lines (
  qty        int NOT NULL CHECK (qty > 0),
  unit_price numeric(10,2) NOT NULL,
  line_total numeric(12,2) GENERATED ALWAYS AS (qty * unit_price) STORED
);
INSERT INTO order_lines (qty, unit_price) VALUES (3, 4.50) RETURNING line_total;  -- 13.50
```

:::note Stored versus virtual
`STORED` computes the value on write and keeps it on disk. PostgreSQL 18 added `VIRTUAL` generated columns, computed on read, and made `VIRTUAL` the default when neither keyword is given. Write `STORED` explicitly when you want the value materialised (for example, to index it) and whenever your servers include versions before 18, which only support `STORED`.
:::
