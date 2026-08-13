import { useEffect, useState } from 'react';
import { Zap, Target, AlertTriangle, Shuffle, Flame, RefreshCw, ArrowRight, Clock, Layers, RotateCcw } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import {
  fetchAllExercises, fetchConceptMastery, fetchMistakes, fetchDueReviewItems, fetchConceptById,
  createPracticeSession, updatePracticeSession, fetchExerciseCollections, fetchCollectionExercises,
  fetchSubjects, upsertCollectionProgress, fetchCollectionById, fetchExerciseById, fetchBacExerciseContext,
  fetchMistakeById, fetchLabExercises, fetchPrerequisiteConcepts, fetchConceptPrerequisites,
} from '@/lib/data';
import { buildRecoveryPlan } from '@/lib/diagnostics';
import { selectAdaptiveExercises, PRACTICE_MODES, type PracticeMode } from '@/lib/adaptive';
import { redirectToWeakestPrerequisite } from '@/lib/prerequisiteGraph';
import type { Exercise, ConceptMastery, Mistake, ReviewItem, Concept, ExerciseCollection, Subject } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';
import { ExerciseRunner } from '@/components/ExerciseRunner';
import { useI18n } from '@/context/I18nContext';
import { collectionSourceLabel } from '@/lib/exercise-types';
import { DifficultyDots } from '@/components/ui/Mastery';

