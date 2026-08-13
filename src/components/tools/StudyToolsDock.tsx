import { Calculator, PenLine, Ruler, X } from 'lucide-react';
import { useI18n } from '@/context/I18nContext';
import { useStudyTools } from '@/context/StudyToolsContext';
import { ScientificCalculator } from '@/components/tools/ScientificCalculator';
import { Scratchpad } from '@/components/tools/Scratchpad';
import { UnitConverter } from '@/components/tools/UnitConverter';

const TABS = [
  { id: 'scratchpad' as const, icon: PenLine, labelKey: 'tools.scratchpad' },
  { id: 'calculator' as const, icon: Calculator, labelKey: 'tools.calculator' },
  { id: 'units' as const, icon: Ruler, labelKey: 'tools.units' },
];

export function StudyToolsDock() {
  const { t } = useI18n();
  const { open, tab, setOpen, setTab, toggle } = useStudyTools();

  if (!open) {
    return (
      <button
        type="button"
        onClick={toggle}
        className="fixed bottom-6 end-6 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl bg-primary-600 text-white shadow-lg hover:bg-primary-700 transition-colors"
        title={t('tools.open')}
      >
        <PenLine className="w-5 h-5" />
        <span className="text-sm font-medium hidden sm:inline">{t('tools.open')}</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 end-6 z-50 w-[min(100vw-2rem,380px)] rounded-2xl border bg-surface shadow-2xl animate-fade-in" style={{ borderColor: 'var(--border)' }}>
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
        <h3 className="font-semibold text-content text-sm">{t('tools.title')}</h3>
        <button type="button" onClick={() => setOpen(false)} className="p-1 rounded-lg hover:bg-surface-muted">
          <X className="w-4 h-4 text-content-muted" />
        </button>
      </div>
      <div className="flex border-b" style={{ borderColor: 'var(--border)' }}>
        {TABS.map(({ id, icon: Icon, labelKey }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium ${tab === id ? 'text-primary-600 border-b-2 border-primary-600' : 'text-content-muted'}`}
          >
            <Icon className="w-3.5 h-3.5" />
            {t(labelKey)}
          </button>
        ))}
      </div>
      <div className="p-4 max-h-[min(60vh,420px)] overflow-y-auto">
        {tab === 'calculator' && <ScientificCalculator />}
        {tab === 'scratchpad' && <Scratchpad />}
        {tab === 'units' && <UnitConverter />}
      </div>
      <p className="px-4 pb-3 text-[10px] text-content-subtle">{t('tools.examModeNote')}</p>
    </div>
  );
}
