import { B } from "./lib.mjs";

const retrySolution = `const RETRYABLE = new Set(["40001", "40P01"]);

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
}`;

export default {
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
      body: B("mvcc-isolation"),
      keyTerms: [
        { term: "MVCC", definition: "Multi-version concurrency control: writers create new row versions and each transaction reads from a snapshot." },
        { term: "Write skew", definition: "An anomaly where two transactions read overlapping data, update different rows, and together break a rule neither broke alone." },
        { term: "Serialization failure", definition: "SQLSTATE 40001: the database aborted a transaction to preserve isolation; retry the whole transaction." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Write a transaction retry wrapper",
        prompt: "Database drivers report errors with a SQLSTATE `code`. This exercise runs plain synchronous JavaScript: `attempt(n)` stands in for running one whole transaction (attempt number `n`, starting at 1). It either returns a result or throws an object such as `{ code: \"40001\" }`.\n\nWrite `runWithRetry(attempt, maxAttempts)` that:\n\n- returns `{ result, attempts }` as soon as an attempt succeeds;\n- retries only on `40001` (serialization_failure) and `40P01` (deadlock_detected);\n- rethrows any other error immediately, without retrying;\n- after `maxAttempts` retryable failures, rethrows the last error.\n\nA real wrapper would also wait with jittered backoff between attempts; that is left out because the exercise runs without timers.",
        starter: "function runWithRetry(attempt, maxAttempts) {\n  // Runs the transaction once and gives up on any error.\n  return { result: attempt(1), attempts: 1 };\n}",
        solution: retrySolution,
        tests: [
          { name: "returns the first successful result", check: "(() => { const r = runWithRetry(() => 'ok', 3); return r.result === 'ok' && r.attempts === 1; })()" },
          { name: "retries serialization failures", check: "(() => { let n = 0; const r = runWithRetry(() => { n++; if (n < 3) throw { code: '40001' }; return 'done'; }, 5); return r.result === 'done' && r.attempts === 3; })()" },
          { name: "retries deadlocks", check: "(() => { let n = 0; const r = runWithRetry(() => { n++; if (n === 1) throw { code: '40P01' }; return n; }, 3); return r.result === 2 && r.attempts === 2; })()" },
          { name: "does not retry a unique violation", check: "(() => { let n = 0; try { runWithRetry(() => { n++; throw { code: '23505' }; }, 5); return false; } catch (e) { return e.code === '23505' && n === 1; } })()" },
          { name: "gives up after maxAttempts", check: "(() => { let n = 0; try { runWithRetry(() => { n++; throw { code: '40001' }; }, 4); return false; } catch (e) { return e.code === '40001' && n === 4; } })()" },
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
        { title: "Transaction isolation", url: "https://www.postgresql.org/docs/current/transaction-iso.html", note: "Levels, anomalies and retry advice" },
        { title: "MVCC introduction", url: "https://www.postgresql.org/docs/current/mvcc-intro.html", note: "How snapshots work" },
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
      body: B("row-locks-queues"),
      keyTerms: [
        { term: "Row lock", definition: "A lock on individual rows taken by UPDATE, DELETE or SELECT ... FOR UPDATE/SHARE variants." },
        { term: "SKIP LOCKED", definition: "A locking option that skips rows already locked by other transactions instead of waiting." },
        { term: "Deadlock", definition: "Two or more transactions each waiting for a lock another holds; PostgreSQL aborts one with SQLSTATE 40P01." },
      ],
      exercise: {
        type: "order",
        title: "Claim and finish a job safely",
        prompt: "Order the steps a queue worker should follow so that two workers never process the same job and a crash never loses one.",
        items: [
          "BEGIN a short transaction",
          "SELECT the oldest ready job ... FOR UPDATE SKIP LOCKED LIMIT 1",
          "UPDATE that job to status 'running' with attempts + 1, then COMMIT",
          "Do the slow work (send the email) outside any open transaction",
          "UPDATE the job to 'done', or back to 'queued' with a later run_after on failure",
        ],
        explain: "Claim atomically with SKIP LOCKED and commit quickly, so no locks are held during slow work. A reaper re-queues jobs stuck in 'running' if a worker crashes.",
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
        "FOR UPDATE SKIP LOCKED turns a table into a multi-worker queue.",
        "Prevent deadlocks with a consistent lock order and short transactions.",
      ],
      resources: [
        { title: "Explicit locking", url: "https://www.postgresql.org/docs/current/explicit-locking.html", note: "Row-lock modes, deadlocks and advisory locks" },
        { title: "SELECT: the locking clause", url: "https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE", note: "NOWAIT and SKIP LOCKED" },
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
      body: B("roles-rls"),
      keyTerms: [
        { term: "Role", definition: "A PostgreSQL identity that can own objects and receive privileges; with LOGIN it can connect." },
        { term: "Row-level security (RLS)", definition: "Per-table policies that PostgreSQL adds to every query to restrict which rows a role can see or write." },
        { term: "Default privileges", definition: "Privileges automatically granted on objects a role creates in the future, set with ALTER DEFAULT PRIVILEGES." },
      ],
      exercise: {
        type: "predict",
        title: "Predict what the application sees",
        language: "sql",
        code: "-- RLS is enabled and forced on app.appointments with:\n--   USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint)\n-- The table holds 2 rows for tenant 7 and 1 row for tenant 8.\nSET ROLE app_user;\nBEGIN;\nSELECT set_config('app.tenant_id', '8', true);\nCOMMIT;\nSELECT count(*) FROM app.appointments;",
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
          code: "CREATE POLICY tenant_isolation ON app.appointments\n  USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint)\n  WITH CHECK (tenant_id = nullif(current_setting('app.tenant_id', true), '')::bigint);\n-- API handler, per request:\nBEGIN;\nSELECT set_config('app.tenant_id', $request_query_param_tenant, true);",
          answerLine: 6,
          fix: "SELECT set_config('app.tenant_id', $authenticated_session_tenant_id, true);",
          explain: "RLS trusts the setting. Taking it from a query parameter lets any user choose any tenant. Derive it from the authenticated session on the server.",
        },
      ],
      takeaways: [
        "Separate owner, application and human roles; the application gets DML only.",
        "Use ALTER DEFAULT PRIVILEGES so future tables get the right grants.",
        "PostgreSQL 15 removed public CREATE on the public schema for new databases; revoke it on upgraded ones.",
        "Policies using nullif(current_setting(..., true), '') with set_config(..., true) fail closed and work behind transaction pooling.",
      ],
      resources: [
        { title: "Row security policies", url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html", note: "USING, WITH CHECK, FORCE and bypass rules" },
        { title: "Privileges", url: "https://www.postgresql.org/docs/current/ddl-priv.html", note: "GRANT, REVOKE and object ownership" },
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
      body: B("backups-privacy"),
      keyTerms: [
        { term: "Point-in-time recovery (PITR)", definition: "Restoring a physical base backup and replaying archived WAL up to a chosen moment." },
        { term: "Logical backup", definition: "An export of database objects and data as SQL or an archive, produced by pg_dump." },
        { term: "sslmode=verify-full", definition: "A libpq setting that requires TLS and verifies both the server certificate and the host name." },
      ],
      exercise: {
        type: "classify",
        title: "Which backup answers the need?",
        prompt: "Classify each recovery or data-movement need by the tool that fits it best.",
        categories: ["pg_dump / pg_restore", "Base backup + WAL archive (PITR)", "Streaming replica"],
        items: [
          { text: "Undo an accidental DELETE run at 14:03 by recovering to 14:02", category: "Base backup + WAL archive (PITR)" },
          { text: "Copy one tenant's tables to a developer's laptop running a newer major version", category: "pg_dump / pg_restore" },
          { text: "Fail over within a minute if the primary server's disk dies", category: "Streaming replica" },
          { text: "Keep a portable weekly archive of a small database for compliance", category: "pg_dump / pg_restore" },
          { text: "Recover a 2 TB cluster to the state just before a bad deploy last night", category: "Base backup + WAL archive (PITR)" },
          { text: "Offload read-only reporting queries from the primary", category: "Streaming replica" },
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
        "PITR needs a base backup plus archived WAL and recovers to any moment.",
        "Replicas give availability, not protection from mistakes; test restores on a schedule.",
        "Minimise and expire personal data; use sslmode=verify-full and keep secrets out of code.",
      ],
      resources: [
        { title: "Backup and restore", url: "https://www.postgresql.org/docs/current/backup.html", note: "SQL dumps, file-system backups and PITR" },
        { title: "SSL support in libpq", url: "https://www.postgresql.org/docs/current/libpq-ssl.html", note: "What each sslmode protects against" },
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
          "A duplicate key will fail again; handle it as a business outcome.",
          "An overlapping booking will overlap again; report a conflict.",
        ],
        explain: "Retry concurrency failures, not constraint violations, which are deterministic.",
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
        code: "CREATE ROLE app_user LOGIN;\nGRANT USAGE ON SCHEMA app TO app_user;\nGRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA app TO app_user;\nALTER ROLE app_user BYPASSRLS;\nALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_user;",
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
          "Configure recovery from the WAL archive with recovery_target_time = 14:02",
          "Start the server and let it replay WAL up to the target",
          "Verify the appointments data, then repoint the application or copy rows back",
        ],
        explain: "PITR restores a base backup and replays archived WAL to a chosen moment; verify before switching traffic.",
      },
      {
        type: "single",
        prompt: "Why might application-side encryption be preferable to pgcrypto for a column of medical notes?",
        options: [
          "pgcrypto is unable to encrypt text values longer than 255 characters",
          "With pgcrypto the key reaches the server and can surface in logs or query stats",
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
        prompt: "To export roles, which `pg_dump` does not include, run `pg_dumpall --____`.",
        accept: ["globals-only"],
        explain: "Roles and tablespaces are cluster-wide objects; pg_dumpall --globals-only exports them.",
      },
    ],
  },
};
