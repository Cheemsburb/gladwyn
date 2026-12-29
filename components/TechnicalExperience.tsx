"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import HairlineReveal from "./HairlineReveal";
import MarginRail from "./MarginRail";
import Reveal from "./Reveal";
import SectionHeading from "./ui/SectionHeading";
import { experience } from "@/lib/data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TechnicalExperience() {
  return (
    <section
      id="experience"
      className="relative mx-auto w-full max-w-[120rem] px-5 sm:px-8 lg:px-10 xl:px-12"
    >
      <MarginRail index="§ 03" label="Experience" />
      <div className="border-x border-hairline">
        <HairlineReveal />
        <div className="px-6 py-14 sm:px-10">
          <SectionHeading
            kicker="03 // Experience"
            title="Technical Experience"
            description="Where I've worked on real systems outside of coursework."
          />

          <Reveal y={28} className="mt-8">
            <article className="grid grid-cols-1 border border-hairline bg-bg-surface xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] 2xl:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
              <figure className="flex flex-col border-b border-hairline xl:border-b-0 xl:border-r">
                <div className="relative mx-auto aspect-square w-full max-w-[26rem] bg-bg-canvas lg:max-w-[32rem] xl:max-w-none">
                  <Image
                    src={experience.image.src}
                    alt={experience.image.alt}
                    width={experience.image.width}
                    height={experience.image.height}
                    sizes="(min-width: 1280px) 42vw, (min-width: 1024px) 512px, 92vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mx-auto flex w-full max-w-[26rem] items-baseline justify-between gap-3 border-t border-hairline px-4 py-2.5 font-mono text-xs text-ink-secondary lg:max-w-[32rem] xl:max-w-none">
                  <span>{experience.program}</span>
                  <span className="shrink-0 text-accent-primary">2026</span>
                </figcaption>
              </figure>

              <div className="flex flex-col gap-5 p-5 sm:p-6 xl:gap-6 xl:p-7">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.2em]">
                    <span className="text-accent-ink">Internship</span>
                    <span className="text-ink-secondary">
                      {experience.period}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-medium leading-tight tracking-tight text-ink-primary sm:text-[1.75rem] 2xl:mt-3 2xl:text-[2.25rem]">
                    {experience.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-accent-primary">
                    {experience.organization}
                  </p>
                </div>

                <div className="flex flex-col justify-center gap-4 xl:flex-1 2xl:gap-6">
                  <div className="mx-auto w-full max-w-[36rem] space-y-3 text-base leading-relaxed text-ink-secondary xl:max-w-[42rem] xl:text-[1.075rem] 2xl:max-w-[50rem] 2xl:space-y-5 2xl:text-[1.5rem] 2xl:leading-[1.55]">
                    {experience.description.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <ul className="mx-auto flex w-full max-w-[36rem] flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-accent-primary xl:max-w-[42rem] 2xl:max-w-[50rem]">
                    {experience.stack.map((item, i) => (
                      <li key={item} className="flex items-center gap-2">
                        {i > 0 ? (
                          <span
                            aria-hidden="true"
                            className="h-3 w-px shrink-0 bg-border-hairline"
                          />
                        ) : null}
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-hairline pt-4">
                  <div className="flex items-baseline justify-between gap-3 font-mono text-xs">
                    <span className="uppercase tracking-[0.16em] text-ink-secondary">
                      Duration
                    </span>
                    <span className="text-accent-ink">
                      {experience.duration}
                    </span>
                  </div>

                  <div aria-hidden="true" className="mt-3">
                    <div className="relative h-3">
                      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border-hairline" />
                      <motion.span
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{
                          duration: 1.1,
                          ease: EASE,
                          delay: 0.15,
                        }}
                        className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 origin-left bg-accent-primary"
                      />
                      {experience.months.map((_, i) => (
                        <span
                          key={i}
                          style={{
                            left: `${(i / (experience.months.length - 1)) * 100}%`,
                          }}
                          className="absolute top-1/2 h-2.5 w-px -translate-x-1/2 -translate-y-1/2 bg-accent-primary"
                        />
                      ))}
                    </div>
                    <div className="mt-1 grid grid-cols-5 font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
                      {experience.months.map((month, i) => (
                        <span
                          key={month}
                          className={`pt-2 ${
                            i === 0
                              ? "text-accent-ink"
                              : i === experience.months.length - 1
                                ? "text-right text-accent-ink"
                                : "text-center"
                          }`}
                        >
                          {month}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
