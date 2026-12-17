import Link from "next/link";
import type { ApiMeta, TrendItem } from "@/types/api";
import { formatCount, formatHcmDateTime } from "@/lib/formatters";
import { MarketBadge } from "./MarketBadge";
import { LifecycleBadge } from "./LifecycleBadge";
import { ScoreBreakdownPopover } from "./ScoreBreakdownPopover";

interface TrendsTableProps {
  trends: TrendItem[];
  meta: ApiMeta;
}

export function TrendsTable({ trends, meta }: TrendsTableProps) {
  const isDegraded =
    meta.status === "partial" || meta.status === "stale" || meta.is_truncated;

  if (trends.length === 0) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        {isDegraded
          ? "Dữ liệu chưa đầy đủ hoặc đang bị gián đoạn từ nguồn thu thập. Vui lòng kiểm tra trạng thái pipeline tại Data Health."
          : "Không có dữ liệu phù hợp với bộ lọc hiện tại."}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-xs">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
          <tr>
            <th scope="col" className="px-4 py-3">Trend</th>
            <th scope="col" className="px-4 py-3">Platform</th>
            <th scope="col" className="px-4 py-3">Market & Confidence</th>
            <th scope="col" className="px-4 py-3">Lifecycle</th>
            <th scope="col" className="px-4 py-3 text-right">Popularity (P)</th>
            <th scope="col" className="px-4 py-3 text-right">Growth (G)</th>
            <th scope="col" className="px-4 py-3 text-right">Obs / Creators</th>
            <th scope="col" className="px-4 py-3">Freshness</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {trends.map((trend) => (
            <tr key={trend.id} className="hover:bg-slate-50/70">
              <td className="px-4 py-3 font-medium text-slate-900">
                <Link
                  href={`/trends/${encodeURIComponent(trend.id)}`}
                  className="hover:text-blue-600 hover:underline"
                >
                  {trend.display_name}
                </Link>
                {trend.category && (
                  <div className="text-xs font-normal text-slate-500">
                    {trend.category}
                  </div>
                )}
              </td>
              <td className="px-4 py-3 capitalize text-slate-700">
                {trend.platform}
              </td>
              <td className="px-4 py-3">
                <MarketBadge
                  scope={trend.market_scope}
                  confidence={trend.market_confidence}
                />
              </td>
              <td className="px-4 py-3">
                <LifecycleBadge stage={trend.lifecycle_stage} />
              </td>
              <td className="px-4 py-3 text-right">
                <ScoreBreakdownPopover
                  title="Popularity Breakdown (P)"
                  score={trend.popularity_score}
                  items={[
                    { label: "Volume (V)", value: trend.popularity_breakdown?.volume },
                    { label: "Engagement (E)", value: trend.popularity_breakdown?.engagement },
                    { label: "Rank (R)", value: trend.popularity_breakdown?.rank },
                    { label: "Creator coverage (C)", value: trend.popularity_breakdown?.creator_coverage },
                  ]}
                />
              </td>
              <td className="px-4 py-3 text-right">
                <ScoreBreakdownPopover
                  title="Growth Breakdown (G)"
                  score={trend.growth_score}
                  items={[
                    { label: "Velocity", value: trend.growth_breakdown?.velocity },
                    { label: "Acceleration", value: trend.growth_breakdown?.acceleration },
                    { label: "Consistency", value: trend.growth_breakdown?.consistency },
                  ]}
                />
              </td>
              <td className="px-4 py-3 text-right font-mono text-xs text-slate-700">
                {formatCount(trend.observation_count)} /{" "}
                {formatCount(trend.creator_count)}
              </td>
              <td className="px-4 py-3 text-xs text-slate-600">
                {formatHcmDateTime(trend.freshness_utc ?? meta.freshness_utc)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
