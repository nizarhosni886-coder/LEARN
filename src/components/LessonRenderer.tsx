import { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Lightbulb, HelpCircle, Sparkles, AlertTriangle } from 'lucide-react';
import type { LessonBlock } from '@/types';
import { LazyInteractiveGraph, LazyInteractiveSimulation } from '@/components/viz/LazyViz';
import { MathText } from '@/components/MathText';
import { checkMultipleChoice, checkNumeric, checkTrueFalse, checkText } from '@/lib/answers';
import { recordConceptPractice } from '@/lib/data';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { renderChemText, equationArrow } from '@/lib/chem-render';
import { CodeExerciseRunner } from '@/components/lab/CodeExerciseRunner';
import type { Exercise } from '@/types';

function HeadingBlock({ data }: { data: Record<string, unknown> }) {
  return <h2 className="text-xl font-bold text-content mt-6 mb-3"><MathText>{data.text as string}</MathText></h2>;
}

function ExplanationBlock({ data }: { data: Record<string, unknown> }) {
  return <p className="text-content-muted leading-relaxed"><MathText>{data.text as string}</MathText></p>;
}

function FormulaBlock({ data }: { data: Record<string, unknown> }) {
  return (
    <div className="formula-card">
      <div className="formula-card__expression">
        <MathText mode="display">{data.text as string}</MathText>
      </div>
      {Boolean(data.meaning) && (
        <p className="formula-card__meta">
          <strong>Signification :</strong>{' '}
          <MathText as="span">{String(data.meaning)}</MathText>
        </p>
      )}
      {Boolean(data.variables) && (
        <p className="formula-card__meta">
          <strong>Variables :</strong>{' '}
          <MathText as="span">{String(data.variables)}</MathText>
        </p>
      )}
      {Boolean(data.conditions) && (
        <p className="formula-card__meta">
          <strong>Conditions :</strong>{' '}
          <MathText as="span">{String(data.conditions)}</MathText>
        </p>
      )}
      {Boolean(data.manipulation) && (
        <p className="formula-card__meta">
          <strong>Utilisation :</strong>{' '}
          <MathText as="span">{String(data.manipulation)}</MathText>
        </p>
      )}
    </div>
  );
}

function CommonMistakesBlock({ data }: { data: Record<string, unknown> }) {
  const { t } = useI18n();
  const mistakes = data.mistakes as string[];
  return (
    <div className="card p-5 my-4 border-l-4 border-warning-500">
      <h4 className="font-semibold text-content mb-2">{t('lesson.commonMistakes')}</h4>
      <ul className="space-y-1 text-sm text-content-muted">
        {mistakes.map((m, i) => (
          <li key={i} className="flex gap-2"><span className="text-warning-500">⚠</span><MathText>{m}</MathText></li>
        ))}
      </ul>
    </div>
  );
}

function RecognitionGuideBlock({ data }: { data: Record<string, unknown> }) {
  const { t } = useI18n();
  return (
    <div className="card p-5 my-4 border-l-4 border-primary-500">
      <h4 className="font-semibold text-content mb-2">{t('lesson.recognition')}</h4>
      <p className="text-sm text-content-muted mb-3"><MathText>{data.recognition as string}</MathText></p>
      {Boolean(data.bacApplication) && (
        <>
          <h4 className="font-semibold text-content mb-1 text-sm">{t('lesson.bacApplication')}</h4>
          <p className="text-sm text-content-muted"><MathText>{data.bacApplication as string}</MathText></p>
        </>
      )}
    </div>
  );
}

function SourceReferenceBlock({ data }: { data: Record<string, unknown> }) {
  const verification = data.verification_state as string | undefined;
  return (
    <div className="rounded-xl border border-dashed border-border px-4 py-3 my-3 text-sm text-content-muted">
      {Boolean(data.document) && <p className="font-medium text-content mb-1">Référence curriculum</p>}
      {Boolean(data.document) && <p>{data.document as string}</p>}
      {Boolean(data.pages) && <p>{data.pages as string}</p>}
      {Boolean(data.reference_implementation) && (
        <p className="text-xs mt-1">
          <span className="font-medium">Réf. syntaxe :</span> {String(data.reference_implementation)}
        </p>
      )}
      {Boolean(data.practical_implementation) && (
        <p className="text-xs mt-1">
          <span className="font-medium">Implémentation pratique :</span> {String(data.practical_implementation)}
        </p>
      )}
      <MathText>{String(data.text ?? '')}</MathText>
      {Boolean(data.note) && <p className="mt-1 italic">{data.note as string}</p>}
      {verification === 'ocr_unverified' && (
        <p className="mt-2 flex items-center gap-1 text-warning-600 text-xs">
          <AlertTriangle className="w-3.5 h-3.5" /> OCR non vérifié — ne pas traiter comme fait pédagogique.
        </p>
      )}
    </div>
  );
}

