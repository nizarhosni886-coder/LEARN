/*
# Phase H — Code lab attempts (programming sandbox)
Stores student code submissions and automated test results.
*/

CREATE TABLE IF NOT EXISTS code_lab_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  exercise_id uuid REFERENCES exercises(id) ON DELETE SET NULL,
  environment text NOT NULL CHECK (environment IN ('python', 'web', 'php')),
  code jsonb NOT NULL DEFAULT '{}'::jsonb,
  test_results jsonb NOT NULL DEFAULT '[]'::jsonb,
  passed_count int NOT NULL DEFAULT 0,
  total_count int NOT NULL DEFAULT 0,
  is_success boolean NOT NULL DEFAULT false,
  time_spent_seconds int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE code_lab_attempts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_code_lab_attempts" ON code_lab_attempts;
CREATE POLICY "select_own_code_lab_attempts" ON code_lab_attempts FOR SELECT
  TO authenticated USING (user_id = auth.uid());

DROP POLICY IF EXISTS "insert_own_code_lab_attempts" ON code_lab_attempts;
CREATE POLICY "insert_own_code_lab_attempts" ON code_lab_attempts FOR INSERT
  TO authenticated WITH CHECK (user_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_code_lab_attempts_user ON code_lab_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_code_lab_attempts_exercise ON code_lab_attempts(exercise_id);
