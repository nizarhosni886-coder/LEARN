import { useCallback, useState } from 'react';
import type { SimConfig } from '@/lib/sim/types';
import { drawTimeSeries, useSimCanvas } from '@/lib/sim/canvas';
import { initControls, SimLabShell } from '@/components/sim/SimLabShell';
import { VizCanvas } from '@/components/viz/VizControls';

/** Titration pH = f(V) — simplified sigmoid around equivalence volume. */
export function TitrationCurveLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));
  const C_acid = vals.C_acid ?? 0.1;
  const V_acid = (vals.V_acid ?? 20) / 1000;
  const C_base = vals.C_base ?? 0.1;
  const V_eq = (C_acid * V_acid) / C_base;

  const pH = useCallback((vMl: number) => {
    const v = vMl / 1000;
    const nAcid = C_acid * V_acid;
    const nBaseAdded = C_base * v;
    const nExcessAcid = nAcid - nBaseAdded;
    const nExcessBase = nBaseAdded - nAcid;
    if (Math.abs(nExcessAcid) < 1e-6 && Math.abs(nExcessBase) < 1e-6) return 7;
    if (nExcessAcid > 0) {
      const cH = Math.max(nExcessAcid / (V_acid + v), 1e-7);
      return -Math.log10(cH);
    }
    const cOh = Math.max(nExcessBase / (V_acid + v), 1e-7);
    return 14 + Math.log10(cOh);
  }, [C_acid, V_acid, C_base]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    drawTimeSeries(ctx, w, h, (t) => pH(t * V_eq * 1.5 * 1000), {
      tMax: V_eq * 1.5 * 1000,
      tCursor: V_eq * 1000,
      yLabel: 'pH',
      title: 'Titrage acide-base',
    });
  }, [pH, V_eq]);

  const canvasRef = useSimCanvas(draw);

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => setVals({ ...vals, [k]: v })}
      readouts={[
        { label: 'V équivalence', value: `${(V_eq * 1000).toFixed(1)} mL`, highlight: true },
        { label: 'n acide', value: `${(C_acid * V_acid).toFixed(4)} mol` },
      ]}
      running={false}
      onToggleRun={() => {}}
      onReset={() => setVals(initControls(controls))}
      time={0}
      tMax={1}
      investigation={config.investigation}
    >
      <VizCanvas canvasRef={canvasRef} height={260} />
    </SimLabShell>
  );
}

export function ConcentrationDilutionLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));
  const C1 = vals.C1 ?? 1;
  const V1 = vals.V1 ?? 10;
  const V2 = vals.V2 ?? 100;
  const C2 = (C1 * V1) / V2;
  const n = (C1 * V1) / 1000;

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => setVals({ ...vals, [k]: v })}
      readouts={[
        { label: 'C₂', value: `${C2.toFixed(3)} mol·L⁻¹`, highlight: true },
        { label: 'n (conservé)', value: `${n.toFixed(4)} mol` },
        { label: 'C₁V₁', value: `${(C1 * V1).toFixed(1)}` },
        { label: 'C₂V₂', value: `${(C2 * V2).toFixed(1)}` },
      ]}
      running={false}
      onToggleRun={() => {}}
      onReset={() => setVals(initControls(controls))}
      time={0}
      tMax={1}
      investigation={config.investigation}
    >
      <div className="rounded-xl bg-surface-muted p-4 text-sm text-content-muted space-y-2">
        <p>Dilution : on prélève <strong>{V1} mL</strong> à <strong>{C1} mol·L⁻¹</strong> et on complète à <strong>{V2} mL</strong>.</p>
        <p>C₂ = C₁V₁/V₂ = <strong>{C2.toFixed(3)} mol·L⁻¹</strong></p>
      </div>
    </SimLabShell>
  );
}

