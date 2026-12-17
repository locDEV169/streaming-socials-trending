import { FreshnessBanner } from "@/components/sti/FreshnessBanner";
import { TrendsTable } from "@/components/sti/TrendsTable";
import { UrlFilterBar, type FilterField } from "@/components/sti/UrlFilterBar";
import { getTrends } from "@/lib/api/sti";

const FILTER_FIELDS: FilterField[] = [
  {
    key: "platform",
    label: "Platform",
    options: [
      { label: "Instagram", value: "instagram" },
      { label: "TikTok", value: "tiktok" },
    ],
  },
  {
    key: "stage",
    label: "Lifecycle Stage",
    options: [
      { label: "EMERGING", value: "EMERGING" },
      { label: "GROWING", value: "GROWING" },
      { label: "PEAK", value: "PEAK" },
      { label: "DECLINING", value: "DECLINING" },
      { label: "EVERGREEN", value: "EVERGREEN" },
    ],
  },
  {
    key: "sort",
    label: "Sort By",
    options: [
      { label: "Popularity Score (P)", value: "popularity_score" },
      { label: "Growth Score (G)", value: "growth_score" },
      { label: "Source Rank", value: "source_rank" },
    ],
  },
];

export default async function GlobalTrendsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const platform = typeof sp.platform === "string" ? sp.platform : undefined;
  const stage = typeof sp.stage === "string" ? sp.stage : undefined;
  const sort = typeof sp.sort === "string" ? sp.sort : "popularity_score";

  const res = await getTrends({
    market: "GLOBAL",
    platform,
    stage,
    sort,
    limit: 50,
  });

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Global Trends
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Bảng xếp hạng xu hướng toàn cầu (GLOBAL). Không gộp chung với tín hiệu VN.
        </p>
      </header>

      <FreshnessBanner meta={res.meta} />
      <UrlFilterBar fields={FILTER_FIELDS} />
      <TrendsTable trends={res.data} meta={res.meta} />
    </div>
  );
}
