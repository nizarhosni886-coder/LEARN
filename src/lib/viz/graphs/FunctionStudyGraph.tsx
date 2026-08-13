import { useCallback, useMemo, useState } from 'react';
import type { GraphConfig } from '@/lib/viz/types';
import { compileExpression, numericalDerivative } from '@/lib/viz/expression';
import { autoViewport, drawCurve, drawGrid, drawLine, drawPoint, useCanvas } from '@/lib/viz/canvas';
import { VizCanvas, VizSlider, VizStat } from '@/components/viz/VizControls';

export function FunctionStudyGraph({ config }: { config: GraphConfig }) {
  const formula = config.formula ?? 'x^2';
  const [x0, setX0] = useState(config.x0 ?? config.tangentX ?? 1);
  const fn = useMemo(() => compileExpression(formula), [formula]);
  const domain = config.domain ?? [-4, 4];
  const [xMin, xMax] = domain;

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp = autoViewport(fn, xMin, xMax);
    drawGrid(ctx, w, h, vp);
    drawCurve(ctx, fn, vp, w, h, '#3b82f6');

    const y0 = fn(x0);
    if (isFinite(y0)) {
      const slope = numericalDerivative(fn, x0);
      drawPoint(ctx, { x: x0, y: y0 }, vp, w, h, '#f59e0b', 6);
      const tangentFn = (x: number) => slope * (x - x0) + y0;
      drawCurve(ctx, tangentFn, vp, w, h, '#f59e0b', 40, 2);
    }

    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(`f(x) = ${formula}`, 48, 22);
    if (isFinite(y0)) {
      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`x₀ = ${x0.toFixed(2)}, f'(x₀) ≈ ${numericalDerivative(fn, x0).toFixed(3)}`, 48, 38);
    }
  }, [fn, formula, x0, xMin, xMax]);

  const canvasRef = useCanvas(draw);

  return (
    <div className="space-y-3">
      <VizCanvas canvasRef={canvasRef} />
      <VizSlider label="Point x₀ (tangente)" value={x0} min={xMin} max={xMax} step={0.1} onChange={setX0} />
      <div className="grid grid-cols-2 gap-2">
        <VizStat label="f(x₀)" value={isFinite(fn(x0)) ? fn(x0).toFixed(3) : '—'} />
        <VizStat label="f'(x₀)" value={isFinite(fn(x0)) ? numericalDerivative(fn, x0).toFixed(3) : '—'} />
      </div>
    </div>
  );
}
