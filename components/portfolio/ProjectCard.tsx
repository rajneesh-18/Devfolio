import Image from "next/image";
import { Github, ExternalLink, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectData, TemplateId } from "@/types";

interface ProjectCardProps {
  project: ProjectData;
  variant: TemplateId;
}

const monoVariants: Partial<Record<TemplateId, boolean>> = {
  darkpro: true,
  timeline: true,
};

export default function ProjectCard({
  project,
  variant,
}: ProjectCardProps): React.JSX.Element {
  const isMono = monoVariants[variant] ?? false;

  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-[color:var(--df-accent)]/20 bg-[var(--df-surface)] transition-all hover:border-[color:var(--df-accent)]/40",
        isMono && "font-mono"
      )}
    >
      <div className="relative aspect-video w-full bg-[var(--df-bg)]">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-[var(--df-muted)]/40">
            {project.title.charAt(0).toUpperCase()}
          </div>
        )}
        {project.featured ? (
          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-[var(--df-accent)] px-2 py-0.5 text-xs font-semibold text-[var(--df-bg)]">
            <Star className="h-3 w-3 fill-current" /> Featured
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-[var(--df-text)]">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm text-[var(--df-muted)]">
          {project.description}
        </p>

        {project.techStack.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[color:var(--df-accent)]/10 px-2.5 py-0.5 text-xs font-medium text-[var(--df-accent)]"
              >
                {tech}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-4 flex items-center gap-4 text-sm">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--df-accent)] hover:text-[var(--df-accent-secondary)]"
            >
              <Github className="h-4 w-4" /> Code
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--df-accent)] hover:text-[var(--df-accent-secondary)]"
            >
              <ExternalLink className="h-4 w-4" /> Live
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
