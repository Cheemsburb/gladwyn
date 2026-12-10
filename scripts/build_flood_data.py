#!/usr/bin/env python3
"""
Turn flood_control_tableau.csv into the small JSON file the dashboard reads.

Usage (run from the project root):
    py scripts/build_flood_data.py [path/to/flood_control_tableau.csv]

It writes lib/flood-control.json. The numbers follow the same rules as the
Tableau workbook (see the comments next to each step).
"""
import csv
import json
import math
import statistics
import sys
from collections import defaultdict
from pathlib import Path

SRC = Path(
    sys.argv[1]
    if len(sys.argv) > 1
    else "data/flood-control-source/flood_control_tableau.csv"
)
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "lib/flood-control.json")

YEARS = range(2016, 2026)  # the status chart filters infra_year to 2016-2025
BIN_SIZE = 5               # histogram bins of 5 million pesos
BUDGET_CAP = 300           # Tableau filters budget_million to 0-300
DOTS_PER_YEAR = 120        # keeps the JSON small
SCATTER_POINTS = 1500
DURATION_CAP = 1000        # charts stop the day axis here; longer runs are clipped


def num(value):
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def year_of(value):
    n = num(value)
    return int(n) if n is not None else None


def spread(values, k):
    """Pick k values spread evenly across the sorted list, always keeping the max."""
    values = sorted(values)
    if len(values) <= k:
        return values
    step = len(values) / k
    picked = [values[int(i * step)] for i in range(k)]
    if picked[-1] != values[-1]:
        picked.append(values[-1])
    return picked


with SRC.open(encoding="utf-8-sig", newline="") as f:
    rows = list(csv.DictReader(f))
print(f"Read {len(rows):,} rows from {SRC}")

# --- Headline numbers ----------------------------------------------------
budgets = [num(r["budget_million"]) for r in rows]
total_budget_million = sum(b for b in budgets if b is not None)
completed_rows = [r for r in rows if r["status_group"] == "Completed"]

# --- Budget Distribution: count of projects per 5M bin (0-300M) -----------
n_bins = BUDGET_CAP // BIN_SIZE
bin_counts = [0] * n_bins
for b in budgets:
    if b is None or b < 0 or b > BUDGET_CAP:
        continue
    bin_counts[min(int(b // BIN_SIZE), n_bins - 1)] += 1
budget_bins = [{"start": i * BIN_SIZE, "count": c} for i, c in enumerate(bin_counts)]

# --- Budget by Regions: top 10 regions by total budget -------------------
region_totals = defaultdict(float)
for r, b in zip(rows, budgets):
    if r["region"] and b is not None:
        region_totals[r["region"]] += b
top_regions = sorted(region_totals.items(), key=lambda kv: kv[1], reverse=True)[:10]
regions = [{"region": k, "budgetMillion": round(v, 2)} for k, v in top_regions]

# --- Projects Status by Year: record count per status_group per year -----
per_year = defaultdict(lambda: defaultdict(int))
status_totals = defaultdict(int)
for r in rows:
    y, s = year_of(r["infra_year"]), r["status_group"]
    if y in YEARS and s:
        per_year[y][s] += 1
        status_totals[s] += 1
# "Completed" first so it always gets the main green; the rest by size.
statuses = sorted(status_totals, key=lambda s: (s != "Completed", -status_totals[s]))
status_by_year = {
    "statuses": statuses,
    "years": [{"year": y, "counts": dict(per_year[y])} for y in YEARS],
}

# --- Completed projects: one row per (contract, year) --------------------
duration = defaultdict(float)
budget = defaultdict(float)
has_budget = set()
for r in completed_rows:
    d, b, y = num(r["duration_days"]), num(r["budget_million"]), year_of(r["infra_year"])
    if d is None or d < 0 or y is None:
        continue
    key = (r["contract_id"], y)
    duration[key] += d
    if b is not None:
        budget[key] += b
        has_budget.add(key)

# --- Projects Duration by Year: box stats + a sample of dots -------------
by_year = defaultdict(list)
for (_, y), d in duration.items():
    by_year[y].append(d)

duration_by_year = []
for y in sorted(by_year):
    vals = sorted(by_year[y])
    q1, med, q3 = (
        statistics.quantiles(vals, n=4, method="inclusive")
        if len(vals) > 1
        else (vals[0], vals[0], vals[0])
    )
    duration_by_year.append({
        "year": y,
        "n": len(vals),
        "min": vals[0],
        "q1": round(q1, 1),
        "median": round(med, 1),
        "q3": round(q3, 1),
        "max": vals[-1],
        "mean": round(statistics.fmean(vals), 1),
        "sample": [round(v, 1) for v in spread(vals, DOTS_PER_YEAR)],
    })

# --- Scatter: budget (0-300M) vs duration, completed only ----------------
pairs = [
    (round(budget[k], 2), round(duration[k], 1))
    for k in duration
    if k in has_budget and 0 <= budget[k] <= BUDGET_CAP
]
n = len(pairs)
mean_x = sum(p[1] for p in pairs) / n  # x = duration
mean_y = sum(p[0] for p in pairs) / n  # y = budget
sxx = sum((p[1] - mean_x) ** 2 for p in pairs)
syy = sum((p[0] - mean_y) ** 2 for p in pairs)
sxy = sum((p[1] - mean_x) * (p[0] - mean_y) for p in pairs)
slope = sxy / sxx if sxx else 0
intercept = mean_y - slope * mean_x
scatter = {
    "points": [list(p) for p in spread(pairs, SCATTER_POINTS)],
    "trend": {"slope": round(slope, 5), "intercept": round(intercept, 3)},
    "total": n,
    "overCap": sum(1 for p in pairs if p[1] > DURATION_CAP),
    "r": round(sxy / math.sqrt(sxx * syy), 2) if sxx and syy else 0,
}

all_durations = sorted(duration.values())
out = {
    "kpis": {
        "projects": len(rows),
        "budgetBillion": round(total_budget_million / 1000, 2),
        "completed": len(completed_rows),
        "medianMonths": round(statistics.median(all_durations) / 30.44, 1)
        if all_durations
        else 0,
    },
    "budgetBins": budget_bins,
    "regions": regions,
    "statusByYear": status_by_year,
    "durationByYear": duration_by_year,
    "scatter": scatter,
}

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(out, separators=(",", ":")), encoding="utf-8")
print(f"Wrote {OUT} ({OUT.stat().st_size / 1024:.0f} KB)")
