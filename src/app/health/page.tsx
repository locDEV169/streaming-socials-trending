import { FreshnessBanner } from "@/components/sti/FreshnessBanner";
import { HealthAutoRefresh } from "@/components/sti/HealthAutoRefresh";
import { MarketBadge } from "@/components/sti/MarketBadge";
import { getCollectionRuns, getSystemHealth } from "@/lib/api/sti";
import { formatCount, formatHcmDateTime } from "@/lib/formatters";

export default async function HealthPage() {
  const [healthRes, runsRes] = await Promise.all([
    getSystemHealth(),
    getCollectionRuns(),
  ]);

  const runs = runsRes?.data ?? [];
  const healthStatus = healthRes?.data?.status ?? "degraded";
  const hasRunningJob = runs.some((r) => r.execution_status === "RUNNING");

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Data Health &amp; Collection Runs
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Giám sát trạng thái 4 logical pipelines và lịch sử thu thập dữ liệu.
          </p>
        </div>
        <HealthAutoRefresh enabled={hasRunningJob} />
      </header>

      <FreshnessBanner meta={runsRes.meta} />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          "Instagram Global",
          "Instagram VN_DISCOVERY",
          "TikTok Global",
          "TikTok VN",
        ].map((pipeline) => (
          <div
            key={pipeline}
            className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs"
          >
            <p className="text-xs font-medium text-slate-500">Pipeline</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{pipeline}</p>
            <p className="mt-2 text-xs text-slate-600">
              System: <span className="font-medium uppercase">{healthStatus}</span>
            </p>
          </div>
        ))}
      </section>

      <section className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-xs">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Run ID</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Market</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Truncated</th>
              <th className="px-4 py-3 text-right">Records</th>
              <th className="px-4 py-3">Started (ICT)</th>
              <th className="px-4 py-3">Finished (ICT)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {runs.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-slate-500">
                  Chưa có lịch sử collection runs.
                </td>
              </tr>
            ) : (
              runs.map((run) => (
                <tr key={run.run_id} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-mono text-xs text-slate-900">
                    {run.run_id}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-slate-700">
                    {run.source_id}
                  </td>
                  <td className="px-4 py-2.5">
                    <MarketBadge scope={run.market_scope} />
                  </td>
                  <td className="px-4 py-2.5 text-xs font-semibold">
                    {run.execution_status}
                  </td>
                  <td className="px-4 py-2.5 text-xs">
                    {run.is_truncated ? "Yes" : "No"}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-xs">
                    {formatCount(run.records_collected)}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-slate-600">
                    {formatHcmDateTime(run.started_at)}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-slate-600">
                    {formatHcmDateTime(run.finished_at)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
