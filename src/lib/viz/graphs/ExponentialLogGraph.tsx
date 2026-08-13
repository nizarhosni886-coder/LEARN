import { useCallback, useMemo, useState } from 'react';
import type { GraphConfig } from '@/lib/viz/types';
import { compileExpression } from '@/lib/viz/expression';
import { autoViewport, drawCurve, drawGrid, useCanvas } from '@/lib/viz/canvas';
import { VizCanvas, VizSlider } from '@/components/viz/VizControls';

export function ExponentialLogGraph({ config }: { config: GraphConfig }) {
  const isLog = config.vizType === 'logarithm_graph';
  const domain = config.domain ?? (isLog ? [0.1, 8] : [-3, 3]);
  const [xMin, xMax] = domain;

  const primaryFn = useMemo(() => {
    if (config.formula) return compileExpression(config.formula);
    if (isLog) return compileExpression('log(x)');
    return compileExpression('exp(x)');
  }, [config.formula, isLog]);

  const compareFns = useMemo(() => {
    const items = config.compare
      ? (Array.isArray(config.compare) ? config.compare : [config.compare])
      : [];
    return items.map((c) => compileExpression(c));
  }, [config.compare]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp = autoViewport(primaryFn, xMin, xMax);
    drawGrid(ctx, w, h, vp);
    drawCurve(ctx, primaryFn, vp, w, h, '#3b82f6');
    compareFns.forEach((cf, i) => {
      drawCurve(ctx, cf, vp, w, h, ['#f59e0b', '#22c55e', '#a855f7'][i % 3], 40, 2);
    });
    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(isLog ? 'Logarithme' : 'Exponentielle', 48, 22);
  }, [primaryFn, compareFns, xMin, xMax, isLog]);

  const canvasRef = useCanvas(draw);

  return (
    <div className="space-y-3">
      <VizCanvas canvasRef={canvasRef} />
      {config.formula && (
        <p className="text-xs text-content-muted font-mono">f(x) = {config.formula}</p>
      )}
    </div>
  );
}

export function ParametricSinGraph({ config }: { config: GraphConfig }) {
  const [a, setA] = useState(config.amplitude ?? config.a ?? config.sliders?.[0]?.default ?? 1);
  const [b, setB] = useState(config.b ?? config.sliders?.[1]?.default ?? 1);

  const f = (x: number) => a * Math.sin(b * x);
  const fp = (x: number) => a * b * Math.cos(b * x);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const vp = { xMin: -6, xMax: 6, yMin: -4, yMax: 4 };
    drawGrid(ctx, w, h, vp);
    drawCurve(ctx, f, vp, w, h, '#3b82f6');
    drawCurve(ctx, fp, vp, w, h, '#0d9488', 40, 1.5);
    const isDark = document.documentElement.classList.contains('dark');
    ctx.font = '13px Inter, sans-serif';
    ctx.fillStyle = '#3b82f6';
    ctx.fillText(`f(x) = ${a}·sin(${b}x)`, 50, 25);
    ctx.fillStyle = '#0d9488';
    ctx.fillText(`f'(x) = ${(a * b).toFixed(2)}·cos(${b}x)`, 50, 42);
  }, [a, b, f, fp]);

  const canvasRef = useCanvas(draw);

  return (
    <div className="space-y-3">
      <VizCanvas canvasRef={canvasRef} />
      <div className="grid grid-cols-2 gap-3">
        <VizSlider label="Amplitude a" value={a} min={-3} max={3} step={0.1} onChange={setA} />
        <VizSlider label="Fréquence b" value={b} min={0.1} max={5} step={0.1} onChange={setB} />
      </div>
    </div>
  );
}
