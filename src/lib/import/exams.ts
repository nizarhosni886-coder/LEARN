import { supabase } from '@/lib/supabase';
import { SEED_BAC_EXAMS } from '@/content/bac-exams';
import type { SeedBacExam, SeedExamQuestion, SeedExamSubquestion } from '@/content/bac-exams';

async function resolveSubjectId(subjectSlug: string): Promise<string | null> {
  const { data } = await supabase.from('subjects').select('id').eq('slug', subjectSlug).maybeSingle();
  return data?.id ?? null;
}

async function resolveConceptId(subjectSlug: string, conceptSlug: string): Promise<string | null> {
  const subjectId = await resolveSubjectId(subjectSlug);
  if (!subjectId) return null;

  const { data: concepts } = await supabase
    .from('concepts')
    .select('id, slug, topics!inner(chapters!inner(subject_id))')
    .eq('slug', conceptSlug);

  for (const c of concepts ?? []) {
    const topic = (c as { topics: { chapters: { subject_id: string } } }).topics;
    if (topic?.chapters?.subject_id === subjectId) return c.id;
  }
  return null;
}

function subquestionsToParts(subs: SeedExamSubquestion[]) {
  return subs.map((sq) => ({
    label: sq.label,
    question_type: sq.question_type,
    body: sq.body ?? '',
    answer: sq.config.answer,
    tolerance: (sq.config.tolerance as number | undefined) ?? 0.01,
    options: sq.config.options as string[] | undefined,
    correctIndex: sq.config.correctIndex as number | undefined,
  }));
}

async function importExtractedExercise(
  exam: SeedBacExam,
  question: SeedExamQuestion,
  exerciseIdMap: Map<string, string>,
): Promise<string | null> {
  if (exerciseIdMap.has(question.exercise_slug)) {
    return exerciseIdMap.get(question.exercise_slug)!;
  }

  const primaryConcept = question.concept_slugs[0];
  if (!primaryConcept) return null;

  const subjectId = await resolveSubjectId(exam.subject_slug);
  const conceptId = await resolveConceptId(exam.subject_slug, primaryConcept);
  if (!subjectId || !conceptId) {
    console.warn(`Skip BAC exercise ${question.exercise_slug}: concept ${primaryConcept} not found`);
    return null;
  }

  const { data: existing } = await supabase
    .from('exercises')
    .select('id')
    .eq('concept_id', conceptId)
    .contains('tags', [question.exercise_slug])
    .maybeSingle();

  if (existing) {
    exerciseIdMap.set(question.exercise_slug, existing.id);
    return existing.id;
  }

  const parts = subquestionsToParts(question.subquestions);
  const solution = question.subquestions.map((sq) => `${sq.label}: ${sq.solution ?? ''}`).join(' — ');

  const { data: row, error } = await supabase
    .from('exercises')
    .insert({
      concept_id: conceptId,
      subject_id: subjectId,
      question_type: 'multi_part',
      difficulty: 4,
      body: question.body,
      config: { parts },
      solution,
      solution_steps: [],
      hints: question.subquestions.flatMap((sq) => sq.hints ?? []).slice(0, 3),
      tags: [question.exercise_slug, exam.slug, question.slug, 'bac-type', ...exam.tags],
      estimated_seconds: 600,
      is_demo: false,
      content_status: 'approved',
      source_type: 'bac',
      verification_state: exam.verification_state,
      original_title: `${exam.title} — ${question.label}`,
      original_url: exam.source_url ?? null,
      bac_status: `type-bac-${exam.year}`,
      author: 'BAC Master (entraînement)',
      source_year: exam.year,
    })
    .select('id')
    .single();

  if (error) throw error;
  exerciseIdMap.set(question.exercise_slug, row.id);
  return row.id;
}

