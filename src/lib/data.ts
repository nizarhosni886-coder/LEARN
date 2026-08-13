import { supabase } from '@/lib/supabase';
import { updateMasteryFromAttempt } from '@/lib/mastery';
import { scheduleReview, isDueForReview } from '@/lib/review';
import { checkAndAwardAchievements } from '@/lib/achievements';
import type {
  Subject, Chapter, Topic, Concept, Skill, Lesson, LessonBlock,
  Exercise, LessonProgress, ConceptMastery, Mistake, ReviewItem,
  PracticeSession, ExerciseAttempt, StudyLog, Achievement,
  ExamSet, ExamSection, ExamQuestion, ExamSubquestion,
  ExamAttempt, ExamAnswer,
} from '@/types';

// ─── Content queries ───────────────────────────────────────────

export async function fetchSubjects(): Promise<Subject[]> {
  const { data, error } = await supabase.from('subjects').select('*').eq('is_active', true).order('sort_order');
  if (error) throw error;
  return data as Subject[];
}

export async function fetchChapters(subjectId: string): Promise<Chapter[]> {
  const { data, error } = await supabase.from('chapters').select('*').eq('subject_id', subjectId).order('sort_order');
  if (error) throw error;
  return data as Chapter[];
}

export async function fetchTopics(chapterId: string): Promise<Topic[]> {
  const { data, error } = await supabase.from('topics').select('*').eq('chapter_id', chapterId).order('sort_order');
  if (error) throw error;
  return data as Topic[];
}

export async function fetchConcepts(topicId: string): Promise<Concept[]> {
  const { data, error } = await supabase.from('concepts').select('*').eq('topic_id', topicId).order('sort_order');
  if (error) throw error;
  return data as Concept[];
}

export async function fetchLessonsByConcept(conceptId: string): Promise<Lesson[]> {
  const { data, error } = await supabase.from('lessons').select('*').eq('concept_id', conceptId).order('sort_order');
  if (error) throw error;
  return data as Lesson[];
}

export async function fetchLessonBlocks(lessonId: string): Promise<LessonBlock[]> {
  const { data, error } = await supabase.from('lesson_blocks').select('*').eq('lesson_id', lessonId).order('sort_order');
  if (error) throw error;
  return data as LessonBlock[];
}

export async function fetchExercisesByConcept(conceptId: string): Promise<Exercise[]> {
  const { data, error } = await supabase
    .from('exercises')
    .select('*')
    .eq('concept_id', conceptId)
    .eq('content_status', 'approved')
    .eq('is_demo', false)
    .order('difficulty');
  if (error) throw error;
  return data as Exercise[];
}

export async function fetchExercisesByIds(ids: string[]): Promise<Exercise[]> {
  if (ids.length === 0) return [];
  const { data, error } = await supabase.from('exercises').select('*').in('id', ids);
  if (error) throw error;
  return data as Exercise[];
}

export async function fetchAllExercises(limit = 100): Promise<Exercise[]> {
  const { data, error } = await supabase
    .from('exercises')
    .select('*')
    .eq('content_status', 'approved')
    .eq('is_demo', false)
    .limit(limit);
  if (error) throw error;
  return data as Exercise[];
}

export async function fetchExercisesForReview(limit = 50): Promise<Exercise[]> {
  const { data, error } = await supabase
    .from('exercises')
    .select('*')
    .in('content_status', ['unreviewed', 'reviewed'])
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data as Exercise[];
}

export async function updateExerciseStatus(id: string, status: string): Promise<void> {
  const { error } = await supabase.from('exercises').update({ content_status: status }).eq('id', id);
  if (error) throw error;
}

export async function fetchConceptById(id: string): Promise<Concept | null> {
  const { data, error } = await supabase.from('concepts').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data as Concept | null;
}

export async function fetchLessonById(id: string): Promise<Lesson | null> {
  const { data, error } = await supabase.from('lessons').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data as Lesson | null;
}

export async function fetchExerciseById(id: string): Promise<Exercise | null> {
  const { data, error } = await supabase.from('exercises').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data as Exercise | null;
}

