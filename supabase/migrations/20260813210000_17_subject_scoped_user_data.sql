/*
# Per-subject user learning data (mistakes, attempts, review, sessions)

Adds subject_id for fast filtering by matière without joining exercises/concepts.
Backfills from existing relations.
*/

ALTER TABLE mistakes ADD COLUMN IF NOT EXISTS subject_id uuid REFERENCES subjects(id) ON DELETE SET NULL;
ALTER TABLE exercise_attempts ADD COLUMN IF NOT EXISTS subject_id uuid REFERENCES subjects(id) ON DELETE SET NULL;
ALTER TABLE review_items ADD COLUMN IF NOT EXISTS subject_id uuid REFERENCES subjects(id) ON DELETE SET NULL;
ALTER TABLE practice_sessions ADD COLUMN IF NOT EXISTS subject_id uuid REFERENCES subjects(id) ON DELETE SET NULL;

UPDATE mistakes m
SET subject_id = e.subject_id
FROM exercises e
WHERE e.id = m.exercise_id AND m.subject_id IS NULL;

UPDATE exercise_attempts ea
SET subject_id = e.subject_id
FROM exercises e
WHERE e.id = ea.exercise_id AND ea.subject_id IS NULL;

UPDATE review_items ri
SET subject_id = ch.subject_id
FROM concepts c
JOIN topics t ON t.id = c.topic_id
JOIN chapters ch ON ch.id = t.chapter_id
WHERE c.id = ri.concept_id AND ri.subject_id IS NULL;

CREATE INDEX IF NOT EXISTS idx_mistakes_user_subject ON mistakes(user_id, subject_id);
CREATE INDEX IF NOT EXISTS idx_exercise_attempts_user_subject ON exercise_attempts(user_id, subject_id);
CREATE INDEX IF NOT EXISTS idx_review_items_user_subject ON review_items(user_id, subject_id);
CREATE INDEX IF NOT EXISTS idx_practice_sessions_user_subject ON practice_sessions(user_id, subject_id);

COMMENT ON COLUMN mistakes.subject_id IS 'Denormalized matière for filtering Mes erreurs by subject';
COMMENT ON COLUMN exercise_attempts.subject_id IS 'Denormalized matière for progress and diagnostics';
