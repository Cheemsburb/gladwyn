import AbstractHero from "@/components/AbstractHero";
import Credentials from "@/components/Credentials";
import Masthead from "@/components/Masthead";
import Monographs from "@/components/Monographs";
import ProfileHero from "@/components/ProfileHero";
import ScrollProgress from "@/components/ScrollProgress";
import SiteFooter from "@/components/SiteFooter";
import TechnicalExperience from "@/components/TechnicalExperience";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#profile"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:border focus:border-hairline focus:bg-bg-canvas focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-ink-primary"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Masthead />
      <main className="flex-1">
        <ProfileHero />
        <AbstractHero />
        <Monographs />
        <TechnicalExperience />
        <Credentials />
      </main>
      <SiteFooter />
    </div>
  );
}
