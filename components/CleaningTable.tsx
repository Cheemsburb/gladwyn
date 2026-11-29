"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Issue = {
  t: string;
  fix?: string;
  drop?: boolean;
  col?: number;
};

type Row = [string, string, string, Issue | null];

const DATA: Row[] = [
  ["Danaus plexippus", "iNat", "412", null],
  ["Danaus plexipus", "GBIF", "410", { t: "typo", fix: "Danaus plexippus" }],
  [
    "Danaus plexippus",
    "iNat",
    "412",
    { t: "duplicate", drop: true, col: 0 },
  ],
  ["papilio rumanzovia", "GBIF", "186", { t: "case", fix: "Papilio rumanzovia" }],
  ["Graphium sarpedon", "GBIF", "-999", { t: "outlier", drop: true, col: 2 }],
  ["Troides rhadamantus", "iNat", "95", null],
];

const STEP_MS = 1500;
const STRIKE_MS = 520;
const HOLD_MS = 3800;

const TOTAL_ISSUES = DATA.filter((row) => row[3]).length;

export default function CleaningTable() {
  const reduce = useReducedMotion();
  const [struck, setStruck] = useState<number[]>([]);
  const [settled, setSettled] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const remaining = TOTAL_ISSUES - settled.length;
  const clean = remaining === 0;
  const kept = DATA.filter((row) => !row[3]?.drop).length;

  const reset = useCallback(() => {
    setStruck([]);
    setSettled([]);
  }, []);

  const settleRow = useCallback((index: number) => {
    setSettled((prev) => (prev.includes(index) ? prev : [...prev, index]));
  }, []);

  const strikeRow = useCallback((index: number) => {
    setStruck((prev) => (prev.includes(index) ? prev : [...prev, index]));
  }, []);

  useEffect(() => {
    if (reduce) return;

    if (paused) return;

    if (settled.length >= TOTAL_ISSUES) {
      timer.current = setTimeout(() => reset(), HOLD_MS);
      return () => {
        if (timer.current) clearTimeout(timer.current);
      };
    }

    const next = DATA.findIndex((row, i) => row[3] && !settled.includes(i));
    if (next < 0) return;

    if (struck.includes(next)) {
      timer.current = setTimeout(() => settleRow(next), STRIKE_MS);
    } else {
      timer.current = setTimeout(() => strikeRow(next), STEP_MS);
    }

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [struck, settled, paused, reduce, settleRow, strikeRow, reset]);

  const status = clean
    ? "clean"
    : `${remaining} ${remaining === 1 ? "issue" : "issues"} found`;

  const note = clean
    ? `${kept} of ${DATA.length} rows ready to use`
    : paused
      ? "Paused. Click a red row to clean it."
      : "";

  return (
    <div className="w-full max-w-[28rem] font-mono text-ink-primary">
      <div className="mb-2.5 flex items-baseline justify-between gap-3 text-xs">
        <span className="font-semibold">species_records</span>
        <span
          aria-live="polite"
          className={`transition-colors duration-500 ${
            clean ? "text-accent-primary" : "text-accent-ink"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="bg-bg-surface px-4">
        <div className="hidden grid-cols-[1.8fr_0.6fr_0.5fr_0.8fr] items-center gap-2 py-2.5 text-xs text-ink-secondary sm:grid">
          <span>species</span>
          <span>source</span>
          <span className="whitespace-nowrap">elev&nbsp;(m)</span>
          <span />
        </div>

        {DATA.map((row, i) => {
          const issue = row[3];
          const isSettled = settled.includes(i);
          const isStruck = struck.includes(i);
          const actionable = issue && !isStruck && !isSettled;
          const removed = isSettled && Boolean(issue?.drop);
          const fixed = isSettled && issue && !issue.drop;

          const speciesStruck =
            isStruck && issue && !issue.drop && (issue.col ?? 0) === 0;
          const elevStruck =
            isStruck && issue && !issue.drop && issue.col === 2;
          const elevRemoved = removed && issue?.col === 2;

          return (
            <div
              key={`${row[0]}-${row[1]}-${i}`}
              role={actionable ? "button" : undefined}
              tabIndex={actionable ? 0 : undefined}
              aria-label={
                actionable
                  ? `Clean the ${issue.t} in row ${i + 1}`
                  : undefined
              }
              onClick={actionable ? () => strikeRow(i) : undefined}
              onKeyDown={
                actionable
                  ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        strikeRow(i);
                      }
                    }
                  : undefined
              }
              className={`grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 gap-y-1 border-b border-border-hairline text-[0.78125rem] transition-all ease-out last:border-b-0 sm:grid-cols-[1.8fr_0.6fr_0.5fr_0.8fr] sm:items-center sm:gap-y-0 ${
                actionable ? "cursor-pointer hover:bg-accent-ink/5" : ""
              } ${
                removed
                  ? "max-h-0 overflow-hidden border-b-0 py-0 opacity-0"
                  : "max-h-24 overflow-hidden py-2.5 opacity-100 sm:max-h-14"
              } ${isStruck && !isSettled ? "bg-accent-ink/10" : ""} ${
                fixed ? "bg-bg-canvas" : ""
              }`}
              style={{
                transitionDuration: isSettled || isStruck ? "520ms" : "300ms",
              }}
            >
              <span
                className={`col-start-1 row-start-1 truncate transition-colors duration-500 ${
                  speciesStruck
                    ? "text-accent-ink line-through"
                    : fixed
                      ? "text-accent-primary"
                      : ""
                }`}
              >
                {fixed && (issue?.col ?? 0) === 0 ? issue?.fix : row[0]}
              </span>

              <div className="col-span-2 row-start-2 flex items-baseline gap-2 text-ink-secondary sm:contents">
                <span className="sm:col-start-2 sm:row-start-1">
                  {row[1]}
                </span>
                <span
                  className={`transition-colors duration-500 sm:col-start-3 sm:row-start-1 ${
                    elevStruck || elevRemoved
                      ? "text-accent-ink line-through"
                      : "text-ink-secondary"
                  }`}
                >
                  {row[2]}
                  <span className="ml-0.5 sm:hidden">m</span>
                </span>
              </div>

              <span
                className={`col-start-2 row-start-1 text-right text-xs transition-colors duration-500 sm:col-start-4 sm:row-start-1 ${
                  isSettled
                    ? "text-accent-primary"
                    : actionable
                      ? "text-accent-ink"
                      : "text-ink-secondary"
                }`}
              >
                {isSettled
                  ? issue?.drop
                    ? "removed"
                    : "fixed"
                  : (issue?.t ?? "")}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3.5 h-[3px] bg-border-hairline">
        <div
          className="h-full bg-accent-primary transition-[width] duration-500 ease-out"
          style={{ width: `${(settled.length / TOTAL_ISSUES) * 100}%` }}
        />
      </div>

      <div className="mt-2.5 flex min-h-[1.375rem] items-center justify-between gap-3 text-xs">
        <span className="text-ink-secondary">{note}</span>
        <span className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="underline underline-offset-4 transition-colors hover:text-accent-primary"
          >
            {paused ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPaused(false);
              reset();
            }}
            className="underline underline-offset-4 transition-colors hover:text-accent-primary"
          >
            Replay
          </button>
        </span>
      </div>
    </div>
  );
}
