/*
# Phase D — BAC exam archive architecture

Extends exam_sets / exam_questions for authentic BAC metadata,
individual exercise extraction, and concept/chapter linking.
*/

-- ─── exam_sets: BAC archive metadata ────────────────────────────
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS slug text;
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS session text;
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS source_url text;
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS original_document text;
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS document_page_range text;
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS verification_state text NOT NULL DEFAULT 'unknown';
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS author text;
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS chapter_slugs text[] NOT NULL DEFAULT '{}';
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS concept_slugs text[] NOT NULL DEFAULT '{}';
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS tags text[] NOT NULL DEFAULT '{}';
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS sort_order int NOT NULL DEFAULT 0;

CREATE UNIQUE INDEX IF NOT EXISTS idx_exam_sets_subject_slug
  ON exam_sets(subject_id, slug) WHERE slug IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_exam_sets_year ON exam_sets(year);
CREATE INDEX IF NOT EXISTS idx_exam_sets_content_status ON exam_sets(content_status);

-- ─── exam_questions: extracted exercise metadata ────────────────
ALTER TABLE exam_questions ADD COLUMN IF NOT EXISTS slug text;
ALTER TABLE exam_questions ADD COLUMN IF NOT EXISTS label text;
ALTER TABLE exam_questions ADD COLUMN IF NOT EXISTS chapter_slugs text[] NOT NULL DEFAULT '{}';
ALTER TABLE exam_questions ADD COLUMN IF NOT EXISTS concept_slugs text[] NOT NULL DEFAULT '{}';
ALTER TABLE exam_questions ADD COLUMN IF NOT EXISTS explanation_text text;
ALTER TABLE exam_questions ADD COLUMN IF NOT EXISTS source_page text;
ALTER TABLE exam_questions ADD COLUMN IF NOT EXISTS content_status text NOT NULL DEFAULT 'approved'
  CHECK (content_status IN ('unreviewed', 'reviewed', 'approved', 'rejected', 'archived'));

CREATE INDEX IF NOT EXISTS idx_exam_questions_exercise ON exam_questions(exercise_id);
CREATE INDEX IF NOT EXISTS idx_exam_questions_concept_slugs ON exam_questions USING gin(concept_slugs);

-- Junction: exam question ↔ concept (for precise queries)
CREATE TABLE IF NOT EXISTS exam_question_concepts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES exam_questions(id) ON DELETE CASCADE,
  concept_id uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (question_id, concept_id)
);

CREATE INDEX IF NOT EXISTS idx_exam_q_concepts_concept ON exam_question_concepts(concept_id);

ALTER TABLE exam_question_concepts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_exam_question_concepts" ON exam_question_concepts;
CREATE POLICY "content_select_exam_question_concepts" ON exam_question_concepts FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_exam_question_concepts" ON exam_question_concepts;
CREATE POLICY "content_write_exam_question_concepts" ON exam_question_concepts FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- ─── exam_attempts: pressure variants ───────────────────────────
ALTER TABLE exam_attempts ADD COLUMN IF NOT EXISTS variant text NOT NULL DEFAULT 'normal'
  CHECK (variant IN ('normal', 'timed', 'no_feedback', 'weakness', 'random'));
ALTER TABLE exam_attempts ADD COLUMN IF NOT EXISTS config jsonb NOT NULL DEFAULT '{}'::jsonb;

-- Track which standalone exercise a practice session targets (BAC individual study)
ALTER TABLE practice_sessions ADD COLUMN IF NOT EXISTS exam_question_id uuid
  REFERENCES exam_questions(id) ON DELETE SET NULL;
ALTER TABLE practice_sessions ADD COLUMN IF NOT EXISTS exam_id uuid
  REFERENCES exam_sets(id) ON DELETE SET NULL;
