import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FileDown } from "lucide-react";
import { getPublicPortfolio } from "@/lib/data";
import { recordVisit } from "@/lib/tracking";
import { TEMPLATE_REGISTRY } from "@/components/portfolio/templateRegistry";

interface PageProps {
  params: { username: string };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const data = await getPublicPortfolio(params.username);
  if (!data) {
    return { title: "Portfolio not found" };
  }

  const { user } = data;
  const title = `${user.name} — Developer Portfolio`;
  const description =
    user.bio || `Explore ${user.name}'s projects, skills and experience.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "profile",
      images: user.avatar ? [{ url: user.avatar }] : undefined,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function PublicPortfolioPage({
  params,
}: PageProps): Promise<React.JSX.Element> {
  const data = await getPublicPortfolio(params.username);
  if (!data) {
    notFound();
  }

  await recordVisit(data.portfolio.id, data.portfolio.userId);

  const Template =
    TEMPLATE_REGISTRY[data.portfolio.templateId] ?? TEMPLATE_REGISTRY.minimal;

  return (
    <div className="relative">
      <Template data={data} />
      <a
        href={`/api/resume/${data.user.username}`}
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-lg transition-transform hover:scale-105"
      >
        <FileDown className="h-4 w-4" /> Resume
      </a>
    </div>
  );
}
