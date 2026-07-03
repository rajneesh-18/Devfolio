"use client";

import { TEMPLATE_REGISTRY } from "@/components/portfolio/templateRegistry";
import type { PublicPortfolio } from "@/types";

interface LivePreviewProps {
  data: PublicPortfolio;
}

export default function LivePreview({
  data,
}: LivePreviewProps): React.JSX.Element {
  const Template =
    TEMPLATE_REGISTRY[data.portfolio.templateId] ?? TEMPLATE_REGISTRY.minimal;

  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-white shadow-inner">
      <div className="flex items-center gap-1.5 border-b border-black/10 bg-slate-100 px-4 py-2">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
        <span className="ml-3 text-xs text-slate-500">
          devfolio.app/{data.user.username}
        </span>
      </div>
      <div className="h-[600px] overflow-y-auto">
        <div className="origin-top scale-[0.85]">
          <Template data={data} />
        </div>
      </div>
    </div>
  );
}
