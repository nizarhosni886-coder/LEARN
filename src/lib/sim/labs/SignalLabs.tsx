import { useCallback, useState } from 'react';
import type { SimConfig } from '@/lib/sim/types';
import { drawFrequencyResponse, drawTimeSeries, useSimCanvas } from '@/lib/sim/canvas';
import { useSimAnimation } from '@/lib/sim/animation';
import { initControls, SimLabShell } from '@/components/sim/SimLabShell';
import { VizCanvas } from '@/components/viz/VizControls';

/** Forced RLC — resonance curve |I|(f) or time-domain at driving frequency. */
export function ForcedOscillationLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));

  const R = vals.R ?? 50;
  const LmH = vals.L ?? 50;
  const CuF = vals.C ?? 5;
  const fDrive = vals.f ?? 100;
  const Q = vals.Q ?? 20;
  const f0kHz = vals.f0 ?? 10;

  const L = LmH / 1000;
  const C = CuF * 1e-6;
  const f0 = f0kHz > 0 && !LmH ? f0kHz * 1000 : 1 / (2 * Math.PI * Math.sqrt(L * C));
  const omega0 = 2 * Math.PI * f0;

  const magnitude = (f: number) => {
    const w = 2 * Math.PI * f;
    const Z = Math.sqrt(R * R + Math.pow(w * L - 1 / (w * C), 2));
    return 1 / Z;
  };

  const tMax = 0.05;
  const { time, running, toggle, reset } = useSimAnimation(tMax, 2);

  const u = useCallback((t: number) => {
    const w = 2 * Math.PI * fDrive;
    const phi = Math.atan2(w * L - 1 / (w * C), R);
    return magnitude(fDrive) * Math.sin(w * t - phi);
  }, [fDrive, L, C, R, magnitude]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    if (vals.Q != null || vals.f0 != null) {
      const f0Use = f0kHz * 1000;
      drawFrequencyResponse(ctx, w, h, (f) => {
        const bw = f0Use / Q;
        return 1 / Math.sqrt(1 + Math.pow((f - f0Use) / (bw / 2), 2));
      }, { fMin: f0Use / 5, fMax: f0Use * 5, f0: f0Use, title: 'Résonance — |I|(f)' });
    } else {
      drawTimeSeries(ctx, w, h, u, { tMax, tCursor: time, yLabel: 'i (rel.)', title: 'Réponse forcée u(t)' });
    }
  }, [vals, f0kHz, Q, u, tMax, time, f0]);

  const canvasRef = useSimCanvas(draw);

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => { setVals({ ...vals, [k]: v }); reset(); }}
      readouts={[
        { label: 'f₀', value: `${(f0 / 1000).toFixed(2)} kHz` },
        { label: 'ω₀', value: `${omega0.toFixed(0)} rad/s` },
        { label: 'Q', value: String(Q) },
        { label: 'Δf ≈ f₀/Q', value: `${(f0 / Q / 1000).toFixed(3)} kHz` },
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

/** Filter Bode magnitude — RC/RL/RLC pass types. */
export function FilterLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));

  const Rk = vals.R ?? 10;
  const CnF = vals.C ?? 16;
  const fc = vals.fc ?? 1000;
  const filterType = Math.round(vals.filterType ?? 0);
  const Q = vals.Q ?? 10;
  const f0 = vals.f0 ?? 1000;

  const fcCalc = Rk > 0 && CnF > 0 ? 1 / (2 * Math.PI * Rk * 1000 * CnF * 1e-9) : fc;

  const gain = (f: number) => {
    if (filterType === 0) return 1 / Math.sqrt(1 + Math.pow(f / fcCalc, 2));
    if (filterType === 1) return f / Math.sqrt(f * f + fcCalc * fcCalc);
    if (filterType === 2) {
      const bw = f0 / Q;
      return 1 / Math.sqrt(1 + Math.pow((f - f0) / (bw / 2), 2));
    }
    const bw = f0 / Q;
    return Math.abs(f - f0) / (bw / 2) / Math.sqrt(1 + Math.pow((f - f0) / (bw / 2), 2));
  };

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    drawFrequencyResponse(ctx, w, h, gain, {
      fMin: 10,
      fMax: 50000,
      f0: filterType >= 2 ? f0 : fcCalc,
      title: ['Passe-bas', 'Passe-haut', 'Passe-bande', 'Coupe-bande'][filterType] ?? 'Filtre',
    });
  }, [gain, filterType, f0, fcCalc]);

  const canvasRef = useSimCanvas(draw);

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => setVals({ ...vals, [k]: v })}
      readouts={[
        { label: 'fc', value: `${fcCalc.toFixed(0)} Hz` },
        { label: 'Type', value: ['Passe-bas', 'Passe-haut', 'Passe-bande', 'Coupe-bande'][filterType] ?? '—' },
        { label: 'f₀', value: `${f0} Hz` },
        { label: 'Q', value: String(Q) },
      ]}
      running={false}
      onToggleRun={() => {}}
      onReset={() => {}}
      time={0}
      tMax={1}
      investigation={config.investigation}
    >
      <VizCanvas canvasRef={canvasRef} height={260} />
      <p className="text-xs text-content-muted">Réponse en fréquence — ajuste les paramètres pour voir l&apos;effet sur |H(f)|.</p>
    </SimLabShell>
  );
}

