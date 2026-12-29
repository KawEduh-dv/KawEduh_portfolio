CREATE TABLE IF NOT EXISTS skin_suggestion_progress (
 suggestion_id INTEGER PRIMARY KEY REFERENCES skin_suggestions(id) ON DELETE CASCADE,
 status TEXT NOT NULL CHECK (status IN ('seen','accepted','ready')),
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
