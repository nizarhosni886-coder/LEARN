import { useState } from 'react';
import { Lightbulb, CheckCircle2, XCircle, ChevronRight, BookOpen } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { MathText } from '@/components/MathText';
import { DifficultyDots } from '@/components/ui/Mastery';
import {
  checkMultipleChoice, checkNumeric, checkTrueFalse, checkText, getExerciseConfig,
} from '@/lib/answers';
import { getExerciseParts, sourceTypeLabel, type ExercisePartConfig } from '@/lib/exercise-types';
import { isCodeExerciseType } from '@/lib/subject-behavior';
import { CodeExerciseRunner } from '@/components/lab/CodeExerciseRunner';
import { recordExerciseAttempt, updateAttemptConfidence } from '@/lib/data';
import { ConfidencePrompt } from '@/components/ui/ConfidencePrompt';
import type { Exercise } from '@/types';

function evaluatePart(p: ExercisePartConfig, userVal: string | number | boolean | undefined): boolean {
  if (p.question_type === 'numeric') {
    return checkNumeric(String(userVal ?? ''), String(p.answer ?? ''), p.tolerance ?? 0.01).correct;
  }
  if (p.question_type === 'true_false') {
    return checkTrueFalse(userVal as boolean, p.answer as boolean).correct;
  }
  if (p.question_type === 'multiple_choice') {
    return checkMultipleChoice(userVal as number, p.correctIndex ?? 0).correct;
  }
  if (p.question_type === 'text') {
    return checkText(String(userVal ?? ''), String(p.answer ?? '')).correct;
  }
  return false;
}

