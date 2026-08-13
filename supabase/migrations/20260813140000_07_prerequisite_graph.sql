/*
# Prerequisite knowledge graph

Chapter-level and concept-level prerequisite edges for adaptive recommendations.
Human-readable chapter prerequisites are stored on chapters.prerequisites_text.
*/

-- Optional prose (from official curriculum notes)
ALTER TABLE chapters ADD COLUMN IF NOT EXISTS prerequisites_text text;

-- Chapter → chapter prerequisites (within same subject)
CREATE TABLE IF NOT EXISTS chapter_prerequisites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id uuid NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  prerequisite_chapter_id uuid NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (chapter_id, prerequisite_chapter_id),
  CHECK (chapter_id <> prerequisite_chapter_id)
);

CREATE INDEX IF NOT EXISTS idx_chapter_prerequisites_chapter ON chapter_prerequisites(chapter_id);
CREATE INDEX IF NOT EXISTS idx_chapter_prerequisites_prereq ON chapter_prerequisites(prerequisite_chapter_id);

ALTER TABLE chapter_prerequisites ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_chapter_prerequisites" ON chapter_prerequisites;
CREATE POLICY "content_select_chapter_prerequisites" ON chapter_prerequisites FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_chapter_prerequisites" ON chapter_prerequisites;
CREATE POLICY "content_write_chapter_prerequisites" ON chapter_prerequisites FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- Concept → concept prerequisites
CREATE TABLE IF NOT EXISTS concept_prerequisites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  concept_id uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  prerequisite_concept_id uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  strength smallint NOT NULL DEFAULT 1 CHECK (strength BETWEEN 1 AND 3),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (concept_id, prerequisite_concept_id),
  CHECK (concept_id <> prerequisite_concept_id)
);

CREATE INDEX IF NOT EXISTS idx_concept_prerequisites_concept ON concept_prerequisites(concept_id);
CREATE INDEX IF NOT EXISTS idx_concept_prerequisites_prereq ON concept_prerequisites(prerequisite_concept_id);

ALTER TABLE concept_prerequisites ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "content_select_concept_prerequisites" ON concept_prerequisites;
CREATE POLICY "content_select_concept_prerequisites" ON concept_prerequisites FOR SELECT
  TO authenticated USING (true);
DROP POLICY IF EXISTS "content_write_concept_prerequisites" ON concept_prerequisites;
CREATE POLICY "content_write_concept_prerequisites" ON concept_prerequisites FOR ALL
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- Resolve concept id by subject slug + concept slug
CREATE OR REPLACE FUNCTION resolve_concept_id(p_subject_slug text, p_concept_slug text)
RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT c.id
  FROM concepts c
  JOIN topics t ON t.id = c.topic_id
  JOIN chapters ch ON ch.id = t.chapter_id
  JOIN subjects s ON s.id = ch.subject_id
  WHERE s.slug = p_subject_slug AND c.slug = p_concept_slug
  ORDER BY ch.sort_order, t.sort_order, c.sort_order
  LIMIT 1;
$$;

-- Resolve chapter id by subject slug + chapter slug
CREATE OR REPLACE FUNCTION resolve_chapter_id(p_subject_slug text, p_chapter_slug text)
RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT ch.id
  FROM chapters ch
  JOIN subjects s ON s.id = ch.subject_id
  WHERE s.slug = p_subject_slug AND ch.slug = p_chapter_slug
  LIMIT 1;
$$;

-- Seed chapter prerequisites (Math + Physics official chains)
INSERT INTO chapter_prerequisites (chapter_id, prerequisite_chapter_id)
SELECT resolve_chapter_id('mathematiques', c.ch), resolve_chapter_id('mathematiques', c.req)
FROM (VALUES
  ('limites-fonctions', 'suites-reelles'),
  ('continuite', 'limites-fonctions'),
  ('derivation-primitives', 'limites-fonctions'),
  ('derivation-primitives', 'continuite'),
  ('etude-fonctions', 'derivation-primitives'),
  ('logarithme-neperien', 'derivation-primitives'),
  ('logarithme-neperien', 'etude-fonctions'),
  ('fonctions-exponentielles', 'logarithme-neperien'),
  ('fonctions-exponentielles', 'derivation-primitives'),
  ('calcul-integral', 'derivation-primitives'),
  ('calcul-integral', 'etude-fonctions')
) AS c(ch, req)
WHERE resolve_chapter_id('mathematiques', c.ch) IS NOT NULL
  AND resolve_chapter_id('mathematiques', c.req) IS NOT NULL
