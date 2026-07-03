import { TEMPLATE_REGISTRY } from "@/components/portfolio/templateRegistry";
import type { PublicPortfolio } from "@/types";

export { TEMPLATE_REGISTRY } from "@/components/portfolio/templateRegistry";

/** @deprecated Use TEMPLATE_REGISTRY from templateRegistry.ts directly. */
export const PORTFOLIO_TEMPLATES = TEMPLATE_REGISTRY;

export function PortfolioTemplateRenderer({
  data,
}: {
  data: PublicPortfolio;
}): React.JSX.Element {
  const Template =
    TEMPLATE_REGISTRY[data.portfolio.templateId] ?? TEMPLATE_REGISTRY.minimal;
  return <Template data={data} />;
}
