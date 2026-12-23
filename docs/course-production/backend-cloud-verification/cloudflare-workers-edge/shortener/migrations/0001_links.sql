CREATE TABLE links (
  slug TEXT PRIMARY KEY CHECK (length(slug) BETWEEN 3 AND 32),
  target TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER,
  clicks INTEGER NOT NULL DEFAULT 0
);
