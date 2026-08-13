import { describe, expect, it } from 'vitest';
import { compileExpression } from '@/lib/viz/expression';

describe('compileExpression', () => {
  it('evaluates polynomials', () => {
    const f = compileExpression('x^2 + 2*x + 1');
    expect(f(2)).toBe(9);
  });

  it('evaluates trig and constants', () => {
    const f = compileExpression('sin(pi/2)');
    expect(f(0)).toBeCloseTo(1);
  });

  it('returns NaN for invalid expressions', () => {
    const f = compileExpression('((((');
    expect(Number.isNaN(f(1))).toBe(true);
  });
});
