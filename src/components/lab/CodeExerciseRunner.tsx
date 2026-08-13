import { useState, useCallback } from 'react';
import { Play, RotateCcw, Send, Loader2, Lightbulb } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { MathText } from '@/components/MathText';
import { CodeEditor, CodeConsole, WebPreview } from '@/components/lab/CodeEditor';
import { TestResults } from '@/components/lab/TestResults';
import { ConfidencePrompt } from '@/components/ui/ConfidencePrompt';
import { evaluateCodeExercise } from '@/lib/sandbox/evaluate-code-exercise';
import { runPythonCode } from '@/lib/sandbox/python-runner';
import { QT_DESIGNER_INSTALL_URL } from '@/lib/sandbox/qt-ui-validator';
import {
  parseCodeExerciseConfig,
  initialCodeForExercise,
  type CodeSubmissionPayload,
  type CodeTestResult,
} from '@/lib/sandbox/types';
import { recordExerciseAttempt, saveCodeLabAttempt, updateAttemptConfidence } from '@/lib/data';
import type { Exercise } from '@/types';

export function CodeExerciseRunner({
  exercise,
  onDone,
  onNavigate,
  sessionId,
  persist = true,
}: {
  exercise: Exercise;
  onDone: (success: boolean) => void;
  onNavigate: (p: string) => void;
  sessionId?: string | null;
  persist?: boolean;
}) {
  const { user } = useAuth();
  const { t } = useI18n();
  const config = parseCodeExerciseConfig(exercise.config as Record<string, unknown>);
  const [code, setCode] = useState<CodeSubmissionPayload>(() =>
    initialCodeForExercise(exercise.question_type, config),
  );
  const [consoleOut, setConsoleOut] = useState('');
  const [consoleErr, setConsoleErr] = useState('');
  const [running, setRunning] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [testResults, setTestResults] = useState<CodeTestResult[]>([]);
  const [success, setSuccess] = useState(false);
  const [startTime] = useState(Date.now());
  const [webTab, setWebTab] = useState<'html' | 'css' | 'js'>('html');
  const [hintsShown, setHintsShown] = useState(0);
  const [lastAttemptId, setLastAttemptId] = useState<string | null>(null);
  const [showConfidence, setShowConfidence] = useState(false);
  const hints = exercise.hints ?? [];

  const [uiPreview, setUiPreview] = useState(false);

  const resetCode = () => {
    setCode(initialCodeForExercise(exercise.question_type, config));
    setConsoleOut('');
    setConsoleErr('');
    setTestResults([]);
    setSubmitted(false);
    setSuccess(false);
    setUiPreview(false);
    setHintsShown(0);
    setLastAttemptId(null);
    setShowConfidence(false);
  };

  const handleRun = useCallback(async () => {
    setRunning(true);
    setConsoleErr('');
    try {
      if (config.environment === 'web') return;
      if (exercise.question_type === 'predict_output') return;
      const res = await runPythonCode(code.python ?? '');
      setConsoleOut(res.stdout);
      setConsoleErr(res.error ?? res.stderr);
    } finally {
      setRunning(false);
    }
  }, [code.python, config.environment, exercise.question_type]);

  const handleSubmit = async () => {
    setRunning(true);
    try {
      const evalResult = await evaluateCodeExercise(exercise.question_type, config, code);
      setTestResults(evalResult.results);
      setSubmitted(true);
      setSuccess(evalResult.success);

      const timeSpent = Math.round((Date.now() - startTime) / 1000);

      if (user && persist) {
        await saveCodeLabAttempt(user.id, {
          exerciseId: exercise.id,
          environment: config.environment,
          code,
          testResults: evalResult.results,
          passedCount: evalResult.passed,
          totalCount: evalResult.total,
          isSuccess: evalResult.success,
          timeSpentSeconds: timeSpent,
        });
        const recorded = await recordExerciseAttempt(user.id, exercise, {
          isCorrect: evalResult.success,
          answer: code,
          hintsUsed: hintsShown,
          timeSpentSeconds: timeSpent,
          sessionId: sessionId ?? null,
        });
        setLastAttemptId(recorded.attemptId);
        const shouldAsk = !evalResult.success || hintsShown > 0 || Math.random() < 0.35;
        setShowConfidence(shouldAsk);
      }
    } finally {
      setRunning(false);
    }
  };

  const isPredict = exercise.question_type === 'predict_output'
    || (config.environment === 'php' && config.predict_answer);

  return (
    <div className="max-w-4xl mx-auto animate-fade-in space-y-4">
      <div className="card p-5">
        <div className="text-content mb-4">
          <MathText>{exercise.body}</MathText>
        </div>
        <p className="text-xs text-content-subtle mb-4">
          {t('lab.environment')}: <span className="font-semibold">{config.environment.toUpperCase()}</span>
          {' · '}
          {t(`lab.exerciseType.${exercise.question_type}` as 'lab.exerciseType.write_code')}
        </p>

        {(exercise.question_type === 'predict_output' || config.predict_code) && (
          <div className="mb-4">
            <CodeEditor
              value={config.predict_code ?? ''}
              readOnly
              label={t('lab.codeToAnalyze')}
              language={config.environment}
            />
          </div>
        )}

        {isPredict && (
          <div className="mb-4">
            <label className="text-sm font-medium text-content block mb-2">{t('lab.predictAnswer')}</label>
            <input
              type="text"
              value={code.predictAnswer ?? ''}
              onChange={(e) => setCode((c) => ({ ...c, predictAnswer: e.target.value }))}
              disabled={submitted}
              className="input font-mono"
              placeholder={t('lab.predictPlaceholder')}
            />
          </div>
        )}

        {config.environment === 'web' && !isPredict && (
          <>
            <div className="flex gap-2 mb-2">
              {(['html', 'css', 'js'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setWebTab(tab)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium uppercase ${webTab === tab ? 'bg-primary-600 text-white' : 'bg-surface-muted text-content-muted'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            {webTab === 'html' && (
              <CodeEditor value={code.html ?? ''} onChange={(v) => setCode((c) => ({ ...c, html: v }))} label="HTML" language="html" readOnly={submitted} />
            )}
            {webTab === 'css' && (
              <CodeEditor value={code.css ?? ''} onChange={(v) => setCode((c) => ({ ...c, css: v }))} label="CSS" language="css" readOnly={submitted} />
            )}
            {webTab === 'js' && (
              <CodeEditor value={code.js ?? ''} onChange={(v) => setCode((c) => ({ ...c, js: v }))} label="JavaScript" language="javascript" readOnly={submitted} />
            )}
            <div className="mt-4">
              <WebPreview html={code.html ?? ''} css={code.css ?? ''} js={code.js ?? ''} />
            </div>
          </>
        )}

        {config.environment === 'python' && !isPredict && (
          <>
            <CodeEditor
              value={code.python ?? ''}
              onChange={(v) => setCode((c) => ({ ...c, python: v }))}
              label="Python"
              language="python"
              readOnly={submitted}
              rows={16}
            />
            <CodeConsole output={consoleOut} error={consoleErr} />
          </>
        )}

        {config.environment === 'php' && !config.predict_answer && (
          <p className="text-sm text-content-muted">{t('lab.phpNote')}</p>
        )}

        {config.environment === 'qt' && !isPredict && (
          <div className="space-y-4 mb-4">
            <div className="rounded-lg border border-border bg-surface-muted/40 p-3 text-sm text-content-muted">
              <p className="font-medium text-content mb-1">{t('lab.qtInstallTitle')}</p>
              <p>{t('lab.qtInstallHelp')}</p>
              <a href={QT_DESIGNER_INSTALL_URL} target="_blank" rel="noreferrer" className="text-primary-600 underline text-xs mt-2 inline-block">
                {t('lab.qtDownload')}
              </a>
            </div>
            <label className="text-sm font-medium text-content block">{t('lab.qtUpload')}</label>
            <input
              type="file"
              accept=".ui,text/xml,application/xml"
              disabled={submitted}
              className="input text-xs"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                void f.text().then((xml) => setCode((c) => ({ ...c, uiXml: xml })));
              }}
            />
            <CodeEditor
              value={code.uiXml ?? config.starter_code ?? ''}
              onChange={(v) => setCode((c) => ({ ...c, uiXml: v }))}
              label=".ui (XML)"
              language="html"
              readOnly={submitted}
              rows={14}
            />
            <button type="button" onClick={() => setUiPreview((p) => !p)} className="btn-ghost text-xs">
              {uiPreview ? t('lab.qtHidePreview') : t('lab.qtShowPreview')}
            </button>
            {uiPreview && code.uiXml && (
              <pre className="text-xs bg-surface-muted rounded-lg p-3 overflow-x-auto max-h-48">{code.uiXml.slice(0, 4000)}</pre>
            )}
          </div>
        )}

        <TestResults results={testResults} showHidden={submitted} />

        {hints.length > 0 && !submitted && (
          <div className="mt-3">
            {hintsShown < hints.length && (
              <button type="button" onClick={() => setHintsShown((h) => h + 1)} className="btn-ghost text-sm">
                <Lightbulb className="w-4 h-4" /> {hintsShown === 0 ? t('lesson.showHint') : t('lesson.showAnotherHint')}
              </button>
            )}
            {hints.slice(0, hintsShown).map((hint, i) => (
              <p key={i} className="text-sm text-content-muted mt-2 italic">
                <span className="text-accent-500">Indice {i + 1}:</span> {hint}
              </p>
            ))}
          </div>
        )}

        {submitted && showConfidence && (
          <ConfidencePrompt
            onSelect={async (level) => {
              if (lastAttemptId) await updateAttemptConfidence(lastAttemptId, level).catch(() => {});
              setShowConfidence(false);
            }}
            onSkip={() => setShowConfidence(false)}
          />
        )}

        <div className="flex flex-wrap gap-2 mt-6">
          {!submitted && config.environment === 'python' && !isPredict && (
            <button type="button" onClick={() => void handleRun()} disabled={running} className="btn-secondary">
              {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              {t('lab.run')}
            </button>
          )}
          {!submitted && (
            <button type="button" onClick={() => void handleSubmit()} disabled={running} className="btn-primary">
              {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {t('lab.submitTests')}
            </button>
          )}
          <button type="button" onClick={resetCode} disabled={running || submitted} className="btn-ghost">
            <RotateCcw className="w-4 h-4" /> {t('lab.reset')}
          </button>
          {submitted && (
            <button type="button" onClick={() => onDone(success)} className="btn-primary">
              {t('common.next')}
            </button>
          )}
          <button type="button" onClick={() => onNavigate('/lab')} className="btn-ghost">{t('common.exit')}</button>
        </div>

        {submitted && (
          <p className={`text-sm mt-4 font-medium ${success ? 'text-success-600' : 'text-warning-600'}`}>
            {success ? t('lab.allTestsPassed') : t('lab.someTestsFailed')}
          </p>
        )}
      </div>
    </div>
  );
}
