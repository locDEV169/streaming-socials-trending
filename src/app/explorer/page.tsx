import { FreshnessBanner } from "@/components/sti/FreshnessBanner";
import { TrendsTable } from "@/components/sti/TrendsTable";
import { UrlFilterBar, type FilterField } from "@/components/sti/UrlFilterBar";
import { getTrends } from "@/lib/api/sti";

const EXPLORER_FIELDS: FilterField[] = [
  {
    key: "market",
    label: "Market",
    options: [
      { label: "GLOBAL", value: "GLOBAL" },
      { label: "VN", value: "VN" },
      { label: "VN_DISCOVERY", value: "VN_DISCOVERY" },
    ],
  },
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
    label: "Lifecycle",
    options: [
      { label: "EMERGING", value: "EMERGING" },
      { label: "GROWING", value: "GROWING" },
      { label: "PEAK", value: "PEAK" },
      { label: "DECLINING", value: "DECLINING" },
      { label: "EVERGREEN", value: "EVERGREEN" },
    ],
  },
];

export default async function ExplorerPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const market = typeof sp.market === "string" ? sp.market : undefined;
  const platform = typeof sp.platform === "string" ? sp.platform : undefined;
  const stage = typeof sp.stage === "string" ? sp.stage : undefined;

  const res = await getTrends({
    q,
    market,
    platform,
    stage,
    limit: 50,
  });

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Trend Explorer
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Tìm kiếm sâu theo topic, hashtag, sound, creator và độ tin cậy thị trường.
        </p>
      </header>

      <FreshnessBanner meta={res.meta} />
      <UrlFilterBar fields={EXPLORER_FIELDS} showSearch />
      <TrendsTable trends={res.data} meta={res.meta} />
    </div>
  );
}
