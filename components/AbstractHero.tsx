import HairlineReveal from "./HairlineReveal";
import MarginRail from "./MarginRail";
import CleaningTable from "./CleaningTable";
import Reveal from "./Reveal";
import WordReveal from "./WordReveal";
import { about, telemetry } from "@/lib/data";

export default function AbstractHero() {
  return (
    <section
      id="abstract"
      className="relative mx-auto w-full max-w-[120rem] px-5 sm:px-8 lg:px-10 xl:px-12"
    >
      <MarginRail index="§ 01" label="About" />
      <div className="border-x border-hairline">
        <HairlineReveal />
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <Reveal
            className="flex flex-col justify-center border-b border-hairline p-7 sm:p-9 lg:border-b-0 lg:border-r"
            y={28}
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-ink">
              {about.kicker}
            </p>
            <h2
              aria-label={about.headline}
              className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight text-ink-primary sm:text-[2.75rem]"
            >
              <WordReveal text={about.headline} />
            </h2>
            <div className="mt-5 max-w-[68ch] space-y-3">
              {about.summary.map((sentence) => (
                <p
                  key={sentence}
                  className="text-[0.95rem] leading-relaxed text-ink-secondary"
                >
                  {sentence}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-hairline pt-4 font-mono text-xs">
              {telemetry.map((item, i) => (
                <span key={item} className="flex items-center gap-3">
                  {i > 0 ? (
                    <span className="text-border-hairline">·</span>
                  ) : null}
                  <span className="text-accent-primary">{item}</span>
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="flex items-center justify-center p-6 sm:p-7" y={28} delay={0.08}>
            <CleaningTable />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