ON CONFLICT (chapter_id, prerequisite_chapter_id) DO NOTHING;

INSERT INTO chapter_prerequisites (chapter_id, prerequisite_chapter_id)
SELECT resolve_chapter_id('physique', c.ch), resolve_chapter_id('physique', c.req)
FROM (VALUES
  ('bobine-dipole-rl', 'condensateur-dipole-rc'),
  ('oscillations-electriques-libres', 'condensateur-dipole-rc'),
  ('oscillations-electriques-libres', 'bobine-dipole-rl'),
  ('oscillations-electriques-entretenues', 'oscillations-electriques-libres'),
  ('oscillations-forcees-sinusoidal', 'oscillations-electriques-libres'),
  ('oscillations-forcees-sinusoidal', 'oscillations-electriques-entretenues'),
  ('generalites-filtres', 'oscillations-forcees-sinusoidal'),
  ('exemples-filtres', 'generalites-filtres'),
  ('production-signaux-non-sinusoidaux', 'exemples-filtres'),
  ('production-signaux-non-sinusoidaux', 'oscillations-forcees-sinusoidal'),
  ('conversion-signaux', 'production-signaux-non-sinusoidaux'),
  ('interactions-onde-matiere', 'ondes-mecaniques-progressives'),
  ('transmission-signaux', 'conversion-signaux'),
  ('transmission-signaux', 'ondes-mecaniques-progressives'),
  ('modulation-demodulation', 'transmission-signaux')
) AS c(ch, req)
WHERE resolve_chapter_id('physique', c.ch) IS NOT NULL
  AND resolve_chapter_id('physique', c.req) IS NOT NULL
ON CONFLICT (chapter_id, prerequisite_chapter_id) DO NOTHING;

-- Seed key concept prerequisites (cross-chapter math + physics links)
INSERT INTO concept_prerequisites (concept_id, prerequisite_concept_id, strength)
SELECT resolve_concept_id('mathematiques', c.con), resolve_concept_id('mathematiques', c.req), c.str
FROM (VALUES
  ('limite-point', 'convergence-limite', 2),
  ('limite-point', 'operations-limites-suites', 2),
  ('limite-infini', 'limite-point', 2),
  ('limite-infini', 'lien-suite-fonction', 1),
  ('operations-limites', 'limite-point', 2),
  ('operations-limites', 'limite-infini', 2),
  ('formes-indeterminees', 'operations-limites', 2),
  ('continuite-point', 'limite-point', 3),
  ('continuite-intervalle', 'continuite-point', 2),
  ('tvi-enonce', 'continuite-intervalle', 2),
  ('taux-accroissement', 'limite-point', 3),
  ('taux-accroissement', 'continuite-point', 1),
  ('regles-derivation', 'taux-accroissement', 3),
  ('notion-primitive', 'regles-derivation', 2),
  ('primitives-usuelles', 'notion-primitive', 2),
  ('tableau-variations', 'regles-derivation', 3),
  ('extremums-optimisation', 'tableau-variations', 2),
  ('convexite-concavite', 'tableau-variations', 2),
  ('definition-ln', 'regles-derivation', 2),
  ('definition-exp', 'definition-ln', 3),
  ('definition-integrale', 'notion-primitive', 3),
  ('definition-integrale', 'regles-derivation', 1)
) AS c(con, req, str)
WHERE resolve_concept_id('mathematiques', c.con) IS NOT NULL
  AND resolve_concept_id('mathematiques', c.req) IS NOT NULL
ON CONFLICT (concept_id, prerequisite_concept_id) DO NOTHING;

