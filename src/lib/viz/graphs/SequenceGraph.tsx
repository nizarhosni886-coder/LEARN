import { useCallback, useMemo, useState } from 'react';
import type { GraphConfig } from '@/lib/viz/types';
import { compileExpression } from '@/lib/viz/expression';
import { drawGrid, drawPoint, toScreen, useCanvas, type Viewport } from '@/lib/viz/canvas';
import { VizCanvas, VizSlider, VizStat } from '@/components/viz/VizControls';

function termValue(config: GraphConfig, n: number): number {
  if (config.vizType === 'arithmetic_sequence') {
    const u0 = config.u0 ?? 0;
    const r = config.r ?? 1;
    return u0 + n * r;
  }
  if (config.vizType === 'geometric_sequence') {
    const u0 = config.u0 ?? 1;
    const q = config.q ?? 1;
    return u0 * Math.pow(q, n);
  }
  if (config.defaultUn) {
    const fn = compileExpression(config.defaultUn.replace(/\bn\b/g, 'n'));
    return fn(n);
  }
  if (config.formula) {
    return compileExpression(config.formula.replace(/\bn\b/g, 'n'))(n);
  }
  return 1 / (n + 1);
}

export function SequenceGraph({ config }: { config: GraphConfig }) {
  const nMaxInit = config.nMax ?? 12;
  const [nMax, setNMax] = useState(nMaxInit);
  const limit = config.limit;

  const terms = useMemo(() => {
    const arr: number[] = [];
    for (let n = 0; n <= nMax; n++) arr.push(termValue(config, n));
    return arr;
  }, [config, nMax]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const yVals = terms.filter((v) => isFinite(v));
    const yMin = Math.min(...yVals, limit ?? 0) - 0.5;
    const yMax = Math.max(...yVals, limit ?? 1) + 0.5;
    const vp: Viewport = { xMin: -0.5, xMax: nMax + 0.5, yMin, yMax };
    drawGrid(ctx, w, h, vp);

    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let n = 0; n <= nMax; n++) {
      const un = terms[n];
      if (!isFinite(un)) continue;
      const p = toScreen({ x: n, y: un }, vp, w, h);
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, 2 * Math.PI);
      ctx.fill();
      if (n === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    if (limit != null && isFinite(limit)) {
      ctx.strokeStyle = '#94a3b8';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      const y0 = toScreen({ x: 0, y: limit }, vp, w, h);
      const y1 = toScreen({ x: nMax, y: limit }, vp, w, h);
      ctx.moveTo(y0.x, y0.y);
      ctx.lineTo(y1.x, y1.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }, [terms, nMax, limit]);

  const canvasRef = useCanvas(draw);

  return (
    <div className="space-y-3">
      <VizCanvas canvasRef={canvasRef} />
      <VizSlider label="Nombre de termes n" value={nMax} min={3} max={25} step={1} onChange={setNMax} />
      <div className="grid grid-cols-3 gap-2">
        <VizStat label="u₀" value={terms[0]?.toFixed(3) ?? '—'} />
        <VizStat label={`u_${nMax}`} value={terms[nMax]?.toFixed(3) ?? '—'} />
        {limit != null && <VizStat label="Limite" value={String(limit)} />}
      </div>
    </div>
  );
}
