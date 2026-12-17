import { FreshnessBanner } from "@/components/sti/FreshnessBanner";
import { TrendsTable } from "@/components/sti/TrendsTable";
import { getTrends } from "@/lib/api/sti";

export default async function InstagramAnalyticsPage() {
  const res = await getTrends({ platform: "instagram", sort: "popularity_score", limit: 50 });

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Instagram Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Phân tích xu hướng trên Instagram dựa trên điểm chuẩn hóa (Popularity &amp; Growth).
        </p>
      </header>

      <FreshnessBanner meta={res.meta} />
      <TrendsTable trends={res.data} meta={res.meta} />
    </div>
  );
}
