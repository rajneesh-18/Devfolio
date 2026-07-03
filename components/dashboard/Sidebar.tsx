"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Palette,
  FolderKanban,
  Wrench,
  Briefcase,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/editor", label: "Editor", Icon: Palette },
  { href: "/projects", label: "Projects", Icon: FolderKanban },
  { href: "/skills", label: "Skills", Icon: Wrench },
  { href: "/experience", label: "Experience", Icon: Briefcase },
  { href: "/analytics", label: "Analytics", Icon: BarChart3 },
] as const;

export default function Sidebar(): React.JSX.Element {
  const pathname = usePathname();

  return (
    <aside className="w-full border-b border-white/10 bg-card/40 md:h-[calc(100vh-4rem)] md:w-60 md:border-b-0 md:border-r">
      <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col md:overflow-visible">
        {NAV_ITEMS.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-white/10 text-foreground"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
