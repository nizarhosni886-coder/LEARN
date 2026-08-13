import { useState, useCallback } from 'react';
import { Play, RotateCcw, Send, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { MathText } from '@/components/MathText';
import { CodeEditor, CodeConsole, WebPreview } from '@/components/lab/CodeEditor';
import { TestResults } from '@/components/lab/TestResults';
import { evaluateCodeExercise } from '@/lib/sandbox/evaluate-code-exercise';
import { runPythonCode } from '@/lib/sandbox/python-runner';
import {
  parseCodeExerciseConfig,
  initialCodeForExercise,
  type CodeSubmissionPayload,
  type CodeTestResult,
} from '@/lib/sandbox/types';
import { recordExerciseAttempt, saveCodeLabAttempt } from '@/lib/data';
import type { Exercise } from '@/types';

export function CodeExerciseRunner({
  exercise,
  onDone,
  onNavigate,
  sessionId,
}: {
  exercise: Exercise;
  onDone: (success: boolean) => void;
  onNavigate: (p: string) => void;
  sessionId?: string | null;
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

  const resetCode = () => {
    setCode(initialCodeForExercise(exercise.question_type, config));
    setConsoleOut('');
    setConsoleErr('');
    setTestResults([]);
    setSubmitted(false);
    setSuccess(false);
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

      if (user) {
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
        await recordExerciseAttempt(user.id, exercise, {
          isCorrect: evalResult.success,
          answer: code,
          hintsUsed: 0,
          timeSpentSeconds: timeSpent,
          sessionId: sessionId ?? null,
        });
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

        <TestResults results={testResults} showHidden={submitted} />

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
