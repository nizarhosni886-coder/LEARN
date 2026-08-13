// Interactive math visualization components using HTML5 Canvas.
// Lightweight, no external graphing library dependency.

import { useEffect, useRef, useState } from 'react';

interface Point {
  x: number;
  y: number;
}

interface SliderConfig {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  default: number;
}

interface GraphConfig {
  vizType: string;
  sliders?: SliderConfig[];
  tangentX?: number;
}

// ─── Canvas hook ─────────────────────────────────────────────────

function useCanvas(draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    draw(ctx, rect.width, rect.height);

    const handleResize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.scale(dpr, dpr);
      draw(ctx, r.width, r.height);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [draw]);

  return canvasRef;
}

// ─── Coordinate system ──────────────────────────────────────────

interface Viewport {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

function toScreen(p: Point, vp: Viewport, w: number, h: number, padding = 40): Point {
  const sx = padding + ((p.x - vp.xMin) / (vp.xMax - vp.xMin)) * (w - 2 * padding);
  const sy = h - padding - ((p.y - vp.yMin) / (vp.yMax - vp.yMin)) * (h - 2 * padding);
  return { x: sx, y: sy };
}

function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number, vp: Viewport, padding = 40) {
  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(100, 116, 139, 0.1)';
  const axisColor = isDark ? 'rgba(148, 163, 184, 0.4)' : 'rgba(100, 116, 139, 0.4)';
  const textColor = isDark ? '#94a3b8' : '#64748b';

  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  ctx.font = '11px Inter, sans-serif';
  ctx.fillStyle = textColor;

  // Vertical grid lines
  const xStep = niceStep(vp.xMax - vp.xMin);
  for (let x = Math.ceil(vp.xMin / xStep) * xStep; x <= vp.xMax; x += xStep) {
    const sx = toScreen({ x, y: 0 }, vp, w, h, padding).x;
    ctx.beginPath();
    ctx.moveTo(sx, padding);
    ctx.lineTo(sx, h - padding);
    ctx.stroke();
    if (Math.abs(x) > 0.01) {
      ctx.fillText(x.toFixed(0), sx - 8, h - padding + 14);
    }
  }

  // Horizontal grid lines
  const yStep = niceStep(vp.yMax - vp.yMin);
  for (let y = Math.ceil(vp.yMin / yStep) * yStep; y <= vp.yMax; y += yStep) {
    const sy = toScreen({ x: 0, y }, vp, w, h, padding).y;
    ctx.beginPath();
    ctx.moveTo(padding, sy);
    ctx.lineTo(w - padding, sy);
    ctx.stroke();
    if (Math.abs(y) > 0.01) {
      ctx.fillText(y.toFixed(0), 8, sy + 3);
    }
  }

  // Axes
  ctx.strokeStyle = axisColor;
  ctx.lineWidth = 1.5;
  const origin = toScreen({ x: 0, y: 0 }, vp, w, h, padding);
  if (origin.y >= padding && origin.y <= h - padding) {
    ctx.beginPath();
    ctx.moveTo(padding, origin.y);
    ctx.lineTo(w - padding, origin.y);
    ctx.stroke();
  }
  if (origin.x >= padding && origin.x <= w - padding) {
    ctx.beginPath();
    ctx.moveTo(origin.x, padding);
    ctx.lineTo(origin.x, h - padding);
    ctx.stroke();
  }
}

function niceStep(range: number): number {
  const raw = range / 8;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  let step;
  if (norm < 1.5) step = 1;
  else if (norm < 3) step = 2;
  else if (norm < 7) step = 5;
  else step = 10;
  return step * mag;
}

function drawCurve(
  ctx: CanvasRenderingContext2D,
  fn: (x: number) => number,
  vp: Viewport,
  w: number,
  h: number,
  color: string,
  padding = 40,
  lineWidth = 2.5,
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  let started = false;
  const steps = 300;
  for (let i = 0; i <= steps; i++) {
    const x = vp.xMin + ((vp.xMax - vp.xMin) * i) / steps;
    const y = fn(x);
    if (!isFinite(y) || Math.abs(y) > 1e6) {
      started = false;
      continue;
    }
    const p = toScreen({ x, y }, vp, w, h, padding);
    if (!started) {
      ctx.moveTo(p.x, p.y);
      started = true;
    } else {
      ctx.lineTo(p.x, p.y);
    }
  }
  ctx.stroke();
}

