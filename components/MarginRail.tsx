export default function MarginRail({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-full mr-4 hidden w-max min-[2080px]:block"
      >
        <div className="sticky top-28 flex flex-col items-end gap-3 pr-1">
          <span className="font-mono text-xs tracking-[0.3em] text-ink-secondary/60 [writing-mode:vertical-rl]">
            {index}
          </span>
          <span className="h-12 w-px bg-border-hairline" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-full ml-4 hidden w-max min-[2080px]:block"
      >
        <div className="sticky top-28 flex flex-col items-start gap-3 pl-1">
          <span className="font-mono text-xs tracking-[0.3em] text-ink-secondary/40 [writing-mode:vertical-rl]">
            {label}
          </span>
          <span className="h-12 w-px bg-border-hairline" />
        </div>
      </div>
    </>
  );
}
