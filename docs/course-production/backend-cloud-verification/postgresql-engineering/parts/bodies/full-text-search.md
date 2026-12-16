`WHERE description LIKE '%running%'` looks like search, but it is not. It misses "runs" and "ran", it matches "overrunning", it cannot rank results by relevance, and a leading `%` stops a B-tree index from being used, so every search scans the whole table. PostgreSQL has built-in **full-text search** that solves all four problems. It is often enough to postpone adding a separate search engine for a long time.

## Documents become tsvectors

Full-text search works on processed text. `to_tsvector` parses a document into words, drops common **stop words** such as "the" and "were", and reduces each word to a **lexeme**, a normalised stem, using a language configuration:

```sql
SELECT to_tsvector('english', 'The runners were running quickly to the clinics');
-- 'clinic':8 'quick':5 'run':4 'runner':2
```

The numbers are word positions, which ranking and phrase search use. Note that "runners" and "running" become different lexemes (`runner` and `run`): stemming is linguistic, not magic.

## Queries become tsqueries

The search side is a `tsquery`, matched with the `@@` operator. There are several ways to build one:

```sql
SELECT to_tsvector('english', 'Physiotherapy for running injuries') @@ to_tsquery('english', 'run & injury');           -- true
SELECT websearch_to_tsquery('english', 'running injuries -knee');                    -- 'run' & 'injuri' & !'knee'
SELECT websearch_to_tsquery('english', '"sports massage" or physio');                -- 'sport' <-> 'massag' | 'physio'
```

`to_tsquery` expects operator syntax (`&`, `|`, `!`, `<->`) and raises an error on malformed input, so never pass raw user input to it. `websearch_to_tsquery` accepts the kind of text people type into a search box, with quotes for phrases, `or`, and `-` for exclusion, and it never raises a syntax error. Use it for user-facing search. `plainto_tsquery` simply ANDs all the words.

## A searchable table

In production, store the tsvector in a generated column and index it with GIN, so it is computed once on write rather than on every query:

```sql
CREATE TABLE services (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title       text NOT NULL,
  description text NOT NULL,
  search      tsvector GENERATED ALWAYS AS (
                setweight(to_tsvector('english', title), 'A') ||
                setweight(to_tsvector('english', description), 'B')
              ) STORED
);
CREATE INDEX services_search_idx ON services USING gin (search);

INSERT INTO services (title, description) VALUES
 ('Sports massage', 'Deep tissue massage for runners and cyclists recovering from training'),
 ('Running injury assessment', 'Physiotherapy assessment of knee and ankle injuries from running'),
 ('Back pain clinic', 'Treatment for lower back pain, including desk workers'),
 ('Post-surgery rehab', 'Guided recovery after knee surgery, with progress reviews');

SELECT title,
       round(ts_rank(search, q)::numeric, 3) AS rank
FROM services, websearch_to_tsquery('english', 'running knee') AS q
WHERE search @@ q
ORDER BY rank DESC;
```

Only "Running injury assessment" contains both lexemes, so it is the single match. `setweight` labels title words with weight A and description words with B, and `ts_rank` scores A matches higher, so a hit in the title outranks a hit buried in the description. The language configuration must be the same on both sides: a document indexed with `'english'` and a query parsed with `'simple'` produce different lexemes and miss each other.

:::note Expression index alternative
Instead of a generated column you can index the expression directly: `CREATE INDEX ... USING gin (to_tsvector('english', description))`. The query must then repeat exactly the same expression, and the documentation notes that only the two-argument form of `to_tsvector`, with an explicit configuration, can be used in an index expression.
:::

## Highlighting results

`ts_headline` returns a snippet with the matched words marked, which is useful for search result pages:

```sql
SELECT ts_headline('english', description, websearch_to_tsquery('english', 'knee'),
                   'StartSel=<b>, StopSel=</b>, MaxWords=12, MinWords=4') AS snippet
FROM services WHERE search @@ websearch_to_tsquery('english', 'knee');
```

Treat the output as HTML only after escaping the original text: the function inserts your markers into the raw description, so a description containing markup would be passed through.

## When full-text search is not enough

PostgreSQL's built-in search handles stemming, ranking, phrases and weights well. It does not offer typo tolerance out of the box (the `pg_trgm` extension adds similarity matching), and very large corpora with complex relevance tuning, facets or many languages per document may justify a dedicated search service. Start with the database you already run, measure, and move only when a concrete requirement demands it.

:::note Portability
`tsvector`, `tsquery`, `@@` and GIN indexes are PostgreSQL features. SQLite's FTS5 extension works differently, so this lesson's exercise asks you to predict PostgreSQL's output instead of running SQL.
:::
