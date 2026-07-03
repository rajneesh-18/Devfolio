import { Briefcase, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExperienceData, TemplateId } from "@/types";

interface ExperienceCardProps {
  experience: ExperienceData;
  variant: TemplateId;
}

const themes: Record<
  TemplateId,
  { dot: string; line: string; title: string; company: string; meta: string; desc: string }
> = {
  minimal: {
    dot: "bg-primary",
    line: "bg-border",
    title: "text-foreground",
    company: "text-primary",
    meta: "text-muted-foreground",
    desc: "text-muted-foreground",
  },
  darkpro: {
    dot: "bg-emerald-400",
    line: "bg-emerald-500/30",
    title: "text-white",
    company: "text-emerald-400",
    meta: "text-gray-500",
    desc: "text-gray-400",
  },
  gradient: {
    dot: "bg-gradient-to-r from-purple-500 to-blue-500",
    line: "bg-purple-200",
    title: "text-purple-900",
    company: "text-blue-600",
    meta: "text-gray-500",
    desc: "text-gray-600",
  },
};

export default function ExperienceCard({
  experience,
  variant,
}: ExperienceCardProps): React.JSX.Element {
  const theme = themes[variant];
  const Icon = experience.type === "education" ? GraduationCap : Briefcase;

  return (
    <div className="relative flex gap-4 pb-8 last:pb-0">
      <div className="flex flex-col items-center">
        <span
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full text-white",
            theme.dot
          )}
        >
          <Icon className="h-4 w-4" />
        </span>
        <span className={cn("mt-1 w-px flex-1", theme.line)} />
      </div>

      <div className="flex-1 pb-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className={cn("text-base font-bold", theme.title)}>
            {experience.title}
          </h3>
          <span className={cn("text-xs", theme.meta)}>
            {experience.duration}
          </span>
        </div>
        <p className={cn("text-sm font-medium", theme.company)}>
          {experience.company}
        </p>
        {experience.description ? (
          <p className={cn("mt-1 text-sm", theme.desc)}>
            {experience.description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
