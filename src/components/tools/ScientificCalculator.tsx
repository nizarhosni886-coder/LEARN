import { useState } from 'react';
import { useI18n } from '@/context/I18nContext';
import { evaluateCalc, formatCalcResult } from '@/lib/tools/calc-eval';

const KEYS = [
  ['7', '8', '9', '/'],
  ['4', '5', '6', '*'],
  ['1', '2', '3', '-'],
  ['0', '.', '(', '+'],
  ['C', '⌫', ')', '='],
];

export function ScientificCalculator() {
  const { t } = useI18n();
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const press = (key: string) => {
    setError(false);
    if (key === 'C') {
      setExpr('');
      setResult(null);
      return;
    }
    if (key === '⌫') {
      setExpr((e) => e.slice(0, -1));
      return;
    }
    if (key === '=') {
      try {
        const v = evaluateCalc(expr);
        setResult(formatCalcResult(v));
        setError(false);
      } catch {
        setResult(null);
        setError(true);
      }
      return;
    }
    setExpr((e) => e + key);
  };

  return (
    <div className="space-y-3">
      <input
        type="text"
        value={expr}
        onChange={(e) => setExpr(e.target.value)}
        placeholder={t('tools.calcPlaceholder')}
        className="input font-mono text-lg"
      />
      {result != null && (
        <p className="text-right font-mono text-xl font-semibold text-primary-600 dark:text-primary-400">= {result}</p>
      )}
      {error && <p className="text-sm text-error-600">{t('tools.calcError')}</p>}
      <div className="grid grid-cols-4 gap-1.5">
        {KEYS.flat().map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => press(k)}
            className={`py-2.5 rounded-lg text-sm font-mono font-medium ${
              k === '=' ? 'bg-primary-600 text-white col-span-1' : k === 'C' ? 'bg-error-100 text-error-700 dark:bg-error-500/20' : 'bg-surface-muted text-content hover:bg-surface-hover'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
      <p className="text-[10px] text-content-subtle">sin, cos, tan, exp, log, ln, sqrt, abs, pi, e</p>
    </div>
  );
}
