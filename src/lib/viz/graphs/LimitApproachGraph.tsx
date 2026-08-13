import { useCallback, useMemo, useState } from 'react';
import type { GraphConfig } from '@/lib/viz/types';
import { compileExpression } from '@/lib/viz/expression';
import { autoViewport, drawCurve, drawGrid, drawPoint, useCanvas } from '@/lib/viz/canvas';
import { VizCanvas, VizStat } from '@/components/viz/VizControls';

export function LimitApproachGraph({ config }: { config: GraphConfig }) {
  const formula = config.formula ?? 'sin(x)/x';
  const point = config.point ?? 0;
  const limitVal = config.limit ?? 1;
  const fn = useMemo(() => compileExpression(formula), [formula]);
  const span = Math.abs(point) > 10 ? Math.abs(point) * 0.3 : 2;
  const xMin = point - span;
  const xMax = point + span;
  const [delta, setDelta] = useState(span * 0.4);

  const leftX = point - delta;
  const rightX = point + delta;

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp = autoViewport(fn, xMin, xMax);
    if (isFinite(limitVal)) {
      vp.yMin = Math.min(vp.yMin, limitVal - 1);
      vp.yMax = Math.max(vp.yMax, limitVal + 1);
    }
    drawGrid(ctx, w, h, vp);
    drawCurve(ctx, fn, vp, w, h, '#3b82f6');

    const yL = fn(leftX);
    const yR = fn(rightX);
    if (isFinite(yL)) drawPoint(ctx, { x: leftX, y: yL }, vp, w, h, '#ef4444', 5);
    if (isFinite(yR)) drawPoint(ctx, { x: rightX, y: yR }, vp, w, h, '#22c55e', 5);
    if (isFinite(limitVal)) drawPoint(ctx, { x: point, y: limitVal }, vp, w, h, '#f59e0b', 6);

    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(`lim x→${point} f(x) = ${limitVal}`, 48, 22);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`← gauche: f(${leftX.toFixed(3)})`, 48, 38);
    ctx.fillStyle = '#22c55e';
    ctx.fillText(`droite →: f(${rightX.toFixed(3)})`, 48, 54);
  }, [fn, point, limitVal, leftX, rightX, xMin, xMax]);

  const canvasRef = useCanvas(draw);

  return (
    <div className="space-y-3">
      <VizCanvas canvasRef={canvasRef} />
      <input
        type="range"
        min={0.01}
        max={span * 0.95}
        step={span / 50}
        value={delta}
        onChange={(e) => setDelta(parseFloat(e.target.value))}
        className="w-full accent-primary-600"
      />
      <p className="text-xs text-content-muted">Rapproche x de {point} (δ = {delta.toFixed(3)})</p>
      <div className="grid grid-cols-3 gap-2">
        <VizStat label="f(x−δ)" value={isFinite(fn(leftX)) ? fn(leftX).toFixed(4) : '—'} />
        <VizStat label="Limite" value={String(limitVal)} />
        <VizStat label="f(x+δ)" value={isFinite(fn(rightX)) ? fn(rightX).toFixed(4) : '—'} />
      </div>
    </div>
  );
}
