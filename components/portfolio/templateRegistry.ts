import type { ComponentType } from "react";
import MinimalTemplate from "@/components/portfolio/templates/MinimalTemplate";
import DarkProTemplate from "@/components/portfolio/templates/DarkProTemplate";
import GradientTemplate from "@/components/portfolio/templates/GradientTemplate";
import SidebarTemplate from "@/components/portfolio/templates/SidebarTemplate";
import TimelineTemplate from "@/components/portfolio/templates/TimelineTemplate";
import GridTemplate from "@/components/portfolio/templates/GridTemplate";
import type { PublicPortfolio, TemplateId } from "@/types";

export const TEMPLATE_REGISTRY: Record<
  TemplateId,
  ComponentType<{ data: PublicPortfolio }>
> = {
  minimal: MinimalTemplate,
  darkpro: DarkProTemplate,
  gradient: GradientTemplate,
  sidebar: SidebarTemplate,
  timeline: TimelineTemplate,
  grid: GridTemplate,
};
