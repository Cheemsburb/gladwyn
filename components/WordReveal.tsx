"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function WordReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) {
    return <span className={className} aria-hidden="true">{text}</span>;
  }

  return (
    <span className={className} aria-hidden="true">
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block"
          initial={{ opacity: 0, y: "0.4em", filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: "0em", filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: EASE, delay: i * 0.045 }}
        >
          {word}
          {"\u00A0"}
        </motion.span>
      ))}
    </span>
  );
}