const iconMap: Record<string, typeof Zap> = { Zap, Target, AlertTriangle, Shuffle, Flame, RefreshCw, Layers, RotateCcw };
export function PracticePage({ onNavigate, mode: queryMode, conceptId: queryConcept }: { onNavigate: (p: string) => void; mode?: string; conceptId?: string }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [allExercises, setAllExercises] = useState<Exercise[]>([]);
  const [mastery, setMastery] = useState<ConceptMastery[]>([]);
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [dueReviews, setDueReviews] = useState<ReviewItem[]>([]);
  const [conceptMap, setConceptMap] = useState<Record<string, Concept>>({});
  const [collections, setCollections] = useState<ExerciseCollection[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const [exercises, mast, mists, reviews, cols, subs] = await Promise.all([
          fetchAllExercises(200),
          fetchConceptMastery(user.id),
          fetchMistakes(user.id),
          fetchDueReviewItems(user.id),
          fetchExerciseCollections(),
          fetchSubjects(),
        ]);
        setAllExercises(exercises);
        setMastery(mast);
        setMistakes(mists);
        setDueReviews(reviews);
        setCollections(cols);
        setSubjects(subs);
        // Build concept map
        const conceptIds = new Set<string>();
        exercises.forEach((e) => e.concept_id && conceptIds.add(e.concept_id));
        const map: Record<string, Concept> = {};
        for (const id of conceptIds) {
          const c = await fetchConceptById(id);
          if (c) map[id] = c;
        }
        setConceptMap(map);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load practice data');
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  useEffect(() => {
    if (loading || !queryMode) return;
    const modes: PracticeMode[] = ['quick', 'focus', 'weakness', 'mixed', 'challenge', 'review'];
    if (modes.includes(queryMode as PracticeMode)) {
      const params = new URLSearchParams({ mode: queryMode });
      if (queryConcept) params.set('concept', queryConcept);
      onNavigate(`/practice/session?${params.toString()}`);
    }
  }, [loading, queryMode, queryConcept, onNavigate]);

  if (loading) return <LoadingState label={t('common.loading')} />;
  if (error) return <ErrorState message={error} />;

  const startSession = (mode: PracticeMode, conceptId?: string) => {
    const params = new URLSearchParams({ mode });
    if (conceptId) params.set('concept', conceptId);
    onNavigate(`/practice/session?${params.toString()}`);
  };

  const startCollection = (collectionId: string) => {
    onNavigate(`/practice/session?mode=collection&collection=${collectionId}`);
  };

  const subjectName = (id: string) => subjects.find((s) => s.id === id)?.name ?? '';
  const modes: PracticeMode[] = ['quick', 'focus', 'weakness', 'mixed', 'challenge', 'review'];
  const unresolvedCount = mistakes.filter((m) => !m.resolved).length;
  const dueCount = dueReviews.length;
  const weakIds = mastery.filter((m) => m.mastery_score < 60).map((m) => m.concept_id);
  const showRecovery = dueCount >= 3 || (dueCount >= 1 && weakIds.length >= 2);

  return (
    <div className="animate-fade-in">
      <PageHeader title={t('practice.title')} subtitle={t('practice.subtitle')} />

      {showRecovery && (
        <button
          onClick={() => onNavigate('/practice/session?mode=recovery')}
          className="card p-5 w-full text-left mb-6 border-2 border-accent-200 dark:border-accent-500/20 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-accent-50 dark:bg-accent-500/10 flex items-center justify-center text-accent-600">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-content">{t('dashboard.recoveryTitle')}</h3>
              <p className="text-sm text-content-muted mt-0.5">{t('diagnostics.recoveryNote')}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-content-subtle group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modes.map((mode) => {
  const config = PRACTICE_MODES[mode];
  const Icon = iconMap[config.icon] ?? Zap;
  const isDisabled = mode === 'review' && dueReviews.length === 0;
  const badge = mode === 'weakness' && mistakes.filter((m) => !m.resolved).length > 0
    ? `${mistakes.filter((m) => !m.resolved).length} mistakes`
    : mode === 'review' && dueReviews.length > 0
    ? `${dueReviews.length} due`
    : null;

  return (
    <button
      key={mode}
      onClick={() => !isDisabled && startSession(mode)}
      disabled={isDisabled}
      className={`card p-5 text-left transition-all group ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary-300 dark:hover:border-primary-500/30 hover:shadow-md'}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400">
          <Icon className="w-5 h-5" />
        </div>
        {badge && <span className="badge bg-accent-100 text-accent-700 dark:bg-accent-500/15 dark:text-accent-400">{badge}</span>}
      </div>
      <h3 className="font-semibold text-content">{t(`practice.modes.${mode}.label`)}</h3>
      <p className="text-sm text-content-muted mt-1">{t(`practice.modes.${mode}.desc`)}</p>
      <div className="flex items-center gap-3 mt-4 text-xs text-content-subtle">
        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {config.questionCount} questions</span>
        {!isDisabled && <ArrowRight className="w-4 h-4 ml-auto group-hover:translate-x-0.5 transition-transform" />}
      </div>
    </button>
  );
})}
      </div>

      {/* Exercise collections (séries, devoirs) */}
      <div className="mt-8">
        <h2 className="font-semibold text-content mb-1">{t('practice.collectionsTitle')}</h2>
        <p className="text-sm text-content-muted mb-4">{t('practice.collectionsDesc')}</p>
        {collections.length === 0 ? (
          <EmptyState title={t('practice.noCollections')} description={t('practice.noCollectionsDesc')} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {collections.map((col) => (
              <button
                key={col.id}
                onClick={() => startCollection(col.id)}
                className="card p-5 text-left hover:border-primary-300 dark:hover:border-primary-500/30 hover:shadow-md transition-all group"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="badge text-[10px]">{collectionSourceLabel(col.source_type)}</span>
                  <DifficultyDots level={col.difficulty} />
                </div>
                <h3 className="font-semibold text-content">{col.title}</h3>
                {col.description && <p className="text-sm text-content-muted mt-1 line-clamp-2">{col.description}</p>}
                <div className="flex items-center gap-3 mt-3 text-xs text-content-subtle">
                  <span>{subjectName(col.subject_id)}</span>
                  {col.intended_duration_minutes && (
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {col.intended_duration_minutes} min</span>
                  )}
                  <ArrowRight className="w-4 h-4 ml-auto group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Focus session concept picker */}
      <div className="mt-8">
        <h2 className="font-semibold text-content mb-4">Focus on a specific concept</h2>
        {allExercises.length === 0 ? (
          <EmptyState title="No exercises available" description="Exercises will appear here once content is added." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Array.from(new Set(allExercises.map((e) => e.concept_id).filter(Boolean) as string[])).map((conceptId) => {
              const concept = conceptMap[conceptId];
              const count = allExercises.filter((e) => e.concept_id === conceptId).length;
              const m = mastery.find((m) => m.concept_id === conceptId);
              return (
                <button
                  key={conceptId}
                  onClick={() => startSession('focus', conceptId)}
                  className="card p-4 text-left hover:bg-surface-hover transition-colors"
                >
                  <p className="font-medium text-content text-sm">{concept?.name ?? 'Unknown concept'}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-content-subtle">{count} exercises</span>
                    {m && <span className="text-xs font-semibold text-content">{m.mastery_score}%</span>}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Practice Session (Exercise Runner) ──────────────────────────

export function PracticeSessionPage({
  onNavigate,
  mode,
  conceptId,
  collectionId,
  exerciseId,
  mistakeId,
}: {
  onNavigate: (p: string) => void;
  mode: string;
  conceptId?: string;
  collectionId?: string;
  exerciseId?: string;
  mistakeId?: string;
}) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [itemLabels, setItemLabels] = useState<Record<string, string>>({});
  const [collectionTitle, setCollectionTitle] = useState<string | undefined>();
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });
  const [startTime] = useState(Date.now());
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const allEx = await fetchAllExercises(200);
        const mast = await fetchConceptMastery(user.id);
        const mists = await fetchMistakes(user.id);
        const prereqEdges = await fetchConceptPrerequisites();
        const prerequisiteMap = new Map<string, string[]>();
        for (const edge of prereqEdges) {
          const list = prerequisiteMap.get(edge.concept_id) ?? [];
          list.push(edge.prerequisite_concept_id);
          prerequisiteMap.set(edge.concept_id, list);
        }

        let selected: Exercise[] = [];
        let selReasons: Record<string, string> = {};
        let labels: Record<string, string> = {};

        if (mode === 'collection' && collectionId) {
          const items = await fetchCollectionExercises(collectionId);
          const col = await fetchCollectionById(collectionId);
          selected = items.map((i) => i.exercise);
          labels = Object.fromEntries(items.map((i) => [i.exercise.id, i.label ?? '']));
          selReasons = Object.fromEntries(selected.map((e) => [e.id, t('practice.collectionReason')]));
          setCollectionTitle(col?.title);
          setActiveCollectionId(collectionId);
        } else if (mode === 'bac' && exerciseId) {
          const ex = await fetchExerciseById(exerciseId);
          if (!ex) {
            setError(t('practice.noExercisesMode'));
            return;
          }
          selected = [ex];
          const ctx = await fetchBacExerciseContext(exerciseId);
          setCollectionTitle(ctx?.exam.title ?? ex.original_title ?? undefined);
          selReasons = { [ex.id]: t('practice.bacReason') };
        } else if (mode === 'mistake-replay' && mistakeId) {
          const mistake = await fetchMistakeById(mistakeId);
          if (!mistake) {
            setError(t('practice.noExercisesMode'));
            return;
          }
          const original = await fetchExerciseById(mistake.exercise_id);
          if (!original) {
            setError(t('practice.noExercisesMode'));
            return;
          }
          const similar = allEx
            .filter((e) => e.concept_id === mistake.concept_id && e.id !== original.id)
            .sort((a, b) => a.difficulty - b.difficulty);
          selected = similar.length > 0 ? [original, similar[0]] : [original];
          selReasons = {
            [original.id]: `${t('diagnostics.replayMistake')} — ${t('diagnostics.yourAnswer')}: ${JSON.stringify(mistake.user_answer)}`,
            ...(similar[0] ? { [similar[0].id]: t('diagnostics.replaySimilar') } : {}),
          };
          setCollectionTitle(t('diagnostics.replayMistake'));
        } else if (mode === 'recovery') {
          const reviews = await fetchDueReviewItems(user.id);
          const weakIds = mast.filter((m) => m.mastery_score < 60).map((m) => m.concept_id);
          const plan = buildRecoveryPlan({
            dueReviews: reviews,
            weakConceptIds: weakIds,
            conceptNames: Object.fromEntries(
              (await Promise.all(weakIds.slice(0, 5).map(async (id) => {
                const c = await fetchConceptById(id);
                return c ? [id, c.name] as const : null;
              }))).filter(Boolean) as [string, string][],
            ),
            unresolvedMistakes: mists.filter((m) => !m.resolved),
          });
          const picked: Exercise[] = [];
          for (const block of plan.slice(0, 3)) {
            if (block.action.includes('mistake-replay')) {
              const mid = block.action.split('mistake=')[1];
              const mistake = mid ? await fetchMistakeById(mid) : null;
              if (mistake) {
                const ex = await fetchExerciseById(mistake.exercise_id);
                if (ex) picked.push(ex);
              }
            } else if (block.action.includes('concept=')) {
              const cid = block.action.split('concept=')[1]?.split('&')[0];
              const ex = allEx.find((e) => e.concept_id === cid);
              if (ex) picked.push(ex);
            } else {
              const ex = allEx.find((e) => !picked.some((p) => p.id === e.id));
              if (ex) picked.push(ex);
            }
          }
          selected = picked.length > 0 ? picked : allEx.slice(0, 3);
          selReasons = Object.fromEntries(selected.map((e) => [e.id, t('dashboard.recoveryTitle')]));
          setCollectionTitle(t('dashboard.recoveryTitle'));
        } else if (mode === 'lab' && exerciseId) {
          const ex = await fetchExerciseById(exerciseId);
          if (!ex) {
            setError(t('practice.noExercisesMode'));
            return;
          }
          selected = [ex];
          selReasons = { [ex.id]: t('lab.sessionReason') };
          setCollectionTitle(t('lab.title'));
        } else if (mode === 'lab') {
          selected = await fetchLabExercises(conceptId);
          selReasons = Object.fromEntries(selected.map((e) => [e.id, t('lab.sessionReason')]));
          setCollectionTitle(t('lab.title'));
        } else if (mode === 'focus' && conceptId) {
          const prereqs = await fetchPrerequisiteConcepts(conceptId);
          const practiceConceptId = redirectToWeakestPrerequisite(
            conceptId,
            prereqs.map((p) => p.id),
            mast,
          );
          selected = allEx.filter((e) => e.concept_id === practiceConceptId);
          if (practiceConceptId !== conceptId) {
            selReasons = Object.fromEntries(selected.map((e) => [e.id, t('diagnostics.prerequisiteFirst')]));
          } else {
            selReasons = Object.fromEntries(selected.map((e) => [e.id, t('practice.focusReason')]));
          }
        } else if (mode === 'review') {
          const reviews = await fetchDueReviewItems(user.id);
          const reviewConcepts = conceptId
            ? [conceptId]
            : reviews.map((r) => r.concept_id);
          selected = allEx
            .filter((e) => e.concept_id && reviewConcepts.includes(e.concept_id))
            .slice(0, PRACTICE_MODES.review.questionCount);
          selReasons = Object.fromEntries(selected.map((e) => [e.id, t('review.sessionReason')]));
        } else {
          const selection = selectAdaptiveExercises(
            allEx,
            { mastery: mast, mistakes: mists, recentExerciseIds: [], prerequisiteMap },
            PRACTICE_MODES[mode as PracticeMode]?.questionCount ?? 7,
            mode as PracticeMode,
          );
          selected = selection.exercises;
          selReasons = selection.reasons;
        }

        if (selected.length === 0) {
          setError(t('practice.noExercisesMode'));
          return;
        }

        setExercises(selected);
        setReasons(selReasons);
        setItemLabels(labels);

        const sid = await createPracticeSession(
          user.id,
          mode,
          selected.map((e) => e.concept_id).filter(Boolean) as string[],
          selected.length,
          collectionId ? { collection_id: collectionId } : {},
        );
        setSessionId(sid);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to start session');
      } finally {
        setLoading(false);
      }
    })();
  }, [user, mode, conceptId, collectionId, exerciseId, mistakeId, t]);
  if (loading) return <LoadingState label={t('practice.preparingSession')} />;
  if (error) return <ErrorState message={error} onRetry={() => onNavigate('/practice')} />;
  if (exercises.length === 0) return <EmptyState title="No exercises" description="No exercises available for this session." />;

  if (currentIndex >= exercises.length) {
    const totalTime = Math.round((Date.now() - startTime) / 1000);
    const scorePct = answers.total > 0 ? Math.round((answers.correct / answers.total) * 100) : 0;
    if (sessionId && user) {
      updatePracticeSession(sessionId, {
        answered: answers.total,
        correct: answers.correct,
        completed_at: new Date().toISOString(),
      });
    }
    if (user && activeCollectionId) {
      upsertCollectionProgress(user.id, activeCollectionId, {
        exercises_completed: answers.total,
        exercises_correct: answers.correct,
        score_pct: scorePct,
        completed_at: new Date().toISOString(),
      }).catch(() => {});
    }
    return (
      <div className="max-w-2xl mx-auto animate-fade-in">
        <div className="card p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-success-50 dark:bg-success-500/10 flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-success-600 dark:text-success-400" />
          </div>
          <h1 className="text-2xl font-bold text-content">{t('practice.sessionComplete')}</h1>
          {collectionTitle && <p className="text-sm text-content-muted mt-1">{collectionTitle}</p>}
          <p className="text-content-muted mt-2">{t('practice.answered', { correct: answers.correct, total: answers.total })}</p>          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="rounded-xl bg-surface-muted p-4">
              <p className="text-2xl font-bold text-content">{Math.round((answers.correct / answers.total) * 100)}%</p>
              <p className="text-xs text-content-muted">Accuracy</p>
            </div>
            <div className="rounded-xl bg-surface-muted p-4">
              <p className="text-2xl font-bold text-content">{answers.correct}</p>
              <p className="text-xs text-content-muted">Correct</p>
            </div>
            <div className="rounded-xl bg-surface-muted p-4">
              <p className="text-2xl font-bold text-content">{Math.floor(totalTime / 60)}m</p>
              <p className="text-xs text-content-muted">Time</p>
            </div>
          </div>
          <div className="flex gap-3 justify-center mt-6">
            <button onClick={() => onNavigate('/practice')} className="btn-primary">New session</button>
            <button onClick={() => onNavigate('/dashboard')} className="btn-secondary">Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ExerciseRunner
      exercise={exercises[currentIndex]}
      reason={reasons[exercises[currentIndex].id]}
      collectionTitle={collectionTitle}
      itemLabel={itemLabels[exercises[currentIndex].id]}
      index={currentIndex}
      total={exercises.length}      onAnswer={async (isCorrect) => {
        setAnswers((prev) => ({ correct: prev.correct + (isCorrect ? 1 : 0), total: prev.total + 1 }));
      }}
      onNext={() => setCurrentIndex((i) => i + 1)}
      onNavigate={onNavigate}
      sessionId={sessionId}
    />
  );
}

