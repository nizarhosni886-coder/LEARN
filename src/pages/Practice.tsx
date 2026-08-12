import { useEffect, useState } from 'react';
import { Zap, Target, AlertTriangle, Shuffle, Flame, RefreshCw, ArrowRight, Clock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { fetchAllExercises, fetchConceptMastery, fetchMistakes, fetchDueReviewItems, fetchConceptById } from '@/lib/data';
import { selectAdaptiveExercises, PRACTICE_MODES, type PracticeMode } from '@/lib/adaptive';
import type { Exercise, ConceptMastery, Mistake, ReviewItem, Concept } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';
import { DifficultyDots } from '@/components/ui/Mastery';

const iconMap: Record<string, typeof Zap> = { Zap, Target, AlertTriangle, Shuffle, Flame, RefreshCw };

export function PracticePage({ onNavigate, mode: queryMode }: { onNavigate: (p: string) => void; mode?: string }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [allExercises, setAllExercises] = useState<Exercise[]>([]);
  const [mastery, setMastery] = useState<ConceptMastery[]>([]);
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [dueReviews, setDueReviews] = useState<ReviewItem[]>([]);
  const [conceptMap, setConceptMap] = useState<Record<string, Concept>>({});

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const [exercises, mast, mists, reviews] = await Promise.all([
          fetchAllExercises(200),
          fetchConceptMastery(user.id),
          fetchMistakes(user.id),
          fetchDueReviewItems(user.id),
        ]);
        setAllExercises(exercises);
        setMastery(mast);
        setMistakes(mists);
        setDueReviews(reviews);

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

  if (loading) return <LoadingState label="Loading practice options..." />;
  if (error) return <ErrorState message={error} />;

  const startSession = (mode: PracticeMode, conceptId?: string) => {
    const params = new URLSearchParams({ mode });
    if (conceptId) params.set('concept', conceptId);
    onNavigate(`/practice/session?${params.toString()}`);
  };

  const modes: PracticeMode[] = ['quick', 'focus', 'weakness', 'mixed', 'challenge', 'review'];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Practice" subtitle="Choose a practice mode to sharpen your skills." />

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
      <h3 className="font-semibold text-content">{config.label}</h3>
      <p className="text-sm text-content-muted mt-1">{config.description}</p>
      <div className="flex items-center gap-3 mt-4 text-xs text-content-subtle">
        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {config.questionCount} questions</span>
        {!isDisabled && <ArrowRight className="w-4 h-4 ml-auto group-hover:translate-x-0.5 transition-transform" />}
      </div>
    </button>
  );
})}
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

export function PracticeSessionPage({ onNavigate, mode, conceptId }: { onNavigate: (p: string) => void; mode: string; conceptId?: string }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });
  const [startTime] = useState(Date.now());

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const allEx = await fetchAllExercises(200);
        const mast = await fetchConceptMastery(user.id);
        const mists = await fetchMistakes(user.id);

        let selected: Exercise[] = [];
        let selReasons: Record<string, string> = {};

        if (mode === 'focus' && conceptId) {
          selected = allEx.filter((e) => e.concept_id === conceptId);
          selReasons = Object.fromEntries(selected.map((e) => [e.id, 'Focus session on this concept.']));
        } else if (mode === 'review') {
          const reviews = await fetchDueReviewItems(user.id);
          const reviewConcepts = reviews.map((r) => r.concept_id);
          selected = allEx.filter((e) => e.concept_id && reviewConcepts.includes(e.concept_id));
          selReasons = Object.fromEntries(selected.map((e) => [e.id, 'Scheduled for review.']));
        } else {
          const selection = selectAdaptiveExercises(allEx, { mastery: mast, mistakes: mists, recentExerciseIds: [] }, PRACTICE_MODES[mode as PracticeMode]?.questionCount ?? 7, mode as PracticeMode);
          selected = selection.exercises;
          selReasons = selection.reasons;
        }

        if (selected.length === 0) {
          setError('No exercises found for this mode. Try another practice mode.');
          return;
        }

        setExercises(selected);
        setReasons(selReasons);

        const sid = await createPracticeSession(user.id, mode, selected.map((e) => e.concept_id).filter(Boolean) as string[], selected.length);
        setSessionId(sid);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to start session');
      } finally {
        setLoading(false);
      }
    })();
  }, [user, mode, conceptId]);

  if (loading) return <LoadingState label="Preparing your practice session..." />;
  if (error) return <ErrorState message={error} onRetry={() => onNavigate('/practice')} />;
  if (exercises.length === 0) return <EmptyState title="No exercises" description="No exercises available for this session." />;

  if (currentIndex >= exercises.length) {
    // Session complete
    const totalTime = Math.round((Date.now() - startTime) / 1000);
    if (sessionId && user) {
      updatePracticeSession(sessionId, {
        answered: answers.total,
        correct: answers.correct,
        completed_at: new Date().toISOString(),
      });
    }
    return (
      <div className="max-w-2xl mx-auto animate-fade-in">
        <div className="card p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-success-50 dark:bg-success-500/10 flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-success-600 dark:text-success-400" />
          </div>
          <h1 className="text-2xl font-bold text-content">Session Complete!</h1>
          <p className="text-content-muted mt-2">You answered {answers.correct} out of {answers.total} correctly.</p>
          <div className="grid grid-cols-3 gap-4 mt-6">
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
      index={currentIndex}
      total={exercises.length}
      onAnswer={async (isCorrect) => {
        setAnswers((prev) => ({ correct: prev.correct + (isCorrect ? 1 : 0), total: prev.total + 1 }));
      }}
      onNext={() => setCurrentIndex((i) => i + 1)}
      onNavigate={onNavigate}
      sessionId={sessionId}
    />
  );
}