function drawPoint(
  ctx: CanvasRenderingContext2D,
  p: Point,
  vp: Viewport,
  w: number,
  h: number,
  color: string,
  radius = 5,
  padding = 40,
) {
  const sp = toScreen(p, vp, w, h, padding);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(sp.x, sp.y, radius, 0, 2 * Math.PI);
  ctx.fill();
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawLine(
  ctx: CanvasRenderingContext2D,
  p1: Point,
  p2: Point,
  vp: Viewport,
  w: number,
  h: number,
  color: string,
  dashed = false,
  padding = 40,
) {
  const sp1 = toScreen(p1, vp, w, h, padding);
  const sp2 = toScreen(p2, vp, w, h, padding);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  if (dashed) ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(sp1.x, sp1.y);
  ctx.lineTo(sp2.x, sp2.y);
  ctx.stroke();
  if (dashed) ctx.setLineDash([]);
}

// ─── Quadratic with tangent ──────────────────────────────────────

export function QuadraticTangentGraph({ config }: { config: GraphConfig }) {
  const [a, setA] = useState(config.sliders?.[0]?.default ?? 1);
  const [b, setB] = useState(config.sliders?.[1]?.default ?? 0);
  const [c, setC] = useState(config.sliders?.[2]?.default ?? 0);
  const tangentX = config.tangentX ?? 1;

  const f = (x: number) => a * x * x + b * x + c;
  const fp = (x: number) => 2 * a * x + b;

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp: Viewport = { xMin: -5, xMax: 5, yMin: -8, yMax: 8 };
    drawGrid(ctx, w, h, vp);
    drawCurve(ctx, f, vp, w, h, '#3b82f6');

    // Tangent line
    const slope = fp(tangentX);
    const yAt = f(tangentX);
    const tangentFn = (x: number) => slope * (x - tangentX) + yAt;
    drawCurve(ctx, tangentFn, vp, w, h, '#f59e0b', 40, 2);

    // Tangent point
    drawPoint(ctx, { x: tangentX, y: yAt }, vp, w, h, '#f59e0b');

    // Labels
    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '13px Inter, sans-serif';
    ctx.fillText(`f(x) = ${a}x² + ${b}x + ${c}`, 50, 25);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`Tangent at x=${tangentX}: slope = ${slope.toFixed(2)}`, 50, 42);
  };

  const canvasRef = useCanvas(draw);

  return (
    <div className="space-y-3">
      <canvas ref={canvasRef} className="w-full rounded-xl bg-surface border" style={{ height: 320, borderColor: 'var(--border)' }} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Slider label="a" value={a} min={config.sliders?.[0]?.min ?? -2} max={config.sliders?.[0]?.max ?? 2} step={config.sliders?.[0]?.step ?? 0.1} onChange={setA} />
        <Slider label="b" value={b} min={config.sliders?.[1]?.min ?? -3} max={config.sliders?.[1]?.max ?? 3} step={config.sliders?.[1]?.step ?? 0.1} onChange={setB} />
        <Slider label="c" value={c} min={config.sliders?.[2]?.min ?? -3} max={config.sliders?.[2]?.max ?? 3} step={config.sliders?.[2]?.step ?? 0.1} onChange={setC} />
      </div>
      <div className="text-xs text-content-muted space-y-1">
        <p>Vertex: x = {(-b / (2 * a || 1)).toFixed(2)}, y = {f(-b / (2 * a || 1)).toFixed(2)}</p>
        <p>Tangent slope at x={tangentX}: {fp(tangentX).toFixed(2)}</p>
      </div>
    </div>
  );
}

// ─── Parametric sin ──────────────────────────────────────────────

