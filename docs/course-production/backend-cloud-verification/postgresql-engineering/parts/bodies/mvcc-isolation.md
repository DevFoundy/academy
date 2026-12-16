[Databases and SQL](#/course/databases-sql) taught transactions as "all or nothing". That is atomicity. The harder question is **isolation**: what one transaction sees while others are changing the same data at the same time. PostgreSQL's answer is MVCC plus a choice of isolation levels, and choosing correctly is the difference between correct balances and an occasional, unreproducible money bug.

:::note About the examples in this lesson
Isolation effects need two sessions running at once. The verification build used for this course (PGlite) has a single connection, so the two-session timelines below are illustrative and were not executed. Reproduce them yourself with two `psql` windows on a local server.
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

```sql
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
```

Each transaction computed the new value from a stale read. Three fixes, from simplest:

1. **Let the database do the arithmetic**: `UPDATE accounts SET balance = balance + 50 WHERE id = 1`. Under Read Committed, a waiting UPDATE re-reads the latest committed row version before applying its change, so both increments survive.
2. **Lock the row while reading**: `SELECT ... FOR UPDATE` (next lesson).
3. **Use Repeatable Read or Serializable**: session B's UPDATE fails with a serialization error instead of overwriting, and the application retries.

## Anomaly 2: write skew

Write skew is subtler. A clinic rule says at least one doctor must be on call. Two doctors are on call; each, at the same moment, asks to go off call:

```sql
-- Not executed: two concurrent sessions at REPEATABLE READ (illustrative)
-- Each session runs:
SELECT count(*) FROM on_call WHERE shift_id = 9 AND active;     -- both see 2
UPDATE on_call SET active = false WHERE shift_id = 9 AND doctor_id = $me;
COMMIT;                                                          -- both commit: nobody on call
```

The two transactions update *different* rows, so no row conflict occurs, and both snapshots said "2 on call". Repeatable Read allows this. **Serializable** detects that the two transactions read data the other wrote, which no serial order could produce, and aborts one with SQLSTATE `40001`. PostgreSQL implements this with Serializable Snapshot Isolation, which adds tracking overhead but no extra blocking of readers.

## Retrying is part of the contract

At Repeatable Read and Serializable, serialization failures are not bugs; they are how the database protects correctness. The documentation's advice is to abort and **retry the whole transaction from the beginning**, including the reads, because the decision logic must see fresh data. Retry only on SQLSTATE `40001` (serialization_failure) and `40P01` (deadlock_detected), with a small limit and some jitter. Never retry a transaction that already had external side effects, such as sending an email, unless those effects are idempotent.

```sql
SET default_transaction_isolation = 'serializable';   -- per session or per role
BEGIN ISOLATION LEVEL REPEATABLE READ;                 -- or per transaction
SHOW transaction_isolation;                            -- repeatable read
COMMIT;
```

## Choosing a level

Keep Read Committed as the default and write statements that are safe under it: in-database arithmetic, constraints, `ON CONFLICT`, and explicit row locks where needed. Use Serializable for transactions that enforce rules across multiple rows, as in the on-call example, when a constraint cannot express the rule. If you do, every such transaction must run through a retry wrapper; this lesson's exercise builds one.
