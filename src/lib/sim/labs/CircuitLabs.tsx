import { useCallback, useState } from 'react';
import type { SimConfig } from '@/lib/sim/types';
import { drawTimeSeries, useSimCanvas } from '@/lib/sim/canvas';
import { useSimAnimation } from '@/lib/sim/animation';
import { initControls, SimLabShell } from '@/components/sim/SimLabShell';
import { VizCanvas } from '@/components/viz/VizControls';

/** RC dipole — charge u_C(t) = E(1-e^{-t/τ}) or discharge u_C(t)=U₀e^{-t/τ}. */
export function RcLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));
  const [mode, setMode] = useState<'charge' | 'discharge'>(config.mode === 'discharge' ? 'discharge' : 'charge');

  const Rk = vals.R ?? 10;
  const CuF = vals.C ?? 10;
  const E = vals.E ?? 6;
  const R = Rk * 1000;
  const C = CuF * 1e-6;
  const tau = R * C;
  const tMax = Math.max(tau * 5, 0.05);

  const { time, running, toggle, reset } = useSimAnimation(tMax, 1.5);

  const uC = useCallback((t: number) => {
    if (mode === 'charge') return E * (1 - Math.exp(-t / tau));
    return E * Math.exp(-t / tau);
  }, [mode, E, tau]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    drawTimeSeries(ctx, w, h, uC, {
      tMax,
      tCursor: time,
      yLabel: 'u_C (V)',
      tau,
      title: mode === 'charge' ? 'Charge RC' : 'Décharge RC',
    });
  }, [uC, tMax, time, tau, mode]);

  const canvasRef = useSimCanvas(draw);

  const handleReset = () => { reset(); };

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => { setVals({ ...vals, [k]: v }); handleReset(); }}
      readouts={[
        { label: 'τ = RC', value: `${(tau * 1000).toFixed(1)} ms`, highlight: true },
        { label: 'u_C(τ)', value: `${(mode === 'charge' ? E * (1 - Math.exp(-1)) : E * Math.exp(-1)).toFixed(2)} V` },
        { label: 'Régime perm.', value: mode === 'charge' ? `${E} V` : '0 V' },
        { label: '5τ', value: `${(5 * tau * 1000).toFixed(0)} ms` },
      ]}
      running={running}
      onToggleRun={toggle}
      onReset={handleReset}
      time={time}
      tMax={tMax}
      investigation={config.investigation}
    >
      <div className="flex gap-2 mb-2">
        <button type="button" onClick={() => { setMode('charge'); handleReset(); }} className={`px-3 py-1 rounded-lg text-xs font-medium ${mode === 'charge' ? 'bg-primary-600 text-white' : 'bg-surface-muted'}`}>Charge</button>
        <button type="button" onClick={() => { setMode('discharge'); handleReset(); }} className={`px-3 py-1 rounded-lg text-xs font-medium ${mode === 'discharge' ? 'bg-primary-600 text-white' : 'bg-surface-muted'}`}>Décharge</button>
      </div>
      <VizCanvas canvasRef={canvasRef} height={260} />
    </SimLabShell>
  );
}

/** RL dipole — i(t) = (E/R)(1-e^{-t/τ}), τ = L/R. */
export function RlLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));

  const R = vals.R ?? 100;
  const LmH = vals.L ?? 100;
  const E = vals.E ?? 6;
  const L = LmH > 10 ? LmH / 1000 : LmH;
  const tau = L / R;
  const tMax = Math.max(tau * 5, 0.01);
  const I0 = E / R;

  const { time, running, toggle, reset } = useSimAnimation(tMax, 1.5);

  const current = useCallback((t: number) => I0 * (1 - Math.exp(-t / tau)), [I0, tau]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    drawTimeSeries(ctx, w, h, current, {
      tMax,
      tCursor: time,
      yLabel: 'i (A)',
      tau,
      title: 'Établissement du courant RL',
    });
  }, [current, tMax, time, tau]);

  const canvasRef = useSimCanvas(draw);

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => { setVals({ ...vals, [k]: v }); reset(); }}
      readouts={[
        { label: 'τ = L/R', value: `${(tau * 1000).toFixed(2)} ms` },
        { label: 'I₀ = E/R', value: `${I0.toFixed(3)} A` },
        { label: 'i(τ)', value: `${(I0 * (1 - Math.exp(-1))).toFixed(3)} A` },
        { label: '5τ', value: `${(5 * tau * 1000).toFixed(1)} ms` },
      ]}
      running={running}
      onToggleRun={toggle}
      onReset={reset}
      time={time}
      tMax={tMax}
      investigation={config.investigation}
    >
      <VizCanvas canvasRef={canvasRef} height={260} />
    </SimLabShell>
  );
}
