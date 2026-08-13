/*
# User learning data: progress, mastery, mistakes, review, sessions, planner

## Purpose
Creates per-student tables that track learning activity and state.
All tables are owner-scoped (user_id = auth.uid()).

## New tables (in dependency order)
- lesson_progress: per-user lesson completion + last position
- concept_mastery: per-user concept mastery score (0-100) + components
- mistakes: structured mistake records generated from incorrect attempts
- practice_sessions: a practice session (mode, config, score)
- exercise_attempts: every exercise attempt with answer, correctness, hints
- review_items: spaced-repetition schedule per concept per user
- study_plans: a generated study plan
- study_tasks: tasks within a study plan
- study_log: daily study time log (for streaks + totals)
- achievements: earned achievements

## Security
- RLS enabled on every table.
- Owner-scoped CRUD: each authenticated user only accesses rows where
  user_id = auth.uid().
- user_id columns default to auth.uid() so inserts omitting user_id succeed.
*/

-- lesson_progress
CREATE TABLE IF NOT EXISTS lesson_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started','in_progress','completed')),
  completion_pct int NOT NULL DEFAULT 0 CHECK (completion_pct BETWEEN 0 AND 100),
  last_block_index int NOT NULL DEFAULT 0,
  last_accessed_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, lesson_id)
);
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_lesson_progress" ON lesson_progress;
CREATE POLICY "select_own_lesson_progress" ON lesson_progress FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_lesson_progress" ON lesson_progress;
CREATE POLICY "insert_own_lesson_progress" ON lesson_progress FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_lesson_progress" ON lesson_progress;
CREATE POLICY "update_own_lesson_progress" ON lesson_progress FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_lesson_progress" ON lesson_progress;
CREATE POLICY "delete_own_lesson_progress" ON lesson_progress FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user ON lesson_progress(user_id);

-- concept_mastery
CREATE TABLE IF NOT EXISTS concept_mastery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  concept_id uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  mastery_score int NOT NULL DEFAULT 0 CHECK (mastery_score BETWEEN 0 AND 100),
  attempts int NOT NULL DEFAULT 0,
  correct int NOT NULL DEFAULT 0,
  hints_used int NOT NULL DEFAULT 0,
  last_attempted_at timestamptz,
  first_attempted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, concept_id)
);
ALTER TABLE concept_mastery ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_concept_mastery" ON concept_mastery;
CREATE POLICY "select_own_concept_mastery" ON concept_mastery FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_concept_mastery" ON concept_mastery;
CREATE POLICY "insert_own_concept_mastery" ON concept_mastery FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_concept_mastery" ON concept_mastery;
CREATE POLICY "update_own_concept_mastery" ON concept_mastery FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_concept_mastery" ON concept_mastery;
CREATE POLICY "delete_own_concept_mastery" ON concept_mastery FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_concept_mastery_user ON concept_mastery(user_id);

-- mistakes
CREATE TABLE IF NOT EXISTS mistakes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_id uuid NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  concept_id uuid REFERENCES concepts(id) ON DELETE SET NULL,
  skill_id uuid REFERENCES skills(id) ON DELETE SET NULL,
  category text NOT NULL,
  description text,
  user_answer jsonb,
  resolved boolean NOT NULL DEFAULT false,
  resolved_at timestamptz,
  attempt_count int NOT NULL DEFAULT 1,
  last_made_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE mistakes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_mistakes" ON mistakes;
CREATE POLICY "select_own_mistakes" ON mistakes FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_mistakes" ON mistakes;
CREATE POLICY "insert_own_mistakes" ON mistakes FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_mistakes" ON mistakes;
CREATE POLICY "update_own_mistakes" ON mistakes FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_mistakes" ON mistakes;
CREATE POLICY "delete_own_mistakes" ON mistakes FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_mistakes_user ON mistakes(user_id);
CREATE INDEX IF NOT EXISTS idx_mistakes_concept ON mistakes(concept_id);
CREATE INDEX IF NOT EXISTS idx_mistakes_resolved ON mistakes(resolved);

-- practice_sessions
CREATE TABLE IF NOT EXISTS practice_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  mode text NOT NULL,
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  concept_ids uuid[] NOT NULL DEFAULT '{}',
  total_questions int NOT NULL DEFAULT 0,
  answered int NOT NULL DEFAULT 0,
  correct int NOT NULL DEFAULT 0,
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
ALTER TABLE practice_sessions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_practice_sessions" ON practice_sessions;
CREATE POLICY "select_own_practice_sessions" ON practice_sessions FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_practice_sessions" ON practice_sessions;
CREATE POLICY "insert_own_practice_sessions" ON practice_sessions FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_practice_sessions" ON practice_sessions;
CREATE POLICY "update_own_practice_sessions" ON practice_sessions FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_practice_sessions" ON practice_sessions;
CREATE POLICY "delete_own_practice_sessions" ON practice_sessions FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_practice_sessions_user ON practice_sessions(user_id);

