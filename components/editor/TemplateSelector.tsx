"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TemplateId } from "@/types";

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
    description: "White background, clean typography, card layout.",
    preview: "bg-white border",
  },
  {
    id: "darkpro",
    name: "Dark Pro",
    description: "Dark background with neon green developer accents.",
    preview: "bg-[#0f0f0f]",
  },
  {
    id: "gradient",
    name: "Gradient",
    description: "Purple-to-blue gradient hero with bold headings.",
    preview: "bg-gradient-to-br from-purple-600 to-blue-500",
  },
];

interface TemplateSelectorProps {
  value: TemplateId;
  onChange: (template: TemplateId) => void;
}

export default function TemplateSelector({
  value,
  onChange,
}: TemplateSelectorProps): React.JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {TEMPLATES.map((template) => {
        const selected = value === template.id;
        return (
          <button
            key={template.id}
            type="button"
            onClick={() => onChange(template.id)}
            className={cn(
              "group relative rounded-lg border-2 p-3 text-left transition-all",
              selected
                ? "border-primary ring-2 ring-primary/20"
                : "border-white/10 hover:border-white/25"
            )}
          >
            <div
              className={cn(
                "mb-3 flex h-24 items-center justify-center rounded-md",
                template.preview
              )}
            >
              <span
                className={cn(
                  "text-xs font-bold",
                  template.id === "minimal"
                    ? "text-slate-400"
                    : "text-white/80"
                )}
              >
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
  );
}
