"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  Compass,
  Globe,
  LayoutDashboard,
  Lightbulb,
  MapPin,
  Scale,
} from "lucide-react";

const NAV_GROUPS = [
  {
    label: "Trend Radar",
    items: [
      { href: "/", label: "Overview", icon: LayoutDashboard },
      { href: "/trends/global", label: "Global Trends", icon: Globe },
      { href: "/trends/vietnam", label: "Vietnam Trends", icon: MapPin },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { href: "/compare", label: "Market Comparison", icon: Scale },
      { href: "/analytics/instagram", label: "Instagram Analytics", icon: BarChart3 },
      { href: "/analytics/tiktok", label: "TikTok Analytics", icon: BarChart3 },
      { href: "/explorer", label: "Trend Explorer", icon: Compass },
    ],
  },
  {
    label: "Action & Ops",
    items: [
      { href: "/insights", label: "AI Insights", icon: Lightbulb },
      { href: "/health", label: "Data Health", icon: Activity },
    ],
  },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="flex gap-4 overflow-x-auto p-3 lg:flex-col lg:gap-5">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="flex shrink-0 flex-col gap-1">
          <p className="hidden px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 lg:block">
            {group.label}
          </p>
          <div className="flex gap-1 lg:flex-col">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-gradient-to-r from-pink-50 via-purple-50 to-cyan-50 text-slate-900 ring-1 ring-purple-200/80"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      isActive ? "text-purple-600" : "text-slate-400"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
