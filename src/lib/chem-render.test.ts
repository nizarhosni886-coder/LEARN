import { describe, expect, it } from 'vitest';
import { formatChemFormula, formatIonCharge, equationArrow, renderChemText } from '@/lib/chem-render';

describe('chem-render', () => {
  it('formats subscripts in formulas', () => {
    expect(formatChemFormula('H2O')).toBe('H₂O');
    expect(formatChemFormula('CaCO3')).toBe('CaCO₃');
  });

  it('formats ion charges', () => {
    expect(formatIonCharge('Fe3+')).toBe('Fe³⁺');
    expect(formatIonCharge('OH-')).toBe('OH⁻');
  });

  it('builds equation arrows', () => {
    expect(equationArrow('H2 + O2', 'H2O')).toContain('→');
  });

  it('renders chem text tokens', () => {
    expect(renderChemText('NaCl')).toBe('NaCl');
  });
});
