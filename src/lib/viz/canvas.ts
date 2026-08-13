import { useEffect, useRef } from 'react';

export interface Point {
  x: number;
  y: number;
}

export interface Viewport {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export function useCanvas(draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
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

export function toScreen(p: Point, vp: Viewport, w: number, h: number, padding = 40): Point {
  const sx = padding + ((p.x - vp.xMin) / (vp.xMax - vp.xMin)) * (w - 2 * padding);
  const sy = h - padding - ((p.y - vp.yMin) / (vp.yMax - vp.yMin)) * (h - 2 * padding);
  return { x: sx, y: sy };
}

export function niceStep(range: number): number {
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

export function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number, vp: Viewport, padding = 40) {
  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(100, 116, 139, 0.1)';
  const axisColor = isDark ? 'rgba(148, 163, 184, 0.4)' : 'rgba(100, 116, 139, 0.4)';
  const textColor = isDark ? '#94a3b8' : '#64748b';

  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  ctx.font = '11px Inter, sans-serif';
  ctx.fillStyle = textColor;

  const xStep = niceStep(vp.xMax - vp.xMin);
  for (let x = Math.ceil(vp.xMin / xStep) * xStep; x <= vp.xMax; x += xStep) {
    const sx = toScreen({ x, y: 0 }, vp, w, h, padding).x;
    ctx.beginPath();
    ctx.moveTo(sx, padding);
    ctx.lineTo(sx, h - padding);
    ctx.stroke();
    if (Math.abs(x) > 0.01) ctx.fillText(x.toFixed(Math.abs(x) < 1 ? 1 : 0), sx - 8, h - padding + 14);
  }

  const yStep = niceStep(vp.yMax - vp.yMin);
  for (let y = Math.ceil(vp.yMin / yStep) * yStep; y <= vp.yMax; y += yStep) {
    const sy = toScreen({ x: 0, y }, vp, w, h, padding).y;
    ctx.beginPath();
    ctx.moveTo(padding, sy);
    ctx.lineTo(w - padding, sy);
    ctx.stroke();
    if (Math.abs(y) > 0.01) ctx.fillText(y.toFixed(Math.abs(y) < 1 ? 1 : 0), 8, sy + 3);
  }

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

export function drawCurve(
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
  const steps = 400;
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

export function drawPoint(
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

export function drawLine(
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

/** Auto-fit viewport around a function on a domain. */
export function autoViewport(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  yPad = 0.15,
): Viewport {
  let yMin = Infinity;
  let yMax = -Infinity;
  const steps = 200;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = fn(x);
    if (isFinite(y) && Math.abs(y) < 1e4) {
      yMin = Math.min(yMin, y);
      yMax = Math.max(yMax, y);
    }
  }
  if (!isFinite(yMin)) {
    yMin = -5;
    yMax = 5;
  }
  const yRange = Math.max(yMax - yMin, 1);
  return {
    xMin,
    xMax,
    yMin: yMin - yRange * yPad,
    yMax: yMax + yRange * yPad,
  };
}
