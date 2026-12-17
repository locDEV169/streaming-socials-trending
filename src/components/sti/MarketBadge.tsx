import type { MarketScope } from "@/types/api";

interface MarketBadgeProps {
  scope: MarketScope | null | undefined;
  confidence?: number | null;
}

const SCOPE_STYLES: Record<MarketScope, { label: string; className: string; title?: string }> = {
  GLOBAL: {
    label: "Global Board",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  VN: {
    label: "VN Official/Regional",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  VN_DISCOVERY: {
    label: "VN Seed Discovery",
    className: "bg-purple-50 text-purple-700 border-purple-200",
    title: "Tín hiệu tìm kiếm theo seed, không phải BXH quốc gia.",
  },
};

function getConfidenceBadge(confidence: number | null | undefined) {
  if (confidence === null || confidence === undefined) return null;
  if (confidence < 0.4) {
    return { label: `Low (${confidence.toFixed(2)})`, className: "bg-red-50 text-red-700 border-red-200" };
  }
  if (confidence < 0.75) {
    return { label: `Medium (${confidence.toFixed(2)})`, className: "bg-amber-50 text-amber-700 border-amber-200" };
  }
  return { label: `High (${confidence.toFixed(2)})`, className: "bg-emerald-50 text-emerald-700 border-emerald-200" };
}

export function MarketBadge({ scope, confidence }: MarketBadgeProps) {
  const scopeInfo = scope ? SCOPE_STYLES[scope] : null;
  const confInfo = getConfidenceBadge(confidence);

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      {scopeInfo && (
        <span
          title={scopeInfo.title}
          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${scopeInfo.className}`}
        >
          {scopeInfo.label}
        </span>
      )}
      {confInfo && (
        <span
          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${confInfo.className}`}
        >
          {confInfo.label}
        </span>
      )}
    </div>
  );
}