function ChemicalEquationBlock({ data }: { data: Record<string, unknown> }) {
  const reactants = String(data.reactants ?? '');
  const products = String(data.products ?? '');
  const conditions = data.conditions as string | undefined;
  const display = (data.note as string) || equationArrow(reactants, products, conditions);
  return (
    <div className="formula-card my-4 text-center">
      <p className="text-lg font-medium text-content tracking-wide">{renderChemText(display)}</p>
      {Boolean(data.note) && data.note !== display && (
        <p className="text-xs text-content-muted mt-2">{String(data.note)}</p>
      )}
    </div>
  );
}

function ReactionDiagramBlock({ data }: { data: Record<string, unknown> }) {
  return (
    <div className="card p-5 my-4 border-l-4 border-emerald-500">
      <h4 className="font-semibold text-content mb-2">{String(data.title ?? 'Diagramme de réaction')}</h4>
      {Boolean(data.description) && <p className="text-sm text-content-muted"><MathText>{String(data.description)}</MathText></p>}
      {Boolean(data.note) && <p className="text-xs text-content-subtle mt-2 italic">{String(data.note)}</p>}
    </div>
  );
}

function MolarCalculationBlock({ data }: { data: Record<string, unknown> }) {
  const steps = data.steps as string[] | undefined;
  return (
    <div className="card p-5 my-4 border-l-4 border-teal-500">
      <h4 className="font-semibold text-content mb-2">{String(data.title ?? 'Calcul molaire')}</h4>
      {steps && (
        <ol className="list-decimal list-inside space-y-1 text-sm text-content-muted">
          {steps.map((s, i) => <li key={i}><MathText>{s}</MathText></li>)}
        </ol>
      )}
      {Boolean(data.unit) && <p className="text-xs text-content-subtle mt-2">Unité : {String(data.unit)}</p>}
    </div>
  );
}

function ConcentrationCalculationBlock({ data }: { data: Record<string, unknown> }) {
  return (
    <div className="card p-5 my-4 border-l-4 border-cyan-500">
      <h4 className="font-semibold text-content mb-2">{String(data.title ?? 'Calcul de concentration')}</h4>
      {Boolean(data.formula) && <p className="text-sm text-content-muted"><MathText>{String(data.formula)}</MathText></p>}
      {Boolean(data.note) && <p className="text-xs text-content-subtle mt-2">{String(data.note)}</p>}
    </div>
  );
}

