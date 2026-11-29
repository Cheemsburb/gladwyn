"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navLinks, profile, sectionLinks, socialLinks } from "@/lib/data";

export default function Masthead() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-bg-canvas">
      <div className="mx-auto w-full max-w-[120rem] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="border-x border-hairline">
          <div className="flex h-14 items-center justify-between gap-3 px-4 sm:h-auto sm:gap-3 sm:py-3">
            <div className="flex min-w-0 items-baseline gap-4 sm:block">
              <Link
                href="#profile"
                onClick={() => setOpen(false)}
                className="block whitespace-nowrap font-serif text-[0.9375rem] font-semibold leading-tight tracking-tight text-ink-primary sm:text-lg"
              >
                {profile.name}
              </Link>
              <p className="hidden shrink-0 font-mono text-xs text-ink-secondary sm:mt-0.5 sm:block">
                {profile.role}
                <span className="hidden md:inline">
                  {" // "}
                  {profile.program}
                </span>
              </p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="hidden whitespace-nowrap font-mono text-xs text-ink-secondary xl:block">
                {profile.location}
              </p>

              <nav
                aria-label="Primary"
                className="hidden items-center gap-x-4 sm:flex"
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

              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="inline-flex min-h-11 items-center gap-2 border border-hairline px-2.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-primary transition-colors hover:border-ink-secondary/40 hover:bg-bg-surface active:bg-bg-surface sm:hidden"
              >
                <span aria-hidden="true" className="relative flex h-3 w-3 flex-col justify-between">
                  <span
                    className={`h-px w-full bg-current transition-transform duration-200 ${
                      open ? "translate-y-[5.5px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`h-px w-full bg-current transition-opacity duration-200 ${
                      open ? "opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`h-px w-full bg-current transition-transform duration-200 ${
                      open ? "-translate-y-[5.5px] -rotate-45" : ""
                    }`}
                  />
                </span>
                {open ? "Close" : "Menu"}
              </button>
            </div>
          </div>

          <div
            id="mobile-menu"
            inert={!open}
            className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-[var(--ease-emphasis)] motion-reduce:transition-none sm:hidden ${
              open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <nav
                aria-label="Mobile"
                className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-hairline px-4 pb-6 pt-5"
              >
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-ink">
                  Sections
                </p>
                <ul className="mt-2">
                  {sectionLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="flex min-h-12 items-center justify-between border-b border-hairline py-3 font-serif text-lg text-ink-primary transition-colors hover:text-accent-primary active:text-accent-ink"
                      >
                        {link.label}
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-ink-secondary"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <p className="mt-7 font-mono text-xs uppercase tracking-[0.22em] text-accent-ink">
                  Elsewhere
                </p>
                <ul className="mt-2">
                  {socialLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="flex min-h-12 items-center justify-between border-b border-hairline py-3 font-mono text-sm text-ink-secondary transition-colors hover:text-accent-primary active:text-accent-ink"
                      >
                        {link.label}
                        <span aria-hidden="true" className="text-xs">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
