import Link from "next/link";
import { FreshnessBanner } from "@/components/sti/FreshnessBanner";
import { getOpportunities, getRelationships } from "@/lib/api/sti";
import { formatScore } from "@/lib/formatters";

export default async function ComparePage() {
  const [oppRes, relRes] = await Promise.all([
    getOpportunities(),
    getRelationships(),
  ]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Market Comparison &amp; Opportunities
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Cơ hội Global → VN (Opportunity Candidates) và giao thoa giữa Instagram &amp; TikTok.
        </p>
      </header>

      <FreshnessBanner meta={oppRes.meta} />

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
        <h2 className="mb-3 text-base font-semibold text-slate-900">
          Opportunity Candidates (Global → VN)
        </h2>
        {oppRes.data.length === 0 ? (
          <p className="text-sm text-slate-500">Chưa có Opportunity Candidate.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">Trend</th>
                  <th className="px-4 py-2.5">Platform</th>
                  <th className="px-4 py-2.5">VN Status</th>
                  <th className="px-4 py-2.5 text-right">Opportunity (O)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {oppRes.data.map((opp) => (
                  <tr key={opp.id} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 font-medium">
                      <Link
                        href={`/trends/${encodeURIComponent(opp.trend_id)}`}
                        className="text-slate-900 hover:text-blue-600 hover:underline"
                      >
                        {opp.display_name}
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 capitalize text-slate-700">
                      {opp.platform}
                    </td>
                    <td className="px-4 py-2.5 text-xs">
                      {opp.vn_status === "NOT_OBSERVED" ? (
                        <span className="rounded bg-blue-50 px-2 py-0.5 font-medium text-blue-700">
                          Not observed in VN
                        </span>
                      ) : opp.vn_status === "NO_DATA" ? (
                        <span className="rounded bg-amber-50 px-2 py-0.5 font-medium text-amber-700">
                          No data (pipeline VN)
                        </span>
                      ) : (
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                          Observed
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-semibold text-emerald-700">
                      {formatScore(opp.opportunity_score)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs">
        <h2 className="mb-3 text-base font-semibold text-slate-900">
          Cross-Platform Overlap (Instagram ↔ TikTok)
        </h2>
        {relRes.data.length === 0 ? (
          <p className="text-sm text-slate-500">Chưa có dữ liệu cross-platform.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">Trend</th>
                  <th className="px-4 py-2.5">Matching Method</th>
                  <th className="px-4 py-2.5">Leading Platform</th>
                  <th className="px-4 py-2.5 text-right">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {relRes.data.map((rel) => (
                  <tr key={rel.id} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 font-medium text-slate-900">
                      {rel.display_name}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-600">
                      {rel.matching_method}
                    </td>
                    <td className="px-4 py-2.5 capitalize text-slate-700">
                      {rel.leading_platform ?? "—"}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono">
                      {formatScore(rel.confidence, 2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
