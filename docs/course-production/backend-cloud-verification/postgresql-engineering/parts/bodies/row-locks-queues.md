MVCC lets readers and writers ignore each other, but sometimes you need the opposite: "nobody else may change this row until I decide". PostgreSQL provides explicit row locks for that, plus two options, `NOWAIT` and `SKIP LOCKED`, that turn the database into a dependable job queue. This lesson also covers deadlocks: why they happen and how to design them away.

:::note Single-session verification
The single-session statements below were run on PGlite. Waiting, blocking and deadlocks need two concurrent sessions, so those timelines are illustrative; try them with two `psql` windows.
:::

## SELECT ... FOR UPDATE

`FOR UPDATE` locks the selected rows as if they were about to be updated. Other transactions that try to update, delete or lock those rows wait until you commit or roll back. Plain SELECTs are not blocked: they keep reading the last committed version.

```sql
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
```

A concurrent transaction running the same `SELECT ... FOR UPDATE` on seat 3 waits; when it continues, it sees the seat is held and can report "already taken". This is the read-modify-write fix from the previous lesson.

There are four row-lock strengths. `FOR UPDATE` is the strongest. `FOR NO KEY UPDATE` (taken automatically by UPDATEs that do not change key columns) still lets other transactions insert rows that reference this one through a foreign key. `FOR SHARE` and `FOR KEY SHARE` let several transactions hold the lock together, to stop a row changing while you rely on it. Use the weakest lock that protects your invariant; `FOR UPDATE` blocks foreign-key checks from other transactions that `FOR NO KEY UPDATE` would allow.

## NOWAIT and lock_timeout

Waiting is not always acceptable. `NOWAIT` makes the lock attempt fail immediately with SQLSTATE `55P03` (lock_not_available) if any selected row is already locked, so an API can answer "this item is being edited" at once:

```sql
BEGIN;
SELECT id FROM seats WHERE id = 4 FOR UPDATE NOWAIT;
COMMIT;
```

`SET lock_timeout = '2s'` is the gentler version: wait at most two seconds, then fail with the same error code.

## SKIP LOCKED: a job queue in a table

Many systems need a work queue: emails to send, images to resize. With several workers, a naive `SELECT ... LIMIT 1 FOR UPDATE` makes every worker queue up behind the same first row. `SKIP LOCKED` tells each worker to skip rows another transaction has locked and take the next free one:

```sql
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
```

Two workers running this at the same moment receive *different* jobs, and neither waits for the other. The documentation notes that `SKIP LOCKED` gives an inconsistent view of the data on purpose, which is why it suits queues and not general queries such as reports. A worker that crashes mid-job leaves its row in `running`; pair the queue with a reaper that re-queues jobs stuck in `running` longer than a timeout.

## Deadlocks

A **deadlock** happens when two transactions each hold a lock the other needs:

```sql
-- Not executed: two concurrent sessions (illustrative)
-- Session A                                   -- Session B
BEGIN;                                         BEGIN;
UPDATE seats SET held_by = 'a' WHERE id = 1;   UPDATE seats SET held_by = 'b' WHERE id = 2;
UPDATE seats SET held_by = 'a' WHERE id = 2;   -- waits for B
                                               UPDATE seats SET held_by = 'b' WHERE id = 1;  -- waits for A: deadlock
-- After deadlock_timeout (default 1s), PostgreSQL aborts one transaction:
-- ERROR: deadlock detected (SQLSTATE 40P01)
```

PostgreSQL detects the cycle and aborts one transaction so the other can finish. The victim should retry, but the better fix is prevention: **acquire locks in a consistent order**. If every transaction that touches several seats locks them in ascending id order, for example with `SELECT ... WHERE id = ANY($1) ORDER BY id FOR UPDATE`, a cycle cannot form. Keep transactions short, and never wait for user input or a slow HTTP call while holding row locks.

## Advisory locks

Sometimes the thing to protect is not a row: "only one instance may run the nightly billing job". **Advisory locks** are application-defined locks on a number:

```sql
SELECT pg_try_advisory_lock(424242) AS got_lock;   -- true: we are the only runner
SELECT pg_advisory_unlock(424242);
```

Use `pg_advisory_xact_lock` when you run behind a transaction-mode pooler, because a session-level advisory lock could be held by a pooled connection your next transaction never uses.
