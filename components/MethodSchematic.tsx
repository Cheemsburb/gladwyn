"use client";

import { motion, type Variants } from "framer-motion";
import CountUp from "./CountUp";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const steps = [
  { label: "Chest X-ray images", note: "input" },
  { label: "DenseNet121", note: "gets the features" },
  { label: "Feature table", note: "numbers for each image" },
  { label: "Combined models", note: "CatBoost · XGBoost · LR · SVM" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemV: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export default function MethodSchematic() {
  return (
    <div className="flex h-full flex-col border border-hairline bg-bg-canvas">
      <div className="flex items-center justify-between border-b border-hairline px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
          How it works
        </span>
        <span className="font-mono text-xs text-accent-ink">
          verified result only
        </span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-1 flex-col justify-center gap-2.5 p-5"
      >
        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            variants={itemV}
            className="flex items-start gap-3"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-hairline font-mono text-xs text-accent-ink">
              {i + 1}
            </span>
            <div className="flex-1 border-b border-hairline pb-2.5">
              <p className="font-mono text-xs text-ink-primary">{step.label}</p>
              <p className="font-mono text-xs text-ink-secondary">
                {step.note}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
        className="border-t border-hairline px-4 py-3"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
          Verified result
        </p>
        <div className="mt-1.5 h-1.5 w-full border border-hairline bg-bg-surface">
          <motion.div
            className="h-full bg-accent-secondary"
            initial={{ width: "0%" }}
            whileInView={{ width: "97%" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
          />
        </div>
        <p className="mt-1.5 font-serif text-3xl font-medium leading-none tabular-nums text-accent-primary">
          <CountUp value={97} suffix="%" /> <span>AUC-ROC</span>
        </p>
      </motion.div>
    </div>
  );
}