export function ParametricSinGraph({ config }: { config: GraphConfig }) {
  const [a, setA] = useState(config.sliders?.[0]?.default ?? 1);
  const [b, setB] = useState(config.sliders?.[1]?.default ?? 1);

  const f = (x: number) => a * Math.sin(b * x);
  const fp = (x: number) => a * b * Math.cos(b * x);

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp: Viewport = { xMin: -6, xMax: 6, yMin: -4, yMax: 4 };
    drawGrid(ctx, w, h, vp);
    drawCurve(ctx, f, vp, w, h, '#3b82f6');
    drawCurve(ctx, fp, vp, w, h, '#0d9488', 40, 1.5);

    const isDark = document.documentElement.classList.contains('dark');
    ctx.font = '13px Inter, sans-serif';
    ctx.fillStyle = '#3b82f6';
    ctx.fillText(`f(x) = ${a}·sin(${b}x)`, 50, 25);
    ctx.fillStyle = '#0d9488';
    ctx.fillText(`f'(x) = ${a * b}·cos(${b}x)`, 50, 42);
  };

  const canvasRef = useCanvas(draw);

  return (
    <div className="space-y-3">
      <canvas ref={canvasRef} className="w-full rounded-xl bg-surface border" style={{ height: 280, borderColor: 'var(--border)' }} />
      <div className="grid grid-cols-2 gap-3">
        <Slider label="a (amplitude)" value={a} min={config.sliders?.[0]?.min ?? -3} max={config.sliders?.[0]?.max ?? 3} step={config.sliders?.[0]?.step ?? 0.1} onChange={setA} />
        <Slider label="b (frequency)" value={b} min={config.sliders?.[1]?.min ?? 0.1} max={config.sliders?.[1]?.max ?? 5} step={config.sliders?.[1]?.step ?? 0.1} onChange={setB} />
      </div>
    </div>
  );
}

// ─── Slider component ─────────────────────────────────────────────

function Slider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs font-medium text-content-muted">{label}</label>
        <span className="text-xs font-mono text-content">{value.toFixed(1)}</span>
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

// ─── Projectile Simulation ────────────────────────────────────────

interface ProjectileConfig {
  v0: number;
  angle: number;
  g: number;
}

