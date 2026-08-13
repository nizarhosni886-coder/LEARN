/*
# Informatique track split + chemistry pedagogical mode

Replaces monolithic tic-theorie / tic-pratique with five Informatique tracks.
Widens pedagogical_mode CHECK. Renames bases-de-donnees → informatique-bdd.
Legacy slugs deactivated (not deleted) to preserve FK history.
*/

ALTER TABLE subjects DROP CONSTRAINT IF EXISTS subjects_pedagogical_mode_check;

ALTER TABLE subjects ADD CONSTRAINT subjects_pedagogical_mode_check
  CHECK (pedagogical_mode IN (
    'concept_viz', 'concept_lab', 'language',
    'tic_theory', 'tic_practical',
    'algo_theory', 'programming', 'web_lab', 'database', 'systems_theory', 'chemistry'
  ));

-- Rename BDD subject in place (1:1 slug change)
UPDATE subjects
SET
  slug = 'informatique-bdd',
  name = 'Informatique — Bases de données',
  pedagogical_mode = 'database',
  metadata = COALESCE(metadata, '{}'::jsonb) || '{"informatique_track":"bdd","practical_syntax":"sql"}'::jsonb
WHERE slug = 'bases-de-donnees';

-- Deactivate legacy monolithic TIC subjects (split on next curriculum import)
UPDATE subjects
SET is_active = false
WHERE slug IN ('tic-theorie', 'tic-pratique');

-- Chimie → chemistry mode when present
UPDATE subjects
SET pedagogical_mode = 'chemistry'
WHERE slug = 'chimie';

COMMENT ON COLUMN subjects.metadata IS 'Subject extensions: reference_syntax, practical_syntax, informatique_track, verification_state';
