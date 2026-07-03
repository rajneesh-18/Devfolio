"use client";

import { cn } from "@/lib/utils";
import type { PortfolioSections } from "@/types";

interface SectionEditorProps {
  sections: PortfolioSections;
  onToggle: (key: keyof PortfolioSections) => void;
}

const SECTION_LABELS: Array<{ key: keyof PortfolioSections; label: string }> = [
  { key: "showHero", label: "Hero / intro" },
  { key: "showProjects", label: "Projects" },
  { key: "showSkills", label: "Skills" },
  { key: "showExperience", label: "Experience & education" },
  { key: "showContact", label: "Contact" },
];

export default function SectionEditor({
  sections,
  onToggle,
}: SectionEditorProps): React.JSX.Element {
  return (
    <div className="space-y-2">
      {SECTION_LABELS.map(({ key, label }) => {
        const enabled = sections[key];
        return (
          <div
            key={key}
            className="flex items-center justify-between rounded-md border border-white/10 bg-white/5 px-4 py-3"
          >
            <span className="text-sm font-medium">{label}</span>
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              aria-label={`Toggle ${label}`}
              onClick={() => onToggle(key)}
              className={cn(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                enabled ? "bg-primary" : "bg-white/15"
              )}
            >
              <span
                className={cn(
                  "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                  enabled ? "translate-x-6" : "translate-x-1"
                )}
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}
