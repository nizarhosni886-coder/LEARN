import { lazy, Suspense } from 'react';
import type { GraphConfig } from '@/lib/viz/types';
import type { SimConfig } from '@/lib/sim/types';

const InteractiveGraph = lazy(() =>
  import('@/lib/viz/registry').then((m) => ({ default: m.InteractiveGraph })),
);

const InteractiveSimulation = lazy(() =>
  import('@/lib/sim/registry').then((m) => ({ default: m.InteractiveSimulation })),
);

function VizFallback() {
  return (
    <div
      className="w-full rounded-xl bg-surface-muted animate-pulse border"
      style={{ height: 280, borderColor: 'var(--border)' }}
      role="status"
      aria-label="Loading visualization"
    />
  );
}

export function LazyInteractiveGraph({ config }: { config: GraphConfig }) {
  return (
    <Suspense fallback={<VizFallback />}>
      <InteractiveGraph config={config} />
    </Suspense>
  );
}

export function LazyInteractiveSimulation({ config }: { config: SimConfig }) {
  return (
    <Suspense fallback={<VizFallback />}>
      <InteractiveSimulation config={config} />
    </Suspense>
  );
}
