"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function HealthAutoRefresh({ enabled }: { enabled: boolean }) {
  const router = useRouter();

  useEffect(() => {
    if (!enabled) return;
    const timer = setInterval(() => {
      router.refresh();
    }, 30_000);
    return () => clearInterval(timer);
  }, [enabled, router]);

  if (!enabled) return null;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
      <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
      Auto-refreshing every 30s (job running)
    </span>
  );
}
