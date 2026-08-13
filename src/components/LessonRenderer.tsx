import { useState } from 'react';
import { CheckCircle2, Lightbulb, HelpCircle, Sparkles } from 'lucide-react';
import type { LessonBlock } from '@/types';
import { InteractiveGraph, InteractiveSimulation } from '@/components/Visualizations';
import { MathText } from '@/components/MathText';
import { checkMultipleChoice, checkNumeric, checkTrueFalse } from '@/lib/answers';
import { recordConceptPractice } from '@/lib/data';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';

function HeadingBlock({ data }: { data: Record<string, unknown> }) {
  return <h2 className="text-xl font-bold text-content mt-6 mb-3"><MathText>{data.text as string}</MathText></h2>;
}

function ExplanationBlock({ data }: { data: Record<string, unknown> }) {
  return <p className="text-content-muted leading-relaxed"><MathText>{data.text as string}</MathText></p>;
}

function FormulaBlock({ data }: { data: Record<string, unknown> }) {
  return (
    <div className="rounded-xl bg-surface-muted px-5 py-4 my-3 space-y-2">
      <div className="font-mono text-base text-content text-center"><MathText block>{data.text as string}</MathText></div>
      {Boolean(data.meaning) && <p className="text-sm text-content-muted"><strong>Signification :</strong> <MathText>{String(data.meaning)}</MathText></p>}
      {Boolean(data.variables) && <p className="text-sm text-content-muted"><strong>Variables :</strong> <MathText>{String(data.variables)}</MathText></p>}
      {Boolean(data.conditions) && <p className="text-sm text-content-muted"><strong>Conditions :</strong> <MathText>{String(data.conditions)}</MathText></p>}
      {Boolean(data.manipulation) && <p className="text-sm text-content-muted"><strong>Utilisation :</strong> <MathText>{String(data.manipulation)}</MathText></p>}
    </div>
  );
}

function CommonMistakesBlock({ data }: { data: Record<string, unknown> }) {
  const mistakes = data.mistakes as string[];
  return (
    <div className="card p-5 my-4 border-l-4 border-warning-500">
      <h4 className="font-semibold text-content mb-2">Erreurs fréquentes</h4>
      <ul className="space-y-1 text-sm text-content-muted">
        {mistakes.map((m, i) => (
          <li key={i} className="flex gap-2"><span className="text-warning-500">⚠</span><MathText>{m}</MathText></li>
        ))}
      </ul>
    </div>
  );
}

function RecognitionGuideBlock({ data }: { data: Record<string, unknown> }) {
  return (
    <div className="card p-5 my-4 border-l-4 border-primary-500">
      <h4 className="font-semibold text-content mb-2">Comment reconnaître ce type de question ?</h4>
      <p className="text-sm text-content-muted mb-3"><MathText>{data.recognition as string}</MathText></p>
      {Boolean(data.bacApplication) && (
        <>
          <h4 className="font-semibold text-content mb-1 text-sm">Application au BAC</h4>
          <p className="text-sm text-content-muted"><MathText>{data.bacApplication as string}</MathText></p>
        </>
      )}
    </div>
  );
}

