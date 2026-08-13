import { useEffect, useState, useMemo, useCallback } from 'react';
import { ChevronRight, BookOpen, Clock, CheckCircle2, Circle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import {
  fetchSubjects, fetchChapters, fetchTopics, fetchConcepts, fetchLessonsByConcept,
  fetchLessonProgress, fetchLessonById, fetchLessonBlocks, fetchConceptById, upsertLessonProgress, completeLesson,
  fetchPrerequisiteChapters, fetchPrerequisiteConcepts, fetchConceptMastery, fetchBacExercisesForConcept,
  fetchBacExerciseContext,
} from '@/lib/data';
import type { Subject, Chapter, Topic, Concept, Lesson, LessonProgress, LessonBlock, Exercise } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';
import { LessonRenderer } from '@/components/LessonRenderer';
import { MathText } from '@/components/MathText';
import { ChapterPrerequisiteHint, ConceptPrerequisiteList } from '@/components/ui/Prerequisites';
import { BacQuestionsPanel } from '@/components/ui/BacQuestions';
import { SubjectLocaleBadges } from '@/components/ui/ContentLocaleBadge';
import { useI18n } from '@/context/I18nContext';
import { groupSubjectsByFamily, getSubjectMeta, getSubjectFamily, sortInformatiqueTracks } from '@/lib/subject-behavior';
import type { SubjectFamily } from '@/lib/subject-registry';

export function LearnPage({ onNavigate, subjectId }: { onNavigate: (p: string) => void; subjectId?: string }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(subjectId ?? null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [topics, setTopics] = useState<Record<string, Topic[]>>({});
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [concepts, setConcepts] = useState<Record<string, Concept[]>>({});
  const [lessons, setLessons] = useState<Record<string, Lesson[]>>({});
  const [progress, setProgress] = useState<LessonProgress[]>([]);
  const [chapterPrereqNames, setChapterPrereqNames] = useState<Record<string, string[]>>({});
  const [bacExercises, setBacExercises] = useState<Record<string, Exercise[]>>({});
  const [bacExamMeta, setBacExamMeta] = useState<Record<string, { examId: string; title: string }>>({});

  useEffect(() => {
    (async () => {
      try {
        const subs = await fetchSubjects();
        setSubjects(subs);
        if (!selectedSubject && subs.length > 0) {
          setSelectedSubject(subs[0].id);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load content');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!user) return;
    fetchLessonProgress(user.id).then(setProgress).catch(() => {});
  }, [user]);

  useEffect(() => {
    if (!selectedSubject) return;
    (async () => {
      try {
        const chaps = await fetchChapters(selectedSubject);
        setChapters(chaps);
        // Load topics for all chapters
        const topicMap: Record<string, Topic[]> = {};
        for (const ch of chaps) {
          topicMap[ch.id] = await fetchTopics(ch.id);
        }
        setTopics(topicMap);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load chapters');
      }
    })();
  }, [selectedSubject]);

  const loadChapterPrerequisites = async (chapterId: string) => {
    if (chapterPrereqNames[chapterId]) return;
    try {
      const prereqs = await fetchPrerequisiteChapters(chapterId);
      setChapterPrereqNames((prev) => ({
        ...prev,
        [chapterId]: prereqs.map((p) => p.name),
      }));
    } catch {
      /* optional */
    }
  };

  const loadConcepts = async (topicId: string) => {
    if (concepts[topicId]) return;
    const cons = await fetchConcepts(topicId);
    setConcepts((prev) => ({ ...prev, [topicId]: cons }));
    const lessonMap: Record<string, Lesson[]> = {};
    const bacMap: Record<string, Exercise[]> = {};
    const examMeta: Record<string, { examId: string; title: string }> = {};
    for (const con of cons) {
      lessonMap[con.id] = await fetchLessonsByConcept(con.id);
      const bac = await fetchBacExercisesForConcept(con.id);
      bacMap[con.id] = bac;
      if (bac[0]) {
        const ctx = await fetchBacExerciseContext(bac[0].id);
        if (ctx) examMeta[con.id] = { examId: ctx.exam.id, title: ctx.exam.title };
      }
    }
    setLessons((prev) => ({ ...prev, ...lessonMap }));
    setBacExercises((prev) => ({ ...prev, ...bacMap }));
    setBacExamMeta((prev) => ({ ...prev, ...examMeta }));
  };

  if (loading) return <LoadingState label={t('app.loading')} />;
  if (error) return <ErrorState message={error} />;

  if (subjects.length === 0) {
    return (
      <div className="animate-fade-in">
        <PageHeader title={t('learn.title')} subtitle={t('learn.subtitle')} />
        <EmptyState title={t('learn.noSubjects')} description={t('learn.noSubjectsDesc')} />
      </div>
    );
  }

  const getLessonProgress = (lessonId: string): LessonProgress | undefined =>
    progress.find((p) => p.lesson_id === lessonId);

  const groupedSubjects = groupSubjectsByFamily(subjects);
  const selectedSubjectRow = subjects.find((s) => s.id === selectedSubject) ?? null;
  const selectedMeta = selectedSubjectRow ? getSubjectMeta(selectedSubjectRow) : null;
  const familyOrder: SubjectFamily[] = ['stem', 'tic', 'language'];

  return (
    <div className="animate-fade-in">
      <PageHeader title={t('learn.title')} subtitle={t('learn.subtitle')} />

      <div className="space-y-4 mb-6">
        {familyOrder.map((family) => {
          const items = family === 'tic'
            ? sortInformatiqueTracks(groupedSubjects[family])
            : groupedSubjects[family];
          if (items.length === 0) return null;
          return (
            <div key={family}>
              <p className="text-xs font-semibold uppercase tracking-wide text-content-muted mb-2">
                {t(`subjects.family.${family}`)}
              </p>
              <div className="flex gap-2 flex-wrap">
                {items.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => setSelectedSubject(sub.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      selectedSubject === sub.id
                        ? 'bg-primary-600 text-white'
                        : 'bg-surface text-content-muted hover:bg-surface-hover border border-border'
                    }`}
                    style={selectedSubject === sub.id && sub.color ? { backgroundColor: sub.color } : undefined}
                  >
                    {sub.name.replace(/^Informatique — /, '')}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {selectedSubjectRow && (
        <div className="mb-4">
          <SubjectLocaleBadges subject={selectedSubjectRow} />
        </div>
      )}

      {selectedMeta && selectedMeta.family !== 'stem' && (
        <div className="rounded-xl border border-border bg-surface-muted/40 px-4 py-3 mb-4 text-sm text-content-muted">
          {selectedMeta.pedagogicalMode === 'programming'
            ? t('learn.informatiqueProgrammingNote')
            : selectedMeta.pedagogicalMode === 'web_lab'
              ? t('learn.informatiqueWebNote')
              : selectedMeta.pedagogicalMode === 'database'
                ? t('learn.informatiqueBddNote')
                : selectedMeta.pedagogicalMode === 'algo_theory'
                  ? t('learn.informatiqueAlgoNote')
                  : selectedMeta.pedagogicalMode === 'systems_theory'
                    ? t('learn.informatiqueSystemesNote')
                    : selectedMeta.pedagogicalMode === 'chemistry'
                      ? t('learn.chemistryNote')
                      : selectedMeta.family === 'language'
                        ? t('learn.languageNote')
                        : t('learn.informatiqueAlgoNote')}
          <span className="ml-2 text-xs text-content-subtle">
            · {t('subjects.contentLocale')}: {selectedMeta.contentLocale.toUpperCase()}
          </span>
        </div>
      )}

      {chapters.length === 0 ? (
        <EmptyState title={t('learn.noChapters')} description={t('learn.noChaptersDesc')} />
      ) : (
        <div className="space-y-3">
          {chapters.map((chapter) => (
            <div key={chapter.id} className="card overflow-hidden">
              <button
                onClick={() => {
                  const next = expandedChapter === chapter.id ? null : chapter.id;
                  setExpandedChapter(next);
                  if (next) void loadChapterPrerequisites(chapter.id);
                }}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-surface-hover transition-colors"
              >
                <ChevronRight className={`w-5 h-5 text-content-subtle transition-transform ${expandedChapter === chapter.id ? 'rotate-90' : ''}`} />
                <div className="flex-1">
                  <p className="font-semibold text-content">{chapter.name}</p>
                  {chapter.description && <p className="text-xs text-content-muted mt-0.5">{chapter.description}</p>}
                </div>
              </button>

              {expandedChapter === chapter.id && (
                <div className="border-t border-border">
                  <ChapterPrerequisiteHint
                    prerequisiteNames={chapterPrereqNames[chapter.id] ?? []}
                    prerequisitesText={chapter.prerequisites_text}
                  />
                  {(topics[chapter.id] ?? []).map((topic) => (
                    <div key={topic.id}>
                      <button
                        onClick={() => {
                          setExpandedTopic(expandedTopic === topic.id ? null : topic.id);
                          loadConcepts(topic.id);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-surface-hover transition-colors border-b border-border"
                      >
                        <ChevronRight className={`w-4 h-4 text-content-subtle transition-transform ml-2 ${expandedTopic === topic.id ? 'rotate-90' : ''}`} />
                        <span className="text-sm font-medium text-content flex-1">{topic.name}</span>
                      </button>

                      {expandedTopic === topic.id && (concepts[topic.id] ?? []).map((concept) => (
                        <div key={concept.id} className="pl-10 pr-4 py-2 border-b border-border last:border-0">
                          <p className="text-xs font-semibold text-content-muted uppercase tracking-wide mb-2">{concept.name}</p>
                          {(lessons[concept.id] ?? []).map((lesson) => {
                            const prog = getLessonProgress(lesson.id);
                            return (
                              <button
                                key={lesson.id}
                                onClick={() => onNavigate(`/learn/lesson/${lesson.id}`)}
                                className="w-full flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-surface-hover transition-colors text-left group"
                              >
                                {prog?.status === 'completed' ? (
                                  <CheckCircle2 className="w-4 h-4 text-success-500 flex-shrink-0" />
                                ) : prog?.status === 'in_progress' ? (
                                  <Clock className="w-4 h-4 text-accent-500 flex-shrink-0" />
                                ) : (
                                  <Circle className="w-4 h-4 text-content-subtle flex-shrink-0" />
                                )}
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm text-content group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{lesson.title}</p>
                                  <p className="text-xs text-content-subtle">{lesson.estimated_minutes} min</p>
                                </div>
                              </button>
                            );
                          })}
                          {(lessons[concept.id] ?? []).length === 0 && (
                            <p className="text-xs text-content-subtle px-3 py-1">{t('learn.noBlocks')}</p>
                          )}
                          {selectedSubjectRow && getSubjectFamily(selectedSubjectRow) === 'stem' && (
                          <BacQuestionsPanel
                            exercises={bacExercises[concept.id] ?? []}
                            onStartExercise={(id) => onNavigate(`/practice/session?mode=bac&exercise=${id}`)}
                            examId={bacExamMeta[concept.id]?.examId}
                            examTitle={bacExamMeta[concept.id]?.title}
                            onStartFullExam={(id) => onNavigate(`/exams/${id}/study`)}
                          />
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function LessonPage({
  lessonId,
  onNavigate,
  initialBlockIndex: urlBlockIndex,
}: {
  lessonId: string;
  onNavigate: (p: string) => void;
  initialBlockIndex?: number;
}) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [blocks, setBlocks] = useState<LessonBlock[]>([]);
  const [concept, setConcept] = useState<Concept | null>(null);
  const [prerequisites, setPrerequisites] = useState<Concept[]>([]);
  const [mastery, setMastery] = useState<Awaited<ReturnType<typeof fetchConceptMastery>>>([]);
  const [bacExercises, setBacExercises] = useState<Exercise[]>([]);
  const [bacExamMeta, setBacExamMeta] = useState<{ examId: string; title: string } | null>(null);
  const [initialBlockIndex, setInitialBlockIndex] = useState(0);
  const [checkpointDone, setCheckpointDone] = useState<Set<string>>(new Set());

  const checkpointIds = useMemo(
    () => blocks.filter((b) => b.block_type === 'checkpoint').map((b) => b.id),
    [blocks],
  );
  const allCheckpointsAttempted = checkpointIds.length === 0 || checkpointIds.every((id) => checkpointDone.has(id));

  const handleBlockViewed = useCallback((index: number) => {
    if (!user || blocks.length === 0) return;
    const pct = Math.round(((index + 1) / blocks.length) * 100);
    void upsertLessonProgress(user.id, lessonId, {
      status: 'in_progress',
      completion_pct: pct,
      last_block_index: index,
    });
  }, [user, lessonId, blocks.length]);

  const handleCheckpointAnswered = useCallback((blockId: string) => {
    setCheckpointDone((prev) => new Set(prev).add(blockId));
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const les = await fetchLessonById(lessonId);
        if (!les) {
          setError('Lesson not found.');
          return;
        }
        setLesson(les);
        const bls = await fetchLessonBlocks(lessonId);
        setBlocks(bls);
        const con = await fetchConceptById(les.concept_id);
        setConcept(con);
        const [prereqs, mast, prog] = await Promise.all([
          fetchPrerequisiteConcepts(les.concept_id),
          user ? fetchConceptMastery(user.id) : Promise.resolve([]),
          user ? fetchLessonProgress(user.id) : Promise.resolve([]),
        ]);
        setPrerequisites(prereqs);
        setMastery(mast);

        const saved = prog.find((p) => p.lesson_id === lessonId);
        const resumeIndex = urlBlockIndex ?? saved?.last_block_index ?? 0;
        if (resumeIndex > 0) {
          setInitialBlockIndex(resumeIndex);
        }

        if (user && !saved) {
          await upsertLessonProgress(user.id, lessonId, {
            status: 'in_progress',
            completion_pct: 0,
            last_block_index: 0,
          });
        }

        if (con) {
          const bac = await fetchBacExercisesForConcept(con.id);
          setBacExercises(bac);
          if (bac[0]) {
            const ctx = await fetchBacExerciseContext(bac[0].id);
            if (ctx) setBacExamMeta({ examId: ctx.exam.id, title: ctx.exam.title });
          }
        }

      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load lesson');
      } finally {
        setLoading(false);
      }
    })();
  }, [lessonId, user, urlBlockIndex]);

  const handleComplete = async () => {
    if (!user) return;
    await completeLesson(user.id, lessonId);
    onNavigate('/learn');
  };

  if (loading) return <LoadingState label={t('common.loading')} />;
  if (error) return <ErrorState message={error} onRetry={() => onNavigate('/learn')} />;
  if (!lesson) return <ErrorState message={t('learn.lessonNotFound')} onRetry={() => onNavigate('/learn')} />;

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <button onClick={() => onNavigate('/learn')} className="btn-ghost mb-4 text-sm">
        <ChevronRight className="w-4 h-4 rotate-180" /> {t('learn.backToCourses')}
      </button>

      <div className="mb-6">
        <p className="text-xs text-content-subtle mb-1">{concept?.name ?? ''}</p>
        <h1 className="text-2xl font-bold text-content">{lesson.title}</h1>
        {lesson.summary && <p className="text-content-muted mt-2"><MathText>{lesson.summary}</MathText></p>}
      </div>

      <ConceptPrerequisiteList prerequisites={prerequisites} mastery={mastery} className="mb-6" />

      <BacQuestionsPanel
        exercises={bacExercises}
        onStartExercise={(id) => onNavigate(`/practice/session?mode=bac&exercise=${id}`)}
        examId={bacExamMeta?.examId}
        examTitle={bacExamMeta?.title}
        onStartFullExam={(id) => onNavigate(`/exams/${id}/study`)}
      />

      <LessonRenderer
        blocks={blocks}
        conceptId={lesson.concept_id}
        conceptSlug={concept?.slug}
        initialBlockIndex={initialBlockIndex}
        onBlockViewed={handleBlockViewed}
        onCheckpointAnswered={handleCheckpointAnswered}
        onNavigate={onNavigate}
      />

      {!allCheckpointsAttempted && checkpointIds.length > 0 && (
        <p className="text-sm text-warning-600 mt-4">
          {t('learn.checkpointsRequired', { n: String(checkpointIds.length - checkpointDone.size) })}
        </p>
      )}

      <div className="mt-8 flex gap-3 flex-wrap">
        <button
          onClick={handleComplete}
          disabled={!allCheckpointsAttempted}
          className="btn-primary disabled:opacity-50"
        >
          <CheckCircle2 className="w-4 h-4" /> {t('learn.markComplete')}
        </button>
        <button
          onClick={() => onNavigate(`/practice/session?mode=focus&concept=${lesson.concept_id}`)}
          className="btn-secondary"
        >
          {t('learn.practiceExercises')}
        </button>
      </div>
    </div>
  );
}

