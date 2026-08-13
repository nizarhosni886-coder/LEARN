/** Phase I — Interactive mathematics visualization types. */

export interface VizSlider {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  default: number;
}

export type VizType =
  | 'quadratic_tangent'
  | 'parametric_sin'
  | 'sequence_terms'
  | 'sequence_limit'
  | 'arithmetic_sequence'
  | 'geometric_sequence'
  | 'limit_approach'
  | 'integral_area'
  | 'exponential_graph'
  | 'logarithm_graph'
  | 'function_study';

export interface GraphConfig {
  vizType: VizType | string;
  sliders?: VizSlider[];
  tangentX?: number;
  /** General function f(x) as plain expression, e.g. "x^2", "(x^2-4)/(x-2)" */
  formula?: string;
  secondFormula?: string;
  point?: number;
  limit?: number;
  domain?: [number, number];
  a?: number;
  b?: number;
  c?: number;
  x0?: number;
  u0?: number;
  r?: number;
  q?: number;
  nMax?: number;
  defaultUn?: string;
  base?: string;
  compare?: string | string[];
  mode?: 'area' | 'between';
  amplitude?: number;
}

export interface GraphBlockData {
  title?: string;
  config: GraphConfig;
  annotations?: string[];
}
