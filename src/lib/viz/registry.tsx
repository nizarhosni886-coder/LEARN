import type { ComponentType } from 'react';
import type { GraphConfig } from '@/lib/viz/types';
import { FunctionStudyGraph } from '@/lib/viz/graphs/FunctionStudyGraph';
import { LimitApproachGraph } from '@/lib/viz/graphs/LimitApproachGraph';
import { QuadraticTangentGraph } from '@/lib/viz/graphs/QuadraticTangentGraph';
import { SequenceGraph } from '@/lib/viz/graphs/SequenceGraph';
import { IntegralAreaGraph } from '@/lib/viz/graphs/IntegralAreaGraph';
import { ExponentialLogGraph, ParametricSinGraph } from '@/lib/viz/graphs/ExponentialLogGraph';

const VIZ_REGISTRY: Record<string, ComponentType<{ config: GraphConfig }>> = {
  quadratic_tangent: QuadraticTangentGraph,
  parametric_sin: ParametricSinGraph,
  sequence_terms: SequenceGraph,
  sequence_limit: SequenceGraph,
  arithmetic_sequence: SequenceGraph,
  geometric_sequence: SequenceGraph,
  limit_approach: LimitApproachGraph,
  integral_area: IntegralAreaGraph,
  exponential_graph: ExponentialLogGraph,
  logarithm_graph: ExponentialLogGraph,
  function_study: FunctionStudyGraph,
};

export function InteractiveGraph({ config }: { config: GraphConfig }) {
  const Component = VIZ_REGISTRY[config.vizType];
  if (Component) return <Component config={config} />;
  return (
    <div className="rounded-xl bg-surface-muted p-4 text-sm text-content-muted">
      Visualisation non supportée : <code>{config.vizType}</code>
    </div>
  );
}

export function listVizTypes(): string[] {
  return Object.keys(VIZ_REGISTRY);
}

export {
  FunctionStudyGraph,
  LimitApproachGraph,
  QuadraticTangentGraph,
  SequenceGraph,
  IntegralAreaGraph,
  ExponentialLogGraph,
  ParametricSinGraph,
};