async function linkQuestionConcepts(
  questionId: string,
  exam: SeedBacExam,
  conceptSlugs: string[],
): Promise<void> {
  for (const slug of conceptSlugs) {
    const conceptId = await resolveConceptId(exam.subject_slug, slug);
    if (!conceptId) continue;
    await supabase.from('exam_question_concepts').upsert(
      { question_id: questionId, concept_id: conceptId },
      { onConflict: 'question_id,concept_id' },
    );
  }
}

async function getOrCreateExam(exam: SeedBacExam, subjectId: string): Promise<string> {
  const { data: existing } = await supabase
    .from('exam_sets')
    .select('id')
    .eq('subject_id', subjectId)
    .eq('slug', exam.slug)
    .maybeSingle();

  if (existing) return existing.id;

  const { data: row, error } = await supabase
    .from('exam_sets')
    .insert({
      subject_id: subjectId,
      slug: exam.slug,
      title: exam.title,
      year: exam.year,
      session: exam.session,
      section: exam.section ?? null,
      category: exam.category ?? null,
      time_limit_minutes: exam.time_limit_minutes,
      total_marks: exam.total_marks,
      instructions: exam.instructions ?? null,
      source_url: exam.source_url ?? null,
      original_document: exam.original_document ?? null,
      verification_state: exam.verification_state,
      content_status: exam.content_status,
      chapter_slugs: exam.chapter_slugs,
      concept_slugs: exam.concept_slugs,
      tags: exam.tags,
      is_demo: false,
      sort_order: exam.year,
    })
    .select('id')
    .single();
  if (error) throw error;
  return row.id;
}

export async function importBacExam(exam: SeedBacExam, exerciseIdMap: Map<string, string>): Promise<string> {
  const subjectId = await resolveSubjectId(exam.subject_slug);
  if (!subjectId) throw new Error(`Subject not found: ${exam.subject_slug}`);

  const examId = await getOrCreateExam(exam, subjectId);

  const { data: existingSections } = await supabase
    .from('exam_sections')
    .select('id')
    .eq('exam_id', examId);
  if ((existingSections?.length ?? 0) > 0) {
    return examId;
  }

  for (const section of exam.sections) {
    const { data: secRow, error: secErr } = await supabase
      .from('exam_sections')
      .insert({
        exam_id: examId,
        title: section.title,
        instructions: section.instructions ?? null,
        sort_order: section.sort_order,
        marks: section.marks,
      })
      .select('id')
      .single();
    if (secErr) throw secErr;

    for (const question of section.questions) {
      const exerciseId = await importExtractedExercise(exam, question, exerciseIdMap);

      const { data: qRow, error: qErr } = await supabase
        .from('exam_questions')
        .insert({
          section_id: secRow.id,
          exercise_id: exerciseId,
          slug: question.slug,
          label: question.label,
          title: question.title ?? null,
          body: question.body,
          question_type: 'multi_part',
          marks: question.marks,
          sort_order: question.sort_order,
          chapter_slugs: question.chapter_slugs,
          concept_slugs: question.concept_slugs,
          explanation_text: question.explanation_text ?? null,
          config: { parts: subquestionsToParts(question.subquestions) },
          content_status: 'approved',
        })
        .select('id')
        .single();
      if (qErr) throw qErr;

      await linkQuestionConcepts(qRow.id, exam, question.concept_slugs);

      for (const sq of question.subquestions) {
        const { error: sqErr } = await supabase.from('exam_subquestions').insert({
          question_id: qRow.id,
          label: sq.label,
          body: sq.body ?? null,
          question_type: sq.question_type,
          marks: sq.marks,
          sort_order: sq.sort_order,
          config: sq.config,
          solution: sq.solution ?? null,
          hints: sq.hints ?? [],
        });
        if (sqErr) throw sqErr;
      }
    }
  }

  return examId;
}

export async function importBacExamSeedContent(): Promise<{ exams: number; exercises: number }> {
  const exerciseIdMap = new Map<string, string>();
  let exams = 0;

  for (const exam of SEED_BAC_EXAMS) {
    await importBacExam(exam, exerciseIdMap);
    exams++;
  }

  return { exams, exercises: exerciseIdMap.size };
}
