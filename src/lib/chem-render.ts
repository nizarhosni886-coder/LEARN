/** Lightweight chemical notation helpers — subscripts, superscripts, charges. */

const SUBSCRIPT_MAP: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻',
};

/** Convert H2O-style digits after letters to Unicode subscripts. */
export function formatChemFormula(raw: string): string {
  return raw.replace(/([A-Za-z\)\]])(\d+)/g, (_, base: string, digits: string) => {
    const sub = digits.split('').map((d) => SUBSCRIPT_MAP[d] ?? d).join('');
    return base + sub;
  });
}

/** Format ion charge e.g. Fe3+ → Fe³⁺ */
export function formatIonCharge(raw: string): string {
  return raw.replace(/(\d*)([+-])$/g, (_, digits: string, sign: string) => {
    const sup = digits.split('').map((d: string) => SUPERSCRIPT_MAP[d] ?? d).join('');
    return sup + (SUPERSCRIPT_MAP[sign] ?? sign);
  });
}

/** Full pass: subscripts then ion charges on tokens. */
export function renderChemText(raw: string): string {
  return raw
    .split(/\s+/)
    .map((token) => formatIonCharge(formatChemFormula(token)))
    .join(' ');
}

/** Balance hint for display — does not verify stoichiometry. */
export function equationArrow(reactants: string, products: string, conditions?: string): string {
  const cond = conditions ? ` (${conditions})` : '';
  return `${renderChemText(reactants)} →${cond} ${renderChemText(products)}`;
}
