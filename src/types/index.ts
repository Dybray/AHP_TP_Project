export interface Criterion {
  id: string;
  name: string;
}

export interface Alternative {
  id: string;
  name: string;
}

export interface ComparisonMatrix {
  labels: string[];
  values: number[][];
}

export type AppStep = 'SETUP' | 'CRITERIA_COMPARISON' | 'ALTERNATIVES_COMPARISON' | 'RESULTS';
