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

export default function SkillBadge({
  skill,
  variant,
}: SkillBadgeProps): React.JSX.Element {
  if (variant === "darkpro") {
    return (
      <div className="rounded-lg border border-emerald-500/30 bg-black/40 px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm text-emerald-400">
            {skill.name}
          </span>
          <span className="text-xs text-emerald-300/70">{skill.level}</span>
        </div>
        <div className="mt-2 h-1.5 w-full rounded-full bg-emerald-900/40">
          <div
            className={cn(
              "h-full rounded-full bg-emerald-400",
              levelWidth[skill.level]
            )}
          />
        </div>
      </div>
    );
  }

  if (variant === "gradient") {
    return (
      <div className="rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 p-[1.5px]">
        <div className="rounded-xl bg-white px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-purple-700">{skill.name}</span>
            <span className="text-xs font-medium text-blue-600">
              {skill.level}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-purple-100">
            <div
              className={cn(
                "h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500",
                levelWidth[skill.level]
              )}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card px-4 py-3">
      <div className="flex items-center justify-between">
        <span className="font-medium text-foreground">{skill.name}</span>
        <span className="text-xs text-muted-foreground">{skill.level}</span>
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full bg-primary",
            levelWidth[skill.level]
          )}
        />
      </div>
    </div>
  );
}
