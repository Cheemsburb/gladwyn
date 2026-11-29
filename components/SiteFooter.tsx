import EmailLink from "./EmailLink";
import { profile } from "@/lib/data";

export default function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[120rem] px-5 sm:px-8 lg:px-10 xl:px-12">
      <div className="border-x border-t border-hairline px-6 py-8 sm:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-serif text-lg font-medium text-ink-primary">
              {profile.name}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-secondary">
              {profile.role}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
            <EmailLink className="inline-block py-1 font-mono text-xs text-accent-primary transition-colors hover:text-accent-ink active:text-ink-primary" />
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 text-accent-primary transition-colors hover:text-accent-ink active:text-ink-primary"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 text-accent-primary transition-colors hover:text-accent-ink active:text-ink-primary"
            >
              LinkedIn
            </a>
            <a
              href={profile.cv}
              className="inline-block py-1 text-accent-primary transition-colors hover:text-accent-ink active:text-ink-primary"
            >
              CV
            </a>
          </div>
        </div>

        <p className="mt-6 border-t border-hairline pt-4 font-mono text-xs leading-relaxed text-ink-secondary">
          <span className="block sm:inline">© 2026 {profile.name}</span>
          <span className="hidden sm:inline"> · </span>
          <span className="block sm:inline">{profile.location}</span>
        </p>
      </div>
    </footer>
  );
}