// ─── User data queries ──────────────────────────────────────────

export async function fetchLessonProgress(userId: string): Promise<LessonProgress[]> {
  const { data, error } = await supabase.from('lesson_progress').select('*').eq('user_id', userId);
  if (error) throw error;
  return data as LessonProgress[];
}

export async function fetchConceptMastery(userId: string): Promise<ConceptMastery[]> {
  const { data, error } = await supabase.from('concept_mastery').select('*').eq('user_id', userId);
  if (error) throw error;
  return data as ConceptMastery[];
}

export async function fetchMistakes(userId: string, unresolvedOnly = false): Promise<Mistake[]> {
  let q = supabase.from('mistakes').select('*').eq('user_id', userId).order('last_made_at', { ascending: false });
  if (unresolvedOnly) q = q.eq('resolved', false);
  const { data, error } = await q;
  if (error) throw error;
  return data as Mistake[];
}

export async function fetchReviewItems(userId: string): Promise<ReviewItem[]> {
  const { data, error } = await supabase.from('review_items').select('*').eq('user_id', userId);
  if (error) throw error;
  return data as ReviewItem[];
}

export async function fetchDueReviewItems(userId: string): Promise<ReviewItem[]> {
  const items = await fetchReviewItems(userId);
  return items.filter((item) => isDueForReview(item.next_review_at));
}

export async function fetchStudyLog(userId: string, days = 30): Promise<StudyLog[]> {
  const since = new Date();
  since.setDate(since.getDate() - days);
  const { data, error } = await supabase
    .from('study_log')
    .select('*')
    .eq('user_id', userId)
    .gte('study_date', since.toISOString().split('T')[0])
    .order('study_date', { ascending: true });
  if (error) throw error;
  return data as StudyLog[];
}

export async function fetchAchievements(userId: string): Promise<Achievement[]> {
  const { data, error } = await supabase.from('achievements').select('*').eq('user_id', userId).order('earned_at', { ascending: false });
  if (error) throw error;
  return data as Achievement[];
}