-- exercise_attempts
CREATE TABLE IF NOT EXISTS exercise_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_id uuid NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  concept_id uuid REFERENCES concepts(id) ON DELETE SET NULL,
  is_correct boolean NOT NULL,
  answer jsonb,
  hints_used int NOT NULL DEFAULT 0,
  time_spent_seconds int NOT NULL DEFAULT 0,
  session_id uuid REFERENCES practice_sessions(id) ON DELETE SET NULL,
  mistake_id uuid REFERENCES mistakes(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE exercise_attempts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_exercise_attempts" ON exercise_attempts;
CREATE POLICY "select_own_exercise_attempts" ON exercise_attempts FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_exercise_attempts" ON exercise_attempts;
CREATE POLICY "insert_own_exercise_attempts" ON exercise_attempts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_exercise_attempts" ON exercise_attempts;
CREATE POLICY "update_own_exercise_attempts" ON exercise_attempts FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_exercise_attempts" ON exercise_attempts;
CREATE POLICY "delete_own_exercise_attempts" ON exercise_attempts FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_exercise_attempts_user ON exercise_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_exercise_attempts_exercise ON exercise_attempts(exercise_id);
CREATE INDEX IF NOT EXISTS idx_exercise_attempts_created ON exercise_attempts(created_at);

-- review_items
CREATE TABLE IF NOT EXISTS review_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  concept_id uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  last_reviewed_at timestamptz,
  next_review_at timestamptz NOT NULL DEFAULT now(),
  review_count int NOT NULL DEFAULT 0,
  confidence int NOT NULL DEFAULT 0 CHECK (confidence BETWEEN 0 AND 5),
  mastery int NOT NULL DEFAULT 0 CHECK (mastery BETWEEN 0 AND 100),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, concept_id)
);
ALTER TABLE review_items ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_review_items" ON review_items;
CREATE POLICY "select_own_review_items" ON review_items FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_review_items" ON review_items;
CREATE POLICY "insert_own_review_items" ON review_items FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_review_items" ON review_items;
CREATE POLICY "update_own_review_items" ON review_items FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_review_items" ON review_items;
CREATE POLICY "delete_own_review_items" ON review_items FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_review_items_user ON review_items(user_id);
CREATE INDEX IF NOT EXISTS idx_review_items_next ON review_items(next_review_at);

-- study_plans
CREATE TABLE IF NOT EXISTS study_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'My Study Plan',
  target_date date,
  target_score int,
  hours_per_day numeric NOT NULL DEFAULT 2,
  available_days int[] NOT NULL DEFAULT '{}',
  preferred_subject_ids uuid[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE study_plans ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_study_plans" ON study_plans;
CREATE POLICY "select_own_study_plans" ON study_plans FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_study_plans" ON study_plans;
CREATE POLICY "insert_own_study_plans" ON study_plans FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_study_plans" ON study_plans;
CREATE POLICY "update_own_study_plans" ON study_plans FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_study_plans" ON study_plans;
CREATE POLICY "delete_own_study_plans" ON study_plans FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_study_plans_user ON study_plans(user_id);

-- study_tasks
CREATE TABLE IF NOT EXISTS study_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id uuid NOT NULL REFERENCES study_plans(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  subject_id uuid REFERENCES subjects(id) ON DELETE SET NULL,
  concept_id uuid REFERENCES concepts(id) ON DELETE SET NULL,
  task_type text NOT NULL DEFAULT 'practice',
  estimated_minutes int NOT NULL DEFAULT 30,
  difficulty int NOT NULL DEFAULT 3,
  scheduled_date date,
  sort_order int NOT NULL DEFAULT 0,
  is_completed boolean NOT NULL DEFAULT false,
  completed_at timestamptz,
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE study_tasks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_study_tasks" ON study_tasks;
CREATE POLICY "select_own_study_tasks" ON study_tasks FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_study_tasks" ON study_tasks;
CREATE POLICY "insert_own_study_tasks" ON study_tasks FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_study_tasks" ON study_tasks;
CREATE POLICY "update_own_study_tasks" ON study_tasks FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_study_tasks" ON study_tasks;
CREATE POLICY "delete_own_study_tasks" ON study_tasks FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_study_tasks_plan ON study_tasks(plan_id);
CREATE INDEX IF NOT EXISTS idx_study_tasks_user ON study_tasks(user_id);

-- study_log: daily study time + question counts for streaks/totals
CREATE TABLE IF NOT EXISTS study_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  study_date date NOT NULL,
  study_time_seconds int NOT NULL DEFAULT 0,
  questions_answered int NOT NULL DEFAULT 0,
  lessons_completed int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, study_date)
);
ALTER TABLE study_log ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_study_log" ON study_log;
CREATE POLICY "select_own_study_log" ON study_log FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_study_log" ON study_log;
CREATE POLICY "insert_own_study_log" ON study_log FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_study_log" ON study_log;
CREATE POLICY "update_own_study_log" ON study_log FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_study_log" ON study_log;
CREATE POLICY "delete_own_study_log" ON study_log FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_study_log_user ON study_log(user_id);

-- achievements
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  code text NOT NULL,
  title text NOT NULL,
  description text,
  icon text,
  earned_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, code)
);
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_achievements" ON achievements;
CREATE POLICY "select_own_achievements" ON achievements FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_achievements" ON achievements;
CREATE POLICY "insert_own_achievements" ON achievements FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_achievements" ON achievements;
CREATE POLICY "delete_own_achievements" ON achievements FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_achievements_user ON achievements(user_id);
