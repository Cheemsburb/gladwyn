"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { ChallengeGroup } from "@/lib/types";

export default function ChallengesToggle({
  groups,
}: {
  groups: ChallengeGroup[];
}) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="flex w-fit border border-hairline">
        {groups.map((group, i) => (
          <button
            key={group.group}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={`px-3 py-1.5 font-mono text-xs transition-colors ${
              active === i
                ? "bg-accent-primary text-bg-canvas"
                : "bg-bg-canvas text-ink-secondary hover:text-accent-primary"
            }`}
          >
            {group.group}
          </button>
        ))}
      </div>

      <motion.ul
        key={active}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-3"
      >
        {groups[active].items.map((item) => (
          <li key={item.title}>
            <p className="font-mono text-xs text-accent-ink">
              {item.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
              {item.detail}
            </p>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
