import Image from "next/image";
import { Github, ExternalLink, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectData, TemplateId } from "@/types";

interface ProjectCardProps {
  project: ProjectData;
  variant: TemplateId;
}

const themes: Record<
  TemplateId,
  { card: string; title: string; desc: string; tag: string; link: string }
> = {
  minimal: {
    card: "border bg-card hover:shadow-md",
    title: "text-foreground",
    desc: "text-muted-foreground",
    tag: "bg-muted text-foreground",
    link: "text-primary hover:underline",
  },
  darkpro: {
    card: "border border-emerald-500/20 bg-[#141414] hover:border-emerald-500/50",
    title: "text-emerald-400",
    desc: "text-gray-400",
    tag: "bg-emerald-500/10 text-emerald-300",
    link: "text-emerald-400 hover:text-emerald-300",
  },
  gradient: {
    card: "border border-purple-200 bg-white hover:shadow-lg hover:shadow-purple-200/50",
    title: "text-purple-800",
    desc: "text-gray-600",
    tag: "bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700",
    link: "text-blue-600 hover:text-purple-600",
  },
};

export default function ProjectCard({
  project,
  variant,
}: ProjectCardProps): React.JSX.Element {
  const theme = themes[variant];

  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-xl transition-all",
        theme.card
      )}
    >
      <div className="relative aspect-video w-full bg-muted">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-muted-foreground/40">
            {project.title.charAt(0).toUpperCase()}
          </div>
        )}
        {project.featured ? (
          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-semibold text-yellow-950">
            <Star className="h-3 w-3 fill-current" /> Featured
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className={cn("text-lg font-bold", theme.title)}>
          {project.title}
        </h3>
        <p className={cn("mt-2 flex-1 text-sm", theme.desc)}>
          {project.description}
        </p>

        {project.techStack.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-xs font-medium",
                  theme.tag
                )}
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
              className={cn("inline-flex items-center gap-1", theme.link)}
            >
              <Github className="h-4 w-4" /> Code
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("inline-flex items-center gap-1", theme.link)}
            >
              <ExternalLink className="h-4 w-4" /> Live
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
