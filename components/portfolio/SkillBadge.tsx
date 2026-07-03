import { cn } from "@/lib/utils";
import type { Skill, TemplateId } from "@/types";

interface SkillBadgeProps {
  skill: Skill;
  variant: TemplateId;
}

const levelWidth: Record<Skill["level"], string> = {
  Beginner: "w-1/3",
  Intermediate: "w-2/3",
  Expert: "w-full",
};

const gradientBorderVariants: Partial<Record<TemplateId, boolean>> = {
  gradient: true,
  grid: true,
};

const monoVariants: Partial<Record<TemplateId, boolean>> = {
  darkpro: true,
  timeline: true,
};

export default function SkillBadge({
  skill,
  variant,
}: SkillBadgeProps): React.JSX.Element {
  const isMono = monoVariants[variant] ?? false;
  const useGradientBorder = gradientBorderVariants[variant] ?? false;

  const inner = (
    <div
      className={cn(
        "rounded-lg border border-[color:var(--df-accent)]/25 bg-[var(--df-surface)] px-4 py-3",
        isMono && "font-mono"
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[var(--df-accent)]">
          {skill.name}
        </span>
        <span className="text-xs text-[var(--df-muted)]">{skill.level}</span>
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-[color:var(--df-accent)]/15">
        <div
          className={cn(
            "h-full rounded-full bg-[var(--df-accent)]",
            levelWidth[skill.level]
          )}
        />
      </div>
    </div>
  );

  if (useGradientBorder) {
    return (
      <div
        className="rounded-xl p-[1.5px]"
        style={{
          backgroundImage:
            "linear-gradient(135deg, var(--df-accent), var(--df-accent-secondary))",
        }}
      >
        {inner}
      </div>
    );
  }

  return inner;
}
