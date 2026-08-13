import { useState } from 'react';
import { useI18n } from '@/context/I18nContext';
import { UNIT_CATEGORIES, convertUnits, unitOptions, type UnitCategory } from '@/lib/tools/units';

const CATEGORIES = Object.keys(UNIT_CATEGORIES) as UnitCategory[];

export function UnitConverter() {
  const { t } = useI18n();
  const [category, setCategory] = useState<UnitCategory>('length');
  const units = unitOptions(category);
  const [fromUnit, setFromUnit] = useState(units[0]);
  const [toUnit, setToUnit] = useState(units[1] ?? units[0]);
  const [value, setValue] = useState('1');

  const onCategoryChange = (cat: UnitCategory) => {
    setCategory(cat);
    const opts = unitOptions(cat);
    setFromUnit(opts[0]);
    setToUnit(opts[1] ?? opts[0]);
  };

  let converted = '—';
  try {
    const n = parseFloat(value);
    if (isFinite(n)) converted = convertUnits(n, fromUnit, toUnit, category).toPrecision(8);
  } catch { /* ignore */ }

  return (
    <div className="space-y-3">
      <select value={category} onChange={(e) => onCategoryChange(e.target.value as UnitCategory)} className="input text-sm">
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{UNIT_CATEGORIES[c].label}</option>
        ))}
      </select>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs text-content-muted">{t('tools.from')}</label>
          <input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="input font-mono mt-1" />
          <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} className="input text-sm mt-1">
            {units.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-content-muted">{t('tools.to')}</label>
          <p className="input font-mono mt-1 bg-surface-muted">{converted}</p>
          <select value={toUnit} onChange={(e) => setToUnit(e.target.value)} className="input text-sm mt-1">
            {units.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}