// ─── Exercise Runner Component ───────────────────────────────────

import { checkMultipleChoice, checkNumeric, checkTrueFalse, checkText, getExerciseConfig } from '@/lib/answers';
import { recordExerciseAttempt, createPracticeSession, updatePracticeSession } from '@/lib/data';
import { Lightbulb, CheckCircle2, XCircle, ChevronRight } from 'lucide-react';

function ExerciseRunner({
  exercise, reason, index, total, onAnswer, onNext, onNavigate, sessionId,
}: {
  exercise: Exercise;
  reason?: string;
  index: number;
  total: number;
  onAnswer: (isCorrect: boolean) => Promise<void>;
  onNext: () => void;
  onNavigate: (p: string) => void;
  sessionId: string | null;
}) {
  const { user } = useAuth();
  const [answer, setAnswer] = useState<string | number | boolean | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{ correct: boolean; explanation?: string } | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const [startTime] = useState(Date.now());

  const config = getExerciseConfig(exercise);
  const hints = exercise.hints ?? [];

  const handleSubmit = async () => {
    if (answer === null || answer === '') return;
    let res: { correct: boolean; explanation?: string };

    if (exercise.question_type === 'multiple_choice') {
      res = checkMultipleChoice(answer as number, config.correctIndex ?? 0);
    } else if (exercise.question_type === 'numeric') {
      res = checkNumeric(String(answer), String(config.answer ?? ''), config.tolerance ?? 0.01);
    } else if (exercise.question_type === 'true_false') {
      res = checkTrueFalse(answer as boolean, (exercise.config as { answer: boolean }).answer);
    } else if (exercise.question_type === 'text') {
      res = checkText(String(answer), exercise.solution ?? '');
    } else {
      res = { correct: false };
    }

    if (exercise.solution && !res.explanation) res.explanation = exercise.solution;
    setResult(res);
    setSubmitted(true);
    await onAnswer(res.correct);

    // Record the attempt
    if (user) {
      await recordExerciseAttempt(user.id, exercise, {
        isCorrect: res.correct,
        answer,
        hintsUsed: hintsShown,
        timeSpentSeconds: Math.round((Date.now() - startTime) / 1000),
        sessionId,
      });
    }
  };

  const handleNext = () => {
    setAnswer(null);
    setSubmitted(false);
    setResult(null);
    setHintsShown(0);
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Progress bar */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-sm font-medium text-content-muted">{index + 1} / {total}</span>
        <div className="flex-1 h-2 rounded-full bg-surface-muted overflow-hidden">
          <div className="h-full bg-primary-600 rounded-full transition-all" style={{ width: `${((index) / total) * 100}%` }} />
        </div>
      </div>

      <div className="card p-6">
        {reason && (
          <div className="rounded-xl bg-surface-muted px-4 py-2.5 mb-4">
            <p className="text-xs text-content-muted">
              <span className="font-semibold text-content">Why this question:</span> {reason}
            </p>
          </div>
        )}

        <div className="flex items-center gap-2 mb-4">
          <DifficultyDots level={exercise.difficulty} />
          {exercise.is_demo && <span className="badge-demo">Demo</span>}
          <span className="text-xs text-content-subtle ml-auto">{exercise.estimated_seconds}s est.</span>
        </div>

        <p className="text-content text-lg leading-relaxed mb-6">{exercise.body}</p>

        {/* Answer input */}
        {exercise.question_type === 'multiple_choice' && (
          <div className="space-y-2">
            {config.options?.map((opt, i) => (
              <button
                key={i}
                onClick={() => !submitted && setAnswer(i)}
                disabled={submitted}
                className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-colors ${
                  answer === i
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
                    : 'border-border-strong bg-surface hover:bg-surface-hover'
                } ${submitted && i === config.correctIndex ? 'border-success-500 bg-success-50 dark:bg-success-500/10' : ''} ${
                  submitted && answer === i && i !== config.correctIndex ? 'border-error-500 bg-error-50 dark:bg-error-500/10' : ''
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {exercise.question_type === 'numeric' && (
          <input
            type="number"
            value={answer as string ?? ''}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={submitted}
            placeholder="Enter a number"
            className="input max-w-xs"
            onKeyDown={(e) => e.key === 'Enter' && !submitted && handleSubmit()}
          />
        )}

        {exercise.question_type === 'true_false' && (
          <div className="flex gap-2">
            <button onClick={() => !submitted && setAnswer(true)} disabled={submitted} className={`btn ${answer === true ? 'bg-primary-600 text-white' : 'btn-secondary'}`}>True</button>
            <button onClick={() => !submitted && setAnswer(false)} disabled={submitted} className={`btn ${answer === false ? 'bg-primary-600 text-white' : 'btn-secondary'}`}>False</button>
          </div>
        )}

        {exercise.question_type === 'text' && (
          <textarea
            value={answer as string ?? ''}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={submitted}
            placeholder="Type your answer..."
            className="input min-h-[100px]"
          />
        )}

        {/* Result */}
        {submitted && result && (
          <div className={`mt-4 rounded-xl p-4 animate-fade-in ${result.correct ? 'bg-success-50 dark:bg-success-500/10' : 'bg-error-50 dark:bg-error-500/10'}`}>
            <div className="flex items-center gap-2 mb-2">
              {result.correct ? <CheckCircle2 className="w-5 h-5 text-success-600 dark:text-success-400" /> : <XCircle className="w-5 h-5 text-error-600 dark:text-error-400" />}
              <p className={`font-semibold ${result.correct ? 'text-success-700 dark:text-success-400' : 'text-error-700 dark:text-error-400'}`}>
                {result.correct ? 'Correct!' : 'Not quite.'}
              </p>
            </div>
            {result.explanation && <p className="text-sm text-content-muted">{result.explanation}</p>}
            {!result.correct && exercise.solution_steps && exercise.solution_steps.length > 0 && (
              <div className="mt-3">
                <p className="text-xs font-semibold text-content mb-1">Solution steps:</p>
                <ol className="space-y-1">
                  {exercise.solution_steps.map((step, i) => (
                    <li key={i} className="text-sm text-content-muted flex gap-2">
                      <span className="text-content-subtle">{i + 1}.</span> {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}

        {/* Hints */}
        {!submitted && hints.length > 0 && (
          <div className="mt-4">
            {hintsShown < hints.length && (
              <button onClick={() => setHintsShown(hintsShown + 1)} className="btn-ghost text-sm">
                <Lightbulb className="w-4 h-4" /> {hintsShown === 0 ? 'Show hint' : 'Another hint'}
              </button>
            )}
            {hints.slice(0, hintsShown).map((hint, i) => (
              <p key={i} className="text-sm text-content-muted mt-2 italic animate-fade-in">
                <span className="text-accent-500">Hint {i + 1}:</span> {hint}
              </p>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          {!submitted ? (
            <button onClick={handleSubmit} disabled={answer === null || answer === ''} className="btn-primary">
              Submit answer
            </button>
          ) : (
            <button onClick={handleNext} className="btn-primary">
              {index + 1 >= total ? 'Finish' : 'Next question'} <ChevronRight className="w-4 h-4" />
            </button>
          )}
          <button onClick={() => onNavigate('/practice')} className="btn-ghost">Exit</button>
        </div>
      </div>
    </div>
  );
}
