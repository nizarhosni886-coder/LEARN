/*
# Admin policies + helper for content management

Allows admins to read all profiles (for admin dashboard).
Adds a security definer function to check admin role without recursion issues.
*/

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- Admins can read all profiles (student list in admin)
DROP POLICY IF EXISTS "admin_select_profiles" ON profiles;
CREATE POLICY "admin_select_profiles" ON profiles FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- Admins can update any profile role (promote to admin)
DROP POLICY IF EXISTS "admin_update_profiles" ON profiles;
CREATE POLICY "admin_update_profiles" ON profiles FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Replace content write policies to use is_admin() for consistency
DROP POLICY IF EXISTS "content_write_subjects" ON subjects;
CREATE POLICY "content_write_subjects" ON subjects FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_chapters" ON chapters;
CREATE POLICY "content_write_chapters" ON chapters FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_topics" ON topics;
CREATE POLICY "content_write_topics" ON topics FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_concepts" ON concepts;
CREATE POLICY "content_write_concepts" ON concepts FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_skills" ON skills;
CREATE POLICY "content_write_skills" ON skills FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_lessons" ON lessons;
CREATE POLICY "content_write_lessons" ON lessons FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_lesson_blocks" ON lesson_blocks;
CREATE POLICY "content_write_lesson_blocks" ON lesson_blocks FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_exercises" ON exercises;
CREATE POLICY "content_write_exercises" ON exercises FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_sources" ON sources;
CREATE POLICY "content_write_sources" ON sources FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_tags" ON tags;
CREATE POLICY "content_write_tags" ON tags FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_exam_sets" ON exam_sets;
CREATE POLICY "content_write_exam_sets" ON exam_sets FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_exam_sections" ON exam_sections;
CREATE POLICY "content_write_exam_sections" ON exam_sections FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_exam_questions" ON exam_questions;
CREATE POLICY "content_write_exam_questions" ON exam_questions FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "content_write_exam_subquestions" ON exam_subquestions;
CREATE POLICY "content_write_exam_subquestions" ON exam_subquestions FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
