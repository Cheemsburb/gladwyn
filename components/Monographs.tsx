import { Fragment, type ReactNode } from "react";
import CompactMonograph from "./CompactMonograph";
import FloodDashboard from "./FloodDashboard";
import HairlineReveal from "./HairlineReveal";
import MethodSchematic from "./MethodSchematic";
import MonographFigure from "./MonographFigure";
import PercentileStat from "./PercentileStat";
import PipelineDiagram from "./PipelineDiagram";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import MarginRail from "./MarginRail";
import SectionHeading from "./ui/SectionHeading";
import { monographs, projectYears } from "@/lib/data";
import type { Monograph } from "@/lib/types";

export default function Monographs() {
  return (
    <section
      id="monographs"
      className="relative mx-auto w-full max-w-[120rem] px-5 sm:px-8 lg:px-10 xl:px-12"
    >
      <MarginRail index="§ 02" label="Projects" />
      <div className="border-x border-hairline">
        <HairlineReveal />
        <div className="px-6 py-14 sm:px-10">
          <SectionHeading
            kicker="02 // Projects"
            title="Projects"
            description="Here are some of my favorite things I've built. They cover data pipelines, medical images, risk models, and computer vision."
          />
          <div className="mt-8 space-y-7">
            {monographs.map((monograph, i) => (
              <Fragment key={monograph.figure}>
                <Reveal y={32} delay={i * 0.04}>
                  {monograph.depth === "compact" ? (
                    <CompactMonograph monograph={monograph} />
                  ) : (
                    <MonographFigure
                      monograph={monograph}
                      figure={renderFigure(monograph)}
                    />
                  )}
                </Reveal>
                {i === 1 ? (
                  <Reveal y={32} delay={0.08}>
                    <FloodDashboard />
                  </Reveal>
                ) : null}
              </Fragment>
            ))}
          </div>

          <div className="mt-12 border-t border-hairline pt-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-accent-ink">
              More Projects
            </h3>
            <div className="mt-6 space-y-10">
              {[...projectYears].reverse().map((year, yearIndex) => (
                <div key={year.label}>
                  <div className="flex items-baseline gap-3">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-primary">
                      {year.label}
                    </h4>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-border-hairline"
                    />
                    <span className="font-mono text-xs text-ink-secondary">
                      {year.projects.length}{" "}
                      {year.projects.length === 1 ? "project" : "projects"}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {year.projects.map((project, i) => (
                      <Reveal
                        key={project.title}
                        y={20}
                        delay={yearIndex * 0.02 + i * 0.03}
                        className="min-w-0"
                      >
                        <ProjectCard project={project} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function renderFigure(monograph: Monograph): ReactNode {
  switch (monograph.figure) {
    case "Project 01":
      return <PipelineDiagram />;
    case "Project 02":
      return <MethodSchematic />;
    case "Project 04":
      return monograph.stat ? <PercentileStat stat={monograph.stat} /> : null;
    default:
      return null;
  }
}
