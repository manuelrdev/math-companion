-- Local student data. Curriculum content ships in the app bundle and is
-- referenced here by its stable string ids. Times are Unix milliseconds, UTC.

CREATE TABLE settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL CHECK (json_valid(value))
) STRICT;

CREATE TABLE lesson_progress (
  lesson_id     TEXT PRIMARY KEY,
  unit_id       TEXT NOT NULL,
  stage         INTEGER NOT NULL DEFAULT 1 CHECK (stage BETWEEN 1 AND 4),
  started_at    INTEGER NOT NULL,
  completed_at  INTEGER,
  last_opened_at INTEGER NOT NULL
) STRICT;
CREATE INDEX lesson_progress_unit ON lesson_progress (unit_id);

CREATE TABLE exam_attempts (
  id            INTEGER PRIMARY KEY,
  unit_id       TEXT NOT NULL,
  seed          INTEGER NOT NULL,
  time_limit_ms INTEGER CHECK (time_limit_ms > 0),       -- NULL = untimed
  notes_locked  INTEGER NOT NULL DEFAULT 1 CHECK (notes_locked IN (0, 1)),
  started_at    INTEGER NOT NULL,
  submitted_at  INTEGER,
  score         REAL CHECK (score BETWEEN 0 AND 1),
  diagnosis     TEXT CHECK (diagnosis IS NULL OR json_valid(diagnosis)),
  CHECK ((submitted_at IS NULL) = (score IS NULL))
) STRICT;
CREATE INDEX exam_attempts_unit ON exam_attempts (unit_id, started_at);

-- One row per graded submission, whatever screen it came from.
CREATE TABLE attempts (
  id              INTEGER PRIMARY KEY,
  exercise_id     TEXT NOT NULL,
  lesson_id       TEXT NOT NULL,
  generator_seed  INTEGER,                               -- NULL = curated problem
  context         TEXT NOT NULL CHECK (context IN ('lesson', 'exam', 'review')),
  exam_attempt_id INTEGER REFERENCES exam_attempts (id) ON DELETE CASCADE,
  answer          TEXT NOT NULL,
  correct         INTEGER NOT NULL CHECK (correct IN (0, 1)),
  hints_used      INTEGER NOT NULL DEFAULT 0 CHECK (hints_used BETWEEN 0 AND 3),
  duration_ms     INTEGER NOT NULL CHECK (duration_ms >= 0),
  created_at      INTEGER NOT NULL,
  CHECK ((context = 'exam') = (exam_attempt_id IS NOT NULL))
) STRICT;
CREATE INDEX attempts_exercise ON attempts (exercise_id, created_at);
CREATE INDEX attempts_lesson ON attempts (lesson_id, created_at);
CREATE INDEX attempts_exam ON attempts (exam_attempt_id) WHERE exam_attempt_id IS NOT NULL;

-- Mastery is kept per skill; lesson and unit rings are computed from it.
CREATE TABLE skill_mastery (
  skill_id    TEXT PRIMARY KEY,
  lesson_id   TEXT NOT NULL,
  mastery     REAL NOT NULL DEFAULT 0 CHECK (mastery BETWEEN 0 AND 1),
  evidence    INTEGER NOT NULL DEFAULT 0 CHECK (evidence >= 0),
  updated_at  INTEGER NOT NULL
) STRICT;

-- Spiral review: one card per skill, created when its lesson is completed.
CREATE TABLE review_cards (
  skill_id       TEXT PRIMARY KEY REFERENCES skill_mastery (skill_id) ON DELETE CASCADE,
  due_at         INTEGER NOT NULL,
  interval_days  REAL NOT NULL CHECK (interval_days > 0),
  ease           REAL NOT NULL DEFAULT 2.5 CHECK (ease >= 1.3),
  repetitions    INTEGER NOT NULL DEFAULT 0 CHECK (repetitions >= 0),
  lapses         INTEGER NOT NULL DEFAULT 0 CHECK (lapses >= 0),
  last_review_at INTEGER
) STRICT;
CREATE INDEX review_cards_due ON review_cards (due_at);

CREATE TABLE notes (
  id            INTEGER PRIMARY KEY,
  lesson_id     TEXT NOT NULL,
  body          TEXT NOT NULL,
  -- Optional anchor: a scene time or a lecture timestamp.
  anchor_kind   TEXT CHECK (anchor_kind IN ('scene', 'video')),
  anchor_id     TEXT,
  anchor_seconds REAL CHECK (anchor_seconds >= 0),
  created_at    INTEGER NOT NULL,
  updated_at    INTEGER NOT NULL,
  CHECK ((anchor_kind IS NULL) = (anchor_id IS NULL)),
  CHECK ((anchor_kind IS NULL) = (anchor_seconds IS NULL))
) STRICT;
CREATE INDEX notes_lesson ON notes (lesson_id, updated_at);

CREATE TABLE study_sessions (
  id         INTEGER PRIMARY KEY,
  kind       TEXT NOT NULL CHECK (kind IN ('lesson', 'exam', 'review')),
  started_at INTEGER NOT NULL,
  ended_at   INTEGER,
  CHECK (ended_at IS NULL OR ended_at >= started_at)
) STRICT;

PRAGMA user_version = 1;
