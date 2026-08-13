/*
# Qt lab environment + curriculum draft ingestion + storage buckets
*/

-- Extend code lab environment to include Qt (.ui upload validation)
ALTER TABLE code_lab_attempts DROP CONSTRAINT IF EXISTS code_lab_attempts_environment_check;
ALTER TABLE code_lab_attempts ADD CONSTRAINT code_lab_attempts_environment_check
  CHECK (environment IN ('python', 'web', 'php', 'qt'));

-- Curriculum draft staging item type
ALTER TABLE content_import_items DROP CONSTRAINT IF EXISTS content_import_items_item_type_check;
ALTER TABLE content_import_items ADD CONSTRAINT content_import_items_item_type_check
  CHECK (item_type IN ('exercise', 'exam', 'collection', 'lesson', 'curriculum_draft'));

-- Curriculum import job type
ALTER TABLE content_import_jobs DROP CONSTRAINT IF EXISTS content_import_jobs_job_type_check;
ALTER TABLE content_import_jobs ADD CONSTRAINT content_import_jobs_job_type_check
  CHECK (job_type IN ('exercises', 'exam', 'collection', 'mixed', 'bac_archive', 'curriculum'));

-- Storage buckets for lab submissions and textbook PDF uploads
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('lab-submissions', 'lab-submissions', false, 5242880, ARRAY['text/xml', 'application/xml']),
  ('textbook-uploads', 'textbook-uploads', false, 52428800, ARRAY['application/pdf'])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "auth_upload_lab_submissions" ON storage.objects;
CREATE POLICY "auth_upload_lab_submissions" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'lab-submissions' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "auth_read_own_lab_submissions" ON storage.objects;
CREATE POLICY "auth_read_own_lab_submissions" ON storage.objects FOR SELECT
  TO authenticated USING (bucket_id = 'lab-submissions' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "admin_read_lab_submissions" ON storage.objects;
CREATE POLICY "admin_read_lab_submissions" ON storage.objects FOR SELECT
  TO authenticated USING (
    bucket_id = 'lab-submissions'
    AND EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin')
  );

DROP POLICY IF EXISTS "admin_upload_textbooks" ON storage.objects;
CREATE POLICY "admin_upload_textbooks" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (
    bucket_id = 'textbook-uploads'
    AND EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin')
  );

DROP POLICY IF EXISTS "admin_read_textbooks" ON storage.objects;
CREATE POLICY "admin_read_textbooks" ON storage.objects FOR SELECT
  TO authenticated USING (
    bucket_id = 'textbook-uploads'
    AND EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin')
  );
