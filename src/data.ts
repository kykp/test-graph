export interface SeriesPoint {
  date: string; // dd.MM.yyyy
  value: number;
}

export interface ChartData {
  cost: SeriesPoint[];
  cpa: SeriesPoint[];
  roi: SeriesPoint[];
  conversions: SeriesPoint[];
}

const dates = [
  "07.06.2026",
  "08.06.2026",
  "09.06.2026",
  "10.06.2026",
  "11.06.2026",
  "12.06.2026",
  "13.06.2026",
  "14.06.2026",
];

const make = (values: number[]): SeriesPoint[] =>
  values.map((value, i) => ({ date: dates[i], value }));

export const sampleData: ChartData = {
  cost: make([0, 12.4, 28.7, 41.2, 50.1, 44.36, 55.65, 62.9]),
  cpa: make([0, 0.55, 0.82, 1.05, 1.18, 1.23, 0.79, 1.4]),
  roi: make([240, 95, 60, 70, 90, 161.47, 56.33, 110]),
  conversions: make([0, 8, 18, 22, 28, 36, 70, 64]),
};
