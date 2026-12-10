"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Transition,
} from "framer-motion";
import { flood, fmtInt } from "@/lib/flood";

/* ------------------------------------------------------------------ */
/* Small helpers shared by all five charts                             */
/* ------------------------------------------------------------------ */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Colors come from the site's CSS variables, so they match the theme.
const GREEN = "var(--accent-primary)";
const CLAY = "var(--accent-secondary)";
const INK = "var(--ink-secondary)";
const STATUS_COLORS = [GREEN, CLAY, INK];

// Durations are very skewed: 99.6% of projects finish inside 1,000 days.
// Both duration charts stop there and clip the long tail.
const DURATION_CAP = 1000;

// Makes a function that turns a data value into a pixel position.
const lin = (d0: number, d1: number, r0: number, r1: number) => (v: number) =>
  r0 + ((v - d0) / (d1 - d0 || 1)) * (r1 - r0);

// A clean axis: the smallest round maximum that fits the data, plus a
// matching step so every gridline lands on a readable number.
function axisFor(value: number, target = 5) {
  const raw = Math.max(value, 1) / target;
  const p = 10 ** Math.floor(Math.log10(raw));
  const n = raw / p;
  const step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
  const max = Math.ceil(value / step) * step;
  return {
    max,
    step,
    ticks: Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step),
  };
}

const short = (s: string, n: number) =>
  s.length > n ? `${s.slice(0, n - 1)}…` : s;

const axisText = "fill-ink-secondary font-mono text-[10px]";

// Measures how wide an element is, so the chart can draw at real pixel size
// (this keeps the text readable on phones).
function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry.contentRect.width)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

interface FrameContext {
  w: number;
  shown: boolean; // becomes true when the chart scrolls into view
  reduce: boolean; // prefers-reduced-motion
  tr: (i?: number) => Transition; // animation timing for the i-th mark
}

// Wraps every chart: readout line on top, optional legend, then the SVG.
function Frame({
  height,
  label,
  readout,
  legend,
  children,
}: {
  height: number;
  label: string;
  readout: string;
  legend?: ReactNode;
  children: (ctx: FrameContext) => ReactNode;
}) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();
  const shown = Boolean(reduce) || inView;
  const tr = (i = 0): Transition =>
    reduce
      ? { duration: 0 }
      : { duration: 0.6, ease: EASE, delay: Math.min(i * 0.015, 0.45) };

  return (
    <div>
      {legend}
      <p
        aria-live="polite"
        className="min-h-5 font-mono text-xs leading-5 text-ink-secondary"
      >
        {readout}
      </p>
      <div ref={ref} style={{ height }} className="mt-1 w-full">
        {w > 0 ? (
          <svg width={w} height={height} role="img" aria-label={label}>
            {children({ w, shown, reduce: Boolean(reduce), tr })}
          </svg>
        ) : null}
      </div>
    </div>
  );
}

function YAxis({
  ticks,
  x0,
  x1,
  y,
  format,
}: {
  ticks: number[];
  x0: number;
  x1: number;
  y: (v: number) => number;
  format: (v: number) => string;
}) {
  return (
    <g>
      {ticks.map((t) => (
        <g key={t}>
          <line
            x1={x0}
            x2={x1}
            y1={y(t)}
            y2={y(t)}
            className="stroke-border-hairline"
          />
          <text
            x={x0 - 6}
            y={y(t)}
            dy="0.32em"
            textAnchor="end"
            className={axisText}
          >
            {format(t)}
          </text>
        </g>
      ))}
    </g>
  );
}

const DEFAULT_HOVER = "Hover or tap a mark for details.";

/* ------------------------------------------------------------------ */
/* 1. Budget by Regions: top 10 regions, horizontal bars               */
/* ------------------------------------------------------------------ */

