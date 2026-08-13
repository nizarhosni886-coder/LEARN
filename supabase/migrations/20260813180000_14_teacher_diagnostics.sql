/*
# Phase F — Teacher diagnostics
Student self-confidence on attempts (separate from spaced-review confidence).
*/

ALTER TABLE exercise_attempts
  ADD COLUMN IF NOT EXISTS student_confidence smallint
    CHECK (student_confidence IS NULL OR (student_confidence >= 1 AND student_confidence <= 5));

CREATE INDEX IF NOT EXISTS idx_exercise_attempts_confidence
  ON exercise_attempts(user_id, student_confidence)
  WHERE student_confidence IS NOT NULL;
