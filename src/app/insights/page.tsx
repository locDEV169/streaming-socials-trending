import { FreshnessBanner } from "@/components/sti/FreshnessBanner";
import { getInsights } from "@/lib/api/sti";
import { formatHcmDateTime } from "@/lib/formatters";

export default async function InsightsPage() {
  const res = await getInsights();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          AI Insights &amp; Content Ideas
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Gợi ý hooks, format và ý tưởng nội dung từ AI Strategist.
        </p>
      </header>

      <FreshnessBanner meta={res.meta} />

      {res.data.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-900">
            Chưa có AI Insights khả dụng
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Tính năng AI Analyst có thể đang tắt (<code>AI_ANALYST_ENABLED=false</code>) để tối ưu chi phí POC hoặc chưa có dữ liệu đầu vào.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {res.data.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h2>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-xs capitalize text-slate-700">
                  {item.platform}
                </span>
              </div>
              {item.hook && (
                <p className="mt-2 text-sm text-slate-700">
                  <strong>Hook:</strong> {item.hook}
                </p>
              )}
              {item.format && (
                <p className="mt-1 text-sm text-slate-700">
                  <strong>Format:</strong> {item.format}
                </p>
              )}
              {item.idea && (
                <p className="mt-1 text-sm text-slate-700">
                  <strong>Idea:</strong> {item.idea}
                </p>
              )}
              <div className="mt-3 border-t border-slate-100 pt-2 text-xs text-slate-500">
                <span>Model: {item.model ?? "—"}</span>
                {" • "}
                <span>Prompt: {item.prompt_version ?? "—"}</span>
                {" • "}
                <span>{formatHcmDateTime(item.generated_at)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
