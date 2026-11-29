export default function StackList({
  items,
  label = "Stack",
  className,
}: {
  items: string[];
  label?: string;
  className?: string;
}) {
  return (
    <div className={`min-w-0 font-mono text-xs ${className ?? ""}`}>
      <span className="block uppercase tracking-[0.14em] text-accent-ink sm:hidden">
        {label}
      </span>

      <ul className="mt-1.5 flex flex-wrap gap-1 sm:hidden">
        {items.map((item) => (
          <li
            key={item}
            className="max-w-full break-words border border-hairline px-1.5 py-0.5 leading-snug text-ink-secondary"
          >
            {item}
          </li>
        ))}
      </ul>

      <p className="hidden leading-relaxed text-ink-secondary sm:block">
        <span className="text-accent-ink">{label} · </span>
        {items.join(" · ")}
      </p>
    </div>
  );
}
