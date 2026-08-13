import { useEffect, useRef } from 'react';

export function useSimCanvas(draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      draw(ctx, rect.width, rect.height);
    };

    render();
    window.addEventListener('resize', render);
    return () => window.removeEventListener('resize', render);
  }, [draw]);

  return canvasRef;
}

/** Plot y=f(t) time series with axes. */
export function drawTimeSeries(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  fn: (t: number) => number,
  opts: {
    tMax: number;
    tCursor?: number;
    yLabel?: string;
    color?: string;
    markerColor?: string;
    tau?: number;
    title?: string;
  },
) {
  const padding = { left: 48, right: 16, top: 28, bottom: 36 };
  const plotW = w - padding.left - padding.right;
  const plotH = h - padding.top - padding.bottom;
  const isDark = document.documentElement.classList.contains('dark');

  ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  let yMin = 0;
  let yMax = 1;
  const samples = 150;
  for (let i = 0; i <= samples; i++) {
    const t = (opts.tMax * i) / samples;
    const y = fn(t);
    if (isFinite(y)) {
      yMin = Math.min(yMin, y);
      yMax = Math.max(yMax, y);
    }
  }
  const yPad = Math.max((yMax - yMin) * 0.1, 0.5);
  yMin -= yPad;
  yMax += yPad;

  const toX = (t: number) => padding.left + (t / opts.tMax) * plotW;
  const toY = (y: number) => padding.top + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.15)' : 'rgba(100,116,139,0.15)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const tx = padding.left + (plotW * i) / 5;
    ctx.beginPath();
    ctx.moveTo(tx, padding.top);
    ctx.lineTo(tx, padding.top + plotH);
    ctx.stroke();
  }

  ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.4)' : 'rgba(100,116,139,0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top + plotH);
  ctx.lineTo(padding.left + plotW, padding.top + plotH);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, padding.top + plotH);
  ctx.stroke();

  ctx.strokeStyle = opts.color ?? '#3b82f6';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  let started = false;
  for (let i = 0; i <= samples; i++) {
    const t = (opts.tMax * i) / samples;
    const y = fn(t);
    if (!isFinite(y)) { started = false; continue; }
    const px = toX(t);
    const py = toY(y);
    if (!started) { ctx.moveTo(px, py); started = true; }
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  if (opts.tau != null && opts.tau > 0 && opts.tau <= opts.tMax) {
    ctx.strokeStyle = '#f59e0b';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    const tx = toX(opts.tau);
    ctx.beginPath();
    ctx.moveTo(tx, padding.top);
    ctx.lineTo(tx, padding.top + plotH);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#f59e0b';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText('τ', tx + 2, padding.top + 10);
  }

  if (opts.tCursor != null && opts.tCursor >= 0) {
    const y = fn(Math.min(opts.tCursor, opts.tMax));
    if (isFinite(y)) {
      const px = toX(Math.min(opts.tCursor, opts.tMax));
      const py = toY(y);
      ctx.fillStyle = opts.markerColor ?? '#ef4444';
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, 2 * Math.PI);
      ctx.fill();
    }
  }

  ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
  ctx.font = '11px Inter, sans-serif';
  if (opts.title) ctx.fillText(opts.title, padding.left, 18);
  ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
  ctx.fillText('t (s)', padding.left + plotW / 2 - 10, h - 8);
  if (opts.yLabel) {
    ctx.save();
    ctx.translate(12, padding.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(opts.yLabel, -20, 0);
    ctx.restore();
  }
}

/** Bode-style magnitude vs frequency (log-ish x scale). */
export function drawFrequencyResponse(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  fn: (f: number) => number,
  opts: { fMin: number; fMax: number; f0?: number; title?: string },
) {
  const padding = { left: 48, right: 16, top: 28, bottom: 36 };
  const plotW = w - padding.left - padding.right;
  const plotH = h - padding.top - padding.bottom;
  const isDark = document.documentElement.classList.contains('dark');

  ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  const logMin = Math.log10(opts.fMin);
  const logMax = Math.log10(opts.fMax);
  const toX = (f: number) => padding.left + ((Math.log10(f) - logMin) / (logMax - logMin)) * plotW;

  let yMax = 1;
  const samples = 200;
  for (let i = 1; i <= samples; i++) {
    const f = opts.fMin * Math.pow(opts.fMax / opts.fMin, i / samples);
    yMax = Math.max(yMax, fn(f));
  }
  yMax *= 1.15;
  const toY = (y: number) => padding.top + plotH - (y / yMax) * plotH;

  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  let started = false;
  for (let i = 1; i <= samples; i++) {
    const f = opts.fMin * Math.pow(opts.fMax / opts.fMin, i / samples);
    const y = fn(f);
    const px = toX(f);
    const py = toY(y);
    if (!started) { ctx.moveTo(px, py); started = true; }
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  if (opts.f0 != null) {
    ctx.strokeStyle = '#f59e0b';
    ctx.setLineDash([4, 4]);
    const fx = toX(opts.f0);
    ctx.beginPath();
    ctx.moveTo(fx, padding.top);
    ctx.lineTo(fx, padding.top + plotH);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
  ctx.font = '11px Inter, sans-serif';
  if (opts.title) ctx.fillText(opts.title, padding.left, 18);
}
