import Link from "next/link";
import { navLinks, profile } from "@/lib/data";

export default function Masthead() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-bg-canvas/90 backdrop-blur">
      <div className="mx-auto w-full max-w-[120rem] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="border-x border-hairline px-4 py-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <Link
                href="#profile"
                className="font-serif text-base font-semibold tracking-tight text-ink-primary sm:text-lg"
              >
                {profile.name}
              </Link>
              <p className="truncate font-mono text-xs text-ink-secondary">
                {profile.role} {"//"} {profile.program}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="hidden whitespace-nowrap font-mono text-xs text-ink-secondary xl:block">
                {profile.location}
              </p>
              <nav
                aria-label="Primary"
                className="flex items-center gap-4 overflow-x-auto whitespace-nowrap"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="group relative inline-flex items-center py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-accent-primary active:text-accent-ink"
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent-primary transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
