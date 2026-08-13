import { runPythonCode, runPythonExpression } from '@/lib/sandbox/python-runner';
import { runWebTests } from '@/lib/sandbox/web-runner';
import { validateQtUi } from '@/lib/sandbox/qt-ui-validator';
import type {
  CodeExerciseConfig,
  CodeSubmissionPayload,
  CodeTestResult,
} from '@/lib/sandbox/types';

function normalizeOutput(s: string): string {
  return s.replace(/\r\n/g, '\n').trim();
}

async function runPythonTest(code: string, test: { id: string; name: string; type: string; expected: string; hidden?: boolean; stdin?: string }): Promise<CodeTestResult> {
  if (test.type === 'python_expression') {
    const parts = test.expected.includes('=') ? test.expected.split('=') : [test.expected, test.expected];
    const expr = parts[0].trim();
    const expectedVal = parts.slice(1).join('=').trim();
    const run = await runPythonExpression(code, expr);
    if (run.error) {
      return { id: test.id, name: test.name, passed: false, error: run.error, hidden: test.hidden };
    }
    const passed = normalizeOutput(run.value ?? '') === normalizeOutput(expectedVal);
    return {
      id: test.id,
      name: test.name,
      passed,
      expected: expectedVal,
      actual: run.value,
      hidden: test.hidden,
    };
  }

  const res = await runPythonCode(code, test.stdin);
  if (res.error) {
    return {
      id: test.id,
      name: test.name,
      passed: false,
      expected: test.expected,
      actual: res.stderr || res.stdout,
      error: res.error,
      hidden: test.hidden,
    };
  }
  const actual = normalizeOutput(res.stdout);
  const expected = normalizeOutput(test.expected);
  const passed = test.type === 'stdout_contains' ? actual.includes(expected) : actual === expected;

  return {
    id: test.id,
    name: test.name,
    passed,
    expected: test.expected,
    actual: res.stdout || '(aucune sortie)',
    hidden: test.hidden,
  };
}

export async function evaluateCodeExercise(
  questionType: string,
  config: CodeExerciseConfig,
  submission: CodeSubmissionPayload,
): Promise<{ results: CodeTestResult[]; passed: number; total: number; success: boolean }> {
  if (questionType === 'predict_output') {
    const expected = normalizeOutput(config.predict_answer ?? '');
    const actual = normalizeOutput(submission.predictAnswer ?? '');
    const passed = actual === expected;
    return {
      results: [{
        id: 'predict',
        name: 'Sortie prédite',
        passed,
        expected: config.predict_answer,
        actual: submission.predictAnswer,
      }],
      passed: passed ? 1 : 0,
      total: 1,
      success: passed,
    };
  }

  if (config.environment === 'web') {
    const results = await runWebTests(
      submission.html ?? '',
      submission.css ?? '',
      submission.js ?? '',
      config.tests,
    );
    const passed = results.filter((r) => r.passed).length;
    return {
      results,
      passed,
      total: results.length,
      success: passed === results.length && results.length > 0,
    };
  }

  if (config.environment === 'qt') {
    const results = validateQtUi(submission.uiXml ?? '', config.tests);
    const passed = results.filter((r) => r.passed).length;
    return {
      results,
      passed,
      total: results.length,
      success: passed === results.length && results.length > 0,
    };
  }

  if (config.environment === 'php') {
    const expected = normalizeOutput(config.predict_answer ?? config.tests[0]?.expected ?? '');
    const actual = normalizeOutput(submission.predictAnswer ?? submission.python ?? '');
    const ok = actual === expected;
    return {
      results: [{
        id: 'php-predict',
        name: 'Réponse',
        passed: ok,
        expected: config.predict_answer ?? config.tests[0]?.expected,
        actual: submission.predictAnswer ?? submission.python,
      }],
      passed: ok ? 1 : 0,
      total: 1,
      success: ok,
    };
  }

  const code = submission.python ?? '';
  const results: CodeTestResult[] = [];
  for (const test of config.tests) {
    results.push(await runPythonTest(code, test));
  }
  const passed = results.filter((r) => r.passed).length;
  return {
    results,
    passed,
    total: results.length,
    success: passed === results.length && results.length > 0,
  };
}
