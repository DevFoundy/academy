A backup you have never restored is a hope, not a backup. This lesson covers PostgreSQL's two families of backup, how point-in-time recovery works, what replication does and does not protect against, and the privacy and secrets practices that decide how much damage a leaked copy of your data can do.

## Logical backups: pg_dump

`pg_dump` exports one database as SQL or as an archive that `pg_restore` can read. The documentation states that it produces consistent exports even while the database is in use, without blocking readers or writers.

```bash
# Custom-format archive (compressed, restorable selectively)
pg_dump "$DATABASE_URL" -Fc -f app_2026-12-16.dump

# Restore into a fresh, empty database
createdb app_restore_test
pg_restore -d app_restore_test --no-owner app_2026-12-16.dump

# Roles and tablespaces live outside any single database
pg_dumpall --globals-only -f globals.sql
```

The formats: plain SQL (`-Fp`, the default), custom (`-Fc`), directory (`-Fd`, which can dump in parallel with `-j`) and tar. Custom and directory are compressed by default and let `pg_restore` restore single tables or reorder steps. Because roles are cluster-wide, `pg_dump` does not include them; dump them separately with `pg_dumpall --globals-only`.

Logical dumps are portable across major versions and architectures, which makes them the standard tool for upgrades, copying a database to another machine, and per-tenant exports. Their limits: restoring a large database takes a long time (indexes are rebuilt), and a nightly dump can lose up to a day of changes.

## Physical backups and point-in-time recovery

A **physical backup** copies the cluster's data files. On its own it is a snapshot; combined with an archive of the WAL, it becomes **point-in-time recovery (PITR)**:

1. Configure WAL archiving: `wal_level = replica` (or higher), `archive_mode = on`, and an `archive_command` or `archive_library` that copies each completed WAL segment somewhere safe.
2. Take a **base backup** with `pg_basebackup`.
3. To recover, restore the base backup, point the server at the WAL archive, set a target such as `recovery_target_time = '2026-12-16 14:02:00+00'`, and start it. PostgreSQL replays WAL up to that moment.

```bash
# Not executed in this course's checks: needs a running server with archiving configured
pg_basebackup -D /backups/base_2026-12-16 -Ft -z -P
```

PITR answers the question every incident eventually asks: "can we get back to 14:02, one minute before someone ran `DELETE` without a WHERE clause?" A nightly `pg_dump` cannot. Note that `pg_dump` output cannot be combined with WAL archives; PITR needs a physical base backup.

## Replication is not a backup

**Streaming replication** sends WAL from a primary to one or more standbys that replay it continuously. Standbys give you fast failover and can serve read-only queries. **Logical replication** publishes changes for selected tables to subscribers, which suits migrations between major versions and feeding other systems.

Neither protects you from mistakes: a `DROP TABLE` replicates to every standby within seconds. Keep backups (ideally PITR) in addition to replicas, store them somewhere the database credentials cannot delete, encrypt them, and **test restores on a schedule** by restoring into a scratch database and running a few sanity queries.

## Privacy: collect less, keep it shorter, protect the rest

The safest personal data is data you never stored. Before adding a column, ask whether the feature needs it, at what precision (a birth year instead of a birth date?), and for how long.

- **Minimise**: store a postcode prefix rather than a full address if that is all a report needs.
- **Retain deliberately**: give every personal-data table a retention rule and enforce it with a scheduled job or partition drops.
- **Separate**: keep sensitive columns in their own table with tighter grants, so most roles never see them.
- **Remember the copies**: backups, replicas, logs and analytics exports contain the same personal data. A deleted row lives on in last week's dumps until they expire.

For column-level encryption, the `pgcrypto` extension offers functions such as `pgp_sym_encrypt` and `pgp_sym_decrypt`:

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
SELECT pgp_sym_decrypt(pgp_sym_encrypt('allergy: penicillin', 'dev-only-change-me'),
                       'dev-only-change-me') AS round_trip;
```

Read the trade-off carefully. pgcrypto runs **inside the server**, so the key travels to the database with every call and can appear in logs (for example `log_statement` or `pg_stat_statements` query text) or to anyone who can see running queries. The documentation itself warns that data and passwords move between client and pgcrypto in clear text unless the connection is protected. Encrypting in the application, with keys held in a secret manager, keeps the key away from the database entirely; the database then stores opaque bytes it cannot search. Choose based on who you are defending against.

## Secrets and transport

- Keep connection strings in environment variables or a secret manager, never in the repository, and give each service its own role and password so you can rotate one without touching the others.
- Prefer a `~/.pgpass` file or a secret store to the `PGPASSWORD` environment variable, which the documentation discourages because some systems let other users see process environments.
- Encrypt connections. libpq's default `sslmode` is `prefer`, which the documentation describes as kept only for backward compatibility and not recommended in secure deployments: it can silently fall back to an unencrypted connection and does not check the server's identity. Use `sslmode=verify-full` with the server's CA certificate so that the client both encrypts the connection and verifies it is talking to the right host. [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) explains why certificate verification is what stops a man-in-the-middle.

```text
postgresql://app_user:change-me@db.internal.example:5432/app?sslmode=verify-full&sslrootcert=/etc/ssl/app-ca.pem
```