export function ProjectileSimulation({ initialConfig }: { initialConfig: { v0: number; angle: number; g: number } }) {
  const [cfg, setCfg] = useState<ProjectileConfig>(initialConfig);
  const [animating, setAnimating] = useState(false);
  const [t, setT] = useState(0);
  const animRef = useRef<number>(0);

  const v0Rad = (cfg.angle * Math.PI) / 180;
  const vx = cfg.v0 * Math.cos(v0Rad);
  const vy = cfg.v0 * Math.sin(v0Rad);
  const totalTime = (2 * vy) / cfg.g;
  const maxHeight = (vy * vy) / (2 * cfg.g);
  const range = (cfg.v0 * cfg.v0 * Math.sin(2 * v0Rad)) / cfg.g;

  const x = (time: number) => vx * time;
  const y = (time: number) => vy * time - 0.5 * cfg.g * time * time;

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const isDark = document.documentElement.classList.contains('dark');
    const padding = 40;
    const groundY = h - padding;

    // Calculate viewport
    const maxX = Math.max(range * 1.15, 10);
    const maxY = Math.max(maxHeight * 1.2, 5);
    const vp: Viewport = { xMin: 0, xMax: maxX, yMin: 0, yMax: maxY };

    // Ground
    ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
    ctx.fillRect(0, groundY, w, padding);
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();

    // Grid (only positive quadrant)
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(100, 116, 139, 0.08)';
    ctx.lineWidth = 1;
    ctx.font = '10px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
    const xStep = niceStep(maxX);
    for (let xv = 0; xv <= maxX; xv += xStep) {
      const sx = padding + (xv / maxX) * (w - 2 * padding);
      ctx.beginPath();
      ctx.moveTo(sx, padding);
      ctx.lineTo(sx, groundY);
      ctx.stroke();
      if (xv > 0) ctx.fillText(xv.toFixed(0) + 'm', sx - 8, groundY + 14);
    }
    const yStep = niceStep(maxY);
    for (let yv = 0; yv <= maxY; yv += yStep) {
      const sy = groundY - (yv / maxY) * (groundY - padding);
      ctx.beginPath();
      ctx.moveTo(padding, sy);
      ctx.lineTo(w - padding, sy);
      ctx.stroke();
      if (yv > 0) ctx.fillText(yv.toFixed(0) + 'm', 5, sy + 3);
    }

    // Full trajectory
    ctx.strokeStyle = isDark ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    let started = false;
    for (let ti = 0; ti <= totalTime; ti += totalTime / 200) {
      const px = padding + (x(ti) / maxX) * (w - 2 * padding);
      const py = groundY - (y(ti) / maxY) * (groundY - padding);
      if (!started) { ctx.moveTo(px, py); started = true; }
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Traced trajectory up to current t
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    started = false;
    const tClamped = Math.min(t, totalTime);
    for (let ti = 0; ti <= tClamped; ti += totalTime / 200) {
      const px = padding + (x(ti) / maxX) * (w - 2 * padding);
      const py = groundY - (y(ti) / maxY) * (groundY - padding);
      if (!started) { ctx.moveTo(px, py); started = true; }
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Current position
    if (tClamped <= totalTime) {
      const px = padding + (x(tClamped) / maxX) * (w - 2 * padding);
      const py = groundY - (y(tClamped) / maxY) * (groundY - padding);
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Velocity vector
      const vScale = 0.3;
      const vvx = vx * vScale;
      const vvy = (vy - cfg.g * tClamped) * vScale;
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + vvx, py - vvy);
      ctx.stroke();
      // Arrowhead
      const ang = Math.atan2(-vvy, vvx);
      ctx.beginPath();
      ctx.moveTo(px + vvx, py - vvy);
      ctx.lineTo(px + vvx - 8 * Math.cos(ang - 0.4), py - vvy + 8 * Math.sin(ang - 0.4));
      ctx.lineTo(px + vvx - 8 * Math.cos(ang + 0.4), py - vvy + 8 * Math.sin(ang + 0.4));
      ctx.closePath();
      ctx.fillStyle = '#ef4444';
      ctx.fill();
    }

    // Labels
    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(`t = ${tClamped.toFixed(2)}s`, 50, 25);
  };

  const canvasRef = useCanvas(draw);

  useEffect(() => {
    if (!animating) return;
    const start = performance.now() - t * 1000;
    const animate = (now: number) => {
      const elapsed = (now - start) / 1000;
      if (elapsed >= totalTime) {
        setT(totalTime);
        setAnimating(false);
        return;
      }
      setT(elapsed);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [animating, totalTime, t]);

  const reset = () => {
    setAnimating(false);
    setT(0);
  };

  return (
    <div className="space-y-3">
      <canvas ref={canvasRef} className="w-full rounded-xl bg-surface border" style={{ height: 320, borderColor: 'var(--border)' }} />
      <div className="flex gap-2">
        <button onClick={() => { if (t >= totalTime) setT(0); setAnimating(!animating); }} className="btn-primary">
          {animating ? 'Pause' : t >= totalTime ? 'Replay' : 'Launch'}
        </button>
        <button onClick={reset} className="btn-secondary">Reset</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Slider label="Initial velocity (m/s)" value={cfg.v0} min={5} max={50} step={1} onChange={(v) => { setCfg({ ...cfg, v0: v }); reset(); }} />
        <Slider label="Angle (degrees)" value={cfg.angle} min={10} max={85} step={1} onChange={(v) => { setCfg({ ...cfg, angle: v }); reset(); }} />
        <Slider label="Gravity (m/s²)" value={cfg.g} min={1} max={20} step={0.5} onChange={(v) => { setCfg({ ...cfg, g: v }); reset(); }} />
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <Stat label="Range" value={`${range.toFixed(1)} m`} />
        <Stat label="Max height" value={`${maxHeight.toFixed(1)} m`} />
        <Stat label="Time of flight" value={`${totalTime.toFixed(2)} s`} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-muted px-3 py-2">
      <p className="text-xs text-content-muted">{label}</p>
      <p className="text-sm font-semibold text-content">{value}</p>
    </div>
  );
}

// ─── Extended visualizations ─────────────────────────────────────

function SliderControl({
  label, value, min, max, step, onChange,
}: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <div>
      <label className="text-xs text-content-muted block mb-1">{label}: {value}</label>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full" />
    </div>
  );
}

function SequenceTermsGraph({ config }: { config: GraphConfig }) {
  const nMax = ((config as GraphConfig & { nMax?: number }).nMax) ?? 12;
  const [nMaxVal, setNMaxVal] = useState(nMax);
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp: Viewport = { xMin: -0.5, xMax: nMaxVal + 0.5, yMin: -0.2, yMax: 1.2 };
    drawGrid(ctx, w, h, vp);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    for (let n = 0; n <= nMaxVal; n++) {
      const un = 1 / (n + 1);
      const p = toScreen({ x: n, y: un }, vp, w, h);
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.strokeStyle = '#94a3b8';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    const y0 = toScreen({ x: 0, y: 0 }, vp, w, h);
    const y1 = toScreen({ x: nMaxVal, y: 0 }, vp, w, h);
    ctx.moveTo(y0.x, y0.y);
    ctx.lineTo(y1.x, y1.y);
    ctx.stroke();
    ctx.setLineDash([]);
  };
  const ref = useCanvas(draw);
  return (
    <div className="space-y-3">
      <canvas ref={ref} className="w-full rounded-xl bg-surface border" style={{ height: 280, borderColor: 'var(--border)' }} />
      <SliderControl label="Nombre de termes" value={nMaxVal} min={5} max={20} step={1} onChange={setNMaxVal} />
    </div>
  );
}

function ParametricGraph({ config, fn, yLabel }: { config: GraphConfig; fn: (x: number, params: Record<string, number>) => number; yLabel?: string }) {
  const sliders = config.sliders ?? [];
  const [params, setParams] = useState<Record<string, number>>(() =>
    Object.fromEntries(sliders.map((s) => [s.key, s.default]))
  );
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp: Viewport = { xMin: -4, xMax: 4, yMin: -2, yMax: 6 };
    drawGrid(ctx, w, h, vp);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    let started = false;
    for (let x = vp.xMin; x <= vp.xMax; x += 0.05) {
      const y = fn(x, params);
      const p = toScreen({ x, y: Math.max(vp.yMin, Math.min(vp.yMax, y)) }, vp, w, h);
      if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  };
  const ref = useCanvas(draw);
  return (
    <div className="space-y-3">
      <canvas ref={ref} className="w-full rounded-xl bg-surface border" style={{ height: 280, borderColor: 'var(--border)' }} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {sliders.map((s) => (
          <SliderControl key={s.key} label={s.label} value={params[s.key] ?? s.default} min={s.min} max={s.max} step={s.step}
            onChange={(v) => setParams({ ...params, [s.key]: v })} />
        ))}
      </div>
      {yLabel && <p className="text-xs text-content-muted">{yLabel}</p>}
    </div>
  );
}

function IntegralAreaGraph() {
  const [b, setB] = useState(2);
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp: Viewport = { xMin: 0, xMax: 4, yMin: 0, yMax: 5 };
    drawGrid(ctx, w, h, vp);
    const f = (x: number) => x * x;
    ctx.fillStyle = 'rgba(59, 130, 246, 0.25)';
    ctx.beginPath();
    const p0 = toScreen({ x: 0, y: 0 }, vp, w, h);
    ctx.moveTo(p0.x, p0.y);
    for (let x = 0; x <= b; x += 0.05) {
      const p = toScreen({ x, y: f(x) }, vp, w, h);
      ctx.lineTo(p.x, p.y);
    }
    ctx.lineTo(toScreen({ x: b, y: 0 }, vp, w, h).x, p0.y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= 4; x += 0.05) {
      const p = toScreen({ x, y: f(x) }, vp, w, h);
      if (x === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  };
  const ref = useCanvas(draw);
  const area = (b ** 3) / 3;
  return (
    <div className="space-y-3">
      <canvas ref={ref} className="w-full rounded-xl bg-surface border" style={{ height: 280, borderColor: 'var(--border)' }} />
      <SliderControl label="Borne supérieure b" value={b} min={0.5} max={3.5} step={0.1} onChange={setB} />
      <p className="text-sm text-content-muted">Aire ≈ ∫₀^b x² dx = b³/3 = {area.toFixed(2)}</p>
    </div>
  );
}

function CircuitSim({ type }: { type: 'rc' | 'rl' | 'wave' | 'filter' | 'modulation' | 'oscillation' }) {
  const [param, setParam] = useState(1);
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 40; x < w - 20; x++) {
      const t = (x - 40) / (w - 60) * 4 * Math.PI;
      let y = h / 2;
      if (type === 'rc' || type === 'rl') y = h / 2 - 60 * (1 - Math.exp(-param * t / 4));
      else if (type === 'oscillation') y = h / 2 - 50 * Math.exp(-0.2 * t) * Math.cos(param * t);
      else if (type === 'wave') y = h / 2 - 40 * Math.sin(t * param);
      else if (type === 'filter') y = h / 2 - 40 * Math.sin(t) / Math.sqrt(1 + Math.pow(param * t - 2, 2));
      else if (type === 'modulation') y = h / 2 - 35 * (1 + 0.5 * Math.sin(0.5 * t)) * Math.sin(param * t);
      else y = h / 2 - 50 * Math.sin(t);
      if (x === 40) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(type.toUpperCase(), 50, 24);
  };
  const ref = useCanvas(draw);
  return (
    <div className="space-y-3">
      <canvas ref={ref} className="w-full rounded-xl bg-surface border" style={{ height: 240, borderColor: 'var(--border)' }} />
      <SliderControl label="Paramètre" value={param} min={0.5} max={3} step={0.1} onChange={setParam} />
    </div>
  );
}

// ─── Dispatcher ──────────────────────────────────────────────────

export function InteractiveGraph({ config }: { config: GraphConfig }) {
  if (config.vizType === 'quadratic_tangent') return <QuadraticTangentGraph config={config} />;
  if (config.vizType === 'parametric_sin') return <ParametricSinGraph config={config} />;
  if (config.vizType === 'sequence_terms' || config.vizType === 'sequence_limit') return <SequenceTermsGraph config={config} />;
  if (config.vizType === 'arithmetic_sequence' || config.vizType === 'geometric_sequence') return <SequenceTermsGraph config={config} />;
  if (config.vizType === 'limit_approach') return <ParametricSinGraph config={{ ...config, vizType: 'parametric_sin' }} />;
  if (config.vizType === 'integral_area') return <IntegralAreaGraph />;
  if (config.vizType === 'exponential_graph') return <ParametricGraph config={{ sliders: [{ key: 'a', label: 'a', min: 0.2, max: 2, step: 0.1, default: 1 }], vizType: 'exponential_graph' }} fn={(x, p) => Math.exp(p.a * x)} yLabel="f(x) = e^(ax)" />;
  if (config.vizType === 'logarithm_graph') return <ParametricGraph config={{ sliders: [{ key: 'a', label: 'a', min: 0.2, max: 2, step: 0.1, default: 1 }], vizType: 'logarithm_graph' }} fn={(x, p) => x > 0.05 ? Math.log(p.a * x) : -2} yLabel="f(x) = ln(ax)" />;
  if (config.vizType === 'function_study') return <QuadraticTangentGraph config={{ ...config, vizType: 'quadratic_tangent' }} />;
  return (
    <div className="rounded-xl bg-surface-muted p-4 text-sm text-content-muted">
      Visualisation : {config.vizType}
    </div>
  );
}

export function InteractiveSimulation({ config }: { config: { simType: string; controls?: Array<{ key: string; label: string; min: number; max: number; step: number; default: number }> } }) {
  if (config.simType === 'projectile') {
    const v0 = config.controls?.find((c) => c.key === 'v0')?.default ?? 25;
    const angle = config.controls?.find((c) => c.key === 'angle')?.default ?? 45;
    const g = config.controls?.find((c) => c.key === 'g')?.default ?? 9.81;
    return <ProjectileSimulation initialConfig={{ v0, angle, g }} />;
  }
  if (config.simType === 'rc_circuit') return <CircuitSim type="rc" />;
  if (config.simType === 'rl_circuit') return <CircuitSim type="rl" />;
  if (config.simType === 'free_oscillation' || config.simType === 'forced_oscillation') return <CircuitSim type="oscillation" />;
  if (config.simType === 'filter_response') return <CircuitSim type="filter" />;
  if (config.simType === 'wave_propagation') return <CircuitSim type="wave" />;
  if (config.simType === 'modulation') return <CircuitSim type="modulation" />;
  return (
    <div className="rounded-xl bg-surface-muted p-4 text-sm text-content-muted">
      Simulation : {config.simType}
    </div>
  );
}
