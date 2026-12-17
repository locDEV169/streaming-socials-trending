import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FreshnessBanner } from "@/components/sti/FreshnessBanner";
import { LifecycleBadge } from "@/components/sti/LifecycleBadge";
import { MarketBadge } from "@/components/sti/MarketBadge";
import { ScoreBreakdownPopover } from "@/components/sti/ScoreBreakdownPopover";
import {
  getTrendDetail,
  getTrendEvidence,
  getTrendHistory,
} from "@/lib/api/sti";
import { formatCount, formatHcmDateTime, formatScore } from "@/lib/formatters";

export default async function TrendDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [detailRes, historyRes, evidenceRes] = await Promise.all([
    getTrendDetail(id),
    getTrendHistory(id),
    getTrendEvidence(id),
  ]);

  const trend = detailRes.data;

  if (!trend) {
    return (
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Quay lại Overview
        </Link>
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          Không tìm thấy thông tin chi tiết cho trend ID: <code>{id}</code>.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Quay lại
        </Link>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {trend.display_name}
          </h1>
          <LifecycleBadge stage={trend.lifecycle_stage} />
          <MarketBadge
            scope={trend.market_scope}
            confidence={trend.market_confidence}
          />
        </div>
        <p className="mt-1 text-sm capitalize text-slate-600">
          {trend.platform} {trend.category ? `• ${trend.category}` : ""}
        </p>
      </div>

      <FreshnessBanner meta={detailRes.meta} />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Popularity (P)</p>
          <div className="mt-1">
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
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Growth (G)</p>
          <div className="mt-1">
            <ScoreBreakdownPopover
              title="Growth Breakdown (G)"
              score={trend.growth_score}
              items={[
                { label: "Velocity", value: trend.growth_breakdown?.velocity },
                { label: "Acceleration", value: trend.growth_breakdown?.acceleration },
                { label: "Consistency", value: trend.growth_breakdown?.consistency },
              ]}
            />
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Observations</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900">
            {formatCount(trend.observation_count)}
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Content Count</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900">
            {formatCount(trend.content_count)}
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Creators</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900">
            {formatCount(trend.creator_count)}
          </p>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
        <h2 className="mb-3 text-base font-semibold text-slate-900">
          History ({historyRes.data.length} snapshots)
        </h2>
        {historyRes.data.length === 0 ? (
          <p className="text-sm text-slate-500">Insufficient data for history chart.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-3 py-2">Window End (ICT)</th>
                  <th className="px-3 py-2 text-right">Popularity (P)</th>
                  <th className="px-3 py-2 text-right">Growth (G)</th>
                  <th className="px-3 py-2 text-right">Observations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {historyRes.data.map((pt) => (
                  <tr key={pt.window_end}>
                    <td className="px-3 py-2">{formatHcmDateTime(pt.window_end)}</td>
                    <td className="px-3 py-2 text-right font-mono">{formatScore(pt.popularity_score)}</td>
                    <td className="px-3 py-2 text-right font-mono">{formatScore(pt.growth_score)}</td>
                    <td className="px-3 py-2 text-right font-mono">{formatCount(pt.observation_count)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
        <h2 className="mb-3 text-base font-semibold text-slate-900">
          Evidence Posts / Reels / Videos ({evidenceRes.data.length})
        </h2>
        {evidenceRes.data.length === 0 ? (
          <p className="text-sm text-slate-500">Chưa có bài viết bằng chứng công khai.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {evidenceRes.data.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 p-3 text-sm"
              >
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium text-slate-700">
                      {post.creator_handle ?? "Unknown creator"}
                    </span>
                    <span className="capitalize">{post.platform}</span>
                  </div>
                  <p className="line-clamp-3 text-slate-800">
                    {post.caption ?? "—"}
                  </p>
                  {post.audio_title && (
                    <p className="mt-2 truncate text-xs text-slate-500">
                      Audio: {post.audio_title}
                    </p>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 font-mono text-xs text-slate-600">
                  <span>Views: {formatCount(post.views_count)}</span>
                  <span>Likes: {formatCount(post.likes_count)}</span>
                  <span>Comments: {formatCount(post.comments_count)}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
