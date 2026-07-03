"use client";

import { Check } from "lucide-react";
import { COLOR_PALETTE_LIST } from "@/lib/colorPalettes";
import { cn } from "@/lib/utils";
import type { ColorSchemeId, TemplateId } from "@/types";

interface TemplateOption {
  id: TemplateId;
  name: string;
  description: string;
  preview: string;
}

const TEMPLATES: TemplateOption[] = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean typography with centered sections.",
    preview: "bg-[var(--df-surface)] border border-white/10",
  },
  {
    id: "darkpro",
    name: "Dark Pro",
    description: "Developer-focused mono accents.",
    preview: "bg-[#0f0f0f]",
  },
  {
    id: "gradient",
    name: "Gradient",
    description: "Bold gradient hero with vibrant headings.",
    preview: "bg-gradient-to-br from-purple-600 to-blue-500",
  },
  {
    id: "sidebar",
    name: "Sidebar",
    description: "Fixed sidebar with scrolling content.",
    preview: "bg-[#111827]",
  },
  {
    id: "timeline",
    name: "Timeline",
    description: "Vertical timeline, experience-forward.",
    preview: "bg-[#0b1220]",
  },
  {
    id: "grid",
    name: "Grid",
    description: "Bento mosaic layout, projects-forward.",
    preview: "bg-[#18181b]",
  },
];

interface TemplateSelectorProps {
  templateId: TemplateId;
  colorScheme: string;
  onTemplateChange: (template: TemplateId) => void;
  onColorSchemeChange: (scheme: ColorSchemeId) => void;
}

export default function TemplateSelector({
  templateId,
  colorScheme,
  onTemplateChange,
  onColorSchemeChange,
}: TemplateSelectorProps): React.JSX.Element {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-medium">Step 1 — Choose layout</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((template) => {
            const selected = templateId === template.id;
            return (
              <button
                key={template.id}
                type="button"
                onClick={() => onTemplateChange(template.id)}
                className={cn(
                  "group relative rounded-lg border-2 p-3 text-left transition-all",
                  selected
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-white/10 hover:border-white/25"
                )}
              >
                <div
                  className={cn(
                    "mb-3 flex h-20 items-center justify-center rounded-md",
                    template.preview
                  )}
                >
                  <span className="text-xs font-bold text-white/80">
                    {template.name}
                  </span>
                </div>
                <p className="font-semibold">{template.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {template.description}
                </p>
                {selected ? (
                  <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-4 w-4" />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-medium">Step 2 — Choose color palette</p>
        <div className="flex flex-wrap gap-3">
          {COLOR_PALETTE_LIST.map((palette) => {
            const selected = colorScheme === palette.id;
            return (
              <button
                key={palette.id}
                type="button"
                title={palette.label}
                aria-label={palette.label}
                onClick={() => onColorSchemeChange(palette.id)}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-all",
                  selected
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-white/10 text-muted-foreground hover:border-white/25"
                )}
              >
                <span
                  className="h-5 w-5 rounded-full border border-white/20"
                  style={{ backgroundColor: palette.accent }}
                />
                {palette.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
