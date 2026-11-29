"use client";

import { motion, type Variants } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const wrap: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const line: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export default function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.header
      variants={wrap}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      className="max-w-4xl"
    >
      <motion.p
        variants={line}
        className="font-mono text-xs uppercase tracking-[0.25em] text-accent-ink"
      >
        {kicker}
      </motion.p>
      <motion.h2
        variants={line}
        className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-primary sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          variants={line}
          className="mt-2 max-w-prose text-base leading-relaxed text-ink-secondary"
        >
          {description}
        </motion.p>
      ) : null}
    </motion.header>
  );
}
