export type MarketScope = "GLOBAL" | "VN" | "VN_DISCOVERY";
export type ApiStatus = "ok" | "empty" | "stale" | "partial";
export type Platform = "instagram" | "tiktok";
export type LifecycleStage =
  | "EMERGING"
  | "GROWING"
  | "PEAK"
  | "DECLINING"
  | "EVERGREEN";

export type ExecutionStatus =
  | "PENDING"
  | "RUNNING"
  | "SUCCEEDED"
  | "FAILED"
  | "CANCELLED";

export interface ObservationWindow {
  start_utc: string | null;
  end_utc: string | null;
}

export interface ApiMeta {
  total: number;
  limit: number;
  offset: number;
  freshness_utc: string | null;
  observation_window: ObservationWindow | null;
  source_id: string | null;
  market_scope: MarketScope | null;
  market_confidence: number | null; // 0.0 - 1.0
  is_truncated: boolean;
  status: ApiStatus;
}

export interface ApiResponse<T> {
  data: T;
  meta: ApiMeta;
}

export interface PopularityBreakdown {
  volume?: number | null;
  engagement?: number | null;
  rank?: number | null;
  creator_coverage?: number | null;
}

export interface GrowthBreakdown {
  velocity?: number | null;
  acceleration?: number | null;
  consistency?: number | null;
}

export interface OpportunityBreakdown {
  g_global?: number | null;
  n_vn?: number | null;
  relevance?: number | null;
  localization?: number | null;
  diversity?: number | null;
}

export interface TrendItem {
  id: string;
  display_name: string;
  platform: Platform;
  source_type?: string | null;
  source_id?: string | null;
  category?: string | null;
  market_scope: MarketScope;
  market_confidence: number | null;
  lifecycle_stage: LifecycleStage;
  popularity_score: number | null;
  growth_score: number | null;
  source_rank?: number | null;
  observation_count?: number | null;
  content_count?: number | null;
  creator_count?: number | null;
  freshness_utc?: string | null;
  popularity_breakdown?: PopularityBreakdown | null;
  growth_breakdown?: GrowthBreakdown | null;
}

export interface TrendHistoryPoint {
  window_end: string;
  popularity_score: number | null;
  growth_score: number | null;
  observation_count: number | null;
}

export interface EvidencePost {
  id: string;
  platform: Platform;
  caption?: string | null;
  hashtags?: string[];
  audio_title?: string | null;
  creator_handle?: string | null;
  published_at?: string | null;
  likes_count?: number | null;
  comments_count?: number | null;
  views_count?: number | null;
  url?: string | null;
}

export interface TrendAiExplanation {
  summary: string;
  model: string;
  prompt_version: string;
  generated_at: string;
  evidence_ids: string[];
}

export interface OpportunityCandidate {
  id: string;
  trend_id: string;
  display_name: string;
  platform: Platform;
  category?: string | null;
  opportunity_score: number | null;
  vn_status: "NOT_OBSERVED" | "NO_DATA" | "OBSERVED";
  opportunity_breakdown?: OpportunityBreakdown | null;
}

export interface CrossPlatformRelationship {
  id: string;
  display_name: string;
  instagram_trend_id?: string | null;
  tiktok_trend_id?: string | null;
  matching_method: string;
  confidence: number;
  leading_platform?: Platform | null;
}

export interface AiInsightItem {
  id: string;
  trend_id?: string | null;
  title: string;
  platform: Platform | "all";
  hook?: string | null;
  format?: string | null;
  idea?: string | null;
  model?: string | null;
  prompt_version?: string | null;
  generated_at?: string | null;
  evidence_ids?: string[];
}

export interface CollectionRun {
  run_id: string;
  pipeline_name: string;
  source_id: string;
  market_scope: MarketScope;
  execution_status: ExecutionStatus;
  result_state?: string | null;
  is_truncated: boolean;
  started_at: string | null;
  finished_at: string | null;
  records_collected: number | null;
}

export interface SystemHealth {
  status: "healthy" | "degraded" | "down";
  pipelines_healthy: number;
  pipelines_total: number;
  last_run_utc: string | null;
}
