"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { LifecycleStage, TrendItem } from "@/types/api";

const STAGES: { key: LifecycleStage; label: string; color: string }[] = [
  { key: "EMERGING", label: "Emerging", color: "#06b6d4" },
  { key: "GROWING", label: "Growing", color: "#10b981" },
  { key: "PEAK", label: "Peak", color: "#f59e0b" },
  { key: "DECLINING", label: "Declining", color: "#f43f5e" },
  { key: "EVERGREEN", label: "Evergreen", color: "#6366f1" },
];

export function PlatformDistributionCard({ trends }: { trends: TrendItem[] }) {
  const igTrends = trends.filter((t) => t.platform === "instagram");
  const ttTrends = trends.filter((t) => t.platform === "tiktok");

  const avgScore = (
    list: TrendItem[],
    field: "popularity_score" | "growth_score"
  ) => {
    const vals = list
      .map((t) => Number(t[field]))
      .filter((n) => Number.isFinite(n));
    if (vals.length === 0) return 0;
    return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
  };

  const platformData = [
    {
      platform: `Instagram (${igTrends.length})`,
      Popularity: avgScore(igTrends, "popularity_score"),
      Growth: avgScore(igTrends, "growth_score"),
    },
    {
      platform: `TikTok (${ttTrends.length})`,
      Popularity: avgScore(ttTrends, "popularity_score"),
      Growth: avgScore(ttTrends, "growth_score"),
    },
  ];

  const lifecycleData = STAGES.map((s) => ({
    name: s.label,
    value: trends.filter((t) => t.lifecycle_stage === s.key).length,
    color: s.color,
  })).filter((d) => d.value > 0);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Instagram vs TikTok Normalized Momentum */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Instagram vs TikTok Momentum
          </h2>
          <p className="text-xs text-slate-500">
            Điểm chuẩn hóa trung bình (Popularity &amp; Growth) — không so sánh raw views
          </p>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={platformData} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="platform" tick={{ fontSize: 12, fill: "#475569" }} />
              <YAxis tick={{ fontSize: 12, fill: "#475569" }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  borderColor: "#e2e8f0",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar dataKey="Popularity" fill="#ec4899" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Growth" fill="#06b6d4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Lifecycle Stage Distribution */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Lifecycle Stage Distribution
          </h2>
          <p className="text-xs text-slate-500">
            Phân bổ vòng đời các xu hướng đang theo dõi
          </p>
        </div>

        {lifecycleData.length === 0 ? (
          <div className="flex h-60 items-center justify-center text-sm text-slate-500">
            Chưa có dữ liệu phân bổ vòng đời.
          </div>
        ) : (
          <div className="flex h-60 flex-col items-center justify-center sm:flex-row">
            <div className="h-52 w-full sm:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={lifecycleData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={76}
                    paddingAngle={3}
                  >
                    {lifecycleData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      borderColor: "#e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:w-1/2 sm:grid-cols-1">
              {lifecycleData.map((entry) => (
                <div key={entry.name} className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-slate-700">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: entry.color }}
                    />
                    {entry.name}
                  </span>
                  <span className="font-mono font-semibold text-slate-900">
                    {entry.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
