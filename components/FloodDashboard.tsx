import type { ReactNode } from "react";
import AnimatedPoints from "./AnimatedPoints";
import CountUp from "./CountUp";
import MetaList from "./ui/MetaList";
import StackList from "./ui/StackList";
import { flood, fmtInt } from "@/lib/flood";
import {
  BudgetChart,
  DurationChart,
  RegionChart,
  ScatterChart,
  StatusChart,
} from "./FloodCharts";

// Edit this text to change the project card. Same shape as a Monograph in lib/data.ts.
const project = {
  figure: "Project 03",
  period: "2026",
  title: "Flood Control Projects Dashboard",
  domain: "Data Analysis · Dashboard · Tableau",
  summary:
    "I built this dashboard in Tableau first, then rebuilt it in code so it could live here. It covers 35,697 flood-control records from 2016 onward: where the budget goes, how long the work takes, and how much is still open.",
  points: [
    "First made in Tableau, then rebuilt here as React components",
    "A Python script turns the 18 MB source CSV into a 31 KB JSON file",
    "Charts are hand-drawn SVG, so the page loads no chart library",
  ],
  role: "Data Analysis & Visualization",
  stack: ["Tableau", "Python", "React", "TypeScript", "SVG"],
};

export default function FloodDashboard() {
  const top = flood.regions[0];
  const totalBudgetMillion = flood.kpis.budgetBillion * 1000;
  const topShare = Math.round((top.budgetMillion / totalBudgetMillion) * 100);
  const open2025 = flood.statusByYear.years.find((y) => y.year === 2025)
    ?.counts.Open;

  return (
    <article
      id="flood-dashboard"
      className="border border-hairline bg-bg-surface transition-colors duration-300 hover:border-ink-secondary/40"
    >
      <header className="flex flex-col gap-2 border-b border-hairline px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="min-w-0">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-accent-ink">
              {project.figure}
            </span>
            <span className="font-mono text-xs text-ink-secondary">
              {project.period}
            </span>
          </div>
          <h3 className="mt-1 font-serif text-xl font-medium tracking-tight text-ink-primary sm:text-2xl">
            {project.title}
          </h3>
        </div>
        <div className="min-w-0 shrink-0 text-accent-primary sm:pt-1 sm:text-right">
          <MetaList items={project.domain.split(" · ")} />
        </div>
      </header>

      <div className="p-4 sm:p-6 lg:p-7">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-9">
          <p className="max-w-[68ch] text-[0.95rem] leading-relaxed text-ink-secondary">
            {project.summary}
          </p>
          <AnimatedPoints
            points={project.points}
            className="max-w-[68ch] space-y-2"
          />
        </div>

        <div className="mt-7 space-y-4 sm:space-y-5">
          <div>
            <Kpis />
            <p className="mt-2 text-right font-mono text-[11px] leading-relaxed text-ink-secondary">
              Snapshot: 2 December 2026
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
            <Plate
              fig="Fig. A"
              title={`About ${topShare}% of the budget went to ${top.region}, the largest share of any region`}
              note="Top 10 regions by total recorded budget, 2016–2025."
            >
              <RegionChart />
            </Plate>
            <Plate
              fig="Fig. B"
              title="Most projects cost ₱45–50 million, with a second cluster under ₱5 million"
              note="Projects up to ₱300 million, in ₱5 million bins. Orange bars are the three most common sizes."
            >
              <BudgetChart />
            </Plate>
            <Plate
              fig="Fig. C"
              title={`Open projects climbed after 2022, reaching ${fmtInt(open2025 ?? 0)} in 2025`}
              note="Projects per year by status, 2016–2025."
            >
              <StatusChart />
            </Plate>
            <Plate
              fig="Fig. D"
              title="Most projects finish in six to eight months, but a few run for years"
              note="Completed projects only. Each dot is a project, each box is the middle half, the orange line is the median. The day axis stops at 1,000 days."
            >
              <DurationChart />
            </Plate>
          </div>
          <Plate
            fig="Fig. E"
            title="Bigger budgets take longer on average, but the spread is wide"
            note="Completed projects up to ₱300 million. The orange line is the trend. A few projects past 1,000 days sit off the right edge."
          >
            <ScatterChart />
          </Plate>
        </div>
      </div>

      <footer className="flex flex-col gap-2 border-t border-hairline px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
        <p className="font-mono text-xs leading-relaxed text-ink-secondary">
          <span className="text-accent-ink">Role · </span>
          {project.role}
        </p>
        <StackList items={project.stack} />
      </footer>
    </article>
  );
}

// One chart card: small label, headline, the chart, and a note.
function Plate({
  fig,
  title,
  note,
  children,
}: {
  fig: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section className="flex min-w-0 flex-col border border-hairline bg-bg-canvas p-4 sm:p-5">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
        {fig}
      </p>
      <h4 className="mt-1 font-serif text-lg font-medium leading-snug tracking-tight text-ink-primary">
        {title}
      </h4>
      <div className="mt-4">{children}</div>
      <p className="mt-auto pt-3 font-mono text-xs leading-relaxed text-ink-secondary">
        {note}
      </p>
    </section>
  );
}

// Four headline numbers.
function Kpis() {
  const { kpis } = flood;
  const items = [
    { label: "Projects", value: kpis.projects, decimals: 0, prefix: "", suffix: "" },
    { label: "Total budget", value: kpis.budgetBillion / 1000, decimals: 2, prefix: "₱", suffix: " T" },
    { label: "Completed", value: kpis.completed, decimals: 0, prefix: "", suffix: "" },
    { label: "Median time", value: kpis.medianMonths, decimals: 1, prefix: "", suffix: " mo" },
  ];
  return (
    <dl className="grid grid-cols-2 border border-hairline bg-bg-canvas lg:grid-cols-4">
      {items.map((k, i) => (
        <div
          key={k.label}
          className={`p-4 ${i % 2 === 1 ? "border-l border-hairline" : ""} ${
            i > 1 ? "border-t border-hairline lg:border-t-0" : ""
          } ${i > 0 ? "lg:border-l lg:border-hairline" : ""}`}
        >
          <dt className="min-h-8 font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary sm:min-h-0">
            {k.label}
          </dt>
          <dd className="mt-1 whitespace-nowrap font-serif text-2xl font-medium leading-none tabular-nums text-accent-primary sm:text-3xl">
            <CountUp
              value={k.value}
              decimals={k.decimals}
              prefix={k.prefix}
              suffix={k.suffix}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}
