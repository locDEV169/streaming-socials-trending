import type { LifecycleStage } from "@/types/api";

const STAGE_STYLES: Record<LifecycleStage, string> = {
  EMERGING: "bg-cyan-50 text-cyan-800 border-cyan-200",
  GROWING: "bg-emerald-50 text-emerald-800 border-emerald-200",
  PEAK: "bg-amber-50 text-amber-800 border-amber-200",
  DECLINING: "bg-rose-50 text-rose-800 border-rose-200",
  EVERGREEN: "bg-slate-100 text-slate-700 border-slate-200",
};

export function LifecycleBadge({ stage }: { stage: LifecycleStage }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${STAGE_STYLES[stage]}`}
    >
      {stage}
    </span>
  );
}
