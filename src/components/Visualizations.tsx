/**
 * Phase I/J visualization facade — delegates to modular registries.
 * @deprecated Import from @/lib/viz/registry or @/lib/sim/registry directly.
 */
export { InteractiveGraph, listVizTypes } from '@/lib/viz/registry';
export {
  QuadraticTangentGraph,
  ParametricSinGraph,
  FunctionStudyGraph,
  LimitApproachGraph,
  SequenceGraph,
  IntegralAreaGraph,
} from '@/lib/viz/registry';

export { InteractiveSimulation, listSimTypes } from '@/lib/sim/registry';
export { ProjectileLab as ProjectileSimulation } from '@/lib/sim/registry';
