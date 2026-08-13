/** Code sandbox types — Phase H programming lab. */

export type SandboxEnvironment = 'python' | 'web' | 'php' | 'qt';

export type CodeTestType =
  | 'stdout_equals'
  | 'stdout_contains'
  | 'python_expression'
  | 'html_contains'
  | 'js_dom_text'
  | 'ui_xml_contains'
  | 'ui_has_widget'
  | 'ui_layout_valid'
  | 'ui_signal_slot_present';

export interface CodeTestCase {
  id: string;
  name: string;
  type: CodeTestType;
  expected: string;
  /** Hidden tests not shown in UI until after submit */
  hidden?: boolean;
  /** For stdout tests: stdin lines fed to program */
  stdin?: string;
}

export interface CodeExerciseConfig {
  environment: SandboxEnvironment;
  /** write_code / complete_code / refactor */
  starter_code?: string;
  /** debug_code — broken starting point */
  broken_code?: string;
  /** predict_output — read-only code shown to student */
  predict_code?: string;
  starter_html?: string;
  starter_css?: string;
  starter_js?: string;
  tests: CodeTestCase[];
  /** Expected output for predict_output (compared to student text answer) */
  predict_answer?: string;
  tolerance?: number;
}

export interface CodeTestResult {
  id: string;
  name: string;
  passed: boolean;
  expected?: string;
  actual?: string;
  error?: string;
  hidden?: boolean;
}

export interface CodeRunResult {
  stdout: string;
  stderr: string;
  error?: string;
}

export interface CodeSubmissionPayload {
  python?: string;
  html?: string;
  css?: string;
  js?: string;
  predictAnswer?: string;
  uiXml?: string;
}

export function parseCodeExerciseConfig(config: Record<string, unknown>): CodeExerciseConfig {
  const env = (config.environment as SandboxEnvironment) ?? 'python';
  const tests = Array.isArray(config.tests) ? (config.tests as CodeTestCase[]) : [];
  return {
    environment: env,
    starter_code: config.starter_code as string | undefined,
    broken_code: config.broken_code as string | undefined,
    predict_code: config.predict_code as string | undefined,
    starter_html: config.starter_html as string | undefined,
    starter_css: config.starter_css as string | undefined,
    starter_js: config.starter_js as string | undefined,
    tests,
    predict_answer: config.predict_answer as string | undefined,
    tolerance: config.tolerance as number | undefined,
  };
}

export function initialCodeForExercise(
  questionType: string,
  config: CodeExerciseConfig,
): CodeSubmissionPayload {
  if (config.environment === 'web') {
    return {
      html: config.starter_html ?? '<!-- Votre HTML ici -->\n<div id="app"></div>',
      css: config.starter_css ?? '/* Votre CSS ici */',
      js: config.starter_js ?? '// Votre JavaScript ici',
    };
  }
  if (config.environment === 'qt') {
    if (questionType === 'debug_code' && config.broken_code) {
      return { uiXml: config.broken_code };
    }
    return { uiXml: config.starter_code ?? '' };
  }
  if (questionType === 'debug_code' && config.broken_code) {
    return { python: config.broken_code };
  }
  if (questionType === 'complete_code' && config.starter_code && config.environment !== 'qt') {
    return { python: config.starter_code };
  }
  return { python: config.starter_code ?? '# Écrivez votre code Python ici\n' };
}
