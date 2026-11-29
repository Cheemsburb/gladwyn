"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { certificateIssuers } from "@/lib/data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const total = certificateIssuers.reduce(
  (sum, group) => sum + group.certificates.length,
  0,
);

const filters = ["All", ...certificateIssuers.map((group) => group.issuer)];

export default function CertificateArchive() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const reduce = useReducedMotion();
  const drawerId = useId();

  const groups =
    filter === "All"
      ? certificateIssuers
      : certificateIssuers.filter((group) => group.issuer === filter);

  return (
    <div className="border border-hairline bg-bg-surface">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={drawerId}
        className="group flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-4 text-left transition-colors hover:bg-bg-canvas"
      >
        <span className="flex items-baseline gap-3">
          <span className="font-mono text-xs tracking-[0.2em] text-accent-ink">
            ARCHIVE
          </span>
          <span className="font-serif text-lg font-medium tracking-tight text-ink-primary">
            {total} certificates
          </span>
        </span>
        <span className="flex items-center gap-3 font-mono text-xs text-ink-secondary">
          {open ? "Close drawer" : "Open drawer"}
          <motion.span
            aria-hidden="true"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
            className="inline-block"
          >
            ⌄
          </motion.span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="drawer"
            id={drawerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="border-t border-hairline px-5 pb-5 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {filters.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    aria-pressed={filter === option}
                    className={`px-2.5 py-1 font-mono text-xs transition-colors ${
                      filter === option
                        ? "bg-accent-primary text-bg-canvas"
                        : "text-ink-secondary hover:text-accent-ink"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="mt-4 space-y-6">
                {groups.map((group) => (
                  <div key={group.issuer}>
                    <div className="flex items-baseline justify-between border-b border-hairline pb-1.5">
                      <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
                        {group.issuer}
                      </h4>
                      <span className="font-mono text-xs text-ink-secondary">
                        {group.certificates.length}
                      </span>
                    </div>
                    <motion.ul
                      key={`${filter}-${group.issuer}`}
                      initial="hidden"
                      animate="show"
                      variants={{
                        hidden: {},
                        show: {
                          transition: {
                            staggerChildren: reduce ? 0 : 0.025,
                          },
                        },
                      }}
                      className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3"
                    >
                      {group.certificates.map((certificate) => (
                        <motion.li
                          key={certificate.file}
                          variants={{
                            hidden: { opacity: 0, y: reduce ? 0 : 6 },
                            show: {
                              opacity: 1,
                              y: 0,
                              transition: {
                                duration: reduce ? 0 : 0.32,
                                ease: EASE,
                              },
                            },
                          }}
                        >
                          <a
                            href={encodeURI(certificate.file)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-baseline justify-between gap-3 border-b border-hairline/60 py-1.5 text-sm text-ink-secondary transition-colors hover:text-accent-primary"
                          >
                            <span>{certificate.title}</span>
                            <span
                              aria-hidden="true"
                              className="shrink-0 font-mono text-xs text-accent-ink"
                            >
                              PDF
                            </span>
                          </a>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
