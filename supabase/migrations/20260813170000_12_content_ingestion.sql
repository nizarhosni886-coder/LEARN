/*
# Phase E — External content ingestion / review workflow

Staging tables for import → extraction → tagging → admin review → publish.
Extracted content never goes live until approved.
*/

-- ─── Extend sources for archive metadata ──────────────────────────
ALTER TABLE sources ADD COLUMN IF NOT EXISTS session text;
ALTER TABLE sources ADD COLUMN IF NOT EXISTS subject_section text;
ALTER TABLE sources ADD COLUMN IF NOT EXISTS document_page_range text;
ALTER TABLE sources ADD COLUMN IF NOT EXISTS extraction_status text NOT NULL DEFAULT 'unknown'
  CHECK (extraction_status IN ('unknown', 'pending', 'extracted', 'partial', 'failed'));
ALTER TABLE sources ADD COLUMN IF NOT EXISTS permission_notes text;

-- ─── Import jobs (batch / archive ingest) ───────────────────────
CREATE TABLE IF NOT EXISTS content_import_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id uuid REFERENCES sources(id) ON DELETE SET NULL,
  title text NOT NULL,
  job_type text NOT NULL DEFAULT 'mixed'
    CHECK (job_type IN ('exercises', 'exam', 'collection', 'mixed', 'bac_archive')),
  status text NOT NULL DEFAULT 'pending_review'
    CHECK (status IN ('pending', 'processing', 'pending_review', 'partially_published', 'published', 'rejected', 'failed')),
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  item_count int NOT NULL DEFAULT 0,
  approved_count int NOT NULL DEFAULT 0,
  rejected_count int NOT NULL DEFAULT 0,
  notes text,
  created_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_import_jobs_status ON content_import_jobs(status);
CREATE INDEX IF NOT EXISTS idx_import_jobs_source ON content_import_jobs(source_id);

ALTER TABLE content_import_jobs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "admin_select_import_jobs" ON content_import_jobs;
CREATE POLICY "admin_select_import_jobs" ON content_import_jobs FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));
DROP POLICY IF EXISTS "admin_write_import_jobs" ON content_import_jobs;
CREATE POLICY "admin_write_import_jobs" ON content_import_jobs FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- ─── Staged import items (review before publish) ────────────────
CREATE TABLE IF NOT EXISTS content_import_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES content_import_jobs(id) ON DELETE CASCADE,
  item_type text NOT NULL
    CHECK (item_type IN ('exercise', 'exam', 'collection', 'lesson')),
  status text NOT NULL DEFAULT 'unreviewed'
    CHECK (status IN ('unreviewed', 'reviewed', 'approved', 'rejected', 'archived')),
  title text,
  subject_slug text,
  chapter_slugs text[] NOT NULL DEFAULT '{}',
  concept_slugs text[] NOT NULL DEFAULT '{}',
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  suggested_tags jsonb NOT NULL DEFAULT '[]'::jsonb,
  quality_flags jsonb NOT NULL DEFAULT '{}'::jsonb,
  review_notes text,
  published_table text,
  published_id uuid,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_import_items_job ON content_import_items(job_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_import_items_status ON content_import_items(status);

ALTER TABLE content_import_items ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "admin_select_import_items" ON content_import_items;
CREATE POLICY "admin_select_import_items" ON content_import_items FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));
DROP POLICY IF EXISTS "admin_write_import_items" ON content_import_items;
CREATE POLICY "admin_write_import_items" ON content_import_items FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));
