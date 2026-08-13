/*
# Content workflow, source metadata, student-facing filters

Adds review workflow, exercise source typing, and restricts student SELECT
to approved non-demo content.
*/

-- ─── Extend sources ─────────────────────────────────────────────
ALTER TABLE sources ADD COLUMN IF NOT EXISTS author text;
ALTER TABLE sources ADD COLUMN IF NOT EXISTS source_type text DEFAULT 'unknown';
ALTER TABLE sources ADD COLUMN IF NOT EXISTS license text;
ALTER TABLE sources ADD COLUMN IF NOT EXISTS verification_state text NOT NULL DEFAULT 'unknown';
ALTER TABLE sources ADD COLUMN IF NOT EXISTS document_ref text;
ALTER TABLE sources ADD COLUMN IF NOT EXISTS notes text;

-- ─── Content status on publishable entities ─────────────────────
ALTER TABLE lessons ADD COLUMN IF NOT EXISTS content_status text NOT NULL DEFAULT 'draft'
  CHECK (content_status IN ('draft','pending_review','approved','archived'));
ALTER TABLE lesson_blocks ADD COLUMN IF NOT EXISTS content_status text NOT NULL DEFAULT 'draft'
  CHECK (content_status IN ('draft','pending_review','approved','archived'));
ALTER TABLE exercises ADD COLUMN IF NOT EXISTS content_status text NOT NULL DEFAULT 'unreviewed'
  CHECK (content_status IN ('unreviewed','reviewed','approved','rejected','archived'));
ALTER TABLE exam_sets ADD COLUMN IF NOT EXISTS content_status text NOT NULL DEFAULT 'draft'
  CHECK (content_status IN ('draft','pending_review','approved','archived'));

-- ─── Source references for lessons/concepts ─────────────────────
ALTER TABLE lessons ADD COLUMN IF NOT EXISTS source_document text;
ALTER TABLE lessons ADD COLUMN IF NOT EXISTS source_pages text;
ALTER TABLE concepts ADD COLUMN IF NOT EXISTS source_document text;
ALTER TABLE concepts ADD COLUMN IF NOT EXISTS source_pages text;
ALTER TABLE concepts ADD COLUMN IF NOT EXISTS recognition_guide text;
ALTER TABLE concepts ADD COLUMN IF NOT EXISTS bac_application text;

-- ─── Exercise provenance ─────────────────────────────────────────
ALTER TABLE exercises ADD COLUMN IF NOT EXISTS source_type text DEFAULT 'unknown'
  CHECK (source_type IN (
    'unknown','lycee','devoir_controle','devoir_synthese','bac',
    'platform_generated','teacher','series'
  ));
ALTER TABLE exercises ADD COLUMN IF NOT EXISTS verification_state text NOT NULL DEFAULT 'unknown'
  CHECK (verification_state IN ('unknown','unverified','verified','disputed'));
ALTER TABLE exercises ADD COLUMN IF NOT EXISTS original_title text;
ALTER TABLE exercises ADD COLUMN IF NOT EXISTS original_url text;
ALTER TABLE exercises ADD COLUMN IF NOT EXISTS document_page text;
ALTER TABLE exercises ADD COLUMN IF NOT EXISTS author text;

CREATE INDEX IF NOT EXISTS idx_exercises_content_status ON exercises(content_status);
CREATE INDEX IF NOT EXISTS idx_exercises_source_type ON exercises(source_type);
CREATE INDEX IF NOT EXISTS idx_lessons_content_status ON lessons(content_status);

-- ─── Platform source record ──────────────────────────────────────
INSERT INTO sources (id, name, type, source_type, is_official, verification_state, notes)
VALUES (
  'b0000001-0001-4001-8001-000000000001',
  'BAC Master — explications pédagogiques',
  'platform',
  'platform',
  false,
  'verified',
  'Contenu pédagogique original de la plateforme. Ne remplace pas les manuels officiels.'
) ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  type = EXCLUDED.type,
  source_type = EXCLUDED.source_type,
  verification_state = EXCLUDED.verification_state,
  notes = EXCLUDED.notes;

-- ─── Student-visible content helper ─────────────────────────────
CREATE OR REPLACE FUNCTION public.student_visible_content()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.is_admin() OR auth.uid() IS NOT NULL;
$$;

-- ─── Replace permissive SELECT policies for students ────────────
DROP POLICY IF EXISTS "content_select_subjects" ON subjects;
CREATE POLICY "content_select_subjects" ON subjects FOR SELECT TO authenticated
  USING (public.is_admin() OR (NOT is_demo));

DROP POLICY IF EXISTS "content_select_chapters" ON chapters;
CREATE POLICY "content_select_chapters" ON chapters FOR SELECT TO authenticated
  USING (public.is_admin() OR (NOT is_demo));

DROP POLICY IF EXISTS "content_select_topics" ON topics;
CREATE POLICY "content_select_topics" ON topics FOR SELECT TO authenticated
  USING (public.is_admin() OR (NOT is_demo));

DROP POLICY IF EXISTS "content_select_concepts" ON concepts;
CREATE POLICY "content_select_concepts" ON concepts FOR SELECT TO authenticated
  USING (public.is_admin() OR (NOT is_demo));

DROP POLICY IF EXISTS "content_select_skills" ON skills;
CREATE POLICY "content_select_skills" ON skills FOR SELECT TO authenticated
  USING (public.is_admin() OR (NOT is_demo));

DROP POLICY IF EXISTS "content_select_lessons" ON lessons;
CREATE POLICY "content_select_lessons" ON lessons FOR SELECT TO authenticated
  USING (public.is_admin() OR (NOT is_demo AND content_status = 'approved'));

DROP POLICY IF EXISTS "content_select_lesson_blocks" ON lesson_blocks;
CREATE POLICY "content_select_lesson_blocks" ON lesson_blocks FOR SELECT TO authenticated
  USING (public.is_admin() OR (NOT is_demo AND content_status = 'approved'));

DROP POLICY IF EXISTS "content_select_exercises" ON exercises;
CREATE POLICY "content_select_exercises" ON exercises FOR SELECT TO authenticated
  USING (public.is_admin() OR (NOT is_demo AND content_status = 'approved'));

DROP POLICY IF EXISTS "content_select_exam_sets" ON exam_sets;
CREATE POLICY "content_select_exam_sets" ON exam_sets FOR SELECT TO authenticated
  USING (public.is_admin() OR (NOT is_demo AND content_status = 'approved'));
