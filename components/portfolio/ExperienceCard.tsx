import { Briefcase, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExperienceData, TemplateId } from "@/types";

interface ExperienceCardProps {
  experience: ExperienceData;
  variant: TemplateId;
}

const monoVariants: Partial<Record<TemplateId, boolean>> = {
  darkpro: true,
  timeline: true,
};

export default function ExperienceCard({
  experience,
  variant,
}: ExperienceCardProps): React.JSX.Element {
  const isMono = monoVariants[variant] ?? false;
  const Icon = experience.type === "education" ? GraduationCap : Briefcase;

  return (
    <div className={cn("relative flex gap-4 pb-8 last:pb-0", isMono && "font-mono")}>
      <div className="flex flex-col items-center">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--df-accent)] text-[var(--df-bg)]">
          <Icon className="h-4 w-4" />
        </span>
        <span className="mt-1 w-px flex-1 bg-[color:var(--df-accent)]/30" />
      </div>

      <div className="flex-1 pb-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-bold text-[var(--df-text)]">
            {experience.title}
          </h3>
          <span className="text-xs text-[var(--df-muted)]">
            {experience.duration}
          </span>
        </div>
        <p className="text-sm font-medium text-[var(--df-accent)]">
          {experience.company}
        </p>
        {experience.description ? (
          <p className="mt-1 text-sm text-[var(--df-muted)]">
            {experience.description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
