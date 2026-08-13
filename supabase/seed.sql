-- BAC Master — contenu DÉMO (non officiel)
-- Exécuter après les migrations dans l'éditeur SQL Supabase.
-- Tout le contenu a is_demo = true.

BEGIN;

-- Source démo
INSERT INTO sources (id, name, type, is_official) VALUES
  ('a0000001-0001-4001-8001-000000000001', 'Contenu démo BAC Master', 'demo', false)
ON CONFLICT (id) DO NOTHING;

-- Matières
INSERT INTO subjects (id, slug, name, description, color, sort_order, is_active, is_demo) VALUES
  ('a0000010-0001-4001-8001-000000000010', 'mathematiques', 'Mathématiques', 'Analyse, fonctions, dérivation — contenu démo pédagogique.', '#2563eb', 1, true, true),
  ('a0000010-0001-4001-8001-000000000011', 'physique', 'Physique', 'Mécanique et électricité — contenu démo pédagogique.', '#7c3aed', 2, true, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, is_demo = true;

-- Chapitres Math
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES
  ('a0000020-0001-4001-8001-000000000020', 'a0000010-0001-4001-8001-000000000010', 'analyse', 'Analyse', 'Limites et dérivation (démo).', 1, true),
  ('a0000020-0001-4001-8001-000000000021', 'a0000010-0001-4001-8001-000000000011', 'mecanique', 'Mécanique', 'Cinématique (démo).', 1, true),
  ('a0000020-0001-4001-8001-000000000022', 'a0000010-0001-4001-8001-000000000011', 'electricite', 'Électricité', 'Circuits simples (démo).', 2, true)
ON CONFLICT (subject_id, slug) DO NOTHING;

-- Topics
INSERT INTO topics (id, chapter_id, slug, name, sort_order, is_demo) VALUES
  ('a0000030-0001-4001-8001-000000000030', 'a0000020-0001-4001-8001-000000000020', 'limites', 'Limites', 1, true),
  ('a0000030-0001-4001-8001-000000000031', 'a0000020-0001-4001-8001-000000000020', 'derivation', 'Dérivation', 2, true),
  ('a0000030-0001-4001-8001-000000000032', 'a0000020-0001-4001-8001-000000000021', 'cinematique', 'Cinématique', 1, true),
  ('a0000030-0001-4001-8001-000000000033', 'a0000020-0001-4001-8001-000000000022', 'circuits', 'Circuits électriques', 1, true)
ON CONFLICT (chapter_id, slug) DO NOTHING;

-- Concepts
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo) VALUES
  ('a0000040-0001-4001-8001-000000000040', 'a0000030-0001-4001-8001-000000000030', 'notion-limite', 'Notion de limite', 'Comprendre la limite d''une fonction.', 1, true),
  ('a0000040-0001-4001-8001-000000000041', 'a0000030-0001-4001-8001-000000000031', 'derivee-tangente', 'Dérivée et tangente', 'Interprétation géométrique de la dérivée.', 1, true),
  ('a0000040-0001-4001-8001-000000000042', 'a0000030-0001-4001-8001-000000000032', 'mouvement-parabolique', 'Mouvement parabolique', 'Projectile sans frottement (démo).', 1, true),
  ('a0000040-0001-4001-8001-000000000043', 'a0000030-0001-4001-8001-000000000033', 'loi-ohm', 'Loi d''Ohm', 'Relation U = R·I (démo).', 1, true)
ON CONFLICT (topic_id, slug) DO NOTHING;

-- Skills
INSERT INTO skills (id, concept_id, slug, name, sort_order, is_demo) VALUES
  ('a0000050-0001-4001-8001-000000000050', 'a0000040-0001-4001-8001-000000000040', 'calcul-limite', 'Calculer une limite', 1, true),
  ('a0000050-0001-4001-8001-000000000051', 'a0000040-0001-4001-8001-000000000041', 'equation-tangente', 'Équation de la tangente', 1, true),
  ('a0000050-0001-4001-8001-000000000052', 'a0000040-0001-4001-8001-000000000042', 'portee-hauteur', 'Portée et hauteur max', 1, true),
  ('a0000050-0001-4001-8001-000000000053', 'a0000040-0001-4001-8001-000000000043', 'calcul-intensite', 'Calculer l''intensité', 1, true)
ON CONFLICT (concept_id, slug) DO NOTHING;

