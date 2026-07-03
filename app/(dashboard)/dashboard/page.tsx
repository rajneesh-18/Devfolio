import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Eye,
  FolderKanban,
  Wrench,
  Briefcase,
  Palette,
  FileDown,
  ArrowRight,
} from "lucide-react";
import { getCurrentUser, ensurePortfolio, getUserProjects, getUserExperience, getAnalyticsSummary } from "@/lib/data";
import StatsCard from "@/components/dashboard/StatsCard";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import PublishToggle from "./PublishToggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function DashboardPage(): Promise<React.JSX.Element> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const portfolio = await ensurePortfolio(user.id);
  const [projects, experience, analytics] = await Promise.all([
    getUserProjects(user.id),
    getUserExperience(user.id),
    getAnalyticsSummary(portfolio.id),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back, {user.name.split(" ")[0]}
        </h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s an overview of your portfolio.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard label="Total views" value={analytics.totalViews} Icon={Eye} />
        <StatsCard
          label="Projects"
          value={projects.length}
          Icon={FolderKanban}
        />
        <StatsCard label="Skills" value={user.skills.length} Icon={Wrench} />
        <StatsCard
          label="Experience"
          value={experience.length}
          Icon={Briefcase}
        />
      </div>

      <PublishToggle isPublished={portfolio.isPublished} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="border-white/10 bg-white/5 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold tracking-tight">
              Views (last 7 days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {analytics.totalViews === 0 ? (
              <div className="flex h-72 items-center justify-center text-sm text-muted-foreground">
                No views yet. Publish and share your portfolio to see traffic.
              </div>
            ) : (
              <AnalyticsChart data={analytics.byDay} />
            )}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="text-base font-semibold tracking-tight">
              Quick actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              asChild
              variant="outline"
              className="w-full justify-between border-white/15 bg-transparent hover:bg-white/5"
            >
              <Link href="/editor">
                <span className="flex items-center gap-2">
                  <Palette className="h-4 w-4" /> Edit portfolio
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full justify-between border-white/15 bg-transparent hover:bg-white/5"
            >
              <Link href="/projects">
                <span className="flex items-center gap-2">
                  <FolderKanban className="h-4 w-4" /> Manage projects
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full justify-between border-white/15 bg-transparent hover:bg-white/5"
            >
              <Link href="/skills">
                <span className="flex items-center gap-2">
                  <Wrench className="h-4 w-4" /> Add skills
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full justify-between border-white/15 bg-transparent hover:bg-white/5"
            >
              <a href={`/api/resume/${user.username}`}>
                <span className="flex items-center gap-2">
                  <FileDown className="h-4 w-4" /> Download resume
                </span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild className="w-full justify-between">
              <Link href={`/${user.username}`} target="_blank">
                <span className="flex items-center gap-2">
                  <Eye className="h-4 w-4" /> View public page
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
