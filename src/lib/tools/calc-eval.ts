import { compileExpression } from '@/lib/viz/expression';

/** Evaluate a calculator expression (extends viz parser with % and unary ops). */
export function evaluateCalc(expr: string): number {
  const normalized = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/%/g, '/100');
  const fn = compileExpression(normalized);
  const v = fn(0);
  if (!isFinite(v)) throw new Error('Invalid');
  return v;
}

export function formatCalcResult(n: number): string {
  if (Math.abs(n) >= 1e10 || (Math.abs(n) < 1e-6 && n !== 0)) return n.toExponential(6);
  const rounded = Math.round(n * 1e10) / 1e10;
  return String(rounded);
}
