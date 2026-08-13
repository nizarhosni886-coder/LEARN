/*
# Seed approved starter exercises + collections (Suites, Limites)
Idempotent: skips if slug tag already present on an exercise in the same concept.
*/

DO $$
DECLARE
  sub_id uuid := 'e96aac84-78d2-4f65-0455-4ca28491978b';
  c_arith uuid := '955e5b6a-9c0c-4de1-ab5b-99d06fb042d2';
  c_geo uuid := '59b56cd1-967d-4e4f-b6e2-16ec04d51cde';
  c_conv uuid := 'd5834678-7f3a-4c21-1529-54fdf4a387b7';
  c_point uuid := '9840006c-ee85-4917-e78d-510b8a793467';
  c_inf uuid := '2d1cc9da-f512-4d6e-b5c7-30a500a2cc89';
  ex_arith uuid;
  ex_geo uuid;
  ex_lim uuid;
  ex_point uuid;
  ex_inf uuid;
  ex_multi uuid;
  col1 uuid;
  col2 uuid;
BEGIN
  -- suite-arith-01
  SELECT id INTO ex_arith FROM exercises WHERE concept_id = c_arith AND 'suite-arith-01' = ANY(tags) LIMIT 1;
  IF ex_arith IS NULL THEN
    INSERT INTO exercises (concept_id, subject_id, question_type, difficulty, body, config, solution, solution_steps, hints, tags, estimated_seconds, content_status, source_type, verification_state)
    VALUES (c_arith, sub_id, 'numeric', 2,
      'Une suite arithmétique $(u_n)$ a $u_0 = 3$ et raison $r = 5$. Calcule $u_7$.',
      '{"answer":"38"}'::jsonb,
      '$u_7 = u_0 + 7r = 3 + 35 = 38$.',
      '["$u_n = u_0 + nr$","$u_7 = 3 + 7 \\times 5 = 38$"]'::jsonb,
      '["Utilise $u_n = u_0 + nr$."]'::jsonb,
      ARRAY['suite-arith-01'], 120, 'approved', 'series', 'verified')
    RETURNING id INTO ex_arith;
  END IF;

  -- suite-geo-01
  SELECT id INTO ex_geo FROM exercises WHERE concept_id = c_geo AND 'suite-geo-01' = ANY(tags) LIMIT 1;
  IF ex_geo IS NULL THEN
    INSERT INTO exercises (concept_id, subject_id, question_type, difficulty, body, config, solution, hints, tags, estimated_seconds, content_status, source_type, verification_state)
    VALUES (c_geo, sub_id, 'numeric', 2,
      'Une suite géométrique $(v_n)$ a $v_0 = 2$ et raison $q = 3$. Calcule $v_4$.',
      '{"answer":"162"}'::jsonb,
      '$v_4 = 2 \\times 3^4 = 162$.',
      '["$v_n = v_0 \\cdot q^n$."]'::jsonb,
      ARRAY['suite-geo-01'], 120, 'approved', 'series', 'verified')
    RETURNING id INTO ex_geo;
  END IF;

  -- suite-limite-01
  SELECT id INTO ex_lim FROM exercises WHERE concept_id = c_conv AND 'suite-limite-01' = ANY(tags) LIMIT 1;
  IF ex_lim IS NULL THEN
    INSERT INTO exercises (concept_id, subject_id, question_type, difficulty, body, config, solution, tags, estimated_seconds, content_status, source_type, verification_state)
    VALUES (c_conv, sub_id, 'numeric', 3,
      'Calcule $\\lim_{n \\to +\\infty} \\dfrac{2n+1}{n+3}$.',
      '{"answer":"2","tolerance":0.01}'::jsonb,
      '$\\lim = 2$ (degrés égaux, rapport des coefficients dominants).',
      ARRAY['suite-limite-01'], 180, 'approved', 'series', 'verified')
    RETURNING id INTO ex_lim;
  END IF;

  -- limite-point-01
  SELECT id INTO ex_point FROM exercises WHERE concept_id = c_point AND 'limite-point-01' = ANY(tags) LIMIT 1;
  IF ex_point IS NULL THEN
    INSERT INTO exercises (concept_id, subject_id, question_type, difficulty, body, config, solution, tags, estimated_seconds, content_status, source_type, verification_state)
    VALUES (c_point, sub_id, 'numeric', 3,
      'Calcule $\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}$.',
      '{"answer":"4","tolerance":0.01}'::jsonb,
      'Forme $\\frac{0}{0}$ : factorise $x^2-4=(x-2)(x+2)$ → limite $= 4$.',
      ARRAY['limite-point-01'], 180, 'approved', 'series', 'verified')
    RETURNING id INTO ex_point;
  END IF;

  -- limite-infini-01
  SELECT id INTO ex_inf FROM exercises WHERE concept_id = c_inf AND 'limite-infini-01' = ANY(tags) LIMIT 1;
  IF ex_inf IS NULL THEN
    INSERT INTO exercises (concept_id, subject_id, question_type, difficulty, body, config, solution, tags, estimated_seconds, content_status, source_type, verification_state)
    VALUES (c_inf, sub_id, 'true_false', 2,
      '$\\lim_{x \\to +\\infty} \\dfrac{1}{x} = 0$. Vrai ou faux ?',
      '{"answer":true}'::jsonb,
      'Vrai.',
      ARRAY['limite-infini-01'], 60, 'approved', 'series', 'verified')
    RETURNING id INTO ex_inf;
  END IF;

  -- suite-exam-multi-01
  SELECT id INTO ex_multi FROM exercises WHERE concept_id = c_conv AND 'suite-exam-multi-01' = ANY(tags) LIMIT 1;
  IF ex_multi IS NULL THEN
    INSERT INTO exercises (concept_id, subject_id, question_type, difficulty, body, config, solution, tags, estimated_seconds, content_status, source_type, verification_state)
    VALUES (c_conv, sub_id, 'multi_part', 4,
      'On considère la suite $(u_n)$ définie par $u_n = \\dfrac{3n+1}{n+2}$ pour tout $n \\in \\mathbb{N}$.',
      '{"parts":[{"label":"1.a","question_type":"numeric","body":"Calcule $u_0$ et $u_1$.","answer":"0.5","tolerance":0.01},{"label":"1.b","question_type":"numeric","body":"Calcule $\\lim_{n \\to +\\infty} u_n$.","answer":"3","tolerance":0.01},{"label":"1.c","question_type":"true_false","body":"La suite $(u_n)$ est convergente.","answer":true}]}'::jsonb,
      'a) $u_0=\\frac{1}{2}$, $u_1=\\frac{4}{3}$ — b) limite 3 — c) convergente.',
      ARRAY['suite-exam-multi-01'], 300, 'approved', 'devoir_controle', 'verified')
    RETURNING id INTO ex_multi;
  END IF;

  -- Collection: Série 01 — Suites réelles
  INSERT INTO exercise_collections (subject_id, slug, title, description, source_type, source_year, intended_duration_minutes, difficulty, chapter_slugs, concept_slugs, tags, content_status, verification_state)
  VALUES (sub_id, 'serie-01-suites', 'Série 01 — Suites réelles',
    'Suites arithmétiques, géométriques et limites de suites — niveau lycée.',
    'series', 2025, 25, 2,
    ARRAY['suites-reelles'],
    ARRAY['suite-arithmetique','suite-geometrique','convergence-limite'],
    ARRAY['suites','bac-prep'], 'approved', 'verified')
  ON CONFLICT (subject_id, slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    content_status = EXCLUDED.content_status
  RETURNING id INTO col1;

  IF col1 IS NULL THEN
    SELECT id INTO col1 FROM exercise_collections WHERE subject_id = sub_id AND slug = 'serie-01-suites';
  END IF;

  DELETE FROM exercise_collection_items WHERE collection_id = col1;
  INSERT INTO exercise_collection_items (collection_id, exercise_id, sort_order, label, part_group) VALUES
    (col1, ex_arith, 1, 'Exercice 1', NULL),
    (col1, ex_geo, 2, 'Exercice 2', NULL),
    (col1, ex_lim, 3, 'Exercice 3', NULL),
    (col1, ex_multi, 4, 'Exercice 4', 'A')
  ON CONFLICT (collection_id, exercise_id) DO UPDATE SET sort_order = EXCLUDED.sort_order, label = EXCLUDED.label, part_group = EXCLUDED.part_group;

  -- Collection: Série 02 — Limites de fonctions
  INSERT INTO exercise_collections (subject_id, slug, title, description, source_type, source_year, intended_duration_minutes, difficulty, chapter_slugs, concept_slugs, tags, content_status, verification_state)
  VALUES (sub_id, 'serie-02-limites', 'Série 02 — Limites de fonctions',
    'Limites en un point et à l''infini — entraînement ciblé.',
    'series', 2025, 20, 3,
    ARRAY['limites-fonctions'],
    ARRAY['limite-point','limite-infini'],
    ARRAY['limites'], 'approved', 'verified')
  ON CONFLICT (subject_id, slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    content_status = EXCLUDED.content_status
  RETURNING id INTO col2;

  IF col2 IS NULL THEN
    SELECT id INTO col2 FROM exercise_collections WHERE subject_id = sub_id AND slug = 'serie-02-limites';
  END IF;

  DELETE FROM exercise_collection_items WHERE collection_id = col2;
  INSERT INTO exercise_collection_items (collection_id, exercise_id, sort_order, label) VALUES
    (col2, ex_point, 1, 'Exercice 1'),
    (col2, ex_inf, 2, 'Exercice 2')
  ON CONFLICT (collection_id, exercise_id) DO UPDATE SET sort_order = EXCLUDED.sort_order, label = EXCLUDED.label;
END $$;