INSERT INTO concept_prerequisites (concept_id, prerequisite_concept_id, strength)
SELECT resolve_concept_id('physique', c.con), resolve_concept_id('physique', c.req), c.str
FROM (VALUES
  ('self-induction', 'constante-temps-rc', 2),
  ('etablissement-courant-rl', 'charge-decharge-rc', 2),
  ('echanges-energie-lc', 'charge-decharge-rc', 2),
  ('echanges-energie-lc', 'etablissement-courant-rl', 2),
  ('pulsation-propre-lc', 'echanges-energie-lc', 2),
  ('regimes-rlc', 'pulsation-propre-lc', 2),
  ('impedance-complexe', 'regimes-rlc', 2),
  ('gain-decibel', 'impedance-complexe', 2),
  ('longueur-onde-celerite', 'pulsation-propre-lc', 1),
  ('ouverture-figure-diffraction', 'longueur-onde-celerite', 2),
  ('am-spectre', 'echantillonnage-numerique', 1)
) AS c(con, req, str)
WHERE resolve_concept_id('physique', c.con) IS NOT NULL
  AND resolve_concept_id('physique', c.req) IS NOT NULL
ON CONFLICT (concept_id, prerequisite_concept_id) DO NOTHING;

-- Store human-readable chapter prerequisite notes
UPDATE chapters ch SET prerequisites_text = v.txt
FROM subjects s,
(VALUES
  ('mathematiques', 'suites-reelles', 'Algèbre de base, inégalités, notion de fonction.'),
  ('mathematiques', 'limites-fonctions', 'Suites numériques, fonctions usuelles, inégalités et valeur absolue.'),
  ('mathematiques', 'continuite', 'Limites de fonctions, encadrements, fonctions usuelles sur leur domaine.'),
  ('mathematiques', 'derivation-primitives', 'Limites de fonctions, continuité, fonctions polynômes et rationnelles simples.'),
  ('mathematiques', 'etude-fonctions', 'Dérivation, variations, limites, continuité.'),
  ('mathematiques', 'logarithme-neperien', 'Fonctions exponentielles et logarithmes (notions), dérivation, étude de fonctions.'),
  ('mathematiques', 'fonctions-exponentielles', 'Logarithme népérien, dérivation, limites.'),
  ('mathematiques', 'calcul-integral', 'Primitives, dérivation, continuité, fonctions usuelles sur un segment.')
) AS v(sub, ch_slug, txt)
WHERE s.slug = v.sub AND ch.slug = v.ch_slug AND ch.subject_id = s.id;

UPDATE chapters ch SET prerequisites_text = v.txt
FROM subjects s,
(VALUES
  ('physique', 'condensateur-dipole-rc', 'Loi d''Ohm, lois de Kirchhoff, notions de tension et de courant.'),
  ('physique', 'bobine-dipole-rl', 'Dipôle RC, loi d''Ohm, tension aux bornes d''un dipôle.'),
  ('physique', 'oscillations-electriques-libres', 'Condensateur, bobine, énergie dans C et L, dipôles RC et RL.'),
  ('physique', 'oscillations-electriques-entretenues', 'Oscillations libres LC, amortissement, énergie.'),
  ('physique', 'oscillations-forcees-sinusoidal', 'Oscillations libres et entretenues, impédance complexe (notions).'),
  ('physique', 'generalites-filtres', 'Régime sinusoïdal forcé, impédance, résonance.'),
  ('physique', 'exemples-filtres', 'Filtres passe-bas, passe-haut, bande passante.'),
  ('physique', 'production-signaux-non-sinusoidaux', 'Filtres, comparateurs, astables (notions).'),
  ('physique', 'conversion-signaux', 'Signaux analogiques et numériques, échantillonnage (notions).'),
  ('physique', 'ondes-mecaniques-progressives', 'Mouvement vibratoire, période, fréquence, célérité.'),
  ('physique', 'interactions-onde-matiere', 'Ondes progressives, diffraction, interférences.'),
  ('physique', 'transmission-signaux', 'Conversion A/N, ondes, atténuation et câbles (notions).'),
  ('physique', 'modulation-demodulation', 'Transmission, spectre, fréquence porteuse.')
) AS v(sub, ch_slug, txt)
WHERE s.slug = v.sub AND ch.slug = v.ch_slug AND ch.subject_id = s.id;
