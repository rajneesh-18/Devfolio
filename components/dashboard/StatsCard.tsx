import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedCounter from "@/components/dashboard/AnimatedCounter";

interface StatsCardProps {
  label: string;
  value: number | string;
  Icon: LucideIcon;
  hint?: string;
}

export default function StatsCard({
  label,
  value,
  Icon,
  hint,
}: StatsCardProps): React.JSX.Element {
  return (
    <Card className="group transition-all hover:-translate-y-1 hover:shadow-md">
      <CardContent className="flex items-center gap-4 p-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/15 to-purple-500/15 text-primary transition-transform group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold">
            {typeof value === "number" ? (
              <AnimatedCounter value={value} />
            ) : (
              value
            )}
          </p>
          {hint ? (
            <p className="text-xs text-muted-foreground">{hint}</p>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
