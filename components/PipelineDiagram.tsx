"use client";

import { Fragment, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { pipelineStages } from "@/lib/data";

export default function PipelineDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [active, setActive] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);

  const flowPaused = !inView || hoverPaused;

  return (
    <div
      ref={ref}
      className="flex h-full flex-col"
      onMouseLeave={() => setHoverPaused(false)}
    >
      <p className="font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-ink-secondary sm:tracking-[0.2em]">
        Medallion ETL — iNaturalist · GBIF
      </p>

      <div className="mt-3 flex flex-col gap-2 md:flex-row md:items-center md:gap-0">
        {pipelineStages.map((stage, i) => (
          <Fragment key={stage.label}>
            {i > 0 ? <Connector paused={flowPaused} /> : null}
            <motion.button
              type="button"
              aria-pressed={active === i}
              onMouseEnter={() => {
                setActive(i);
                setHoverPaused(true);
              }}
              onFocus={() => {
                setActive(i);
                setHoverPaused(true);
              }}
              onClick={() => {
                setActive(i);
                setHoverPaused(true);
              }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`flex w-full flex-col gap-1.5 border px-3 py-2.5 text-left md:w-auto ${
                active === i
                  ? "border-accent-primary bg-bg-canvas"
                  : "border-hairline bg-bg-surface"
              }`}
            >
              <span className="font-mono text-xs text-ink-secondary">
                {String(i + 1).padStart(2, "0")} {"//"}
              </span>
              <span className="font-mono text-xs leading-snug text-ink-primary">
                {stage.label}
              </span>
            </motion.button>
          </Fragment>
        ))}
      </div>

      <div
        className="mt-4 border-t border-hairline pt-3"
        aria-live="polite"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <p className="font-mono text-xs text-accent-ink">
              {pipelineStages[active].label}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
              {pipelineStages[active].detail}
            </p>
          </motion.div>
        </AnimatePresence>
        <p className="mt-2 font-mono text-xs text-ink-secondary">
          Hover or tap a stage to see details. The animation pauses while you do.
        </p>
      </div>
    </div>
  );
}

function Connector({ paused }: { paused: boolean }) {
  const style = {
    animationPlayState: paused ? ("paused" as const) : ("running" as const),
  };

  return (
    <>
      <div className="relative mx-2 hidden h-px flex-1 bg-border-hairline md:block">
        <span className="pipeline-pulse-h" style={style} />
      </div>
      <div className="relative mx-auto h-6 w-px bg-border-hairline md:hidden">
        <span className="pipeline-pulse-v" style={style} />
      </div>
    </>
  );
}
