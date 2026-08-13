import { useMemo } from 'react';
import { FlaskConical } from 'lucide-react';
import { useI18n } from '@/context/I18nContext';
import { CHIMIE_LAB_INDEX } from '@/content/chimie-lab-index';
import { InteractiveSimulation } from '@/lib/sim/registry';
import type { SimConfig } from '@/lib/sim/types';
import { PageHeader, EmptyState } from '@/components/ui/Feedback';
import { useRouter } from '@/lib/router';

export function ChemLabPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { t } = useI18n();
  const { route } = useRouter();
  const conceptFilter = route.params.concept;

  const entries = useMemo(() => {
    if (conceptFilter) return CHIMIE_LAB_INDEX.filter((e) => e.conceptSlug === conceptFilter);
    return CHIMIE_LAB_INDEX;
  }, [conceptFilter]);

  return (
    <div className="animate-fade-in max-w-3xl mx-auto">
      <PageHeader
        title={t('chemLab.title')}
        subtitle={t('chemLab.subtitle')}
      />

      {entries.length === 0 ? (
        <EmptyState title={t('chemLab.empty')} description={t('chemLab.emptyDesc')} />
      ) : (
        <div className="space-y-8">
          {entries.map((entry) => {
            const config: SimConfig = {
              simType: entry.simType,
              controls: entry.controls,
              investigation: entry.investigation.length
                ? { prompt: entry.investigation.join(' '), hint: entry.investigation[1] }
                : undefined,
            };
            return (
              <div key={entry.conceptSlug} className="card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <FlaskConical className="w-5 h-5 text-emerald-600" />
                  <h2 className="font-semibold text-content">{entry.title}</h2>
                </div>
                <p className="text-xs text-content-muted mb-4">{entry.chapterSlug} · {entry.conceptSlug}</p>
                <InteractiveSimulation config={config} />
                <button
                  type="button"
                  onClick={() => onNavigate('/learn?subject=chimie')}
                  className="btn-ghost text-sm mt-4"
                >
                  → {t('chemLab.backToCourse')}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
