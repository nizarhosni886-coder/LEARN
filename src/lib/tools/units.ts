/** Physics unit conversion factors → SI base. */
export const UNIT_CATEGORIES = {
  length: {
    label: 'Length',
    units: { m: 1, km: 1000, cm: 0.01, mm: 0.001, nm: 1e-9 },
  },
  time: {
    label: 'Time',
    units: { s: 1, ms: 0.001, min: 60, h: 3600 },
  },
  mass: {
    label: 'Mass',
    units: { kg: 1, g: 0.001, mg: 1e-6 },
  },
  velocity: {
    label: 'Velocity',
    units: { 'm/s': 1, 'km/h': 1 / 3.6 },
  },
  frequency: {
    label: 'Frequency',
    units: { Hz: 1, kHz: 1000, MHz: 1e6 },
  },
  capacitance: {
    label: 'Capacitance',
    units: { F: 1, mF: 1e-3, μF: 1e-6, nF: 1e-9, pF: 1e-12 },
  },
  resistance: {
    label: 'Resistance',
    units: { Ω: 1, kΩ: 1000, MΩ: 1e6 },
  },
} as const;

export type UnitCategory = keyof typeof UNIT_CATEGORIES;

export function convertUnits(value: number, from: string, to: string, category: UnitCategory): number {
  const cat = UNIT_CATEGORIES[category];
  const fromFactor = cat.units[from as keyof typeof cat.units];
  const toFactor = cat.units[to as keyof typeof cat.units];
  if (fromFactor == null || toFactor == null) throw new Error('Unknown unit');
  return (value * fromFactor) / toFactor;
}

export function unitOptions(category: UnitCategory): string[] {
  return Object.keys(UNIT_CATEGORIES[category].units);
}
