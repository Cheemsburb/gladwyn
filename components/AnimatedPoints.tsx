"use client";

import { motion, type Variants } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

export default function AnimatedPoints({
  points,
  className,
}: {
  points: string[];
  className?: string;
}) {
  return (
    <motion.ul
      variants={list}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
    >
      {points.map((point) => (
        <motion.li
          key={point}
          variants={item}
          className="flex gap-2.5 text-sm leading-relaxed text-ink-primary"
        >
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-secondary" />
          <span>{point}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
