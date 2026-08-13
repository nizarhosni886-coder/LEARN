import type { ComponentType } from 'react';
import type { SimConfig } from '@/lib/sim/types';
import { RcLab, RlLab } from '@/lib/sim/labs/CircuitLabs';
import { FreeOscillationLab, ProjectileLab } from '@/lib/sim/labs/MechanicsLab';
import { FilterLab, ForcedOscillationLab, ModulationLab, WaveLab } from '@/lib/sim/labs/SignalLabs';

const SIM_REGISTRY: Record<string, ComponentType<{ config: SimConfig }>> = {
  projectile: ProjectileLab,
  rc_circuit: RcLab,
  rl_circuit: RlLab,
  free_oscillation: FreeOscillationLab,
  forced_oscillation: ForcedOscillationLab,
  filter_response: FilterLab,
  wave_propagation: WaveLab,
  modulation: ModulationLab,
};

export function InteractiveSimulation({ config }: { config: SimConfig }) {
  const Component = SIM_REGISTRY[config.simType];
  if (Component) return <Component config={config} />;
  return (
    <div className="rounded-xl bg-surface-muted p-4 text-sm text-content-muted">
      Simulation non supportée : <code>{config.simType}</code>
    </div>
  );
}

export function listSimTypes(): string[] {
  return Object.keys(SIM_REGISTRY);
}

export {
  RcLab,
  RlLab,
  ProjectileLab,
  FreeOscillationLab,
  ForcedOscillationLab,
  FilterLab,
  WaveLab,
  ModulationLab,
};