export function ExerciseRunner({
  exercise,
  reason,
  index,
  total,
  onAnswer,
  onNext,
  onNavigate,
  sessionId,
  collectionTitle,
  itemLabel,
}: {
  exercise: Exercise;
  reason?: string;
  index: number;
  total: number;
  onAnswer: (isCorrect: boolean) => Promise<void>;
  onNext: () => void;
  onNavigate: (p: string) => void;
  sessionId: string | null;
  collectionTitle?: string;
  itemLabel?: string;
}) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [answer, setAnswer] = useState<string | number | boolean | null>(null);
  const [partAnswers, setPartAnswers] = useState<Record<number, string | number | boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{ correct: boolean; explanation?: string } | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const [solutionShown, setSolutionShown] = useState(false);
  const [partResults, setPartResults] = useState<Record<number, boolean>>({});
  const [startTime] = useState(Date.now());
  const [lastAttemptId, setLastAttemptId] = useState<string | null>(null);
  const [showConfidence, setShowConfidence] = useState(false);
  const [confidenceDone, setConfidenceDone] = useState(false);

  const config = getExerciseConfig(exercise);
  const hints = exercise.hints ?? [];
  const parts = getExerciseParts(exercise.config);
  const isMultiPart = exercise.question_type === 'multi_part' && parts.length > 0;

  const sourceLabel = sourceTypeLabel(exercise.source_type ?? null);

  if (isCodeExerciseType(exercise.question_type)) {
    return (
      <CodeExerciseRunner
        exercise={exercise}
        sessionId={sessionId}
        onDone={async (ok) => {
          await onAnswer(ok);
          onNext();
        }}
        onNavigate={onNavigate}
      />
    );
  }

  const evaluate = (): { correct: boolean; explanation?: string; partResults?: Record<number, boolean> } => {
    if (isMultiPart) {
      const results: Record<number, boolean> = {};
      let allCorrect = true;
      for (let i = 0; i < parts.length; i++) {
        const ok = evaluatePart(parts[i], partAnswers[i]);
        results[i] = ok;
        if (!ok) allCorrect = false;
      }
      setPartResults(results);
      return {
        correct: allCorrect,
        partResults: results,
        explanation: allCorrect ? exercise.solution ?? undefined : (exercise.common_mistakes?.[0] ?? 'Vérifie chaque partie.'),
      };
    }

    if (answer === null || answer === '') return { correct: false, explanation: 'Réponse vide.' };

    if (exercise.question_type === 'multiple_choice') {
      return checkMultipleChoice(answer as number, config.correctIndex ?? 0);
    }
    if (exercise.question_type === 'numeric') {
      return checkNumeric(String(answer), String(config.answer ?? ''), config.tolerance ?? 0.01);
    }
    if (exercise.question_type === 'true_false') {
      return checkTrueFalse(answer as boolean, (exercise.config as { answer: boolean }).answer);
    }
    if (exercise.question_type === 'text') {
      return checkText(String(answer), exercise.solution ?? String(config.answer ?? ''));
    }
    return { correct: false };
  };

  const handleSubmit = async () => {
    const res = evaluate();
    if (exercise.solution && !res.explanation) res.explanation = exercise.solution;
    if (!res.correct && exercise.common_mistakes?.[0]) {
      res.explanation = `${exercise.common_mistakes[0]}. ${res.explanation ?? ''}`.trim();
    }
    setResult(res);
    setSubmitted(true);
    await onAnswer(res.correct);

    if (user) {
      const recorded = await recordExerciseAttempt(user.id, exercise, {
        isCorrect: res.correct,
        answer: isMultiPart ? partAnswers : answer,
        hintsUsed: hintsShown,
        timeSpentSeconds: Math.round((Date.now() - startTime) / 1000),
        sessionId,
      });
      setLastAttemptId(recorded.attemptId);
      const shouldAsk =
        !res.correct || hintsShown > 0 || Math.random() < 0.35;
      setShowConfidence(shouldAsk);
    }
  };

  const handleConfidence = async (level: number) => {
    if (lastAttemptId) {
      await updateAttemptConfidence(lastAttemptId, level).catch(() => {});
    }
    setShowConfidence(false);
    setConfidenceDone(true);
  };

  const handleSkipConfidence = () => {
    setShowConfidence(false);
    setConfidenceDone(true);
  };

  const handleNext = () => {
    setAnswer(null);
    setPartAnswers({});
    setPartResults({});
    setSubmitted(false);
    setResult(null);
    setHintsShown(0);
    setSolutionShown(false);
    setLastAttemptId(null);
    setShowConfidence(false);
    setConfidenceDone(false);
    onNext();
  };

  const canSubmit = isMultiPart
    ? parts.every((_, i) => partAnswers[i] !== undefined && partAnswers[i] !== '')
    : answer !== null && answer !== '';

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-sm font-medium text-content-muted">{index + 1} / {total}</span>
        <div className="flex-1 h-2 rounded-full bg-surface-muted overflow-hidden">
          <div className="h-full bg-primary-600 rounded-full transition-all" style={{ width: `${(index / total) * 100}%` }} />
        </div>
      </div>

      <div className="card p-6">
        {collectionTitle && (
          <p className="text-xs font-medium text-primary-600 dark:text-primary-400 mb-3">
            {collectionTitle}{itemLabel ? ` · ${itemLabel}` : ''}
          </p>
        )}
        {reason && (
          <div className="rounded-xl bg-surface-muted px-4 py-2.5 mb-4">
            <p className="text-xs text-content-muted">
              <span className="font-semibold text-content">{t('practice.whyQuestion')}</span> {reason}
            </p>
          </div>
        )}

        <div className="flex items-center gap-2 mb-4">
          <DifficultyDots level={exercise.difficulty} />
          {sourceLabel && <span className="badge text-[10px]">{sourceLabel}</span>}
          <span className="text-xs text-content-subtle ml-auto">{exercise.estimated_seconds}s</span>
        </div>

        <div className="text-content text-lg leading-relaxed mb-6">
          <MathText>{exercise.body}</MathText>
        </div>

        {isMultiPart ? (
          <div className="space-y-4">
            {parts.map((part, i) => (
              <div key={i} className={`border-l-2 pl-4 ${submitted ? (partResults[i] ? 'border-success-500' : 'border-error-500') : 'border-primary-300 dark:border-primary-500/40'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <p className="text-sm font-semibold text-content">{part.label}</p>
                  {submitted && (
                    partResults[i]
                      ? <CheckCircle2 className="w-4 h-4 text-success-500" />
                      : <XCircle className="w-4 h-4 text-error-500" />
                  )}
                </div>
                {part.body && <p className="text-sm text-content-muted mb-2"><MathText>{part.body}</MathText></p>}
                {part.question_type === 'numeric' && (
                  <input
                    type="number"
                    value={partAnswers[i] as string ?? ''}
                    onChange={(e) => setPartAnswers((p) => ({ ...p, [i]: e.target.value }))}
                    disabled={submitted}
                    className="input max-w-xs"
                  />
                )}
                {part.question_type === 'true_false' && (
                  <div className="flex gap-2">
                    <button type="button" onClick={() => !submitted && setPartAnswers((p) => ({ ...p, [i]: true }))} className={`btn ${partAnswers[i] === true ? 'bg-primary-600 text-white' : 'btn-secondary'}`}>Vrai</button>
                    <button type="button" onClick={() => !submitted && setPartAnswers((p) => ({ ...p, [i]: false }))} className={`btn ${partAnswers[i] === false ? 'bg-primary-600 text-white' : 'btn-secondary'}`}>Faux</button>
                  </div>
                )}
                {part.question_type === 'multiple_choice' && part.options && (
                  <div className="space-y-2">
                    {part.options.map((opt, j) => (
                      <button
                        key={j}
                        type="button"
                        onClick={() => !submitted && setPartAnswers((p) => ({ ...p, [i]: j }))}
                        className={`w-full text-left rounded-xl border px-4 py-2 text-sm ${partAnswers[i] === j ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10' : 'border-border-strong'}`}
                      >
                        <MathText>{opt}</MathText>
                      </button>
                    ))}
                  </div>
                )}
                {part.question_type === 'text' && (
                  <textarea
                    value={partAnswers[i] as string ?? ''}
                    onChange={(e) => setPartAnswers((p) => ({ ...p, [i]: e.target.value }))}
                    disabled={submitted}
                    className="input min-h-[80px]"
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <>
            {exercise.question_type === 'multiple_choice' && (
              <div className="space-y-2">
                {config.options?.map((opt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => !submitted && setAnswer(i)}
                    disabled={submitted}
                    className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-colors ${
                      answer === i ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10' : 'border-border-strong bg-surface hover:bg-surface-hover'
                    } ${submitted && i === config.correctIndex ? 'border-success-500 bg-success-50 dark:bg-success-500/10' : ''} ${
                      submitted && answer === i && i !== config.correctIndex ? 'border-error-500 bg-error-50 dark:bg-error-500/10' : ''
                    }`}
                  >
                    <MathText>{opt}</MathText>
                  </button>
                ))}
              </div>
            )}
            {exercise.question_type === 'numeric' && (
              <input type="number" value={answer as string ?? ''} onChange={(e) => setAnswer(e.target.value)} disabled={submitted} placeholder="Nombre" className="input max-w-xs" onKeyDown={(e) => e.key === 'Enter' && !submitted && canSubmit && handleSubmit()} />
            )}
            {exercise.question_type === 'true_false' && (
              <div className="flex gap-2">
                <button type="button" onClick={() => !submitted && setAnswer(true)} disabled={submitted} className={`btn ${answer === true ? 'bg-primary-600 text-white' : 'btn-secondary'}`}>Vrai</button>
                <button type="button" onClick={() => !submitted && setAnswer(false)} disabled={submitted} className={`btn ${answer === false ? 'bg-primary-600 text-white' : 'btn-secondary'}`}>Faux</button>
              </div>
            )}
            {exercise.question_type === 'text' && (
              <textarea value={answer as string ?? ''} onChange={(e) => setAnswer(e.target.value)} disabled={submitted} placeholder="Ta réponse…" className="input min-h-[100px]" />
            )}
          </>
        )}

        {submitted && result && (
          <div className={`mt-4 rounded-xl p-4 animate-fade-in ${result.correct ? 'bg-success-50 dark:bg-success-500/10' : 'bg-error-50 dark:bg-error-500/10'}`}>
            <div className="flex items-center gap-2 mb-2">
              {result.correct ? <CheckCircle2 className="w-5 h-5 text-success-600 dark:text-success-400" /> : <XCircle className="w-5 h-5 text-error-600 dark:text-error-400" />}
              <p className={`font-semibold ${result.correct ? 'text-success-700 dark:text-success-400' : 'text-error-700 dark:text-error-400'}`}>
                {result.correct ? t('practice.correctMsg') : t('practice.notQuite')}
              </p>
            </div>
            {result.explanation && <p className="text-sm text-content-muted"><MathText>{result.explanation}</MathText></p>}
            {!result.correct && exercise.solution_steps && exercise.solution_steps.length > 0 && (
              <div className="mt-3">
                <p className="text-xs font-semibold text-content mb-1">{t('practice.solutionSteps')}</p>
                <ol className="space-y-1">
                  {exercise.solution_steps.map((step, i) => (
                    <li key={i} className="text-sm text-content-muted flex gap-2"><span>{i + 1}.</span><MathText>{step}</MathText></li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}

        {!submitted && hints.length > 0 && (
          <div className="mt-4">
            {hintsShown < hints.length && (
              <button type="button" onClick={() => setHintsShown(hintsShown + 1)} className="btn-ghost text-sm">
                <Lightbulb className="w-4 h-4" /> {hintsShown === 0 ? t('common.showHint') : t('common.anotherHint')}
              </button>
            )}
            {hints.slice(0, hintsShown).map((hint, i) => (
              <p key={i} className="text-sm text-content-muted mt-2 italic"><span className="text-accent-500">{t('common.hint')} {i + 1}:</span> <MathText>{hint}</MathText></p>
            ))}
          </div>
        )}

        {!submitted && hintsShown >= hints.length && hints.length > 0 && !solutionShown && (
          <button type="button" onClick={() => setSolutionShown(true)} className="btn-ghost text-sm mt-2">
            <BookOpen className="w-4 h-4" /> {t('common.showSolution')}
          </button>
        )}
        {submitted && !result?.correct && !solutionShown && exercise.solution && (
          <button type="button" onClick={() => setSolutionShown(true)} className="btn-ghost text-sm mt-2">
            <BookOpen className="w-4 h-4" /> {t('common.showSolution')}
          </button>
        )}
        {solutionShown && exercise.solution && (
          <div className="mt-3 rounded-xl bg-secondary-50 dark:bg-secondary-500/10 p-4">
            <p className="text-xs font-semibold text-secondary-600 dark:text-secondary-400 mb-1">{t('common.showSolution')}</p>
            <MathText>{exercise.solution}</MathText>
          </div>
        )}

        {submitted && showConfidence && (
          <ConfidencePrompt onSelect={handleConfidence} onSkip={handleSkipConfidence} />
        )}

        <div className="mt-6 flex gap-3 flex-wrap">
          {!submitted ? (
            <button type="button" onClick={handleSubmit} disabled={!canSubmit} className="btn-primary">{t('common.submit')}</button>
          ) : !showConfidence ? (
            <button type="button" onClick={handleNext} className="btn-primary">
              {index + 1 >= total ? 'Terminer' : t('common.next')} <ChevronRight className="w-4 h-4" />
            </button>
          ) : null}
          <button type="button" onClick={() => onNavigate('/practice')} className="btn-ghost">{t('common.exit')}</button>
        </div>
      </div>
    </div>
  );
}
