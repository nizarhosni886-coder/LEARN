import { useState, type ReactNode } from 'react';
import { Play, Pause, RotateCcw, FlaskConical } from 'lucide-react';
import type { SimControl, SimReadout } from '@/lib/sim/types';
import { VizSlider, VizStat } from '@/components/viz/VizControls';

export function SimLabShell({
  title,
  controls,
  controlValues,
  onControlChange,
  readouts,
  running,
  onToggleRun,
  onReset,
  time,
  tMax,
  children,
  investigation,
}: {
  title?: string;
  controls: SimControl[];
  controlValues: Record<string, number>;
  onControlChange: (key: string, value: number) => void;
  readouts: SimReadout[];
  running: boolean;
  onToggleRun: () => void;
  onReset: () => void;
  time: number;
  tMax: number;
  children: ReactNode;
  investigation?: { prompt: string; hint?: string; reveal?: string };
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="space-y-4">
      {investigation && (
        <div className="rounded-xl border border-dashed border-secondary-300 dark:border-secondary-500/40 bg-secondary-50/50 dark:bg-secondary-500/5 p-4">
          <div className="flex items-center gap-2 mb-2">
            <FlaskConical className="w-4 h-4 text-secondary-600" />
            <span className="text-xs font-semibold uppercase tracking-wide text-secondary-700 dark:text-secondary-400">
              Investigation
            </span>
          </div>
          <p className="text-sm text-content mb-2">{investigation.prompt}</p>
          {!revealed ? (
            <button type="button" onClick={() => setRevealed(true)} className="btn-secondary text-sm">
              Prédire avant de lancer
            </button>
          ) : (
            <p className="text-sm text-content-muted italic">{investigation.hint ?? investigation.reveal}</p>
          )}
        </div>
      )}

      {children}

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={onToggleRun} className="btn-primary">
          {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {running ? 'Pause' : time >= tMax ? 'Relancer' : 'Lancer'}
        </button>
        <button type="button" onClick={onReset} className="btn-secondary">
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
        <span className="text-sm text-content-muted self-center font-mono ml-2">
          t = {time.toFixed(2)} s / {tMax.toFixed(2)} s
        </span>
      </div>

      {controls.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {controls.map((c) => (
            <VizSlider
              key={c.key}
              label={c.label}
              value={controlValues[c.key] ?? c.default}
              min={c.min}
              max={c.max}
              step={c.step}
              onChange={(v) => onControlChange(c.key, v)}
            />
          ))}
        </div>
      )}

      {readouts.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {readouts.map((r) => (
            <VizStat key={r.label} label={r.label} value={r.value} />
          ))}
        </div>
      )}

      {title && <p className="text-xs text-content-subtle">{title}</p>}
    </div>
  );
}

/** Build initial control values from config defaults. */
export function initControls(controls: SimControl[] = []): Record<string, number> {
  return Object.fromEntries(controls.map((c) => [c.key, c.default]));
}
