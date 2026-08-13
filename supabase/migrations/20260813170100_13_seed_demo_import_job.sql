/*
# Demo staged import job (Phase E)
Two unreviewed exercises awaiting admin approval — platform demo, not official.
*/

DO $$
DECLARE
  v_source_id uuid;
  v_job_id uuid;
BEGIN
  SELECT id INTO v_source_id FROM sources WHERE name = 'Lycée pilote — Série Suites (démo)' LIMIT 1;
  IF v_source_id IS NULL THEN
    INSERT INTO sources (name, type, source_type, year, url, author, verification_state, extraction_status, permission_notes)
    VALUES (
      'Lycée pilote — Série Suites (démo)',
      'lycee', 'series', 2024,
      'https://example.tn/series/suites-01',
      'Prof. Demo',
      'unknown', 'extracted',
      'Contenu démo Phase E — remplacer par source authentique avec droits clarifiés.'
    )
    RETURNING id INTO v_source_id;
  END IF;

  SELECT id INTO v_job_id FROM content_import_jobs WHERE title = 'Import démo Phase E' LIMIT 1;
  IF v_job_id IS NOT NULL THEN RETURN; END IF;

  INSERT INTO content_import_jobs (source_id, title, job_type, status, item_count, payload)
  VALUES (
    v_source_id,
    'Import démo Phase E',
    'exercises',
    'pending_review',
    2,
    '{"version":1}'::jsonb
  )
  RETURNING id INTO v_job_id;

  INSERT INTO content_import_items (job_id, item_type, status, title, subject_slug, chapter_slugs, concept_slugs, payload, suggested_tags, sort_order)
  VALUES
  (
    v_job_id, 'exercise', 'unreviewed',
    'Série Suites — Exercice 1 (démo)',
    'mathematiques',
    ARRAY['suites-reelles'],
    ARRAY['suite-arithmetique'],
    '{"slug":"lycee-demo-suite-01","subject_slug":"mathematiques","concept_slug":"suite-arithmetique","question_type":"numeric","difficulty":2,"body":"Une suite arithmétique $(u_n)$ vérifie $u_3 = 11$ et $u_7 = 23$. Calcule la raison $r$.","config":{"answer":"3","tolerance":0.01},"solution":"$u_7-u_3=4r=12$ donc $r=3$.","hints":["Utilise $u_n=u_0+nr$."],"source_type":"series","original_title":"Série Suites — Exercice 1"}'::jsonb,
    '[{"chapter_slug":"suites-reelles","concept_slug":"suite-arithmetique","confidence":0.92,"reason":"Mots-clés suites arithmétiques"}]'::jsonb,
    1
  ),
  (
    v_job_id, 'exercise', 'unreviewed',
    'Série Suites — Exercice 2 (démo)',
    'mathematiques',
    ARRAY['suites-reelles'],
    ARRAY['convergence-limite'],
    '{"slug":"lycee-demo-limite-01","subject_slug":"mathematiques","concept_slug":"convergence-limite","question_type":"numeric","difficulty":3,"body":"Calcule $\\lim_{n \\to +\\infty} \\dfrac{5n+2}{n-1}$.","config":{"answer":"5","tolerance":0.01},"solution":"Limite = 5.","source_type":"lycee","original_title":"Série Suites — Exercice 2"}'::jsonb,
    '[{"chapter_slug":"suites-reelles","concept_slug":"convergence-limite","confidence":0.88,"reason":"Limite de suite"}]'::jsonb,
    2
  );
END $$;