function ExperimentalDataBlock({ data }: { data: Record<string, unknown> }) {
  const columns = data.columns as string[] | undefined;
  const rows = data.rows as (string | number)[][] | undefined;
  return (
    <div className="card p-5 my-4 overflow-x-auto">
      <h4 className="font-semibold text-content mb-3">{String(data.title ?? 'Données expérimentales')}</h4>
      {columns && rows && (
        <table className="w-full text-sm text-left border border-border rounded-lg overflow-hidden">
          <thead className="bg-surface-muted">
            <tr>{columns.map((c) => <th key={c} className="px-3 py-2 font-medium">{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri} className="border-t border-border">
                {row.map((cell, ci) => <td key={ci} className="px-3 py-2">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {Boolean(data.interpretation) && (
        <p className="text-sm text-content-muted mt-3"><MathText>{String(data.interpretation)}</MathText></p>
      )}
    </div>
  );
}

function GenericSubjectBlock({ data, label }: { data: Record<string, unknown>; label: string }) {
  const { t } = useI18n();
  const text = (data.text as string) ?? (data.title as string) ?? '';
  const note = data.note as string | undefined;
  return (
    <div className="card p-5 my-4 border-l-4 border-secondary-500">
      <h4 className="font-semibold text-content mb-2">{label}</h4>
      {text && <p className="text-sm text-content-muted"><MathText>{text}</MathText></p>}
      {note && <p className="text-xs text-content-subtle mt-2 italic">{note}</p>}
      {Array.isArray(data.items) && data.items.length === 0 && (
        <p className="text-xs text-content-subtle mt-2">{t('subjects.contentPending')}</p>
      )}
    </div>
  );
}

function LabInstructionsBlock({ data, conceptId }: { data: Record<string, unknown>; conceptId?: string }) {
  const { t } = useI18n();
  const env = String(data.environment ?? 'python');
  const labHref = conceptId
    ? `#/practice/session?mode=lab&concept=${conceptId}`
    : env === 'qt'
      ? '#/lab'
      : '#/lab';
  return (
    <div className="rounded-xl bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20 p-4 my-4">
      <h4 className="font-semibold text-teal-800 dark:text-teal-300 mb-2">{t('subjects.labInstructions')}</h4>
      <p className="text-sm text-content-muted"><MathText>{String(data.text ?? '')}</MathText></p>
      <a href={labHref} className="inline-block text-sm text-teal-700 dark:text-teal-300 font-medium mt-3 hover:underline">
        → {t('lab.title')}
      </a>
    </div>
  );
}

function WorkedExampleBlock({ data }: { data: Record<string, unknown> }) {
  const title = data.title as string;
  const steps = data.steps as string[];
  return (
    <div className="card p-5 my-4">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-accent-500" />
        <h4 className="font-semibold text-content">{title}</h4>
      </div>
      <ol className="space-y-2">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 text-sm text-content-muted">
            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-surface-muted flex items-center justify-center text-xs font-semibold text-content">
              {i + 1}
            </span>
            <span className="pt-0.5"><MathText as="span">{step}</MathText></span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function InteractiveGraphBlock({ data }: { data: Record<string, unknown> }) {
  const config = data.config as { vizType: string; sliders?: Array<{ key: string; label: string; min: number; max: number; step: number; default: number }>; tangentX?: number };
  if (!config) return null;
  return (
    <div className="card p-5 my-4">
      <h4 className="font-semibold text-content mb-3">{data.title as string}</h4>
      <LazyInteractiveGraph config={config} />
      {Array.isArray(data.annotations) && (data.annotations as string[]).length > 0 && (
        <ul className="mt-3 space-y-1">
          {(data.annotations as string[]).map((note, i) => (
            <li key={i} className="text-xs text-content-muted flex gap-2">
              <span className="text-primary-500">•</span>
              <MathText as="span">{note}</MathText>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function InteractiveSimulationBlock({ data, conceptSlug }: { data: Record<string, unknown>; conceptSlug?: string }) {
  const { t } = useI18n();
  const config = data.config as { simType: string; controls?: Array<{ key: string; label: string; min: number; max: number; step: number; default: number }> };
  if (!config) return null;
  const chemLink = (data.chemLabLink as string) ?? (conceptSlug ? `#/chem-lab?concept=${conceptSlug}` : undefined);
  return (
    <div className="card p-5 my-4">
      <h4 className="font-semibold text-content mb-3">{data.title as string}</h4>
      <LazyInteractiveSimulation config={config} />
      {chemLink && (
        <a href={chemLink} className="inline-block text-sm text-emerald-700 dark:text-emerald-300 font-medium mt-3 hover:underline">
          → {t('chemLab.openFullLab')}
        </a>
      )}
      {Array.isArray(data.annotations) && (data.annotations as string[]).length > 0 && (
        <ul className="mt-3 space-y-1">
          {(data.annotations as string[]).map((note, i) => (
            <li key={i} className="text-xs text-content-muted flex gap-2">
              <span className="text-secondary-500">•</span>
              <MathText as="span">{note}</MathText>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PredictionBlock({ data }: { data: Record<string, unknown> }) {
  const { t } = useI18n();
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="rounded-xl border-2 border-dashed border-primary-300 dark:border-primary-500/30 p-5 my-4">
      <div className="flex items-center gap-2 mb-2">
        <HelpCircle className="w-4 h-4 text-primary-500" />
        <span className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">{t('lesson.predict')}</span>
      </div>
      <p className="text-content mb-3"><MathText>{data.question as string}</MathText></p>
      {!revealed ? (
        <button onClick={() => setRevealed(true)} className="btn-secondary text-sm">
          <Lightbulb className="w-4 h-4" /> {t('lesson.reveal')}
        </button>
      ) : (
        <p className="text-sm text-content-muted italic"><MathText>{data.hint as string}</MathText></p>
      )}
    </div>
  );
}

function SummaryBlock({ data }: { data: Record<string, unknown> }) {
  const { t } = useI18n();
  const points = data.points as string[];
  return (
    <div className="rounded-xl bg-secondary-50 dark:bg-secondary-500/10 p-5 my-4">
      <h4 className="font-semibold text-content mb-2">{t('lesson.summary')}</h4>
      <ul className="space-y-1.5">
        {points.map((point, i) => (
          <li key={i} className="flex gap-2 text-sm text-content-muted">
            <CheckCircle2 className="w-4 h-4 text-secondary-500 flex-shrink-0 mt-0.5" />
            <MathText as="span">{point}</MathText>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CodeStarterBlock({
  data,
  conceptId,
  onNavigate,
}: {
  data: Record<string, unknown>;
  conceptId?: string;
  onNavigate?: (p: string) => void;
}) {
  const env = String(data.environment ?? '');
  if (!data.runnable || !env) {
    return <GenericSubjectBlock data={data} label="code starter" />;
  }

  const synthetic: Exercise = {
    id: `inline-${conceptId ?? 'lesson'}`,
    concept_id: conceptId ?? null,
    skill_id: null,
    subject_id: null,
    question_type: 'text',
    difficulty: 2,
    source_id: null,
    source_year: null,
    bac_status: null,
    estimated_seconds: 600,
    tags: [],
    prerequisite_skill_ids: [],
    body: String(data.title ?? 'Atelier code'),
    figures: [],
    config: {
      environment: env,
      starter_code: data.text,
      html: data.html,
      css: data.css,
      js: data.js,
    },
    solution: null,
    solution_steps: [],
    hints: (data.hints as string[]) ?? [],
    common_mistakes: [],
    is_demo: true,
  };

  return (
    <div className="my-4">
      <CodeExerciseRunner
        exercise={synthetic}
        onDone={() => {}}
        onNavigate={onNavigate ?? (() => {})}
        persist={false}
      />
    </div>
  );
}

function QuestionBlock({
  data,
  isCheckpoint = false,
  conceptId,
  blockId,
  onCheckpointAnswered,
}: {
  data: Record<string, unknown>;
  isCheckpoint?: boolean;
  conceptId?: string;
  blockId?: string;
  onCheckpointAnswered?: (blockId: string) => void;
}) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [answer, setAnswer] = useState<string | number | boolean | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{ correct: boolean; explanation?: string } | null>(null);
  const [hintsShown, setHintsShown] = useState(0);

  const qType = data.questionType as string;
  const hints = (data.hints as string[]) ?? [];

  const handleSubmit = async () => {
    let res: { correct: boolean; explanation?: string };
    if (qType === 'multiple_choice') {
      res = checkMultipleChoice(answer as number, data.correctIndex as number);
      if (data.explanation) res.explanation = data.explanation as string;
    } else if (qType === 'numeric') {
      res = checkNumeric(String(answer ?? ''), String(data.answer), (data.tolerance as number) ?? 0.01);
      if (data.explanation) res.explanation = data.explanation as string;
    } else if (qType === 'true_false') {
      res = checkTrueFalse(answer as boolean, data.answer as boolean);
      if (data.explanation) res.explanation = data.explanation as string;
    } else if (qType === 'text' || qType === 'short_answer') {
      res = checkText(String(answer ?? ''), String(data.answer ?? ''));
      if (data.explanation) res.explanation = data.explanation as string;
    } else if (qType === 'multi_part') {
      res = { correct: false, explanation: 'Type multi_part — utiliser l\'atelier exercices.' };
    } else {
      res = { correct: false, explanation: 'Type non supporté.' };
    }
    setResult(res);
    setSubmitted(true);
    if (isCheckpoint && blockId) onCheckpointAnswered?.(blockId);
    if (user && conceptId) {
      await recordConceptPractice(user.id, conceptId, {
        isCorrect: res.correct,
        hintsUsed: hintsShown,
        difficulty: isCheckpoint ? 3 : 2,
      });
    }
  };

  const canSubmit = answer !== null && answer !== '';

  return (
    <div className={`card p-5 my-4 ${isCheckpoint ? 'border-primary-300 dark:border-primary-500/30' : ''}`}>
      <div className="flex items-center gap-2 mb-3">
        {isCheckpoint ? (
          <CheckCircle2 className="w-4 h-4 text-primary-500" />
        ) : (
          <HelpCircle className="w-4 h-4 text-content-subtle" />
        )}
        <span className="text-xs font-semibold uppercase tracking-wide text-content-subtle">
          {isCheckpoint ? t('lesson.checkpoint') : t('lesson.practice')}
        </span>
      </div>
      <p className="text-content mb-4"><MathText>{data.question as string}</MathText></p>

      {/* Answer input */}
      {qType === 'multiple_choice' && (
        <div className="space-y-2">
          {(data.options as string[]).map((opt, i) => (
            <button
              key={i}
              onClick={() => !submitted && setAnswer(i)}
              disabled={submitted}
              className={`w-full text-left rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                answer === i
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10 text-content'
                  : 'border-border-strong bg-surface text-content-muted hover:bg-surface-hover'
              } ${submitted && i === data.correctIndex ? 'border-success-500 bg-success-50 dark:bg-success-500/10' : ''} ${
                submitted && answer === i && i !== data.correctIndex ? 'border-error-500 bg-error-50 dark:bg-error-500/10' : ''
              }`}
            >
              <MathText as="span">{opt}</MathText>
            </button>
          ))}
        </div>
      )}

      {qType === 'numeric' && (
        <input
          type="number"
          value={answer as string ?? ''}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={submitted}
          placeholder={t('lesson.enterAnswer')}
          className="input max-w-xs"
          onKeyDown={(e) => e.key === 'Enter' && canSubmit && handleSubmit()}
        />
      )}

      {qType === 'true_false' && (
        <div className="flex gap-2">
          <button
            onClick={() => !submitted && setAnswer(true)}
            disabled={submitted}
            className={`btn ${answer === true ? 'bg-primary-600 text-white' : 'btn-secondary'}`}
          >
            {t('lesson.true')}
          </button>
          <button
            onClick={() => !submitted && setAnswer(false)}
            disabled={submitted}
            className={`btn ${answer === false ? 'bg-primary-600 text-white' : 'btn-secondary'}`}
          >
            {t('lesson.false')}
          </button>
        </div>
      )}

      {(qType === 'text' || qType === 'short_answer') && (
        <input
          type="text"
          value={answer as string ?? ''}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={submitted}
          placeholder={t('lesson.enterAnswer')}
          className="input max-w-md"
          onKeyDown={(e) => e.key === 'Enter' && canSubmit && handleSubmit()}
        />
      )}

      {/* Result */}
      {submitted && result && (
        <div className={`mt-4 rounded-xl p-4 animate-fade-in ${result.correct ? 'bg-success-50 dark:bg-success-500/10' : 'bg-error-50 dark:bg-error-500/10'}`}>
          <p className={`font-semibold ${result.correct ? 'text-success-700 dark:text-success-400' : 'text-error-700 dark:text-error-400'}`}>
            {result.correct ? t('lesson.correct') : t('lesson.incorrect')}
          </p>
          {result.explanation && (
            <p className="text-sm text-content-muted mt-1"><MathText>{result.explanation}</MathText></p>
          )}
        </div>
      )}

      {/* Hints */}
      {hints.length > 0 && !submitted && (
        <div className="mt-3">
          {hintsShown < hints.length && (
            <button onClick={() => setHintsShown(hintsShown + 1)} className="btn-ghost text-sm">
              <Lightbulb className="w-4 h-4" /> {hintsShown === 0 ? t('lesson.showHint') : t('lesson.showAnotherHint')}
            </button>
          )}
          {hints.slice(0, hintsShown).map((hint, i) => (
            <p key={i} className="text-sm text-content-muted mt-2 italic animate-fade-in">
              <span className="text-accent-500">Indice {i + 1}:</span>{' '}
              <MathText as="span">{hint}</MathText>
            </p>
          ))}
        </div>
      )}

      {!submitted && (
        <button onClick={handleSubmit} disabled={!canSubmit} className="btn-primary mt-4">
          {t('lesson.submit')}
        </button>
      )}
    </div>
  );
}

export function LessonRenderer({
  blocks,
  conceptId,
  conceptSlug,
  initialBlockIndex = 0,
  onBlockViewed,
  onCheckpointAnswered,
  onNavigate,
}: {
  blocks: LessonBlock[];
  conceptId?: string;
  conceptSlug?: string;
  initialBlockIndex?: number;
  onBlockViewed?: (index: number) => void;
  onCheckpointAnswered?: (blockId: string) => void;
  onNavigate?: (p: string) => void;
}) {
  const { t } = useI18n();
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (initialBlockIndex > 0 && blockRefs.current[initialBlockIndex]) {
      blockRefs.current[initialBlockIndex]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [initialBlockIndex, blocks.length]);

  useEffect(() => {
    if (!onBlockViewed) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.blockIndex);
            if (!Number.isNaN(idx)) onBlockViewed(idx);
          }
        }
      },
      { threshold: 0.35 },
    );
    blockRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [blocks, onBlockViewed]);

  if (blocks.length === 0) {
    return <p className="text-content-muted text-sm">{t('learn.noBlocks')}</p>;
  }

  const renderBlock = (block: LessonBlock) => {
    switch (block.block_type) {
      case 'heading':
        return <HeadingBlock data={block.data} />;
      case 'explanation':
        return <ExplanationBlock data={block.data} />;
      case 'formula':
        return <FormulaBlock data={block.data} />;
      case 'worked_example':
        return <WorkedExampleBlock data={block.data} />;
      case 'interactive_graph':
        return <InteractiveGraphBlock data={block.data} />;
      case 'interactive_simulation':
        return <InteractiveSimulationBlock data={block.data} conceptSlug={conceptSlug} />;
      case 'prediction':
        return <PredictionBlock data={block.data} />;
      case 'summary':
        return <SummaryBlock data={block.data} />;
      case 'question':
        return <QuestionBlock data={block.data} conceptId={conceptId} blockId={block.id} onCheckpointAnswered={onCheckpointAnswered} />;
      case 'checkpoint':
        return <QuestionBlock data={block.data} isCheckpoint conceptId={conceptId} blockId={block.id} onCheckpointAnswered={onCheckpointAnswered} />;
      case 'common_mistakes':
        return <CommonMistakesBlock data={block.data} />;
      case 'recognition_guide':
        return <RecognitionGuideBlock data={block.data} />;
      case 'source_reference':
        return <SourceReferenceBlock data={block.data} />;
      case 'vocabulary':
        return <GenericSubjectBlock data={block.data} label="Vocabulaire" />;
      case 'grammar_rule':
        return <GenericSubjectBlock data={block.data} label="Grammaire" />;
      case 'reading_passage':
        return <GenericSubjectBlock data={block.data} label="Compréhension" />;
      case 'writing_prompt':
        return <GenericSubjectBlock data={block.data} label="Expression écrite" />;
      case 'model_answer':
        return <GenericSubjectBlock data={block.data} label="Modèle de réponse" />;
      case 'correction_rubric':
        return <GenericSubjectBlock data={block.data} label="Grille de correction" />;
      case 'chemical_equation':
        return <ChemicalEquationBlock data={block.data} />;
      case 'reaction_diagram':
        return <ReactionDiagramBlock data={block.data} />;
      case 'molar_calculation':
        return <MolarCalculationBlock data={block.data} />;
      case 'concentration_calculation':
        return <ConcentrationCalculationBlock data={block.data} />;
      case 'experimental_data':
        return <ExperimentalDataBlock data={block.data} />;
      case 'diagram':
      case 'definition':
      case 'algorithm_trace':
      case 'pseudo_code':
        return <GenericSubjectBlock data={block.data} label={block.block_type.replace(/_/g, ' ')} />;
      case 'lab_instructions':
        return <LabInstructionsBlock data={block.data} conceptId={conceptId} />;
      case 'code_starter':
        return <CodeStarterBlock data={block.data} conceptId={conceptId} onNavigate={onNavigate} />;
      case 'test_spec':
        return <GenericSubjectBlock data={block.data} label={block.block_type.replace(/_/g, ' ')} />;
      case 'image':
        return block.data.src ? (
          <figure className="my-4">
            <img src={String(block.data.src)} alt={String(block.data.alt ?? '')} className="rounded-xl max-w-full" />
            {Boolean(block.data.caption) && <figcaption className="text-xs text-content-muted mt-2">{String(block.data.caption)}</figcaption>}
          </figure>
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-3">
      {blocks.map((block, index) => (
        <div
          key={block.id}
          ref={(el) => { blockRefs.current[index] = el; }}
          data-block-index={index}
        >
          {renderBlock(block)}
        </div>
      ))}
    </div>
  );
}
