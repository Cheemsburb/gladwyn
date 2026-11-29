import type { ReactNode } from "react";
import type { Monograph } from "@/lib/types";
import AnimatedPoints from "./AnimatedPoints";
import BuildStatus from "./BuildStatus";
import ChallengesToggle from "./ChallengesToggle";
import StackList from "./ui/StackList";
import MetaList from "./ui/MetaList";

export default function MonographFigure({
  monograph,
  figure,
}: {
  monograph: Monograph;
  figure?: ReactNode;
}) {
  return (
    <article className="border border-hairline bg-bg-surface transition-colors duration-300 hover:border-ink-secondary/40">
      <header className="flex flex-col gap-2 border-b border-hairline px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="min-w-0">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-accent-ink">
              {monograph.figure}
            </span>
            <span className="font-mono text-xs text-ink-secondary">
              {monograph.period}
            </span>
          </div>
          <h3 className="mt-1 font-serif text-xl font-medium tracking-tight text-ink-primary sm:text-2xl">
            {monograph.title}
          </h3>
        </div>
        <div className="min-w-0 shrink-0 text-accent-primary sm:pt-1 sm:text-right">
          <MetaList items={monograph.domain.split(" · ")} />
        </div>
      </header>

      {monograph.status === "in-development" ? (
        <BuildStatus stage={monograph.statusNote ?? "Next milestone"} />
      ) : null}

      <div className="grid grid-cols-1 gap-6 p-4 sm:gap-7 sm:p-6 lg:grid-cols-2 lg:gap-9 lg:p-7">
        <div>
          <p className="max-w-[68ch] text-[0.95rem] leading-relaxed text-ink-secondary">
            {monograph.summary}
          </p>
          <AnimatedPoints
            points={monograph.points}
            className="mt-4 max-w-[68ch] space-y-2"
          />
        </div>
        <div className="min-w-0">{figure}</div>
      </div>

      {monograph.challenges ? (
        <div className="px-4 pb-4 sm:px-6 sm:pb-6 lg:px-7 lg:pb-7">
          <ChallengesToggle groups={monograph.challenges} />
        </div>
      ) : null}

      <footer className="flex flex-col gap-2 border-t border-hairline px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
        <p className="font-mono text-xs leading-relaxed text-ink-secondary">
          <span className="text-accent-ink">Role · </span>
          {monograph.role}
        </p>
        <StackList items={monograph.stack} />
        {monograph.links?.length ? (
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            {monograph.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 font-mono text-xs text-accent-primary underline underline-offset-4 transition-colors hover:text-accent-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </footer>
    </article>
  );
}