-- Leçons
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo) VALUES
  ('a0000060-0001-4001-8001-000000000060', 'a0000040-0001-4001-8001-000000000040', 'intro-limites', 'Introduction aux limites', 'Comprendre visuellement le comportement d''une fonction.', 1, 12, true),
  ('a0000060-0001-4001-8001-000000000061', 'a0000040-0001-4001-8001-000000000041', 'derivee-graphique', 'La dérivée en graphique', 'Manipuler une parabole et sa tangente.', 1, 15, true),
  ('a0000060-0001-4001-8001-000000000062', 'a0000040-0001-4001-8001-000000000042', 'simulation-projectile', 'Simulation : projectile', 'Expérimenter trajectoire, portée et hauteur.', 1, 18, true),
  ('a0000060-0001-4001-8001-000000000063', 'a0000040-0001-4001-8001-000000000043', 'circuits-simples', 'Circuits simples', 'Loi d''Ohm et applications numériques.', 1, 14, true)
ON CONFLICT (concept_id, slug) DO NOTHING;

-- Blocs leçon : Limites
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo) VALUES
('a0000060-0001-4001-8001-000000000060', 'heading', 1, '{"text":"Qu''est-ce qu''une limite ?"}', true),
('a0000060-0001-4001-8001-000000000060', 'explanation', 2, '{"text":"Quand $x$ se rapproche d''une valeur $a$, la limite de $f(x)$ décrit la valeur vers laquelle $f(x)$ tend. C''est une idée centrale en analyse — contenu démo, non officiel."}', true),
('a0000060-0001-4001-8001-000000000060', 'interactive_graph', 3, '{"title":"Fonction sinusoïdale","config":{"vizType":"parametric_sin","sliders":[{"key":"a","label":"Amplitude a","min":0.5,"max":3,"step":0.1,"default":1},{"key":"b","label":"Fréquence b","min":0.5,"max":3,"step":0.1,"default":1}]},"annotations":["Observe le comportement quand x varie.","Contenu interactif démo."]}', true),
('a0000060-0001-4001-8001-000000000060', 'prediction', 4, '{"question":"Si a augmente, que devient l''amplitude du graphique ?","hint":"L''amplitude multiplie les valeurs de sin(bx)."}', true),
('a0000060-0001-4001-8001-000000000060', 'question', 5, '{"questionType":"numeric","question":"Calcule $\\\\lim_{x \\\\to 0} \\\\frac{\\\\sin(x)}{x}$ (arrondi à 2 décimales).","answer":"1","tolerance":0.01,"explanation":"C''est une limite classique : le résultat est 1."}', true),
('a0000060-0001-4001-8001-000000000060', 'summary', 6, '{"points":["Une limite décrit un comportement local ou asymptotique.","Visualiser aide avant de calculer.","Exercice démo — pas un sujet officiel BAC."]}', true),
('a0000060-0001-4001-8001-000000000060', 'checkpoint', 7, '{"questionType":"true_false","question":"La limite d''une fonction en un point existe toujours.","answer":false,"explanation":"Faux : la limite peut ne pas exister (oscillations, asymptotes verticales…)."}', true);

-- Blocs leçon : Dérivée
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo) VALUES
('a0000060-0001-4001-8001-000000000061', 'heading', 1, '{"text":"Dérivée et tangente"}', true),
('a0000060-0001-4001-8001-000000000061', 'formula', 2, '{"text":"f(x) = ax² + bx + c  —  f''(x) = 2ax + b"}', true),
('a0000060-0001-4001-8001-000000000061', 'interactive_graph', 3, '{"title":"Parabole et tangente","config":{"vizType":"quadratic_tangent","sliders":[{"key":"a","label":"a","min":-2,"max":2,"step":0.1,"default":1},{"key":"b","label":"b","min":-4,"max":4,"step":0.1,"default":0},{"key":"c","label":"c","min":-4,"max":4,"step":0.1,"default":0}],"tangentX":1},"annotations":["La tangente en x=1 a pour pente f''(1).","Manipule a, b, c pour voir l''effet."]}', true),
('a0000060-0001-4001-8001-000000000061', 'worked_example', 4, '{"title":"Tangente en x = 1 pour f(x)=x²","steps":["f''(x) = 2x","f''(1) = 2","f(1) = 1","Équation : y - 1 = 2(x - 1)"]}', true),
('a0000060-0001-4001-8001-000000000061', 'question', 5, '{"questionType":"numeric","question":"Pour f(x)=3x², calcule f''(2).","answer":"12","explanation":"f''(x)=6x donc f''(2)=12."}', true),
('a0000060-0001-4001-8001-000000000061', 'checkpoint', 6, '{"questionType":"multiple_choice","question":"La dérivée en un point représente…","options":["L''aire sous la courbe","La pente de la tangente","Le maximum global","La période"],"correctIndex":1,"explanation":"Géométriquement, f''(a) est la pente de la tangente en x=a."}', true);

