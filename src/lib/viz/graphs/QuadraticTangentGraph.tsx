import { useCallback, useState } from 'react';
import type { GraphConfig } from '@/lib/viz/types';
import { drawCurve, drawGrid, drawPoint, useCanvas, type Viewport } from '@/lib/viz/canvas';
import { VizCanvas, VizSlider } from '@/components/viz/VizControls';

export function QuadraticTangentGraph({ config }: { config: GraphConfig }) {
  const [a, setA] = useState(config.a ?? config.sliders?.[0]?.default ?? 1);
  const [b, setB] = useState(config.b ?? config.sliders?.[1]?.default ?? 0);
  const [c, setC] = useState(config.c ?? config.sliders?.[2]?.default ?? 0);
  const [tangentX, setTangentX] = useState(config.x0 ?? config.tangentX ?? 1);

  const f = (x: number) => a * x * x + b * x + c;
  const fp = (x: number) => 2 * a * x + b;

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp: Viewport = { xMin: -5, xMax: 5, yMin: -8, yMax: 8 };
    drawGrid(ctx, w, h, vp);
    drawCurve(ctx, f, vp, w, h, '#3b82f6');
    const slope = fp(tangentX);
    const yAt = f(tangentX);
    const tangentFn = (x: number) => slope * (x - tangentX) + yAt;
    drawCurve(ctx, tangentFn, vp, w, h, '#f59e0b', 40, 2);
    drawPoint(ctx, { x: tangentX, y: yAt }, vp, w, h, '#f59e0b');

    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '13px Inter, sans-serif';
    ctx.fillText(`f(x) = ${a}x² + ${b}x + ${c}`, 50, 25);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`Tangente en x=${tangentX.toFixed(1)} : pente = ${slope.toFixed(2)}`, 50, 42);
  }, [a, b, c, tangentX]);

  const canvasRef = useCanvas(draw);

  return (
    <div className="space-y-3">
      <VizCanvas canvasRef={canvasRef} height={320} />
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <VizSlider label="a" value={a} min={-2} max={2} step={0.1} onChange={setA} />
        <VizSlider label="b" value={b} min={-3} max={3} step={0.1} onChange={setB} />
        <VizSlider label="c" value={c} min={-3} max={3} step={0.1} onChange={setC} />
        <VizSlider label="x₀" value={tangentX} min={-4} max={4} step={0.1} onChange={setTangentX} />
      </div>
      <p className="text-xs text-content-muted">
        Sommet : x = {(-b / (2 * a || 1)).toFixed(2)}, y = {f(-b / (2 * a || 1)).toFixed(2)}
      </p>
    </div>
  );
}
