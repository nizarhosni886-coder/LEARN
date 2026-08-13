import { useState } from 'react';
import { CheckCircle2, Lightbulb, HelpCircle, Sparkles } from 'lucide-react';
import type { LessonBlock } from '@/types';
import { LazyInteractiveGraph, LazyInteractiveSimulation } from '@/components/viz/LazyViz';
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
    <div className="rounded-xl border border-dashed border-border px-4 py-3 my-3 text-sm text-content-muted">
      {Boolean(data.document) && <p className="font-medium text-content mb-1">Référence curriculum</p>}
      {Boolean(data.document) && <p>{data.document as string}</p>}
      {Boolean(data.pages) && <p>{data.pages as string}</p>}
      <MathText>{String(data.text ?? '')}</MathText>
      {Boolean(data.note) && <p className="mt-1 italic">{data.note as string}</p>}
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

function LabInstructionsBlock({ data }: { data: Record<string, unknown> }) {
  const { t } = useI18n();
  return (
    <div className="rounded-xl bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20 p-4 my-4">
      <h4 className="font-semibold text-teal-800 dark:text-teal-300 mb-2">{t('subjects.labInstructions')}</h4>
      <p className="text-sm text-content-muted"><MathText>{String(data.text ?? '')}</MathText></p>
      <a href="#/lab" className="inline-block text-sm text-teal-700 dark:text-teal-300 font-medium mt-3 hover:underline">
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

function InteractiveSimulationBlock({ data }: { data: Record<string, unknown> }) {
  const config = data.config as { simType: string; controls?: Array<{ key: string; label: string; min: number; max: number; step: number; default: number }> };
  if (!config) return null;
  return (
    <div className="card p-5 my-4">
      <h4 className="font-semibold text-content mb-3">{data.title as string}</h4>
      <LazyInteractiveSimulation config={config} />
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
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="rounded-xl border-2 border-dashed border-primary-300 dark:border-primary-500/30 p-5 my-4">
      <div className="flex items-center gap-2 mb-2">
        <HelpCircle className="w-4 h-4 text-primary-500" />
        <span className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">Predict</span>
      </div>
      <p className="text-content mb-3"><MathText>{data.question as string}</MathText></p>
      {!revealed ? (
        <button onClick={() => setRevealed(true)} className="btn-secondary text-sm">
          <Lightbulb className="w-4 h-4" /> Révéler l'indice
        </button>
      ) : (
        <p className="text-sm text-content-muted italic"><MathText>{data.hint as string}</MathText></p>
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
            <MathText as="span">{point}</MathText>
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
              <Lightbulb className="w-4 h-4" /> {hintsShown === 0 ? 'Show hint' : 'Show another hint'}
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
          case 'vocabulary':
            return <GenericSubjectBlock key={block.id} data={block.data} label="Vocabulaire" />;
          case 'grammar_rule':
            return <GenericSubjectBlock key={block.id} data={block.data} label="Grammaire" />;
          case 'reading_passage':
            return <GenericSubjectBlock key={block.id} data={block.data} label="Compréhension" />;
          case 'writing_prompt':
            return <GenericSubjectBlock key={block.id} data={block.data} label="Expression écrite" />;
          case 'model_answer':
            return <GenericSubjectBlock key={block.id} data={block.data} label="Modèle de réponse" />;
          case 'correction_rubric':
            return <GenericSubjectBlock key={block.id} data={block.data} label="Grille de correction" />;
          case 'diagram':
          case 'definition':
          case 'algorithm_trace':
          case 'pseudo_code':
            return <GenericSubjectBlock key={block.id} data={block.data} label={block.block_type.replace(/_/g, ' ')} />;
          case 'lab_instructions':
            return <LabInstructionsBlock key={block.id} data={block.data} />;
          case 'code_starter':
          case 'test_spec':
            return <GenericSubjectBlock key={block.id} data={block.data} label={block.block_type.replace(/_/g, ' ')} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