-- Blocs leçon : Projectile
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo) VALUES
('a0000060-0001-4001-8001-000000000062', 'heading', 1, '{"text":"Mouvement de projectile"}', true),
('a0000060-0001-4001-8001-000000000062', 'explanation', 2, '{"text":"Sans frottement, le mouvement se décompose en horizontal (vitesse constante) et vertical (chute libre). Simulation démo."}', true),
('a0000060-0001-4001-8001-000000000062', 'interactive_simulation', 3, '{"title":"Simulateur de projectile","config":{"simType":"projectile","controls":[{"key":"v0","label":"Vitesse initiale (m/s)","min":5,"max":40,"step":1,"default":20},{"key":"angle","label":"Angle (°)","min":10,"max":80,"step":1,"default":45},{"key":"g","label":"g (m/s²)","min":1,"max":15,"step":0.1,"default":9.8}]},"annotations":["Change l''angle : la portée maximale est proche de 45°."]}', true),
('a0000060-0001-4001-8001-000000000062', 'prediction', 4, '{"question":"Que se passe-t-il si l''angle passe de 30° à 60° ?","hint":"Compare portée et hauteur max sur le panneau."}', true),
('a0000060-0001-4001-8001-000000000062', 'summary', 5, '{"points":["vx = v0 cos θ","vy = v0 sin θ - gt","Trajectoire parabolique en démo sans frottement."]}', true);

-- Blocs leçon : Circuits
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo) VALUES
('a0000060-0001-4001-8001-000000000063', 'heading', 1, '{"text":"Loi d''Ohm (démo)"}', true),
('a0000060-0001-4001-8001-000000000063', 'formula', 2, '{"text":"U = R \\\\cdot I"}', true),
('a0000060-0001-4001-8001-000000000063', 'explanation', 3, '{"text":"Dans un conducteur ohmique, la tension aux bornes est proportionnelle à l''intensité. Exercices numériques démo."}', true),
('a0000060-0001-4001-8001-000000000063', 'question', 4, '{"questionType":"numeric","question":"R = 10 Ω et U = 5 V. Calcule I (en A).","answer":"0.5","tolerance":0.01,"explanation":"I = U/R = 5/10 = 0,5 A."}', true),
('a0000060-0001-4001-8001-000000000063', 'checkpoint', 5, '{"questionType":"true_false","question":"Si R double, I double aussi (à U constant).","answer":false,"explanation":"À U constant, I = U/R : si R double, I est divisé par 2."}', true);

-- Exercices (démo)
INSERT INTO exercises (concept_id, skill_id, subject_id, question_type, difficulty, source_id, bac_status, estimated_seconds, body, config, solution, solution_steps, hints, common_mistakes, tags, is_demo) VALUES
('a0000040-0001-4001-8001-000000000040', 'a0000050-0001-4001-8001-000000000050', 'a0000010-0001-4001-8001-000000000010', 'numeric', 2, 'a0000001-0001-4001-8001-000000000001', 'demo', 120,
 'Calcule $\\\\lim_{x \\\\to 2} (3x + 1)$.', '{"answer":"7","tolerance":0.01}',
 '7', '["Substituer x=2","3×2+1=7"]',
 '["Substitue directement x=2.","C''est un polynôme : la limite = la valeur en 2."]',
 '["Substitution incorrecte"]', '{"limites","demo"}', true),

('a0000040-0001-4001-8001-000000000041', 'a0000050-0001-4001-8001-000000000051', 'a0000010-0001-4001-8001-000000000010', 'numeric', 3, 'a0000001-0001-4001-8001-000000000001', 'demo', 180,
 'Pour $f(x)=x^2$, calcule la pente de la tangente en $x=3$.', '{"answer":"6","tolerance":0.01}',
 '6', '["f''(x)=2x","f''(3)=6"]',
 '["Dérive f(x)=x².","Évalue la dérivée en x=3."]',
 '["Oublie de dériver","Confond f(3) et f''(3)"]', '{"derivation","demo"}', true),

('a0000040-0001-4001-8001-000000000041', 'a0000050-0001-4001-8001-000000000051', 'a0000010-0001-4001-8001-000000000010', 'multiple_choice', 2, 'a0000001-0001-4001-8001-000000000001', 'demo', 90,
 'La dérivée de $\\\\sin(x)$ est :', '{"options":["\\\\cos(x)","-\\\\cos(x)","\\\\sin(x)","-\\\\sin(x)"],"correctIndex":0}',
 'cos(x)', '[]',
 '["Rappel des dérivées usuelles."]',
 '["Signe ou fonction confondue"]', '{"derivation","trig","demo"}', true),

