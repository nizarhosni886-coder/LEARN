/*
# Seed BAC-type training exam + extracted individual exercises
Platform-authored content — NOT official Tunisian BAC documents.
Idempotent via exam slug + exercise slug tags.
*/

DO $$
DECLARE
  sub_id uuid;
  c_arith uuid;
  c_conv uuid;
  c_point uuid;
  v_exam_id uuid;
  v_sec_id uuid;
  q1_id uuid; q2_id uuid; q3_id uuid;
  ex1_id uuid; ex2_id uuid; ex3_id uuid;
BEGIN
  SELECT id INTO sub_id FROM subjects WHERE slug = 'mathematiques' LIMIT 1;
  IF sub_id IS NULL THEN RETURN; END IF;

  SELECT c.id INTO c_arith FROM concepts c
    JOIN topics t ON t.id = c.topic_id JOIN chapters ch ON ch.id = t.chapter_id
    WHERE c.slug = 'suite-arithmetique' AND ch.subject_id = sub_id LIMIT 1;
  SELECT c.id INTO c_conv FROM concepts c
    JOIN topics t ON t.id = c.topic_id JOIN chapters ch ON ch.id = t.chapter_id
    WHERE c.slug = 'convergence-limite' AND ch.subject_id = sub_id LIMIT 1;
  SELECT c.id INTO c_point FROM concepts c
    JOIN topics t ON t.id = c.topic_id JOIN chapters ch ON ch.id = t.chapter_id
    WHERE c.slug = 'limite-point' AND ch.subject_id = sub_id LIMIT 1;

  -- Extracted exercise 1
  SELECT id INTO ex1_id FROM exercises WHERE concept_id = c_arith AND 'bac-type-ex1-suites' = ANY(tags) LIMIT 1;
  IF ex1_id IS NULL AND c_arith IS NOT NULL THEN
    INSERT INTO exercises (concept_id, subject_id, question_type, difficulty, body, config, solution, hints, tags, estimated_seconds, content_status, source_type, verification_state, original_title, bac_status, author, source_year)
    VALUES (c_arith, sub_id, 'multi_part', 4,
      'On considère la suite arithmétique $(u_n)$ définie par $u_0 = 5$ et de raison $r = 3$.',
      '{"parts":[{"label":"1.a","question_type":"text","body":"Exprimer $u_n$ en fonction de $n$.","answer":"u_n = 5 + 3n"},{"label":"1.b","question_type":"numeric","body":"Calculer $u_{10}$.","answer":"35","tolerance":0.01},{"label":"1.c","question_type":"true_false","body":"La suite $(u_n)$ est-elle croissante ?","answer":true}]}'::jsonb,
      '1.a: $u_n = 5 + 3n$ — 1.b: 35 — 1.c: Oui',
      '["Utilise $u_n = u_0 + nr$."]'::jsonb,
      ARRAY['bac-type-ex1-suites','bac-type-math-2022-demo','exercice-1','bac-type'], 600, 'approved', 'bac', 'verified',
      'Examen type BAC — Mathématiques (entraînement) — Exercice 1', 'type-bac-2022', 'BAC Master (entraînement)', 2022)
    RETURNING id INTO ex1_id;
  END IF;

  -- Extracted exercise 2
  SELECT id INTO ex2_id FROM exercises WHERE concept_id = c_conv AND 'bac-type-ex2-limites-suite' = ANY(tags) LIMIT 1;
  IF ex2_id IS NULL AND c_conv IS NOT NULL THEN
    INSERT INTO exercises (concept_id, subject_id, question_type, difficulty, body, config, solution, hints, tags, estimated_seconds, content_status, source_type, verification_state, original_title, bac_status, author, source_year)
    VALUES (c_conv, sub_id, 'multi_part', 4,
      'Soit $(v_n)$ la suite définie par $v_n = \\dfrac{4n - 1}{2n + 3}$ pour tout $n \\in \\mathbb{N}$.',
      '{"parts":[{"label":"2.a","question_type":"numeric","body":"Calculer $v_0$ et $v_1$.","answer":"-0.333","tolerance":0.05},{"label":"2.b","question_type":"numeric","body":"Calculer $\\lim_{n \\to +\\infty} v_n$.","answer":"2","tolerance":0.01},{"label":"2.c","question_type":"true_false","body":"La suite $(v_n)$ est convergente.","answer":true}]}'::jsonb,
      '2.a: $v_0=-1/3$ — 2.b: limite 2 — 2.c: Vrai',
      '["Substitue $n=0$ puis $n=1$."]'::jsonb,
      ARRAY['bac-type-ex2-limites-suite','bac-type-math-2022-demo','exercice-2','bac-type'], 600, 'approved', 'bac', 'verified',
      'Examen type BAC — Mathématiques (entraînement) — Exercice 2', 'type-bac-2022', 'BAC Master (entraînement)', 2022)
    RETURNING id INTO ex2_id;
  END IF;

  -- Extracted exercise 3
  SELECT id INTO ex3_id FROM exercises WHERE concept_id = c_point AND 'bac-type-ex3-limites-fonction' = ANY(tags) LIMIT 1;
  IF ex3_id IS NULL AND c_point IS NOT NULL THEN
    INSERT INTO exercises (concept_id, subject_id, question_type, difficulty, body, config, solution, hints, tags, estimated_seconds, content_status, source_type, verification_state, original_title, bac_status, author, source_year)
    VALUES (c_point, sub_id, 'multi_part', 4,
      'On considère la fonction $f$ définie sur $\\mathbb{R} \\setminus \\{2\\}$ par $f(x) = \\dfrac{x^2 - 4}{x - 2}$.',
      '{"parts":[{"label":"3.a","question_type":"text","body":"Factoriser $x^2 - 4$.","answer":"(x-2)(x+2)"},{"label":"3.b","question_type":"numeric","body":"Calculer $\\lim_{x \\to 2} f(x)$.","answer":"4","tolerance":0.01},{"label":"3.c","question_type":"true_false","body":"$f$ admet une limite finie en $x = 2$.","answer":true}]}'::jsonb,
      '3.a: identité remarquable — 3.b: 4 — 3.c: Vrai',
      '["Factorise le numérateur."]'::jsonb,
      ARRAY['bac-type-ex3-limites-fonction','bac-type-math-2022-demo','exercice-3','bac-type'], 600, 'approved', 'bac', 'verified',
      'Examen type BAC — Mathématiques (entraînement) — Exercice 3', 'type-bac-2022', 'BAC Master (entraînement)', 2022)
    RETURNING id INTO ex3_id;
  END IF;

  -- Full exam
  SELECT id INTO v_exam_id FROM exam_sets WHERE subject_id = sub_id AND slug = 'bac-type-math-2022-demo' LIMIT 1;
  IF v_exam_id IS NULL THEN
    INSERT INTO exam_sets (subject_id, slug, title, year, session, section, category, time_limit_minutes, total_marks, instructions, verification_state, content_status, chapter_slugs, concept_slugs, tags, is_demo, sort_order)
    VALUES (sub_id, 'bac-type-math-2022-demo', 'Examen type BAC — Mathématiques (entraînement)', 2022, 'type-bac',
      'Sciences Informatiques', 'Entraînement', 120, 20,
      'Durée : 2 h — Barème indicatif. Calculatrice autorisée. Rédiger les étapes de raisonnement.',
      'verified', 'approved',
      ARRAY['suites-reelles','limites-fonctions'],
      ARRAY['suite-arithmetique','convergence-limite','limite-point'],
      ARRAY['bac-type','entrainement','math'], false, 2022)
    RETURNING id INTO v_exam_id;
  END IF;

  SELECT id INTO v_sec_id FROM exam_sections WHERE exam_sections.exam_id = v_exam_id LIMIT 1;
  IF v_sec_id IS NULL THEN
    INSERT INTO exam_sections (exam_id, title, instructions, sort_order, marks)
    VALUES (v_exam_id, 'Exercices', 'Répondre aux questions en justifiant chaque étape.', 1, 20)
    RETURNING id INTO v_sec_id;
  END IF;

  -- Question 1
  SELECT id INTO q1_id FROM exam_questions WHERE section_id = v_sec_id AND slug = 'exercice-1' LIMIT 1;
  IF q1_id IS NULL AND ex1_id IS NOT NULL THEN
    INSERT INTO exam_questions (section_id, exercise_id, slug, label, title, body, question_type, marks, sort_order, chapter_slugs, concept_slugs, explanation_text, config, content_status)
    VALUES (v_sec_id, ex1_id, 'exercice-1', 'Exercice 1', 'Suites arithmétiques',
      'On considère la suite arithmétique $(u_n)$ définie par $u_0 = 5$ et de raison $r = 3$.', 'multi_part', 6, 1,
      ARRAY['suites-reelles'], ARRAY['suite-arithmetique'],
      'Une suite arithmétique augmente (ou diminue) toujours du même nombre $r$ à chaque rang.',
      '{"parts":[{"label":"1.a","question_type":"text","body":"Exprimer $u_n$ en fonction de $n$.","answer":"u_n = 5 + 3n"},{"label":"1.b","question_type":"numeric","body":"Calculer $u_{10}$.","answer":"35","tolerance":0.01},{"label":"1.c","question_type":"true_false","body":"La suite $(u_n)$ est-elle croissante ?","answer":true}]}'::jsonb,
      'approved')
    RETURNING id INTO q1_id;
    INSERT INTO exam_subquestions (question_id, label, body, question_type, marks, sort_order, config, solution, hints) VALUES
      (q1_id, '1.a', 'Exprimer $u_n$ en fonction de $n$.', 'text', 2, 1, '{"answer":"u_n = 5 + 3n"}'::jsonb, '$u_n = u_0 + nr = 5 + 3n$.', '["Utilise $u_n = u_0 + nr$."]'::jsonb),
      (q1_id, '1.b', 'Calculer $u_{10}$.', 'numeric', 2, 2, '{"answer":"35","tolerance":0.01}'::jsonb, '$u_{10} = 35$.', '[]'::jsonb),
      (q1_id, '1.c', 'La suite $(u_n)$ est-elle croissante ?', 'true_false', 2, 3, '{"answer":true}'::jsonb, 'Oui, car $r = 3 > 0$.', '[]'::jsonb);
    IF c_arith IS NOT NULL THEN
      INSERT INTO exam_question_concepts (question_id, concept_id) VALUES (q1_id, c_arith) ON CONFLICT DO NOTHING;
    END IF;
  END IF;

  -- Question 2
  SELECT id INTO q2_id FROM exam_questions WHERE section_id = v_sec_id AND slug = 'exercice-2' LIMIT 1;
  IF q2_id IS NULL AND ex2_id IS NOT NULL THEN
    INSERT INTO exam_questions (section_id, exercise_id, slug, label, title, body, question_type, marks, sort_order, chapter_slugs, concept_slugs, explanation_text, config, content_status)
    VALUES (v_sec_id, ex2_id, 'exercice-2', 'Exercice 2', 'Limites de suites',
      'Soit $(v_n)$ la suite définie par $v_n = \\dfrac{4n - 1}{2n + 3}$ pour tout $n \\in \\mathbb{N}$.', 'multi_part', 7, 2,
      ARRAY['suites-reelles'], ARRAY['convergence-limite'],
      'Pour une fraction rationnelle en $n$, compare les degrés du numérateur et du dénominateur.',
      '{"parts":[{"label":"2.a","question_type":"numeric","body":"Calculer $v_0$ et $v_1$.","answer":"-0.333","tolerance":0.05},{"label":"2.b","question_type":"numeric","body":"Calculer $\\lim_{n \\to +\\infty} v_n$.","answer":"2","tolerance":0.01},{"label":"2.c","question_type":"true_false","body":"La suite $(v_n)$ est convergente.","answer":true}]}'::jsonb,
      'approved')
    RETURNING id INTO q2_id;
    INSERT INTO exam_subquestions (question_id, label, body, question_type, marks, sort_order, config, solution, hints) VALUES
      (q2_id, '2.a', 'Calculer $v_0$ et $v_1$.', 'numeric', 2, 1, '{"answer":"-0.333","tolerance":0.05}'::jsonb, '$v_0 = -1/3$, $v_1 = 3/5$.', '["Substitue $n=0$ puis $n=1$."]'::jsonb),
      (q2_id, '2.b', 'Calculer $\\lim_{n \\to +\\infty} v_n$.', 'numeric', 3, 2, '{"answer":"2","tolerance":0.01}'::jsonb, 'Limite = 2.', '[]'::jsonb),
      (q2_id, '2.c', 'La suite $(v_n)$ est convergente.', 'true_false', 2, 3, '{"answer":true}'::jsonb, 'Vrai.', '[]'::jsonb);
    IF c_conv IS NOT NULL THEN
      INSERT INTO exam_question_concepts (question_id, concept_id) VALUES (q2_id, c_conv) ON CONFLICT DO NOTHING;
    END IF;
  END IF;

  -- Question 3
  SELECT id INTO q3_id FROM exam_questions WHERE section_id = v_sec_id AND slug = 'exercice-3' LIMIT 1;
  IF q3_id IS NULL AND ex3_id IS NOT NULL THEN
    INSERT INTO exam_questions (section_id, exercise_id, slug, label, title, body, question_type, marks, sort_order, chapter_slugs, concept_slugs, explanation_text, config, content_status)
    VALUES (v_sec_id, ex3_id, 'exercice-3', 'Exercice 3', 'Limites de fonctions',
      'On considère la fonction $f$ définie sur $\\mathbb{R} \\setminus \\{2\\}$ par $f(x) = \\dfrac{x^2 - 4}{x - 2}$.', 'multi_part', 7, 3,
      ARRAY['limites-fonctions'], ARRAY['limite-point'],
      'Forme indéterminée $\\frac{0}{0}$ : factorise le numérateur.',
      '{"parts":[{"label":"3.a","question_type":"text","body":"Factoriser $x^2 - 4$.","answer":"(x-2)(x+2)"},{"label":"3.b","question_type":"numeric","body":"Calculer $\\lim_{x \\to 2} f(x)$.","answer":"4","tolerance":0.01},{"label":"3.c","question_type":"true_false","body":"$f$ admet une limite finie en $x = 2$.","answer":true}]}'::jsonb,
      'approved')
    RETURNING id INTO q3_id;
    INSERT INTO exam_subquestions (question_id, label, body, question_type, marks, sort_order, config, solution, hints) VALUES
      (q3_id, '3.a', 'Factoriser $x^2 - 4$.', 'text', 2, 1, '{"answer":"(x-2)(x+2)"}'::jsonb, 'Identité remarquable.', '[]'::jsonb),
      (q3_id, '3.b', 'Calculer $\\lim_{x \\to 2} f(x)$.', 'numeric', 3, 2, '{"answer":"4","tolerance":0.01}'::jsonb, 'Limite = 4.', '[]'::jsonb),
      (q3_id, '3.c', '$f$ admet une limite finie en $x = 2$.', 'true_false', 2, 3, '{"answer":true}'::jsonb, 'Vrai.', '[]'::jsonb);
    IF c_point IS NOT NULL THEN
      INSERT INTO exam_question_concepts (question_id, concept_id) VALUES (q3_id, c_point) ON CONFLICT DO NOTHING;
    END IF;
  END IF;
END $$;
