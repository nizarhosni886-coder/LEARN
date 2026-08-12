/*
# BAC exam system

## Purpose
Creates the exam structure: exam_sets -> exam_sections -> exam_questions
-> exam_subquestions, plus exam_attempts and exam_answers for per-student
attempt tracking.

## New tables
- exam_sets: a full exam (subject, year, section/category, time limit, ...)
- exam_sections: sections within an exam
- exam_questions: questions within a section (linked to exercise or inline)
- exam_subquestions: multi-part sub-questions within a question
- exam_attempts: per-student exam attempt (mode, score, time, ...)
- exam_answers: per-question answers within an attempt

## Security
- Content tables (exam_sets, exam_sections, exam_questions, exam_subquestions):
  SELECT for authenticated, write for admin only.
- Attempt/answer tables: owner-scoped CRUD.
*/

-- exam_sets
CREATE TABLE IF NOT EXISTS exam_sets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id uuid REFERENCES subjects(id) ON DELETE SET NULL,
  title text NOT NULL,
  year int,
  section text,
  category text,
  time_limit_minutes int,
  total_marks numeric NOT NULL DEFAULT 20,
  instructions text,
  source_id uuid REFERENCES sources(id) ON DELETE SET NULL,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE exam_sets ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_exam_sets" ON exam_sets;
CREATE POLICY "content_select_exam_sets" ON exam_sets FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_exam_sets" ON exam_sets;
CREATE POLICY "content_write_exam_sets" ON exam_sets FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- exam_sections
CREATE TABLE IF NOT EXISTS exam_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id uuid NOT NULL REFERENCES exam_sets(id) ON DELETE CASCADE,
  title text NOT NULL,
  instructions text,
  sort_order int NOT NULL DEFAULT 0,
  marks numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE exam_sections ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_exam_sections" ON exam_sections;
CREATE POLICY "content_select_exam_sections" ON exam_sections FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_exam_sections" ON exam_sections;
CREATE POLICY "content_write_exam_sections" ON exam_sections FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- exam_questions
CREATE TABLE IF NOT EXISTS exam_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id uuid NOT NULL REFERENCES exam_sections(id) ON DELETE CASCADE,
  exercise_id uuid REFERENCES exercises(id) ON DELETE SET NULL,
  title text,
  body text NOT NULL,
  question_type text NOT NULL DEFAULT 'multi_part',
  marks numeric NOT NULL DEFAULT 0,
  sort_order int NOT NULL DEFAULT 0,
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  figures jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE exam_questions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_exam_questions" ON exam_questions;
CREATE POLICY "content_select_exam_questions" ON exam_questions FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_exam_questions" ON exam_questions;
CREATE POLICY "content_write_exam_questions" ON exam_questions FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- exam_subquestions
CREATE TABLE IF NOT EXISTS exam_subquestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES exam_questions(id) ON DELETE CASCADE,
  label text NOT NULL,
  body text,
  question_type text NOT NULL DEFAULT 'text',
  marks numeric NOT NULL DEFAULT 0,
  sort_order int NOT NULL DEFAULT 0,
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  solution text,
  hints jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE exam_subquestions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_exam_subquestions" ON exam_subquestions;
CREATE POLICY "content_select_exam_subquestions" ON exam_subquestions FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_exam_subquestions" ON exam_subquestions;
CREATE POLICY "content_write_exam_subquestions" ON exam_subquestions FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- exam_attempts
CREATE TABLE IF NOT EXISTS exam_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  exam_id uuid NOT NULL REFERENCES exam_sets(id) ON DELETE CASCADE,
  mode text NOT NULL DEFAULT 'study' CHECK (mode IN ('study','exam')),
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress','completed','abandoned')),
  score numeric,
  percentage numeric,
  time_used_seconds int NOT NULL DEFAULT 0,
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE exam_attempts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_exam_attempts" ON exam_attempts;
CREATE POLICY "select_own_exam_attempts" ON exam_attempts FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_exam_attempts" ON exam_attempts;
CREATE POLICY "insert_own_exam_attempts" ON exam_attempts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_exam_attempts" ON exam_attempts;
CREATE POLICY "update_own_exam_attempts" ON exam_attempts FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_exam_attempts" ON exam_attempts;
CREATE POLICY "delete_own_exam_attempts" ON exam_attempts FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_exam_attempts_user ON exam_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_exam_attempts_exam ON exam_attempts(exam_id);

-- exam_answers
CREATE TABLE IF NOT EXISTS exam_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id uuid NOT NULL REFERENCES exam_attempts(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  question_id uuid REFERENCES exam_questions(id) ON DELETE CASCADE,
  subquestion_id uuid REFERENCES exam_subquestions(id) ON DELETE CASCADE,
  answer jsonb,
  is_correct boolean,
  marks_awarded numeric NOT NULL DEFAULT 0,
  time_spent_seconds int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE exam_answers ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_exam_answers" ON exam_answers;
CREATE POLICY "select_own_exam_answers" ON exam_answers FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_exam_answers" ON exam_answers;
CREATE POLICY "insert_own_exam_answers" ON exam_answers FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_exam_answers" ON exam_answers;
CREATE POLICY "update_own_exam_answers" ON exam_answers FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_exam_answers" ON exam_answers;
CREATE POLICY "delete_own_exam_answers" ON exam_answers FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_exam_answers_attempt ON exam_answers(attempt_id);
CREATE INDEX IF NOT EXISTS idx_exam_answers_user ON exam_answers(user_id);
