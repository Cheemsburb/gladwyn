import CertificateArchive from "./CertificateArchive";
import MarginRail from "./MarginRail";
import Reveal from "./Reveal";
import SectionHeading from "./ui/SectionHeading";
import { credentials } from "@/lib/data";

export default function Credentials() {
  return (
    <section
      id="credentials"
      className="relative mx-auto w-full max-w-[120rem] px-5 sm:px-8 lg:px-10 xl:px-12"
    >
      <MarginRail index="§ 03" label="Education" />
      <div className="border-x border-hairline px-6 py-14 sm:px-10">
        <SectionHeading
          kicker="03 // Education"
          title="Education & Certificates"
          description="Where I studied, the scholarships I earned, the training programs I joined, and the certificates I've collected in data engineering and machine learning."
        />

        <div className="mt-8 space-y-8">
          {credentials.map((group, groupIndex) => (
            <Reveal key={group.heading} y={20} delay={groupIndex * 0.05}>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-accent-ink">
                  {group.heading}
                </h3>
                <div className="mt-3 divide-y divide-border-hairline border-y border-hairline">
                  {group.entries.map((entry) => (
                    <div
                      key={entry.title}
                      className="grid grid-cols-1 gap-1.5 py-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_13rem] lg:items-start"
                    >
                      <div>
                        <p className="font-serif text-lg font-medium text-ink-primary">
                          {entry.title}
                        </p>
                        {entry.institution ? (
                          <p className="mt-0.5 font-mono text-xs text-ink-secondary">
                            {entry.institution}
                          </p>
                        ) : null}
                      </div>
                      <ul className="max-w-[72ch] space-y-1 text-sm leading-relaxed text-ink-secondary">
                        {entry.details.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                      <p className="font-mono text-xs text-accent-primary lg:text-right">
                        {entry.meta}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8">
          <CertificateArchive />
        </div>
      </div>
    </section>
  );
}
