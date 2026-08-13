export function VizSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  unit,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  unit?: string;
}) {
  const display = Number.isInteger(step) && step >= 1 ? value.toFixed(0) : value.toFixed(2);
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs font-medium text-content-muted">{label}</label>
        <span className="text-xs font-mono text-content">{display}{unit ? ` ${unit}` : ''}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-primary-600"
      />
    </div>
  );
}

export function VizStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-muted px-3 py-2">
      <p className="text-xs text-content-muted">{label}</p>
      <p className="text-sm font-semibold text-content font-mono">{value}</p>
    </div>
  );
}

import type { RefObject } from 'react';

export function VizCanvas({ canvasRef, height = 300 }: { canvasRef: RefObject<HTMLCanvasElement>; height?: number }) {
  return (
    <canvas
      ref={canvasRef}
      className="w-full rounded-xl bg-surface border"
      style={{ height, borderColor: 'var(--border)' }}
    />
  );
}
