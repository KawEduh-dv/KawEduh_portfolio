CREATE TABLE IF NOT EXISTS skin_ratings (
  pack TEXT NOT NULL,
  target TEXT NOT NULL,
  visitor TEXT NOT NULL,
  score INTEGER NOT NULL CHECK (score BETWEEN 1 AND 5),
  PRIMARY KEY (pack, target, visitor)
) WITHOUT ROWID;
