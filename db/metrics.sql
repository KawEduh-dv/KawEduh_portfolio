CREATE TABLE IF NOT EXISTS metrics (
 day TEXT NOT NULL,
 kind TEXT NOT NULL CHECK (kind IN ('visit','page','file')),
 item TEXT NOT NULL,
 count INTEGER NOT NULL DEFAULT 1,
 PRIMARY KEY (day, kind, item)
);
CREATE INDEX IF NOT EXISTS metrics_kind_day ON metrics (kind, day);
