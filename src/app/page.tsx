import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Flame,
  Globe,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PlatformDistributionCard } from "@/components/charts/PlatformDistributionCard";
import { FreshnessBanner } from "@/components/sti/FreshnessBanner";
import { LifecycleBadge } from "@/components/sti/LifecycleBadge";
import { MarketBadge } from "@/components/sti/MarketBadge";
import { getOpportunities, getSystemHealth, getTrends } from "@/lib/api/sti";
import { formatCount, formatHcmDateTime, formatScore } from "@/lib/formatters";

export default async function OverviewPage() {
  const [trendsRes, emergingRes, opportunitiesRes, healthRes] =
    await Promise.all([
      getTrends({ limit: 50 }),
      getTrends({ stage: "EMERGING", sort: "growth_score", limit: 6 }),
      getOpportunities(),
      getSystemHealth(),
    ]);

  const health = healthRes?.data ?? {
    status: "degraded",
    pipelines_healthy: 0,
    pipelines_total: 4,
    last_run_utc: null,
  };
  const allTrends = trendsRes?.data ?? [];
  const emergingTrends = emergingRes?.data ?? [];
  const topOpportunities = (opportunitiesRes?.data ?? []).slice(0, 6);

  const igCount = allTrends.filter((t) => t.platform === "instagram").length;
  const ttCount = allTrends.filter((t) => t.platform === "tiktok").length;

  return (
    <div className="space-y-6">
      {/* Executive Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Social Trend Intelligence
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Instagram &amp; TikTok Trend Pulse
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Đánh giá xu hướng theo thời gian thực, vòng đời nội dung và cơ hội Global → Việt Nam.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/analytics/instagram"
            className="inline-flex items-center gap-1.5 rounded-lg border border-pink-200 bg-pink-50 px-3.5 py-2 text-xs font-semibold text-pink-700 transition hover:bg-pink-100"
          >
            Instagram ({igCount})
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/analytics/tiktok"
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-200 bg-cyan-50 px-3.5 py-2 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-100"
          >
            TikTok ({ttCount})
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Global → VN Compare
          </Link>
        </div>
      </header>

      <FreshnessBanner meta={trendsRes.meta} />

      {/* 4 KPI Cards */}
      <section
        aria-label="Key Performance Indicators"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="relative overflow-hidden rounded-2xl border border-pink-200/80 bg-white p-5 shadow-xs">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-pink-500 to-purple-500" />
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Active Trends
            </p>
            <span className="rounded-xl bg-pink-50 p-2.5 text-pink-600">
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-slate-900">
            {formatCount(trendsRes.meta.total)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            IG: {igCount} • TikTok: {ttCount}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-cyan-200/80 bg-white p-5 shadow-xs">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Breakout (24h)
            </p>
            <span className="rounded-xl bg-cyan-50 p-2.5 text-cyan-700">
              <Flame className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-cyan-700">
            {formatCount(emergingRes.meta.total)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Giai đoạn Emerging</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-xs">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              VN Opportunities
            </p>
            <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-emerald-700">
            {formatCount(opportunitiesRes.data.length)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Global → VN Candidates</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-purple-200/80 bg-white p-5 shadow-xs">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-500" />
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Pipeline Health
            </p>
            <span className="rounded-xl bg-purple-50 p-2.5 text-purple-700">
              <Activity className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-slate-900">
            {health.pipelines_healthy}/{health.pipelines_total}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Last run: {formatHcmDateTime(health.last_run_utc)}
          </p>
        </div>
      </section>

      {/* Interactive Charts */}
      <PlatformDistributionCard trends={allTrends} />

      {/* Breakout Trends & Global -> VN Opportunities */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Top Breakout Trends
              </h2>
              <p className="text-xs text-slate-500">
                Xu hướng đang tăng trưởng nhanh nhất (Emerging)
              </p>
            </div>
            <Link
              href="/trends/global?stage=EMERGING"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Xem tất cả →
            </Link>
          </div>

          {emergingTrends.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-sm text-slate-500">
              Chưa có dữ liệu Breakout Trends từ backend.
            </div>
          ) : (
            <div className="space-y-3">
              {emergingTrends.map((t, idx) => (
                <Link
                  key={t.id}
                  href={`/trends/${encodeURIComponent(t.id)}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 transition hover:border-slate-300 hover:bg-white"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-200/80 font-mono text-xs font-bold text-slate-700">
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {t.display_name}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[11px] font-semibold capitalize ${
                            t.platform === "instagram"
                              ? "bg-pink-100 text-pink-800"
                              : "bg-cyan-100 text-cyan-900"
                          }`}
                        >
                          {t.platform}
                        </span>
                        <MarketBadge scope={t.market_scope} />
                        <LifecycleBadge stage={t.lifecycle_stage} />
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 text-right font-mono text-xs">
                    <div className="font-bold text-cyan-700">
                      G: {formatScore(t.growth_score)}
                    </div>
                    <div className="text-slate-500">
                      P: {formatScore(t.popularity_score)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="flex items-center gap-1.5 text-base font-semibold text-slate-900">
                <Globe className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Global → VN Opportunity Candidates
              </h2>
              <p className="text-xs text-slate-500">
                Xu hướng mạnh ở Global nhưng chưa bão hòa tại Việt Nam
              </p>
            </div>
            <Link
              href="/compare"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              So sánh →
            </Link>
          </div>

          {topOpportunities.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-sm text-slate-500">
              Chưa có Opportunity Candidate từ backend.
            </div>
          ) : (
            <div className="space-y-3">
              {topOpportunities.map((opp, idx) => (
                <Link
                  key={opp.id}
                  href={`/trends/${encodeURIComponent(opp.trend_id)}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 transition hover:border-emerald-200 hover:bg-emerald-50/30"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-mono text-xs font-bold text-emerald-800">
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {opp.display_name}
                      </p>
                      <p className="mt-0.5 text-xs capitalize text-slate-500">
                        {opp.platform} •{" "}
                        {opp.vn_status === "NOT_OBSERVED"
                          ? "Not observed in VN"
                          : opp.vn_status}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-emerald-100 px-2.5 py-1 font-mono text-xs font-bold text-emerald-800">
                    O: {formatScore(opp.opportunity_score)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
