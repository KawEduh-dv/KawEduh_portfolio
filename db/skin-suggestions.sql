CREATE TABLE IF NOT EXISTS skin_suggestions (
 id INTEGER PRIMARY KEY,
 pack TEXT NOT NULL,
 anime TEXT NOT NULL,
 character TEXT NOT NULL,
 notes TEXT NOT NULL,
 fingerprint TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE (pack, fingerprint)
);
