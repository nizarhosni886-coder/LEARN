/*
# Content taxonomy, lessons, and exercises

## Purpose
Creates the shared educational content structure for BAC Master:
subjects -> chapters -> topics -> concepts -> skills, plus lessons with
modular blocks, exercises, and supporting tags/sources tables.

All content tables are shared across students (read-only for students).
Write access is restricted to admin users (checked via profiles.role = 'admin').

## New tables
- subjects: top-level subject (Mathematics, Physics, ...)
- chapters: chapter within a subject
- topics: topic within a chapter
- concepts: concept within a topic (mastery unit)
- skills: skill within a concept
- lessons: lesson attached to a concept
- lesson_blocks: ordered modular blocks inside a lesson (jsonb data)
- exercises: practice exercises with rich metadata and jsonb content
- tags: tagging taxonomy
- sources: provenance of content (official, demo, teacher, ...)

## Security
- RLS enabled on every table.
- SELECT allowed for authenticated users (shared content).
- INSERT/UPDATE/DELETE restricted to admin users via profiles role check.
*/

-- subjects
CREATE TABLE IF NOT EXISTS subjects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  description text,
  color text,
  icon text,
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_subjects" ON subjects;
CREATE POLICY "content_select_subjects" ON subjects FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_subjects" ON subjects;
CREATE POLICY "content_write_subjects" ON subjects FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- chapters
CREATE TABLE IF NOT EXISTS chapters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  slug text NOT NULL,
  name text NOT NULL,
  description text,
  sort_order int NOT NULL DEFAULT 0,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (subject_id, slug)
);
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_chapters" ON chapters;
CREATE POLICY "content_select_chapters" ON chapters FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_chapters" ON chapters;
CREATE POLICY "content_write_chapters" ON chapters FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- topics
CREATE TABLE IF NOT EXISTS topics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id uuid NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  slug text NOT NULL,
  name text NOT NULL,
  description text,
  sort_order int NOT NULL DEFAULT 0,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (chapter_id, slug)
);
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_topics" ON topics;
CREATE POLICY "content_select_topics" ON topics FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_topics" ON topics;
CREATE POLICY "content_write_topics" ON topics FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- concepts
CREATE TABLE IF NOT EXISTS concepts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id uuid NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  slug text NOT NULL,
  name text NOT NULL,
  description text,
  sort_order int NOT NULL DEFAULT 0,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (topic_id, slug)
);
ALTER TABLE concepts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_concepts" ON concepts;
CREATE POLICY "content_select_concepts" ON concepts FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_concepts" ON concepts;
CREATE POLICY "content_write_concepts" ON concepts FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- skills
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  concept_id uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  slug text NOT NULL,
  name text NOT NULL,
  description text,
  sort_order int NOT NULL DEFAULT 0,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (concept_id, slug)
);
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_skills" ON skills;
CREATE POLICY "content_select_skills" ON skills FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_skills" ON skills;
CREATE POLICY "content_write_skills" ON skills FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- lessons
CREATE TABLE IF NOT EXISTS lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  concept_id uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  slug text NOT NULL,
  title text NOT NULL,
  summary text,
  sort_order int NOT NULL DEFAULT 0,
  estimated_minutes int NOT NULL DEFAULT 10,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (concept_id, slug)
);
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_lessons" ON lessons;
CREATE POLICY "content_select_lessons" ON lessons FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_lessons" ON lessons;
CREATE POLICY "content_write_lessons" ON lessons FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- lesson_blocks: modular, ordered, jsonb data per block type
CREATE TABLE IF NOT EXISTS lesson_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id uuid NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  block_type text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE lesson_blocks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_lesson_blocks" ON lesson_blocks;
CREATE POLICY "content_select_lesson_blocks" ON lesson_blocks FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_lesson_blocks" ON lesson_blocks;
CREATE POLICY "content_write_lesson_blocks" ON lesson_blocks FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- sources: provenance of content
CREATE TABLE IF NOT EXISTS sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL DEFAULT 'demo',
  year int,
  url text,
  is_official boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_sources" ON sources;
CREATE POLICY "content_select_sources" ON sources FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_sources" ON sources;
CREATE POLICY "content_write_sources" ON sources FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- tags
CREATE TABLE IF NOT EXISTS tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_tags" ON tags;
CREATE POLICY "content_select_tags" ON tags FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_tags" ON tags;
CREATE POLICY "content_write_tags" ON tags FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- exercises
CREATE TABLE IF NOT EXISTS exercises (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  concept_id uuid REFERENCES concepts(id) ON DELETE SET NULL,
  skill_id uuid REFERENCES skills(id) ON DELETE SET NULL,
  subject_id uuid REFERENCES subjects(id) ON DELETE SET NULL,
  question_type text NOT NULL,
  difficulty int NOT NULL DEFAULT 3 CHECK (difficulty BETWEEN 1 AND 5),
  source_id uuid REFERENCES sources(id) ON DELETE SET NULL,
  source_year int,
  bac_status text,
  estimated_seconds int NOT NULL DEFAULT 180,
  tags text[] NOT NULL DEFAULT '{}',
  prerequisite_skill_ids uuid[] NOT NULL DEFAULT '{}',
  body text NOT NULL,
  figures jsonb NOT NULL DEFAULT '[]'::jsonb,
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  solution text,
  solution_steps jsonb NOT NULL DEFAULT '[]'::jsonb,
  hints jsonb NOT NULL DEFAULT '[]'::jsonb,
  common_mistakes jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_exercises" ON exercises;
CREATE POLICY "content_select_exercises" ON exercises FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_exercises" ON exercises;
CREATE POLICY "content_write_exercises" ON exercises FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_chapters_subject ON chapters(subject_id);
CREATE INDEX IF NOT EXISTS idx_topics_chapter ON topics(chapter_id);
CREATE INDEX IF NOT EXISTS idx_concepts_topic ON concepts(topic_id);
CREATE INDEX IF NOT EXISTS idx_skills_concept ON skills(concept_id);
CREATE INDEX IF NOT EXISTS idx_lessons_concept ON lessons(concept_id);
CREATE INDEX IF NOT EXISTS idx_lesson_blocks_lesson ON lesson_blocks(lesson_id);
CREATE INDEX IF NOT EXISTS idx_exercises_concept ON exercises(concept_id);
CREATE INDEX IF NOT EXISTS idx_exercises_skill ON exercises(skill_id);
CREATE INDEX IF NOT EXISTS idx_exercises_subject ON exercises(subject_id);
CREATE INDEX IF NOT EXISTS idx_exercises_difficulty ON exercises(difficulty);