/** Traveling wave animation. */
export function WaveLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));
  const f = vals.f ?? 100;
  const c = vals.c ?? 340;
  const lambda = vals.lambda ?? 2;
  const A = (vals.A ?? 5) / 100;
  const wavelength = vals.lambda != null ? lambda : c / f;

  const tMax = 2;
  const { time, running, toggle, reset } = useSimAnimation(tMax, 1);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    const mid = h / 2;
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const k = (2 * Math.PI) / wavelength;
    const omega = 2 * Math.PI * f;
    for (let px = 0; px <= w; px++) {
      const x = (px / w) * 10;
      const y = mid - A * 200 * Math.sin(k * x - omega * time);
      if (px === 0) ctx.moveTo(px, y); else ctx.lineTo(px, y);
    }
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(`λ = ${wavelength.toFixed(2)} m, f = ${f} Hz`, 48, 22);
  }, [wavelength, f, A, time]);

  const canvasRef = useSimCanvas(draw);

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => { setVals({ ...vals, [k]: v }); reset(); }}
      readouts={[
        { label: 'λ', value: `${wavelength.toFixed(2)} m` },
        { label: 'f', value: `${f} Hz` },
        { label: 'c = λf', value: `${(wavelength * f).toFixed(0)} m/s` },
        { label: 'T', value: `${(1 / f * 1000).toFixed(2)} ms` },
      ]}
      running={running}
      onToggleRun={toggle}
      onReset={reset}
      time={time}
      tMax={tMax}
      investigation={config.investigation}
    >
      <VizCanvas canvasRef={canvasRef} height={220} />
    </SimLabShell>
  );
}

/** AM / modulation signals. */
export function ModulationLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));
  const fp = (vals.fp ?? 455) * 1000;
  const fm = vals.fm ?? 1000;
  const m = vals.m ?? 0.8;

  const tMax = 0.005;
  const { time, running, toggle, reset } = useSimAnimation(tMax, 1);

  const signal = useCallback((t: number) => {
    const carrier = Math.sin(2 * Math.PI * fp * t);
    const mod = 1 + m * Math.sin(2 * Math.PI * fm * t);
    return mod * carrier;
  }, [fp, fm, m]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    drawTimeSeries(ctx, w, h, signal, {
      tMax,
      tCursor: time,
      yLabel: 's(t)',
      title: 'Modulation d\'amplitude',
    });
  }, [signal, tMax, time]);

  const canvasRef = useSimCanvas(draw);

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => { setVals({ ...vals, [k]: v }); reset(); }}
      readouts={[
        { label: 'fp', value: `${(fp / 1000).toFixed(0)} kHz` },
        { label: 'fm', value: `${fm} Hz` },
        { label: 'm', value: m.toFixed(2) },
        { label: 'Bande', value: `${(2 * (fm + fm * m)).toFixed(0)} Hz` },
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
