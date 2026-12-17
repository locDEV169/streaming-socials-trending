import { fetchStiApi } from "./client";
import type {
  AiInsightItem,
  ApiResponse,
  CollectionRun,
  CrossPlatformRelationship,
  EvidencePost,
  OpportunityCandidate,
  SystemHealth,
  TrendHistoryPoint,
  TrendItem,
} from "@/types/api";

export interface TrendsQuery {
  market?: string;
  platform?: string;
  stage?: string;
  period?: string;
  sort?: string;
  category?: string;
  source_type?: string;
  q?: string;
  min_confidence?: string;
  limit?: number;
  offset?: number;
}

export async function getTrends(
  query: TrendsQuery = {}
): Promise<ApiResponse<TrendItem[]>> {
  return fetchStiApi<TrendItem[]>("/api/v1/trends", { ...query }, []);
}

export async function getTrendDetail(
  trendId: string
): Promise<ApiResponse<TrendItem | null>> {
  return fetchStiApi<TrendItem | null>(
    `/api/v1/trends/${encodeURIComponent(trendId)}`,
    undefined,
    null
  );
}

export async function getTrendHistory(
  trendId: string
): Promise<ApiResponse<TrendHistoryPoint[]>> {
  return fetchStiApi<TrendHistoryPoint[]>(
    `/api/v1/trends/${encodeURIComponent(trendId)}/history`,
    undefined,
    []
  );
}

export async function getTrendEvidence(
  trendId: string
): Promise<ApiResponse<EvidencePost[]>> {
  return fetchStiApi<EvidencePost[]>(
    `/api/v1/trends/${encodeURIComponent(trendId)}/evidence`,
    undefined,
    []
  );
}

export async function getOpportunities(): Promise<
  ApiResponse<OpportunityCandidate[]>
> {
  return fetchStiApi<OpportunityCandidate[]>("/api/v1/opportunities", undefined, []);
}

export async function getRelationships(): Promise<
  ApiResponse<CrossPlatformRelationship[]>
> {
  return fetchStiApi<CrossPlatformRelationship[]>(
    "/api/v1/relationships",
    undefined,
    []
  );
}

export async function getInsights(): Promise<ApiResponse<AiInsightItem[]>> {
  return fetchStiApi<AiInsightItem[]>("/api/v1/insights", undefined, []);
}

export async function getSystemHealth(): Promise<ApiResponse<SystemHealth>> {
  return fetchStiApi<SystemHealth>("/api/v1/health", undefined, {
    status: "degraded",
    pipelines_healthy: 0,
    pipelines_total: 4,
    last_run_utc: null,
  });
}

export async function getCollectionRuns(): Promise<ApiResponse<CollectionRun[]>> {
  return fetchStiApi<CollectionRun[]>("/api/v1/runs", undefined, []);
}
