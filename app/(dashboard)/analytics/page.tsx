import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { Eye, Monitor, Smartphone, Tablet } from "lucide-react";
import { getCurrentUser, ensurePortfolio, getAnalyticsSummary } from "@/lib/data";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import StatsCard from "@/components/dashboard/StatsCard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Analytics",
};

const DEVICE_ICONS = {
  desktop: Monitor,
  mobile: Smartphone,
  tablet: Tablet,
} as const;

export default async function AnalyticsPage(): Promise<React.JSX.Element> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const portfolio = await ensurePortfolio(user.id);
  const summary = await getAnalyticsSummary(portfolio.id);
  const maxDevice = Math.max(1, ...summary.byDevice.map((item) => item.count));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Understand how visitors interact with your portfolio.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatsCard label="Total views" value={summary.totalViews} Icon={Eye} />
        <StatsCard
          label="Devices tracked"
          value={summary.byDevice.length}
          Icon={Monitor}
        />
        <StatsCard
          label="Referrers"
          value={summary.topReferrers.length}
          Icon={Eye}
        />
      </div>

      <Card className="border-white/10 bg-white/5">
        <CardHeader>
          <CardTitle className="text-base font-semibold tracking-tight">
            Views (last 7 days)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {summary.totalViews === 0 ? (
            <div className="flex h-72 items-center justify-center text-sm text-muted-foreground">
              No visits recorded yet.
            </div>
          ) : (
            <AnalyticsChart data={summary.byDay} />
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="text-base font-semibold tracking-tight">
              By device
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {summary.byDevice.length === 0 ? (
              <p className="text-sm text-muted-foreground">No data yet.</p>
            ) : (
              summary.byDevice.map((item) => {
                const Icon =
                  DEVICE_ICONS[item.device as keyof typeof DEVICE_ICONS] ??
                  Monitor;
                return (
                  <div key={item.device}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 capitalize">
                        <Icon className="h-4 w-4" /> {item.device}
                      </span>
                      <span className="text-muted-foreground">
                        {item.count}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{
                          width: `${(item.count / maxDevice) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="text-base font-semibold tracking-tight">
              Top referrers
            </CardTitle>
          </CardHeader>
          <CardContent>
            {summary.topReferrers.length === 0 ? (
              <p className="text-sm text-muted-foreground">No data yet.</p>
            ) : (
              <ul className="divide-y divide-white/10">
                {summary.topReferrers.map((item) => (
                  <li
                    key={item.referrer}
                    className="flex items-center justify-between py-2 text-sm"
                  >
                    <span className="max-w-[70%] truncate">
                      {item.referrer}
                    </span>
                    <span className="font-medium text-muted-foreground">
                      {item.count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
