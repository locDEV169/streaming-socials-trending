import type { ApiMeta, ApiResponse } from "@/types/api";

const API_BASE_URL =
  process.env.STI_API_BASE_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000";

export class ApiClientError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

export function createEmptyMeta(overrides?: Partial<ApiMeta>): ApiMeta {
  return {
    total: 0,
    limit: 20,
    offset: 0,
    freshness_utc: null,
    observation_window: null,
    source_id: null,
    market_scope: null,
    market_confidence: null,
    is_truncated: false,
    status: "empty",
    ...overrides,
  };
}

/**
 * Server-only fetch wrapper for the FastAPI STI backend.
 * Never call from Client Components.
 */
export async function fetchStiApi<T>(
  path: string,
  params?: Record<string, string | number | boolean | undefined | null>,
  fallbackData?: T
): Promise<ApiResponse<T>> {
  const url = new URL(`${API_BASE_URL}${path}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }

  try {
    const response = await fetch(url.toString(), {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new ApiClientError(
        `STI API error (${response.status}): ${response.statusText}`,
        response.status
      );
    }

    return (await response.json()) as ApiResponse<T>;
  } catch (error) {
    if (fallbackData !== undefined) {
      return {
        data: fallbackData,
        meta: createEmptyMeta({ status: "partial" }),
      };
    }
    throw error;
  }
}