export function RegionChart() {
  const rows = flood.regions;
  const [hover, setHover] = useState("");
  const rowH = 34;
  const height = rows.length * rowH + 26;
  const axis = axisFor(Math.max(...rows.map((r) => r.budgetMillion)), 4);

  return (
    <Frame
      height={height}
      label="Bar chart of the top 10 regions by total flood-control budget"
      readout={hover || DEFAULT_HOVER}
    >
      {({ w, shown, tr }) => {
        const left = Math.min(
          150,
          Math.max(96, Math.round(w * 0.42)),
        );
        const x = lin(0, axis.max, left, w - 26);
        return (
          <g>
            {axis.ticks
              .filter(
                (_, i) =>
                  w >= 300 || i === 0 || i === axis.ticks.length - 1,
              )
              .map((t) => (
                <g key={t}>
                  <line
                    x1={x(t)}
                    x2={x(t)}
                    y1={0}
                    y2={height - 22}
                    className="stroke-border-hairline"
                  />
                  <text
                    x={x(t)}
                    y={height - 6}
                    textAnchor="middle"
                    className={axisText}
                  >
                    {`₱${Math.round(t / 100) / 10}B`}
                  </text>
                </g>
              ))}
            {rows.map((r, i) => {
              const top = i === 0; // same as Tableau's "Highlight Top Bar"
              const barW = x(r.budgetMillion) - left;
              const inside = barW > 70;
              const y = i * rowH + 4;
              const text = `₱${(r.budgetMillion / 1000).toFixed(1)} B`;
              return (
                <g
                  key={r.region}
                  tabIndex={0}
                  role="img"
                  aria-label={`${r.region}: ${text}`}
                  onPointerEnter={() => setHover(`${r.region}: ${text}`)}
                  onPointerLeave={() => setHover("")}
                  onFocus={() => setHover(`${r.region}: ${text}`)}
                  onBlur={() => setHover("")}
                >
                  <text
                    x={left - 8}
                    y={y + 13}
                    dy="0.32em"
                    textAnchor="end"
                    className="fill-ink-primary text-[11px]"
                  >
                    {short(r.region, Math.floor(left / 6.2))}
                  </text>
                  <motion.rect
                    x={left}
                    y={y}
                    height={26}
                    initial={{ width: 0 }}
                    animate={{ width: shown ? barW : 0 }}
                    transition={tr(i)}
                    style={{ fill: top ? CLAY : GREEN }}
                  />
                  <text
                    x={inside ? left + barW - 6 : left + barW + 6}
                    y={y + 13}
                    dy="0.32em"
                    textAnchor={inside ? "end" : "start"}
                    className={`font-mono text-[11px] ${
                      inside ? "fill-bg-canvas" : "fill-ink-primary"
                    }`}
                  >
                    {text}
                  </text>
                </g>
              );
            })}
          </g>
        );
      }}
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Budget Distribution: histogram in 5 million bins                 */
/* ------------------------------------------------------------------ */

export function BudgetChart() {
  const bins = flood.budgetBins;
  const [hover, setHover] = useState("");
  const H = 260;
  const m = { t: 12, r: 10, b: 42, l: 44 };
  const axis = axisFor(Math.max(...bins.map((b) => b.count)), 4);
  const size = bins.length > 1 ? bins[1].start - bins[0].start : 5;

  return (
    <Frame
      height={H}
      label="Histogram of project budgets, grouped in 5 million peso bins"
      readout={hover || DEFAULT_HOVER}
    >
      {({ w, shown, tr }) => {
        const x = lin(0, bins.length, m.l, w - m.r);
        const y = lin(0, axis.max, H - m.b, m.t);
        const bw = Math.max(1, (w - m.l - m.r) / bins.length - 1);
        return (
          <g>
            <YAxis
              ticks={axis.ticks}
              x0={m.l}
              x1={w - m.r}
              y={y}
              format={fmtInt}
            />
            {bins.map((b, i) => {
              // Highlight the 3 tallest bars (ties share a rank, like Tableau's RANK).
              const rank = 1 + bins.filter((o) => o.count > b.count).length;
              const hot = rank <= 3 && b.count > 0;
              const text = `₱${b.start}–${b.start + size} M: ${fmtInt(b.count)} projects`;
              return (
                <motion.rect
                  key={b.start}
                  x={x(i) + 0.5}
                  width={bw}
                  initial={{ y: y(0), height: 0 }}
                  animate={{
                    y: shown ? y(b.count) : y(0),
                    height: shown ? y(0) - y(b.count) : 0,
                  }}
                  transition={tr(i)}
                  style={{ fill: hot ? CLAY : GREEN, opacity: hot ? 1 : 0.55 }}
                  onPointerEnter={() => setHover(text)}
                  onPointerLeave={() => setHover("")}
                />
              );
            })}
            {[0, 50, 100, 150, 200, 250, 300].map((v) => (
              <text
                key={v}
                x={x(v / size)}
                y={H - m.b + 14}
                textAnchor="middle"
                className={axisText}
              >
                {v}
              </text>
            ))}
            <text
              x={(m.l + w - m.r) / 2}
              y={H - 6}
              textAnchor="middle"
              className={axisText}
            >
              Budget (₱ million) · bins of {size} million
            </text>
          </g>
        );
      }}
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Projects Status by Year: one line per status                     */
/* ------------------------------------------------------------------ */

export function StatusChart() {
  const { statuses, years } = flood.statusByYear;
  const [hoverYear, setHoverYear] = useState<number | null>(null);
  const H = 300;
  const m = { t: 22, r: 18, b: 28, l: 46 };
  const axis = axisFor(
    Math.max(...years.flatMap((y) => statuses.map((s) => y.counts[s] ?? 0))),
  );

  const readout =
    hoverYear === null
      ? DEFAULT_HOVER
      : `${hoverYear} · ` +
        statuses
          .map(
            (s) =>
              `${s} ${fmtInt(
                years.find((y) => y.year === hoverYear)?.counts[s] ?? 0,
              )}`,
          )
          .join(" · ");

  const legend = (
    <ul className="mb-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-ink-secondary">
      {statuses.map((s, i) => (
        <li key={s} className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-0.5 w-3"
            style={{ background: STATUS_COLORS[i % STATUS_COLORS.length] }}
          />
          {s}
        </li>
      ))}
    </ul>
  );

  return (
    <Frame
      height={H}
      label="Line chart of project counts per year, split by status"
      readout={readout}
      legend={legend}
    >
      {({ w, shown, tr }) => {
        const x = lin(0, Math.max(years.length - 1, 1), m.l + 8, w - m.r - 8);
        const y = lin(0, axis.max, H - m.b, m.t);
        const step = years.length > 1 ? x(1) - x(0) : w - m.l - m.r;
        const labelEvery =
          step >= 34 ? 1 : Math.max(1, Math.ceil((years.length - 1) / 3));
        return (
          <g>
            <YAxis
              ticks={axis.ticks}
              x0={m.l}
              x1={w - m.r}
              y={y}
              format={fmtInt}
            />
            {hoverYear !== null ? (
              <line
                x1={x(years.findIndex((d) => d.year === hoverYear))}
                x2={x(years.findIndex((d) => d.year === hoverYear))}
                y1={m.t}
                y2={H - m.b}
                className="stroke-ink-secondary"
                strokeDasharray="3 3"
              />
            ) : null}
            {years.map((d, i) => {
              return i % labelEvery === 0 || i === years.length - 1 ? (
                <text
                  key={d.year}
                  x={x(i)}
                  y={H - 8}
                  textAnchor="middle"
                  className={axisText}
                >
                  {d.year}
                </text>
              ) : null;
            })}
            {statuses.map((s, si) => {
              const color = STATUS_COLORS[si % STATUS_COLORS.length];
              const values = years.map((d) => d.counts[s] ?? 0);
              const path = values
                .map((v, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(v)}`)
                .join(" ");
              const peak = values.indexOf(Math.max(...values));
              return (
                <g key={s}>
                  <motion.path
                    d={path}
                    fill="none"
                    strokeWidth={2}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: shown ? 1 : 0 }}
                    transition={tr()}
                    style={{ stroke: color }}
                  />
                  {values.map((v, i) => (
                    <circle
                      key={years[i].year}
                      cx={x(i)}
                      cy={y(v)}
                      r={3}
                      style={{ fill: color }}
                    />
                  ))}
                  {/* label only the highest point, like the Tableau chart */}
                  {values[peak] > axis.max * 0.08 ? (
                    <text
                      x={x(peak)}
                      y={y(values[peak]) - 9}
                      textAnchor="middle"
                      className="fill-ink-primary font-mono text-[11px]"
                    >
                      {fmtInt(values[peak])}
                    </text>
                  ) : null}
                </g>
              );
            })}
            {years.map((d, i) => (
              <rect
                key={d.year}
                x={x(i) - step / 2}
                y={m.t}
                width={step}
                height={H - m.t - m.b}
                fill="transparent"
                tabIndex={0}
                aria-label={`${d.year}: ${statuses
                  .map((s) => `${s} ${fmtInt(d.counts[s] ?? 0)}`)
                  .join(", ")}`}
                onPointerEnter={() => setHoverYear(d.year)}
                onPointerLeave={() => setHoverYear(null)}
                onFocus={() => setHoverYear(d.year)}
                onBlur={() => setHoverYear(null)}
              />
            ))}
          </g>
        );
      }}
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Projects Duration by Year: dots + box, completed projects only   */
/* ------------------------------------------------------------------ */

export function DurationChart() {
  const years = flood.durationByYear;
  const [hover, setHover] = useState("");
  const clipId = `duration-clip-${useId().replace(/:/g, "")}`;
  const H = 310;
  const m = { t: 14, r: 12, b: 28, l: 50 };
  const yAxis = axisFor(DURATION_CAP, 4);
  const total = years.reduce((sum, d) => sum + d.n, 0);
  const avg = years.reduce((sum, d) => sum + d.mean * d.n, 0) / (total || 1);

  return (
    <Frame
      height={H}
      label="Dot plot of how many days completed projects took, by year, with boxes for the middle half"
      readout={
        hover ||
        `Dashed line = average of ${Math.round(avg)} days (${(avg / 30.44).toFixed(1)} months). The day axis stops at 1,000 days. Hover a year for details.`
      }
    >
      {({ w, shown, reduce }) => {
        const y = lin(0, yAxis.max, H - m.b, m.t);
        const band = (w - m.l - m.r) / years.length;
        const cx = (i: number) => m.l + band * (i + 0.5);
        const boxW = Math.min(30, band * 0.5);
        const labelEvery =
          band >= 34 ? 1 : Math.max(1, Math.ceil((years.length - 1) / 3));
        // Deterministic jitter so dots look scattered instead of striped.
        const jitter = (i: number, j: number) => {
          const h = Math.sin((i + 1) * 12.9898 + (j + 1) * 78.233) * 43758.5453;
          return (h - Math.floor(h) - 0.5) * band * 0.7;
        };
        return (
          <g>
            <defs>
              <clipPath id={clipId}>
                <rect
                  x={m.l}
                  y={m.t}
                  width={w - m.l - m.r}
                  height={H - m.t - m.b}
                />
              </clipPath>
            </defs>
            <YAxis
              ticks={yAxis.ticks}
              x0={m.l}
              x1={w - m.r}
              y={y}
              format={fmtInt}
            />
            {years.map((d, i) => {
              const text =
                `${d.year} · ${fmtInt(d.n)} completed · ` +
                `typical ${(d.median / 30.44).toFixed(1)} months (${Math.round(d.median)} days) · ` +
                `middle half ${Math.round(d.q1)}–${Math.round(d.q3)} days`;
              return (
                <g key={d.year}>
                  <motion.g
                    clipPath={`url(#${clipId})`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: shown ? 1 : 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.6,
                      ease: EASE,
                      delay: reduce ? 0 : i * 0.05,
                    }}
                  >
                    {d.sample.map((v, j) => (
                      <circle
                        key={j}
                        cx={cx(i) + jitter(i, j)}
                        cy={y(v)}
                        r={2}
                        style={{ fill: GREEN, opacity: 0.3 }}
                      />
                    ))}
                    <rect
                      x={cx(i) - boxW / 2}
                      y={y(d.q3)}
                      width={boxW}
                      height={Math.max(1, y(d.q1) - y(d.q3))}
                      className="fill-bg-surface stroke-ink-secondary"
                      fillOpacity={0.8}
                    />
                    <line
                      x1={cx(i) - boxW / 2}
                      x2={cx(i) + boxW / 2}
                      y1={y(d.median)}
                      y2={y(d.median)}
                      strokeWidth={2}
                      style={{ stroke: CLAY }}
                    />
                  </motion.g>
                  <text
                    x={cx(i)}
                    y={H - 8}
                    textAnchor="middle"
                    className={axisText}
                  >
                    {i % labelEvery === 0 || i === years.length - 1
                      ? d.year
                      : ""}
                  </text>
                  <rect
                    x={cx(i) - band / 2}
                    y={m.t}
                    width={band}
                    height={H - m.t - m.b}
                    fill="transparent"
                    tabIndex={0}
                    aria-label={text}
                    onPointerEnter={() => setHover(text)}
                    onPointerLeave={() => setHover("")}
                    onFocus={() => setHover(text)}
                    onBlur={() => setHover("")}
                  />
                </g>
              );
            })}
            <line
              x1={m.l}
              x2={w - m.r}
              y1={y(avg)}
              y2={y(avg)}
              className="stroke-ink-primary"
              strokeDasharray="4 4"
            />
          </g>
        );
      }}
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Scatter: budget vs. days to finish, with a trend line            */
/* ------------------------------------------------------------------ */

export function ScatterChart() {
  const { points, trend, total, overCap, r } = flood.scatter;
  const [hover, setHover] = useState("");
  const clipId = `scatter-clip-${useId().replace(/:/g, "")}`;
  const H = 350;
  const m = { t: 12, r: 14, b: 44, l: 50 };
  const xAxis = axisFor(DURATION_CAP, 5);
  const yAxis = axisFor(300, 3);
  const per100 = trend.slope * 100;

  const base =
    `${fmtInt(total)} completed · ` +
    `${fmtInt(overCap)} past ${fmtInt(DURATION_CAP)} days hidden · ` +
    `trend ${per100 >= 0 ? "+" : "−"}₱${Math.abs(per100).toFixed(1)} M per extra 100 days (r = ${r})`;

  return (
    <Frame
      height={H}
      label="Scatter plot of project budget against days to complete, with a trend line"
      readout={hover || base}
    >
      {({ w, shown, reduce }) => {
        const x = lin(0, xAxis.max, m.l, w - m.r);
        const y = lin(0, yAxis.max, H - m.b, m.t);
        return (
          <g>
            <defs>
              <clipPath id={clipId}>
                <rect
                  x={m.l}
                  y={m.t}
                  width={w - m.l - m.r}
                  height={H - m.t - m.b}
                />
              </clipPath>
            </defs>
            <YAxis
              ticks={yAxis.ticks}
              x0={m.l}
              x1={w - m.r}
              y={y}
              format={(v) => `₱${v}M`}
            />
            {xAxis.ticks.map((t) => (
              <text
                key={t}
                x={x(t)}
                y={H - m.b + 14}
                textAnchor="middle"
                className={axisText}
              >
                {fmtInt(Math.round(t))}
              </text>
            ))}
            <text
              x={(m.l + w - m.r) / 2}
              y={H - 6}
              textAnchor="middle"
              className={axisText}
            >
              Days to complete
            </text>
            <motion.g
              clipPath={`url(#${clipId})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: shown ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.8, ease: EASE }}
            >
              {points.map(([budget, days], i) => (
                <circle
                  key={i}
                  cx={x(days)}
                  cy={y(budget)}
                  r={2.4}
                  style={{ fill: GREEN, opacity: 0.35 }}
                  onPointerEnter={() =>
                    setHover(
                      `₱${budget.toFixed(1)} M · ${fmtInt(Math.round(days))} days`,
                    )
                  }
                  onPointerLeave={() => setHover("")}
                />
              ))}
              <line
                x1={x(0)}
                y1={y(trend.intercept)}
                x2={x(xAxis.max)}
                y2={y(trend.slope * xAxis.max + trend.intercept)}
                strokeWidth={2.5}
                style={{ stroke: CLAY }}
              />
            </motion.g>
          </g>
        );
      }}
    </Frame>
  );
}
