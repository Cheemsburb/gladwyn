"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import MarginRail from "./MarginRail";
import EmailLink from "./EmailLink";
import MetaList from "./ui/MetaList";
import { profile, profileHighlights } from "@/lib/data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export default function ProfileHero() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "start 0.2"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [26, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.07, 1]);

  return (
    <section
      id="profile"
      className="relative mx-auto flex min-h-[88vh] w-full max-w-[120rem] flex-col px-5 sm:px-8 lg:px-10 xl:px-12"
    >
      <MarginRail index="§ 00" label="Profile" />

      <div className="flex flex-1 flex-col border-x border-b border-hairline">
        <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col justify-center border-b border-hairline p-8 sm:p-10 lg:border-b-0 lg:border-r"
          >
            <motion.p
              variants={item}
              className="font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-accent-ink sm:tracking-[0.22em]"
            >
              {profile.eyebrow}
            </motion.p>
            <motion.h1
              variants={item}
              className="mt-4 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-ink-primary sm:text-6xl xl:text-7xl"
            >
              {profile.displayName}
            </motion.h1>
            <motion.p
              variants={item}
              className="mt-3 font-serif text-lg text-accent-primary sm:text-xl"
            >
              {profile.role}
            </motion.p>
            <motion.p
              variants={item}
              className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-ink-secondary"
            >
              {profile.intro}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-6 border-y border-hairline py-2.5"
            >
              <MetaList
                items={profileHighlights}
                className="text-ink-secondary"
              />
            </motion.div>

            <motion.div
              variants={item}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <Link
                href="#monographs"
                className="group inline-flex min-h-11 items-center gap-2 bg-accent-primary px-4 py-3 font-mono text-xs text-bg-canvas transition-colors hover:bg-ink-primary active:bg-ink-primary"
              >
                See My Projects
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5"
                >
                  ↓
                </span>
              </Link>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-accent-primary underline underline-offset-4 transition-colors hover:text-accent-ink active:text-ink-primary"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-accent-primary underline underline-offset-4 transition-colors hover:text-accent-ink active:text-ink-primary"
              >
                LinkedIn
              </a>
              <EmailLink className="inline-block py-1 text-accent-primary underline underline-offset-4 transition-colors hover:text-accent-ink active:text-ink-primary" />
            </motion.div>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex items-center justify-center p-6 sm:p-8"
          >
            <motion.figure
              variants={item}
              className="group w-full max-w-sm lg:max-w-md"
            >
              <div className="flex items-center justify-between border border-b-0 border-hairline bg-bg-surface px-3 py-2">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
                  That&apos;s me!
                </span>
              </div>

              <div className="relative border border-hairline bg-bg-surface">
                <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l border-t border-accent-primary/50" />
                <span className="pointer-events-none absolute right-2 top-2 z-10 h-3 w-3 border-r border-t border-accent-primary/50" />
                <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b border-l border-accent-primary/50" />
                <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-b border-r border-accent-primary/50" />

                <div
                  ref={portraitRef}
                  className="relative aspect-square w-full overflow-hidden"
                >
                  <motion.div
                    style={{ y: imageY, scale: imageScale }}
                    className="absolute inset-0"
                  >
                    <Image
                      src="/profile.jpg"
                      alt="Portrait of Gladwyn S. Sencil"
                      fill
                      priority
                      sizes="(min-width: 1024px) 448px, 90vw"
                      className="object-cover [filter:sepia(0.16)_saturate(0.92)_contrast(1.03)] transition-[filter] duration-500 ease-out group-hover:[filter:none]"
                    />
                  </motion.div>
                </div>
              </div>

              <figcaption className="border border-t-0 border-hairline bg-bg-surface px-3 py-2 font-mono text-xs leading-relaxed text-ink-secondary">
                {profile.caption.split(" · ").map((line, i) => (
                  <span key={line} className={i > 0 ? "block sm:inline" : ""}>
                    {i > 0 ? (
                      <span aria-hidden="true" className="hidden sm:inline">
                        {" · "}
                      </span>
                    ) : null}
                    {line}
                  </span>
                ))}
              </figcaption>
            </motion.figure>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.55, ease: EASE }}
          className="flex items-center justify-center gap-2 border-t border-hairline px-4 py-3 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-secondary sm:tracking-[0.2em]">
            Scroll for my projects
          </span>
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="font-mono text-xs text-accent-primary"
          >
            ↓
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