export function ElectrolysisCellLab({ config }: { config: SimConfig }) {
  const controls = config.controls ?? [];
  const [vals, setVals] = useState(() => initControls(controls));
  const [reverse, setReverse] = useState(false);
  const I = vals.I ?? 0.5;
  const t = (vals.t ?? 10) * 60;
  const F = 96485;
  const n = (I * t) / F;

  return (
    <SimLabShell
      controls={controls}
      controlValues={vals}
      onControlChange={(k, v) => setVals({ ...vals, [k]: v })}
      readouts={[
        { label: 'Anode', value: reverse ? 'Réduction' : 'Oxydation' },
        { label: 'Cathode', value: reverse ? 'Oxydation' : 'Réduction', highlight: true },
        { label: 'n (approx.)', value: `${n.toFixed(5)} mol` },
      ]}
      running={false}
      onToggleRun={() => setReverse(!reverse)}
      onReset={() => { setReverse(false); setVals(initControls(controls)); }}
      time={0}
      tMax={1}
      investigation={config.investigation}
    >
      <div className="flex gap-4 items-center justify-center py-6">
        <div className={`px-4 py-3 rounded-lg border-2 ${reverse ? 'border-red-400' : 'border-orange-400'}`}>
          Anode (+)
          <p className="text-xs mt-1">{reverse ? 'Réduction' : 'Oxydation'}</p>
        </div>
        <div className="text-2xl">→</div>
        <div className={`px-4 py-3 rounded-lg border-2 ${reverse ? 'border-orange-400' : 'border-blue-400'}`}>
          Cathode (−)
          <p className="text-xs mt-1">{reverse ? 'Oxydation' : 'Réduction'}</p>
        </div>
      </div>
      <button type="button" onClick={() => setReverse(!reverse)} className="btn-secondary text-sm">
        Inverser le courant
      </button>
    </SimLabShell>
  );
}

export function AlcoholTestsLab({ config }: { config: SimConfig }) {
  const [selected, setSelected] = useState<string | null>(null);
  const tests = [
    { id: 'na', name: 'Test Na', result: 'H₂ + alcoolate' },
    { id: 'ox', name: 'Oxydant ménager', result: 'Alcool → aldéhyde/cétone/acide' },
    { id: 'ester', name: 'Estérification', result: 'Ester + eau' },
  ];

  return (
    <SimLabShell
      controls={[]}
      controlValues={{}}
      onControlChange={() => {}}
      readouts={selected ? [{ label: 'Résultat', value: tests.find((t) => t.id === selected)?.result ?? '', highlight: true }] : []}
      running={false}
      onToggleRun={() => {}}
      onReset={() => setSelected(null)}
      time={0}
      tMax={1}
      investigation={config.investigation}
    >
      <div className="flex flex-wrap gap-2">
        {tests.map((t) => (
          <button key={t.id} type="button" onClick={() => setSelected(t.id)} className={`px-3 py-2 rounded-lg text-sm border ${selected === t.id ? 'bg-primary-600 text-white border-primary-600' : 'border-border'}`}>
            {t.name}
          </button>
        ))}
      </div>
    </SimLabShell>
  );
}

export function OxidationPathwayLab({ config }: { config: SimConfig }) {
  const [type, setType] = useState<'primary' | 'secondary' | 'tertiary'>('primary');
  const products = {
    primary: 'Aldéhyde → Acide carboxylique (oxydation poussée)',
    secondary: 'Cétone',
    tertiary: 'Pas d\'oxydation ménagée facile',
  };

  return (
    <SimLabShell
      controls={[]}
      controlValues={{}}
      onControlChange={() => {}}
      readouts={[{ label: 'Produit principal', value: products[type], highlight: true }]}
      running={false}
      onToggleRun={() => {}}
      onReset={() => setType('primary')}
      time={0}
      tMax={1}
      investigation={config.investigation}
    >
      <div className="flex gap-2 mb-3">
        {(['primary', 'secondary', 'tertiary'] as const).map((t) => (
          <button key={t} type="button" onClick={() => setType(t)} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${type === t ? 'bg-primary-600 text-white' : 'bg-surface-muted'}`}>
            {t === 'primary' ? 'Primaire' : t === 'secondary' ? 'Secondaire' : 'Tertiaire'}
          </button>
        ))}
      </div>
    </SimLabShell>
  );
}
