import { useCallback, useMemo, useState } from 'react';
import type { GraphConfig } from '@/lib/viz/types';
import { compileExpression } from '@/lib/viz/expression';
import { autoViewport, drawCurve, drawGrid, toScreen, useCanvas } from '@/lib/viz/canvas';
import { VizCanvas, VizSlider, VizStat } from '@/components/viz/VizControls';

export function IntegralAreaGraph({ config }: { config: GraphConfig }) {
  const formula = config.formula ?? 'x^2';
  const aBound = config.a ?? 0;
  const [bBound, setBBound] = useState(config.b ?? 2);
  const fn = useMemo(() => compileExpression(formula), [formula]);
  const fn2 = useMemo(
    () => (config.secondFormula ? compileExpression(config.secondFormula) : null),
    [config.secondFormula],
  );
  const xMax = Math.max(bBound + 1, 4);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp = autoViewport(fn, aBound, xMax);
    drawGrid(ctx, w, h, vp);

    ctx.fillStyle = 'rgba(59, 130, 246, 0.25)';
    ctx.beginPath();
    const p0 = toScreen({ x: aBound, y: 0 }, vp, w, h);
    ctx.moveTo(p0.x, p0.y);
    for (let x = aBound; x <= bBound; x += 0.03) {
      const yTop = fn2 && config.mode === 'between' ? Math.max(fn(x), fn2(x)) : fn(x);
      const yBot = fn2 && config.mode === 'between' ? Math.min(fn(x), fn2(x)) : 0;
      const pt = toScreen({ x, y: yTop }, vp, w, h);
      ctx.lineTo(pt.x, pt.y);
      if (fn2 && config.mode === 'between') {
        const pb = toScreen({ x, y: yBot }, vp, w, h);
        ctx.lineTo(pb.x, pb.y);
      }
    }
    if (!fn2 || config.mode !== 'between') {
      ctx.lineTo(toScreen({ x: bBound, y: 0 }, vp, w, h).x, p0.y);
    }
    ctx.closePath();
    ctx.fill();

    drawCurve(ctx, fn, vp, w, h, '#3b82f6');
    if (fn2) drawCurve(ctx, fn2, vp, w, h, '#0d9488', 40, 2);
  }, [fn, fn2, aBound, bBound, xMax, config.mode]);

  const canvasRef = useCanvas(draw);

  return (
    <div className="space-y-3">
      <VizCanvas canvasRef={canvasRef} />
      <VizSlider label={`Borne supérieure b (a=${aBound})`} value={bBound} min={aBound + 0.1} max={xMax - 0.5} step={0.1} onChange={setBBound} />
      <VizStat label="Aire (approx. trapèzes)" value={`∫_${aBound}^${bBound.toFixed(1)} f(x)dx ≈ ${trapz(fn, aBound, bBound).toFixed(3)}`} />
    </div>
  );
}

function trapz(fn: (x: number) => number, a: number, b: number, n = 200): number {
  const h = (b - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) {
    const x0 = a + i * h;
    const x1 = a + (i + 1) * h;
    s += (fn(x0) + fn(x1)) * h / 2;
  }
  return s;
}
