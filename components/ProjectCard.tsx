import ProjectGallery from "./ProjectGallery";
import type { ProjectCard as ProjectCardData } from "@/lib/types";

export default function ProjectCard({ project }: { project: ProjectCardData }) {
  const images = project.images ?? [];

  return (
    <article className="group flex h-full flex-col border border-hairline bg-bg-surface transition-colors duration-300 hover:border-ink-secondary/40">
      {images.length > 0 ? (
        <ProjectGallery title={project.title} images={images} />
      ) : null}

      <div className="flex flex-1 flex-col px-5 py-4">
        <h3 className="font-serif text-lg font-medium tracking-tight text-ink-primary">
          {project.title}
        </h3>
        <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs text-accent-primary">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p className="mt-2 max-w-[52ch] flex-1 text-sm leading-relaxed text-ink-secondary">
          {project.summary}
        </p>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-hairline pt-2.5">
          <p className="font-mono text-xs text-ink-secondary">
            <span className="text-accent-ink">Stack · </span>
            {project.stack.join(" · ")}
          </p>
          <div className="flex items-baseline gap-4">
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 font-mono text-xs text-accent-ink underline underline-offset-4 transition-colors hover:text-ink-primary"
              >
                {link.label}
              </a>
            ))}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit the live ${project.title} site`}
                className="inline-block py-1 font-mono text-xs text-accent-primary underline underline-offset-4 transition-colors hover:text-accent-ink"
              >
                Live site
              </a>
            ) : null}
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="inline-block py-1 font-mono text-xs text-accent-primary underline underline-offset-4 transition-colors hover:text-accent-ink"
              >
                GitHub
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
