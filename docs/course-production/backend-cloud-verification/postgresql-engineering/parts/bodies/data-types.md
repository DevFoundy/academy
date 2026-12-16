SQLite, which you used in [Databases and SQL](#/course/databases-sql), is relaxed about types: it will happily store text in an INTEGER column. PostgreSQL is strict, and its type system is one of its biggest strengths. Picking the right type is a design decision that is expensive to reverse once a table holds millions of rows, so this lesson concentrates on the choices that cause real production bugs.

## Money: numeric, never float

`real` and `double precision` are binary floating-point types. They are fast and fine for measurements, but they cannot represent most decimal fractions exactly.

```sql
SELECT 0.1::float8 + 0.2::float8 = 0.3::float8 AS float_equal,     -- false
       0.1::numeric + 0.2::numeric = 0.3::numeric AS numeric_equal;  -- true
SELECT sum(0.1::float8) FROM generate_series(1, 10);                 -- 0.9999999999999999
SELECT sum(0.1::numeric) FROM generate_series(1, 10);                -- 1.0
```

The PostgreSQL documentation says it directly: for exact storage and calculations, such as monetary amounts, use `numeric`. Declare a precision and scale, for example `numeric(12,2)`, so that the database rejects a value with too many digits rather than you discovering it in a reconciliation report. Storing integer cents in a `bigint` is an equally sound choice when every amount has the same currency scale. Avoid the `money` type: its output depends on the `lc_monetary` locale setting, which makes it awkward across environments.

## text versus varchar(n)

In PostgreSQL, `text`, `varchar(n)` and `char(n)` share the same storage, and the documentation states there is no performance difference among them apart from the blank-padding of `char(n)`. So choose on meaning, not speed. `varchar(255)` copied from another database is not an optimisation; it is an arbitrary limit that will one day reject a legitimate value. When a limit is a real business rule, write it as a named CHECK so the error message explains itself:

```sql
CREATE TABLE customers (
  id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name     text NOT NULL,
  country  text NOT NULL CONSTRAINT country_is_iso2 CHECK (country ~ '^[A-Z]{2}$')
);
```

## timestamptz versus timestamp

This is the most common type bug in PostgreSQL applications. `timestamp with time zone` (`timestamptz`) represents an absolute instant: PostgreSQL converts the input to UTC for storage and converts it back to the session's `TimeZone` when displaying it. `timestamp` (without time zone) is a wall-clock reading with no zone at all.

```sql
SET TimeZone = 'UTC';
SELECT '2026-03-29 09:00:00+02'::timestamptz;   -- 2026-03-29 07:00:00+00
SET TimeZone = 'Asia/Tokyo';
SELECT '2026-03-29 09:00:00+02'::timestamptz;   -- 2026-03-29 16:00:00+09 (same instant)
SELECT '2026-03-29 09:00:00+02'::timestamp;     -- 2026-03-29 09:00:00 (offset silently ignored)
```

The last line shows the danger: the `+02` offset is discarded without an error. Use `timestamptz` for events that happened at an instant (created, paid, booked). Use `date` for calendar dates such as a birthday. Plain `timestamp` is right only for genuine wall-clock values such as "the shop opens at 09:00 local time", usually stored together with a time-zone name.

## Keys: identity columns and UUIDs

For integer keys, prefer the SQL-standard identity syntax to the older `serial` pseudo-type:

```sql
CREATE TABLE orders (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  public_id   uuid NOT NULL DEFAULT gen_random_uuid() UNIQUE,
  placed_at   timestamptz NOT NULL DEFAULT now()
);
INSERT INTO orders DEFAULT VALUES RETURNING id, placed_at;
INSERT INTO orders (id) VALUES (999);  -- ERROR: cannot insert a non-DEFAULT value into column "id"
```

`GENERATED ALWAYS` rejects hand-written ids unless the statement says `OVERRIDING SYSTEM VALUE`, which protects you from scripts that collide with the sequence. Use `bigint`, not `integer`: running out of 2.1 billion ids on a busy table is a real outage. A UUID is useful when ids must be generated outside the database or exposed publicly without revealing how many rows exist.

:::note UUID functions by version
`gen_random_uuid()` (random, version 4) is built in on every supported release. `uuidv7()`, which produces time-ordered UUIDs that keep B-tree inserts close together, was added in PostgreSQL 18.
:::

## Enums, lookup tables and arrays

An `enum` type is compact and validated, but you can only add or rename values; you cannot remove a value without recreating the type. Use an enum for small sets that only grow, such as a status column. Use a **lookup table** with a foreign key when the values carry attributes (a display label, a sort order) or when non-developers need to change them. A `CHECK (status IN (...))` is a third, migration-friendly option.

```sql
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'cancelled');
ALTER TYPE booking_status ADD VALUE 'no_show';
SELECT enum_range(NULL::booking_status);
```

Arrays (`text[]`, `int[]`) are fine for small, ordered values that you always read together, such as a post's tags. Once you need to query "which rows contain X" across many rows, add a GIN index or, if the elements have their own attributes, move them into a child table.
