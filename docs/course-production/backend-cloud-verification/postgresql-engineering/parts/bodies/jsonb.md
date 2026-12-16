PostgreSQL can store JSON documents and query inside them with indexes. That makes it tempting to skip schema design altogether and put everything in one `data jsonb` column. This lesson shows what `jsonb` is genuinely good at, how to query and index it, and the signals that a value should have been a real column.

## json versus jsonb

PostgreSQL has two JSON types. `json` stores an exact copy of the input text, including whitespace and duplicate keys, and re-parses it on every access. `jsonb` stores a decomposed binary form: slightly slower to write, much faster to query, and indexable. The documentation recommends that most applications use `jsonb`. Note that `jsonb` does not preserve key order or duplicate keys (the last duplicate wins).

## The operators you need

```sql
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
```

The difference between `->` and `->>` causes many bugs. `->` returns `jsonb`, so `payload -> 'plan' = 'pro'` compares JSON with text and fails with an error, while `payload ->> 'plan' = 'pro'` compares text with text. Numbers need a cast: `(payload ->> 'amount')::numeric > 40`.

## Indexing jsonb with GIN

A B-tree index cannot help with "which documents contain this key-value pair". A **GIN** (generalised inverted) index can: it indexes every key and value inside each document.

```sql
CREATE INDEX events_payload_gin ON events USING gin (payload);
-- supports @>, ?, ?| and ?&

CREATE INDEX events_payload_path ON events USING gin (payload jsonb_path_ops);
-- smaller and faster for @> (and the jsonpath operators @? and @@), but not for ? key-exists
```

Pick the operator class from the queries you actually run. If every query is a containment check (`@>`), `jsonb_path_ops` is usually the better index. If you only ever filter on one field, an ordinary B-tree **expression index** is smaller still:

```sql
CREATE INDEX events_plan_idx ON events ((payload ->> 'plan'));
SELECT count(*) FROM events WHERE payload ->> 'plan' = 'pro';
```

The query must use the same expression as the index (`payload ->> 'plan'`) for the planner to consider it.

## Column or jsonb? A decision rule

`jsonb` is a strong fit for data whose shape you do not control or that varies per row: webhook payloads stored for auditing, third-party API responses, per-tenant custom fields, feature-flag settings. It is a poor fit for data that your application logic depends on. Move a key into a real column when any of these is true:

- You filter, join or sort on it in hot queries.
- It needs a constraint: NOT NULL, a foreign key, a uniqueness rule or a CHECK.
- It needs a precise type, such as `numeric` money or `timestamptz`, that JSON cannot express.
- Many rows repeat the same keys, so you pay the key-name storage in every row.

A hybrid is common and healthy: real columns for the identity, ownership and money fields, plus a `jsonb` column for genuinely flexible extras.

```sql
ALTER TABLE events
  ADD CONSTRAINT payload_is_object CHECK (jsonb_typeof(payload) = 'object');
```

That CHECK costs nothing and stops arrays or bare strings from slipping into a column whose consumers expect an object.

## A misconception

"`jsonb` is schemaless, so migrations are free." The schema still exists; it has moved into every piece of code that reads the documents. Renaming a key means updating every row *and* every reader, without the database's help. With a real column, `ALTER TABLE ... RENAME COLUMN` is instant and the database tells you which views depend on it.

:::note Portability
`jsonb`, its operators and GIN indexes are PostgreSQL features. SQLite has JSON functions with different names and no GIN indexes, so this lesson's exercise is a classification task rather than runnable SQL.
:::
