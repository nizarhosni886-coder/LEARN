/** Phase J — Physics virtual laboratory types. */

export interface SimControl {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  default: number;
}

export type SimType =
  | 'projectile'
  | 'rc_circuit'
  | 'rl_circuit'
  | 'free_oscillation'
  | 'forced_oscillation'
  | 'filter_response'
  | 'wave_propagation'
  | 'modulation'
  | 'titration_curve'
  | 'concentration_dilution'
  | 'electrolysis_cell'
  | 'alcohol_tests'
  | 'oxidation_pathway';

export interface SimConfig {
  simType: SimType | string;
  controls?: SimControl[];
  /** charge | discharge for RC/RL */
  mode?: 'charge' | 'discharge' | 'establish' | 'cutoff';
  investigation?: {
    prompt: string;
    hint?: string;
    reveal?: string;
  };
}

export interface SimBlockData {
  title?: string;
  config: SimConfig;
  annotations?: string[];
}

export interface SimReadout {
  label: string;
  value: string;
  highlight?: boolean;
}

export type SimControlsState = Record<string, number>;
