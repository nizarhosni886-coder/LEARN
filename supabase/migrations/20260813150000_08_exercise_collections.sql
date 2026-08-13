/*
# Exercise collections (séries, devoirs)

Groups ordered exercises under a first-class collection entity.
Distinct from exam_sets — collections are for practice (séries, devoirs, révisions).
*/

CREATE TABLE IF NOT EXISTS exercise_collections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  slug text NOT NULL,
  title text NOT NULL,
  description text,
  source_type text NOT NULL DEFAULT 'series'
    CHECK (source_type IN (
      'unknown', 'lycee', 'devoir_controle', 'devoir_synthese',
      'bac', 'platform_generated', 'teacher', 'series'
    )),
  source_year int,
  author text,
  original_title text,
  original_url text,
  verification_state text NOT NULL DEFAULT 'unknown',
  content_status text NOT NULL DEFAULT 'unreviewed'
    CHECK (content_status IN ('unreviewed', 'reviewed', 'approved', 'rejected', 'archived')),
  intended_duration_minutes int,
  difficulty int NOT NULL DEFAULT 3 CHECK (difficulty BETWEEN 1 AND 5),
  chapter_slugs text[] NOT NULL DEFAULT '{}',
  concept_slugs text[] NOT NULL DEFAULT '{}',
  tags text[] NOT NULL DEFAULT '{}',
  is_demo boolean NOT NULL DEFAULT false,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (subject_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_exercise_collections_subject ON exercise_collections(subject_id);
CREATE INDEX IF NOT EXISTS idx_exercise_collections_status ON exercise_collections(content_status);

ALTER TABLE exercise_collections ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_exercise_collections" ON exercise_collections;
CREATE POLICY "content_select_exercise_collections" ON exercise_collections FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_exercise_collections" ON exercise_collections;
CREATE POLICY "content_write_exercise_collections" ON exercise_collections FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

CREATE TABLE IF NOT EXISTS exercise_collection_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid NOT NULL REFERENCES exercise_collections(id) ON DELETE CASCADE,
  exercise_id uuid NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  sort_order int NOT NULL DEFAULT 0,
  label text,
  part_group text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (collection_id, exercise_id)
);

CREATE INDEX IF NOT EXISTS idx_collection_items_collection ON exercise_collection_items(collection_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_collection_items_exercise ON exercise_collection_items(exercise_id);

ALTER TABLE exercise_collection_items ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_collection_items" ON exercise_collection_items;
CREATE POLICY "content_select_collection_items" ON exercise_collection_items FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_collection_items" ON exercise_collection_items;
CREATE POLICY "content_write_collection_items" ON exercise_collection_items FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- Track collection progress per student
CREATE TABLE IF NOT EXISTS collection_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  collection_id uuid NOT NULL REFERENCES exercise_collections(id) ON DELETE CASCADE,
  exercises_completed int NOT NULL DEFAULT 0,
  exercises_correct int NOT NULL DEFAULT 0,
  score_pct int,
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, collection_id)
);

ALTER TABLE collection_progress ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "users_own_collection_progress" ON collection_progress;
CREATE POLICY "users_own_collection_progress" ON collection_progress FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
