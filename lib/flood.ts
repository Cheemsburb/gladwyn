import raw from "./flood-control.json";

// This file describes the data the dashboard reads.
// The JSON is made by scripts/build_flood_data.py from the Tableau CSV.

export interface DurationYear {
  year: number;
  n: number; // completed projects that year
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  mean: number;
  sample: number[]; // a spread of durations (in days) drawn as dots
}

export interface FloodData {
  kpis: {
    projects: number;
    budgetBillion: number;
    completed: number;
    medianMonths: number;
  };
  budgetBins: { start: number; count: number }[]; // 5 million bins, 0-300M
  regions: { region: string; budgetMillion: number }[]; // top 10
  statusByYear: {
    statuses: string[];
    years: { year: number; counts: Record<string, number> }[];
  };
  durationByYear: DurationYear[];
  scatter: {
    points: [number, number][]; // [budget in millions, duration in days]
    trend: { slope: number; intercept: number }; // budget = slope * days + intercept
    total: number;
    overCap: number; // completed projects longer than 1,000 days
    r: number; // correlation between budget and duration
  };
}

export const flood = raw as unknown as FloodData;

export const fmtInt = (n: number) => n.toLocaleString("en-US");

// 278000 (million pesos) -> "₱278.0 B", 1742390 -> "₱1.74 T"
export const fmtMoney = (million: number, digits = 1) =>
  million >= 1_000_000
    ? `₱${(million / 1_000_000).toFixed(2)} T`
    : `₱${(million / 1000).toFixed(digits)} B`;
