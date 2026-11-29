"use client";

import { motion } from "framer-motion";
import type { MonographStat } from "@/lib/types";
import CountUp from "./CountUp";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function PercentileStat({ stat }: { stat: MonographStat }) {
  return (
    <div className="flex h-full flex-col justify-center border border-hairline bg-bg-canvas p-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
        {stat.label}
      </p>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-serif text-5xl font-medium leading-none tabular-nums text-accent-primary">
          <CountUp value={stat.percent} decimals={1} suffix="th" />
        </span>
        <span className="font-mono text-xs text-ink-secondary">
          percentile
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
        {stat.detail}
      </p>

      <div className="mt-6">
        <div className="flex justify-between font-mono text-xs text-ink-secondary">
          <span>0</span>
          <span>100th</span>
        </div>
        <div className="mt-1 h-2 w-full border border-hairline bg-bg-surface">
          <motion.div
            className="h-full bg-accent-secondary"
            initial={{ width: "0%" }}
            whileInView={{ width: `${stat.percent}%` }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          />
        </div>
        <p className="mt-2 font-mono text-xs text-ink-secondary">
          Ahead of {stat.percent}% of participants
        </p>
      </div>
    </div>
  );
}
