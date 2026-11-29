"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function BuildStatus({
  stage,
}: {
  stage: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden border-b border-hairline bg-bg-canvas">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, var(--border-hairline) 0 1px, transparent 1px 7px)",
        }}
      />

      {!reduce ? (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-accent-secondary/10 to-transparent"
          initial={{ x: "-6rem" }}
          animate={{ x: "calc(100% + 6rem)" }}
          transition={{
            duration: 3.6,
            ease: "linear",
            repeat: Infinity,
            repeatDelay: 1.4,
          }}
        />
      ) : null}

      <div className="relative flex flex-col gap-1.5 px-5 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1.5 sm:px-6 sm:py-2.5">
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="relative flex h-1.5 w-1.5 shrink-0"
          >
            <motion.span
              className="absolute inset-0 bg-accent-secondary"
              animate={reduce ? undefined : { opacity: [1, 0.25, 1] }}
              transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity }}
            />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
            In development
          </span>
        </span>

        <span
          aria-hidden="true"
          className="hidden h-3 w-px bg-border-hairline sm:block"
        />

        <div className="min-w-0 font-mono text-xs leading-relaxed text-ink-secondary">
          <span className="block text-ink-secondary/70 sm:inline">
            Now building
            <span className="hidden sm:inline"> · </span>
          </span>
          <span className="block sm:inline">{stage}</span>
        </div>
      </div>
    </div>
  );
}
