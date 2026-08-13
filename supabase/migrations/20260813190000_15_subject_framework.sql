/*
# Phase G — Subject framework (TIC + languages)
Extends subjects with family, locale, assessment modes, and block/exercise type registries.
*/

ALTER TABLE subjects ADD COLUMN IF NOT EXISTS subject_family text NOT NULL DEFAULT 'stem'
  CHECK (subject_family IN ('stem', 'tic', 'language'));

ALTER TABLE subjects ADD COLUMN IF NOT EXISTS pedagogical_mode text NOT NULL DEFAULT 'concept_viz'
  CHECK (pedagogical_mode IN ('concept_viz', 'concept_lab', 'tic_theory', 'tic_practical', 'language'));

ALTER TABLE subjects ADD COLUMN IF NOT EXISTS content_locale text NOT NULL DEFAULT 'fr'
  CHECK (content_locale IN ('fr', 'en', 'ar', 'de', 'ru'));

ALTER TABLE subjects ADD COLUMN IF NOT EXISTS assessment_modes text[] NOT NULL DEFAULT '{written}';

ALTER TABLE subjects ADD COLUMN IF NOT EXISTS supported_exercise_types text[] NOT NULL DEFAULT '{}';

ALTER TABLE subjects ADD COLUMN IF NOT EXISTS supported_block_types text[] NOT NULL DEFAULT '{}';

ALTER TABLE subjects ADD COLUMN IF NOT EXISTS practical_environment text
  CHECK (practical_environment IS NULL OR practical_environment IN ('python', 'web', 'php', 'qt'));

ALTER TABLE subjects ADD COLUMN IF NOT EXISTS metadata jsonb NOT NULL DEFAULT '{}'::jsonb;

-- Backfill STEM subjects
UPDATE subjects SET
  subject_family = 'stem',
  pedagogical_mode = CASE slug WHEN 'physique' THEN 'concept_lab' ELSE 'concept_viz' END,
  content_locale = 'fr',
  assessment_modes = '{written}',
  supported_exercise_types = '{multiple_choice,numeric,text,true_false,multi_part}',
  supported_block_types = '{heading,explanation,formula,worked_example,interactive_graph,interactive_simulation,prediction,summary,question,checkpoint,common_mistakes,recognition_guide,source_reference}'
WHERE slug IN ('mathematiques', 'physique');

ALTER TABLE profiles ADD COLUMN IF NOT EXISTS interface_locale text NOT NULL DEFAULT 'fr'
  CHECK (interface_locale IN ('fr', 'en', 'ar', 'de', 'ru'));

ALTER TABLE profiles ADD COLUMN IF NOT EXISTS content_locale_override text
  CHECK (content_locale_override IS NULL OR content_locale_override IN ('fr', 'en', 'ar', 'de', 'ru'));

CREATE INDEX IF NOT EXISTS idx_subjects_family ON subjects(subject_family, sort_order);
