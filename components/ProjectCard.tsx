import ProjectGallery from "./ProjectGallery";
import type { ProjectCard as ProjectCardData } from "@/lib/types";

export default function ProjectCard({ project }: { project: ProjectCardData }) {
  const images = project.images ?? [];
  const tech: string[] = [];
  for (const item of [...project.tags, ...project.stack]) {
    const key = item.toLowerCase();
    const redundant = tech.some((existing) => {
      const current = existing.toLowerCase();
      return current === key || current.includes(key) || key.includes(current);
    });
    if (!redundant) tech.push(item);
  }

  return (
    <article className="group flex h-full min-w-0 flex-col border border-hairline bg-bg-surface transition-colors duration-300 hover:border-ink-secondary/40">
      {images.length > 0 ? (
        <ProjectGallery title={project.title} images={images} />
      ) : null}

      <div className="flex flex-1 flex-col px-4 py-3.5">
        <h3 className="font-serif text-lg font-medium leading-snug tracking-tight text-ink-primary">
          {project.title}
        </h3>

        <ul className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-accent-primary">
          {tech.map((tag, i) => (
            <li key={tag} className="flex items-center gap-2">
              {i > 0 ? (
                <span
                  aria-hidden="true"
                  className="h-3 w-px shrink-0 bg-border-hairline"
                />
              ) : null}
              {tag}
            </li>
          ))}
        </ul>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
          {project.summary}
        </p>

        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-hairline pt-2.5 font-mono text-xs">
          {project.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 text-accent-ink underline underline-offset-4 transition-colors hover:text-ink-primary"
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
              className="inline-block py-1 text-accent-primary underline underline-offset-4 transition-colors hover:text-accent-ink"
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
              className="inline-block py-1 text-accent-primary underline underline-offset-4 transition-colors hover:text-accent-ink"
            >
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
