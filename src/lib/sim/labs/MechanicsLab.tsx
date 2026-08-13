import { useCallback, useEffect, useRef, useState } from 'react';
import type { SimConfig } from '@/lib/sim/types';
import { initControls, SimLabShell } from '@/components/sim/SimLabShell';
import { VizCanvas, VizSlider, VizStat } from '@/components/viz/VizControls';
import { toScreen, type Viewport } from '@/lib/viz/canvas';
import { useSimCanvas } from '@/lib/sim/canvas';
import { useSimAnimation } from '@/lib/sim/animation';

export function ProjectileLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const defaults = initControls(controls);
  const [cfg, setCfg] = useState({ v0: defaults.v0 ?? 25, angle: defaults.angle ?? 45, g: defaults.g ?? 9.81 });
  const [animating, setAnimating] = useState(false);
  const [t, setT] = useState(0);
  const animRef = useRef(0);

  const v0Rad = (cfg.angle * Math.PI) / 180;
  const vx = cfg.v0 * Math.cos(v0Rad);
  const vy = cfg.v0 * Math.sin(v0Rad);
  const totalTime = (2 * vy) / cfg.g;
  const maxHeight = (vy * vy) / (2 * cfg.g);
  const range = (cfg.v0 * cfg.v0 * Math.sin(2 * v0Rad)) / cfg.g;

  const x = (time: number) => vx * time;
  const y = (time: number) => vy * time - 0.5 * cfg.g * time * time;

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const isDark = document.documentElement.classList.contains('dark');
    const padding = 40;
    const groundY = h - padding;
    const maxX = Math.max(range * 1.15, 10);
    const maxY = Math.max(maxHeight * 1.2, 5);
    const vp: Viewport = { xMin: 0, xMax: maxX, yMin: 0, yMax: maxY };

    ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();

    ctx.strokeStyle = isDark ? 'rgba(59,130,246,0.3)' : 'rgba(59,130,246,0.3)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    let started = false;
    for (let ti = 0; ti <= totalTime; ti += totalTime / 200) {
      const px = padding + (x(ti) / maxX) * (w - 2 * padding);
      const py = groundY - (y(ti) / maxY) * (groundY - padding);
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    const tClamped = Math.min(t, totalTime);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    started = false;
    for (let ti = 0; ti <= tClamped; ti += totalTime / 200) {
      const px = padding + (x(ti) / maxX) * (w - 2 * padding);
      const py = groundY - (y(ti) / maxY) * (groundY - padding);
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.stroke();

    if (tClamped <= totalTime) {
      const px = padding + (x(tClamped) / maxX) * (w - 2 * padding);
      const py = groundY - (y(tClamped) / maxY) * (groundY - padding);
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, 2 * Math.PI);
      ctx.fill();
    }

    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(`t = ${tClamped.toFixed(2)} s`, 50, 25);
  }, [t, totalTime, range, maxHeight, cfg, x, y]);

  const canvasRef = useSimCanvas(draw);

  useEffect(() => {
    if (!animating) return;
    const start = performance.now() - t * 1000;
    const animate = (now: number) => {
      const elapsed = (now - start) / 1000;
      if (elapsed >= totalTime) { setT(totalTime); setAnimating(false); return; }
      setT(elapsed);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [animating, totalTime, t]);

  const reset = () => { setAnimating(false); setT(0); };

  return (
    <div className="space-y-3">
      <VizCanvas canvasRef={canvasRef} height={320} />
      <div className="flex gap-2">
        <button type="button" onClick={() => { if (t >= totalTime) setT(0); setAnimating(!animating); }} className="btn-primary">
          {animating ? 'Pause' : t >= totalTime ? 'Replay' : 'Launch'}
        </button>
        <button type="button" onClick={reset} className="btn-secondary">Reset</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <VizSlider label="v₀ (m/s)" value={cfg.v0} min={5} max={50} step={1} onChange={(v) => { setCfg({ ...cfg, v0: v }); reset(); }} />
        <VizSlider label="Angle (°)" value={cfg.angle} min={10} max={85} step={1} onChange={(v) => { setCfg({ ...cfg, angle: v }); reset(); }} />
        <VizSlider label="g (m/s²)" value={cfg.g} min={1} max={20} step={0.5} onChange={(v) => { setCfg({ ...cfg, g: v }); reset(); }} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <VizStat label="Portée" value={`${range.toFixed(1)} m`} />
        <VizStat label="Hauteur max" value={`${maxHeight.toFixed(1)} m`} />
        <VizStat label="Durée" value={`${totalTime.toFixed(2)} s`} />
      </div>
    </div>
  );
}

/** LC / RLC free oscillation — u(t) or damped u(t). */
export function FreeOscillationLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));

  const R = vals.R ?? 0;
  const LmH = vals.L ?? 50;
  const CuF = vals.C ?? 10;
  const L = LmH / 1000;
  const C = CuF * 1e-6;
  const omega0 = 1 / Math.sqrt(L * C);
  const T0 = (2 * Math.PI) / omega0;
  const Q = R > 0 ? (L * omega0) / R : 100;
  const tMax = Math.max(3 * T0, 0.01);

  const { time, running, toggle, reset } = useSimAnimation(tMax, 2);

  const u = useCallback((t: number) => {
    if (R <= 0.1) return Math.cos(omega0 * t);
    const alpha = R / (2 * L);
    const omegaD = Math.sqrt(Math.max(0, omega0 * omega0 - alpha * alpha));
    return Math.exp(-alpha * t) * Math.cos(omegaD * t);
  }, [R, L, omega0]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const padding = 40;
    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    const vp: Viewport = { xMin: 0, xMax: tMax, yMin: -1.3, yMax: 1.3 };
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const t = (tMax * i) / 300;
      const p = toScreen({ x: t, y: u(t) }, vp, w, h, padding);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    if (time > 0) {
      const p = toScreen({ x: time, y: u(time) }, vp, w, h, padding);
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(`T₀ ≈ ${(T0 * 1000).toFixed(1)} ms`, 48, 22);
  }, [u, tMax, time, T0]);

  const canvasRef = useSimCanvas(draw);

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => { setVals({ ...vals, [k]: v }); reset(); }}
      readouts={[
        { label: 'ω₀', value: `${omega0.toFixed(0)} rad/s` },
        { label: 'T₀', value: `${(T0 * 1000).toFixed(2)} ms` },
        { label: 'Q', value: R > 0 ? Q.toFixed(1) : '∞' },
        { label: 'Régime', value: R < 2 * Math.sqrt(L / C) ? 'pseudo-périodique' : 'apériodique' },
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
