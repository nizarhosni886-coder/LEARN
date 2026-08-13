import { useI18n } from '@/context/I18nContext';

export function ConfidencePrompt({
  onSelect,
  onSkip,
}: {
  onSelect: (level: number) => void;
  onSkip: () => void;
}) {
  const { t } = useI18n();
  const levels = [
    { n: 1, label: t('diagnostics.confidence1') },
    { n: 2, label: t('diagnostics.confidence2') },
    { n: 3, label: t('diagnostics.confidence3') },
    { n: 4, label: t('diagnostics.confidence4') },
    { n: 5, label: t('diagnostics.confidence5') },
  ];

  return (
    <div className="mt-4 rounded-xl border border-border bg-surface-muted/50 p-4">
      <p className="text-sm font-medium text-content mb-3">{t('diagnostics.confidenceQuestion')}</p>
      <div className="flex flex-wrap gap-2">
        {levels.map(({ n, label }) => (
          <button
            key={n}
            type="button"
            onClick={() => onSelect(n)}
            className="px-3 py-2 rounded-lg text-xs font-medium border border-border bg-surface hover:bg-primary-50 dark:hover:bg-primary-500/10 hover:border-primary-300 transition-colors"
          >
            <span className="font-bold text-primary-600 dark:text-primary-400">{n}</span>
            <span className="text-content-muted ml-1.5">{label}</span>
          </button>
        ))}
      </div>
      <button type="button" onClick={onSkip} className="btn-ghost text-xs mt-3">
        {t('diagnostics.skipConfidence')}
      </button>
    </div>
  );
}
