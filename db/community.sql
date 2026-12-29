CREATE TABLE IF NOT EXISTS addon_ratings (
  addon TEXT NOT NULL,
  visitor TEXT NOT NULL,
  score INTEGER NOT NULL CHECK (score BETWEEN 1 AND 5),
  PRIMARY KEY (addon, visitor)
) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS addon_comments (
  id INTEGER PRIMARY KEY,
  addon TEXT NOT NULL,
  visitor TEXT NOT NULL,
  display_name TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  UNIQUE (addon, visitor, body)
);
CREATE INDEX IF NOT EXISTS addon_comments_public ON addon_comments (addon, status, id DESC);

CREATE TABLE IF NOT EXISTS addon_feedback_limits (
  bucket TEXT NOT NULL,
  network TEXT NOT NULL,
  attempts INTEGER NOT NULL,
  PRIMARY KEY (bucket, network)
) WITHOUT ROWID;