('a0000040-0001-4001-8001-000000000042', 'a0000050-0001-4001-8001-000000000052', 'a0000010-0001-4001-8001-000000000011', 'numeric', 3, 'a0000001-0001-4001-8001-000000000001', 'demo', 200,
 'Projectile : $v_0=20$ m/s, $\\\\theta=45°$, $g=10$ m/s². Portée approximative (m) ?', '{"answer":"40","tolerance":1}',
 '40 m', '["R = v0² sin(2θ)/g","sin(90°)=1","400/10=40"]',
 '["Utilise R = v0² sin(2θ)/g","θ=45° simplifie sin(2θ)"]',
 '["Oublie le facteur 2 dans l''angle","Mauvaise unité"]', '{"projectile","demo"}', true),

('a0000040-0001-4001-8001-000000000043', 'a0000050-0001-4001-8001-000000000053', 'a0000010-0001-4001-8001-000000000011', 'numeric', 2, 'a0000001-0001-4001-8001-000000000001', 'demo', 120,
 'R = 20 Ω, U = 12 V. Calcule I (A).', '{"answer":"0.6","tolerance":0.01}',
 '0,6 A', '["I=U/R","12/20=0,6"]',
 '["Applique I = U/R"]',
 '["Inverse U et I"]', '{"circuits","demo"}', true),

('a0000040-0001-4001-8001-000000000043', 'a0000050-0001-4001-8001-000000000053', 'a0000010-0001-4001-8001-000000000011', 'true_false', 1, 'a0000001-0001-4001-8001-000000000001', 'demo', 60,
 'La loi d''Ohm s''écrit U = R × I.', '{"answer":true}',
 'Vrai', '[]', '["C''est la définition du conducteur ohmique."]', '[]', '{"circuits","demo"}', true);

-- Examen démo
INSERT INTO exam_sets (id, subject_id, title, year, section, category, time_limit_minutes, total_marks, instructions, source_id, is_demo) VALUES
('a0000070-0001-4001-8001-000000000070', 'a0000010-0001-4001-8001-000000000010', 'Examen démo — Analyse (non officiel)', NULL, 'Démo', 'Entraînement', 45, 10,
 'Contenu entièrement démo. Aucune correspondance avec un sujet officiel du BAC tunisien.', 'a0000001-0001-4001-8001-000000000001', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO exam_sections (id, exam_id, title, sort_order, marks) VALUES
('a0000071-0001-4001-8001-000000000071', 'a0000070-0001-4001-8001-000000000070', 'Partie A — QCM et calculs', 1, 10)
ON CONFLICT (id) DO NOTHING;

INSERT INTO exam_questions (id, section_id, title, body, question_type, marks, sort_order) VALUES
('a0000072-0001-4001-8001-000000000072', 'a0000071-0001-4001-8001-000000000071', 'Exercice 1', 'Réponds aux questions suivantes (démo).', 'multi_part', 10, 1)
ON CONFLICT (id) DO NOTHING;

INSERT INTO exam_subquestions (question_id, label, body, question_type, marks, sort_order, config, solution, hints) VALUES
('a0000072-0001-4001-8001-000000000072', '1.a', 'Calcule la dérivée de f(x)=2x².', 'numeric', 3, 1, '{"answer":"4x"}', 'f''(x)=4x', '["Dérive terme par terme"]'),
('a0000072-0001-4001-8001-000000000072', '1.b', 'Vrai ou faux : la limite de 1/x en 0 n''existe pas.', 'true_false', 2, 2, '{"answer":true}', 'Vrai (asymptote verticale)', '["Regarde les branches"]'),
('a0000072-0001-4001-8001-000000000072', '1.c', 'Explique en une phrase ce qu''est une tangente.', 'text', 5, 3, '{}', 'Droite qui approche la courbe au voisinage d''un point.', '["Pense à la pente locale"]');

INSERT INTO exercises (concept_id, skill_id, subject_id, question_type, difficulty, source_id, bac_status, estimated_seconds, body, config, solution, solution_steps, hints, common_mistakes, tags, is_demo) VALUES
('a0000040-0001-4001-8001-000000000041', 'a0000050-0001-4001-8001-000000000051', 'a0000010-0001-4001-8001-000000000010', 'multi_part', 4, 'a0000001-0001-4001-8001-000000000001', 'demo', 300,
 'Exercice multi-parties (démo) — dérivée et tangente pour f(x)=x² en x=2.',
 '{"parts":[{"label":"a","question_type":"numeric","body":"Calcule f''(2).","answer":"4"},{"label":"b","question_type":"numeric","body":"Calcule f(2).","answer":"4"},{"label":"c","question_type":"text","body":"Équation de la tangente (forme réduite).","answer":"y=4x-4"}]}',
 'f''(2)=4, f(2)=4, tangente y=4x-4', '["Dérive puis substitue","Utilise y-f(a)=f''(a)(x-a)"]',
 '["Commence par f''(x).","Puis calcule f(2).","Enfin la tangente."]',
 '["Confond f et f''","Erreur sur la tangente"]', '{"derivation","multi-part","demo"}', true);

COMMIT;
