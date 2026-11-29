import type { Monograph } from "@/lib/types";
import StackList from "./ui/StackList";
import MetaList from "./ui/MetaList";

export default function CompactMonograph({
  monograph,
}: {
  monograph: Monograph;
}) {
  return (
    <article className="border border-hairline bg-bg-surface">
      <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-6">
        <div className="min-w-0">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-accent-ink">
              {monograph.figure}
            </span>
            <span className="font-mono text-xs text-ink-secondary">
              {monograph.period}
            </span>
          </div>
          <h3 className="mt-1 font-serif text-xl font-medium tracking-tight text-ink-primary">
            {monograph.title}
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            {monograph.summary}
          </p>
        </div>
        <div className="min-w-0 shrink-0 text-accent-primary sm:pt-1 sm:text-right">
          <MetaList items={monograph.domain.split(" · ")} />
        </div>
      </div>

      <footer className="flex flex-col gap-2 border-t border-hairline px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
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
