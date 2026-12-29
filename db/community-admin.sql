CREATE TABLE IF NOT EXISTS addon_admin_sessions (
  token_hash TEXT PRIMARY KEY,
  expires INTEGER NOT NULL
) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS addon_admin_throttle (
  bucket INTEGER NOT NULL,
  network TEXT NOT NULL,
  attempts INTEGER NOT NULL,
  PRIMARY KEY (bucket, network)
) WITHOUT ROWID;