function SourceReferenceBlock({ data }: { data: Record<string, unknown> }) {
  return (
    <div className="rounded-xl border border-border bg-surface-muted/50 px-4 py-3 my-4 text-xs text-content-muted">
      <p className="font-medium text-content mb-1">Référence curriculum</p>
      <p>{data.document as string}</p>
      <p>{data.pages as string}</p>
      {Boolean(data.note) && <p className="mt-1 italic">{data.note as string}</p>}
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
            <span className="pt-0.5">{step}</span>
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
      <InteractiveGraph config={config} />
      {Array.isArray(data.annotations) && (data.annotations as string[]).length > 0 && (
        <ul className="mt-3 space-y-1">
          {(data.annotations as string[]).map((note, i) => (
            <li key={i} className="text-xs text-content-muted flex gap-2">
              <span className="text-primary-500">•</span>
              {note}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function InteractiveSimulationBlock({ data }: { data: Record<string, unknown> }) {
  const config = data.config as { simType: string; controls?: Array<{ key: string; label: string; min: number; max: number; step: number; default: number }> };
  if (!config) return null;
  return (
    <div className="card p-5 my-4">
      <h4 className="font-semibold text-content mb-3">{data.title as string}</h4>
      <InteractiveSimulation config={config} />
      {Array.isArray(data.annotations) && (data.annotations as string[]).length > 0 && (
        <ul className="mt-3 space-y-1">
          {(data.annotations as string[]).map((note, i) => (
            <li key={i} className="text-xs text-content-muted flex gap-2">
              <span className="text-secondary-500">•</span>
              {note}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PredictionBlock({ data }: { data: Record<string, unknown> }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="rounded-xl border-2 border-dashed border-primary-300 dark:border-primary-500/30 p-5 my-4">
      <div className="flex items-center gap-2 mb-2">
        <HelpCircle className="w-4 h-4 text-primary-500" />
        <span className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">Predict</span>
      </div>
      <p className="text-content mb-3">{data.question as string}</p>
      {!revealed ? (
        <button onClick={() => setRevealed(true)} className="btn-secondary text-sm">
          <Lightbulb className="w-4 h-4" /> Reveal hint
        </button>
      ) : (
        <p className="text-sm text-content-muted italic">{data.hint as string}</p>
      )}
    </div>
  );
}

function SummaryBlock({ data }: { data: Record<string, unknown> }) {
  const points = data.points as string[];
  return (
    <div className="rounded-xl bg-secondary-50 dark:bg-secondary-500/10 p-5 my-4">
      <h4 className="font-semibold text-content mb-2">Summary</h4>
      <ul className="space-y-1.5">
        {points.map((point, i) => (
          <li key={i} className="flex gap-2 text-sm text-content-muted">
            <CheckCircle2 className="w-4 h-4 text-secondary-500 flex-shrink-0 mt-0.5" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuestionBlock({ data, isCheckpoint = false, conceptId }: { data: Record<string, unknown>; isCheckpoint?: boolean; conceptId?: string }) {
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
    } else {
      res = { correct: false, explanation: 'Type non supporté.' };
    }
    setResult(res);
    setSubmitted(true);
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
          {isCheckpoint ? 'Checkpoint' : 'Practice'}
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
              {opt}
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
          placeholder="Enter your answer"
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
            True
          </button>
          <button
            onClick={() => !submitted && setAnswer(false)}
            disabled={submitted}
            className={`btn ${answer === false ? 'bg-primary-600 text-white' : 'btn-secondary'}`}
          >
            False
          </button>
        </div>
      )}

      {/* Result */}
      {submitted && result && (
        <div className={`mt-4 rounded-xl p-4 animate-fade-in ${result.correct ? 'bg-success-50 dark:bg-success-500/10' : 'bg-error-50 dark:bg-error-500/10'}`}>
          <p className={`font-semibold ${result.correct ? 'text-success-700 dark:text-success-400' : 'text-error-700 dark:text-error-400'}`}>
            {result.correct ? 'Correct!' : 'Not quite right.'}
          </p>
          {result.explanation && <p className="text-sm text-content-muted mt-1">{result.explanation}</p>}
        </div>
      )}

      {/* Hints */}
      {hints.length > 0 && !submitted && (
        <div className="mt-3">
          {hintsShown < hints.length && (
            <button onClick={() => setHintsShown(hintsShown + 1)} className="btn-ghost text-sm">
              <Lightbulb className="w-4 h-4" /> {hintsShown === 0 ? 'Show hint' : 'Show another hint'}
            </button>
          )}
          {hints.slice(0, hintsShown).map((hint, i) => (
            <p key={i} className="text-sm text-content-muted mt-2 italic animate-fade-in">
              <span className="text-accent-500">Hint {i + 1}:</span> {hint}
            </p>
          ))}
        </div>
      )}

      {!submitted && (
        <button onClick={handleSubmit} disabled={!canSubmit} className="btn-primary mt-4">
          Submit
        </button>
      )}
    </div>
  );
}

export function LessonRenderer({
  blocks,
  conceptId,
}: {
  blocks: LessonBlock[];
  conceptId?: string;
}) {
  if (blocks.length === 0) {
    return <p className="text-content-muted text-sm">Cette leçon n'a pas encore de contenu.</p>;
  }

  return (
    <div className="space-y-3">
      {blocks.map((block) => {
        switch (block.block_type) {
          case 'heading':
            return <HeadingBlock key={block.id} data={block.data} />;
          case 'explanation':
            return <ExplanationBlock key={block.id} data={block.data} />;
          case 'formula':
            return <FormulaBlock key={block.id} data={block.data} />;
          case 'worked_example':
            return <WorkedExampleBlock key={block.id} data={block.data} />;
          case 'interactive_graph':
            return <InteractiveGraphBlock key={block.id} data={block.data} />;
          case 'interactive_simulation':
            return <InteractiveSimulationBlock key={block.id} data={block.data} />;
          case 'prediction':
            return <PredictionBlock key={block.id} data={block.data} />;
          case 'summary':
            return <SummaryBlock key={block.id} data={block.data} />;
          case 'question':
            return <QuestionBlock key={block.id} data={block.data} conceptId={conceptId} />;
          case 'checkpoint':
            return <QuestionBlock key={block.id} data={block.data} isCheckpoint conceptId={conceptId} />;
          case 'common_mistakes':
            return <CommonMistakesBlock key={block.id} data={block.data} />;
          case 'recognition_guide':
            return <RecognitionGuideBlock key={block.id} data={block.data} />;
          case 'source_reference':
            return <SourceReferenceBlock key={block.id} data={block.data} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