export async function fetchRecentAttempts(userId: string, limit = 20): Promise<ExerciseAttempt[]> {
  const { data, error } = await supabase
    .from('exercise_attempts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data as ExerciseAttempt[];
}

// ─── Mutations ──────────────────────────────────────────────────

export async function upsertLessonProgress(
  userId: string,
  lessonId: string,
  updates: Partial<LessonProgress>,
): Promise<void> {
  const { error } = await supabase
    .from('lesson_progress')
    .upsert(
      {
        user_id: userId,
        lesson_id: lessonId,
        ...updates,
        last_accessed_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,lesson_id' },
    );
  if (error) throw error;
}

export async function recordExerciseAttempt(
  userId: string,
  exercise: Exercise,
  attempt: { isCorrect: boolean; answer: unknown; hintsUsed: number; timeSpentSeconds: number; sessionId?: string | null },
): Promise<{ masteryScore: number; mistakeId: string | null }> {
  // 1. Insert the attempt
  const { data: attemptData, error: attemptError } = await supabase
    .from('exercise_attempts')
    .insert({
      user_id: userId,
      exercise_id: exercise.id,
      concept_id: exercise.concept_id,
      is_correct: attempt.isCorrect,
      answer: attempt.answer,
      hints_used: attempt.hintsUsed,
      time_spent_seconds: attempt.timeSpentSeconds,
      session_id: attempt.sessionId ?? null,
    })
    .select()
    .single();
  if (attemptError) throw attemptError;

  let mistakeId: string | null = null;

  // 2. If incorrect, create/update a mistake record
  if (!attempt.isCorrect) {
    const category = exercise.common_mistakes?.[0] ?? 'Incorrect answer';
    const { data: existing } = await supabase
      .from('mistakes')
      .select('id, attempt_count')
      .eq('user_id', userId)
      .eq('exercise_id', exercise.id)
      .eq('resolved', false)
      .maybeSingle();

    if (existing) {
      const { data: updated } = await supabase
        .from('mistakes')
        .update({
          attempt_count: (existing.attempt_count ?? 1) + 1,
          last_made_at: new Date().toISOString(),
          user_answer: attempt.answer,
        })
        .eq('id', existing.id)
        .select()
        .single();
      mistakeId = updated?.id ?? null;
    } else {
      const { data: created } = await supabase
        .from('mistakes')
        .insert({
          user_id: userId,
          exercise_id: exercise.id,
          concept_id: exercise.concept_id,
          skill_id: exercise.skill_id,
          category,
          user_answer: attempt.answer,
        })
        .select()
        .single();
      mistakeId = created?.id ?? null;
    }

    if (mistakeId) {
      await supabase.from('exercise_attempts').update({ mistake_id: mistakeId }).eq('id', attemptData.id);
    }
  } else {
    // If correct, resolve any existing unresolved mistake for this exercise
    await supabase
      .from('mistakes')
      .update({ resolved: true, resolved_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('exercise_id', exercise.id)
      .eq('resolved', false);
  }

  // 3. Update concept mastery
  let masteryScore = 0;
  if (exercise.concept_id) {
    const { data: existingMastery } = await supabase
      .from('concept_mastery')
      .select('*')
      .eq('user_id', userId)
      .eq('concept_id', exercise.concept_id)
      .maybeSingle();

    const updated = updateMasteryFromAttempt(
      existingMastery as ConceptMastery | null,
      { isCorrect: attempt.isCorrect, hintsUsed: attempt.hintsUsed, difficulty: exercise.difficulty },
    );

    await supabase
      .from('concept_mastery')
      .upsert(
        { user_id: userId, concept_id: exercise.concept_id, ...updated },
        { onConflict: 'user_id,concept_id' },
      );
    masteryScore = updated.mastery_score;

    // 4. Update review item
    const { data: existingReview } = await supabase
      .from('review_items')
      .select('*')
      .eq('user_id', userId)
      .eq('concept_id', exercise.concept_id)
      .maybeSingle();

    const quality = attempt.isCorrect ? (attempt.hintsUsed === 0 ? 5 : 4) : attempt.hintsUsed > 2 ? 1 : 2;
    const scheduled = scheduleReview(
      {
        review_count: (existingReview as ReviewItem | null)?.review_count ?? 0,
        confidence: (existingReview as ReviewItem | null)?.confidence ?? 0,
        mastery: masteryScore,
        last_reviewed_at: (existingReview as ReviewItem | null)?.last_reviewed_at ?? null,
      },
      quality,
    );

    await supabase
      .from('review_items')
      .upsert(
        {
          user_id: userId,
          concept_id: exercise.concept_id,
          last_reviewed_at: new Date().toISOString(),
          next_review_at: scheduled.next_review_at,
          review_count: scheduled.review_count,
          confidence: scheduled.confidence,
          mastery: masteryScore,
        },
        { onConflict: 'user_id,concept_id' },
      );
  }

  // 5. Update study log
  const today = new Date().toISOString().split('T')[0];
  const { data: existingLog } = await supabase
    .from('study_log')
    .select('*')
    .eq('user_id', userId)
    .eq('study_date', today)
    .maybeSingle();

  await supabase
    .from('study_log')
    .upsert(
      {
        user_id: userId,
        study_date: today,
        study_time_seconds: (existingLog?.study_time_seconds ?? 0) + attempt.timeSpentSeconds,
        questions_answered: (existingLog?.questions_answered ?? 0) + 1,
        lessons_completed: existingLog?.lessons_completed ?? 0,
      },
      { onConflict: 'user_id,study_date' },
    );

  const logs = await fetchStudyLog(userId, 60);
  const streak = computeStreak(logs);
  const { count: totalCorrect } = await supabase
    .from('exercise_attempts')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('is_correct', true);

  await checkAndAwardAchievements(userId, {
    justCorrect: attempt.isCorrect,
    totalCorrect: totalCorrect ?? 0,
    currentStreak: streak.current,
  });

  return { masteryScore, mistakeId };
}

/** Record practice from an inline lesson question (updates mastery, no exercise row). */
export async function recordConceptPractice(
  userId: string,
  conceptId: string,
  attempt: { isCorrect: boolean; hintsUsed: number; difficulty?: number },
): Promise<number> {
  const difficulty = attempt.difficulty ?? 2;
  const { data: existingMastery } = await supabase
    .from('concept_mastery')
    .select('*')
    .eq('user_id', userId)
    .eq('concept_id', conceptId)
    .maybeSingle();

  const updated = updateMasteryFromAttempt(
    existingMastery as ConceptMastery | null,
    { isCorrect: attempt.isCorrect, hintsUsed: attempt.hintsUsed, difficulty },
  );

  await supabase.from('concept_mastery').upsert(
    { user_id: userId, concept_id: conceptId, ...updated },
    { onConflict: 'user_id,concept_id' },
  );

  const today = new Date().toISOString().split('T')[0];
  const { data: existingLog } = await supabase
    .from('study_log')
    .select('*')
    .eq('user_id', userId)
    .eq('study_date', today)
    .maybeSingle();

  await supabase.from('study_log').upsert(
    {
      user_id: userId,
      study_date: today,
      study_time_seconds: existingLog?.study_time_seconds ?? 0,
      questions_answered: (existingLog?.questions_answered ?? 0) + 1,
      lessons_completed: existingLog?.lessons_completed ?? 0,
    },
    { onConflict: 'user_id,study_date' },
  );

  if (attempt.isCorrect) {
    await checkAndAwardAchievements(userId, { justCorrect: true });
  }

  return updated.mastery_score;
}

export async function completeLesson(userId: string, lessonId: string): Promise<void> {
  await upsertLessonProgress(userId, lessonId, {
    status: 'completed',
    completion_pct: 100,
    completed_at: new Date().toISOString(),
  });

  const today = new Date().toISOString().split('T')[0];
  const { data: existingLog } = await supabase
    .from('study_log')
    .select('*')
    .eq('user_id', userId)
    .eq('study_date', today)
    .maybeSingle();

  await supabase.from('study_log').upsert(
    {
      user_id: userId,
      study_date: today,
      study_time_seconds: existingLog?.study_time_seconds ?? 0,
      questions_answered: existingLog?.questions_answered ?? 0,
      lessons_completed: (existingLog?.lessons_completed ?? 0) + 1,
    },
    { onConflict: 'user_id,study_date' },
  );

  await checkAndAwardAchievements(userId, { justLessonComplete: true });
}

export async function createPracticeSession(
  userId: string,
  mode: string,
  conceptIds: string[],
  totalQuestions: number,
  config: Record<string, unknown> = {},
): Promise<string> {
  const { data, error } = await supabase
    .from('practice_sessions')
    .insert({
      user_id: userId,
      mode,
      concept_ids: conceptIds,
      total_questions: totalQuestions,
      config,
    })
    .select()
    .single();
  if (error) throw error;
  return data.id;
}

export async function updatePracticeSession(
  sessionId: string,
  updates: Partial<PracticeSession>,
): Promise<void> {
  const { error } = await supabase.from('practice_sessions').update(updates).eq('id', sessionId);
  if (error) throw error;
}

// ─── Streak calculation ──────────────────────────────────────────

export function computeStreak(logs: StudyLog[]): { current: number; longest: number; totalQuestions: number; totalTime: number } {
  if (logs.length === 0) return { current: 0, longest: 0, totalQuestions: 0, totalTime: 0 };

  const sorted = [...logs].sort((a, b) => a.study_date.localeCompare(b.study_date));
  const dates = sorted.map((l) => l.study_date);

  let current = 0;
  let longest = 0;
  let tempStreak = 0;

  // Check if studied today or yesterday for current streak
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  // Walk backwards from today/yesterday
  let checkDate = dates.includes(today) ? today : dates.includes(yesterday) ? yesterday : null;
  if (checkDate) {
    current = 0;
    const dateSet = new Set(dates);
    let d = new Date(checkDate);
    while (dateSet.has(d.toISOString().split('T')[0])) {
      current++;
      d.setDate(d.getDate() - 1);
    }
  }

  // Longest streak
  for (let i = 0; i < dates.length; i++) {
    if (i === 0) {
      tempStreak = 1;
    } else {
      const prev = new Date(dates[i - 1]);
      const curr = new Date(dates[i]);
      const diff = (curr.getTime() - prev.getTime()) / 86400000;
      if (Math.round(diff) === 1) {
        tempStreak++;
      } else {
        tempStreak = 1;
      }
    }
    longest = Math.max(longest, tempStreak);
  }

  const totalQuestions = sorted.reduce((s, l) => s + l.questions_answered, 0);
  const totalTime = sorted.reduce((s, l) => s + l.study_time_seconds, 0);

  return { current, longest, totalQuestions, totalTime };
}

// ─── Exam queries ────────────────────────────────────────────────

export async function fetchExamSets(): Promise<ExamSet[]> {
  const { data, error } = await supabase.from('exam_sets').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as ExamSet[];
}

export async function fetchExamSections(examId: string): Promise<ExamSection[]> {
  const { data, error } = await supabase.from('exam_sections').select('*').eq('exam_id', examId).order('sort_order');
  if (error) throw error;
  return data as ExamSection[];
}

export async function fetchExamQuestions(sectionId: string): Promise<ExamQuestion[]> {
  const { data, error } = await supabase.from('exam_questions').select('*').eq('section_id', sectionId).order('sort_order');
  if (error) throw error;
  return data as ExamQuestion[];
}

export async function fetchExamSubquestions(questionId: string): Promise<ExamSubquestion[]> {
  const { data, error } = await supabase.from('exam_subquestions').select('*').eq('question_id', questionId).order('sort_order');
  if (error) throw error;
  return data as ExamSubquestion[];
}

export async function fetchExamById(id: string): Promise<ExamSet | null> {
  const { data, error } = await supabase.from('exam_sets').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data as ExamSet | null;
}

export async function fetchExamAttempts(userId: string, examId?: string): Promise<ExamAttempt[]> {
  let q = supabase.from('exam_attempts').select('*').eq('user_id', userId).order('started_at', { ascending: false });
  if (examId) q = q.eq('exam_id', examId);
  const { data, error } = await q;
  if (error) throw error;
  return data as ExamAttempt[];
}

export async function createExamAttempt(
  userId: string,
  examId: string,
  mode: 'study' | 'exam',
): Promise<string> {
  const { data, error } = await supabase
    .from('exam_attempts')
    .insert({ user_id: userId, exam_id: examId, mode })
    .select()
    .single();
  if (error) throw error;
  return data.id;
}

export async function saveExamAnswer(
  userId: string,
  attemptId: string,
  answer: {
    questionId?: string | null;
    subquestionId?: string | null;
    answer: unknown;
    isCorrect?: boolean | null;
    marksAwarded?: number;
    timeSpentSeconds?: number;
  },
): Promise<void> {
  const { error } = await supabase.from('exam_answers').insert({
    user_id: userId,
    attempt_id: attemptId,
    question_id: answer.questionId ?? null,
    subquestion_id: answer.subquestionId ?? null,
    answer: answer.answer,
    is_correct: answer.isCorrect ?? null,
    marks_awarded: answer.marksAwarded ?? 0,
    time_spent_seconds: answer.timeSpentSeconds ?? 0,
  });
  if (error) throw error;
}

export async function completeExamAttempt(
  attemptId: string,
  userId: string,
  updates: { status: 'completed'; score: number; percentage: number; timeUsedSeconds: number; completedAt: string },
): Promise<void> {
  const { error } = await supabase
    .from('exam_attempts')
    .update({
      status: updates.status,
      score: updates.score,
      percentage: updates.percentage,
      time_used_seconds: updates.timeUsedSeconds,
      completed_at: updates.completedAt,
    })
    .eq('id', attemptId);
  if (error) throw error;
  await checkAndAwardAchievements(userId, { justExamComplete: true });
}

export async function fetchExamAnswers(attemptId: string): Promise<ExamAnswer[]> {
  const { data, error } = await supabase.from('exam_answers').select('*').eq('attempt_id', attemptId);
  if (error) throw error;
  return data as ExamAnswer[];
}
