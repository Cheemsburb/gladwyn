export default function MetaList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul
      className={`flex flex-col divide-y divide-border-hairline font-mono text-xs sm:flex-row sm:flex-wrap sm:items-center sm:divide-y-0 sm:gap-x-2 ${
        className ?? ""
      }`}
    >
      {items.map((item, i) => (
        <li
          key={item}
          className="flex items-center gap-2 py-1 leading-relaxed sm:py-0"
        >
          {i > 0 ? (
            <span
              aria-hidden="true"
              className="hidden h-3 w-px shrink-0 bg-border-hairline sm:block"
            />
          ) : null}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
