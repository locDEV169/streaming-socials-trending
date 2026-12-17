import { AlertTriangle, Clock, Database } from "lucide-react";
import type { ApiMeta } from "@/types/api";
import { formatHcmDateTime, formatObservationWindow } from "@/lib/formatters";

interface FreshnessBannerProps {
  meta: ApiMeta;
}

export function FreshnessBanner({ meta }: FreshnessBannerProps) {
  const isStale = meta.status === "stale";
  const isPartialOrTruncated = meta.status === "partial" || meta.is_truncated;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 shadow-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span
            className="inline-flex items-center gap-1.5"
            title={meta.freshness_utc ? `UTC: ${meta.freshness_utc}` : "No timestamp"}
          >
            <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>
              Last updated:{" "}
              <strong className="font-medium text-slate-900">
                {formatHcmDateTime(meta.freshness_utc)}
              </strong>{" "}
              (ICT)
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>
              Source:{" "}
              <strong className="font-medium text-slate-900">
                {meta.source_id ?? "—"}
              </strong>
            </span>
          </span>

          <span>
            Window:{" "}
            <strong className="font-medium text-slate-900">
              {formatObservationWindow(meta.observation_window)}
            </strong>
          </span>
        </div>

        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700 uppercase">
          {meta.status}
        </span>
      </div>

      {isStale && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
          <span>Dữ liệu có thể đã cũ so với lịch chạy.</span>
        </div>
      )}

      {isPartialOrTruncated && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm text-orange-900"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
          <span>
            Dữ liệu bị giới hạn/cắt ngắn trong lần thu thập này (partial/truncated).
          </span>
        </div>
      )}
    </div>
  );
}
