const HCM_TIMEZONE = "Asia/Ho_Chi_Minh";

/**
 * Formats an ISO UTC timestamp into Asia/Ho_Chi_Minh local time.
 */
export function formatHcmDateTime(utcIso: string | null | undefined): string {
  if (!utcIso) return "—";
  const date = new Date(utcIso);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("vi-VN", {
    timeZone: HCM_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

/**
 * Formats a normalized score (0-100 or 0-1) safely.
 */
export function formatScore(
  value: number | string | null | undefined,
  decimals = 1
): string {
  if (value === null || value === undefined || value === "") {
    return "—";
  }
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) {
    return "—";
  }
  return num.toFixed(decimals);
}

/**
 * Formats integer counts with locale separators, returning "—" when missing.
 */
export function formatCount(
  value: number | string | null | undefined
): string {
  if (value === null || value === undefined || value === "") {
    return "—";
  }
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) {
    return "—";
  }
  return new Intl.NumberFormat("en-US").format(num);
}

/**
 * Formats observation window start/end into a compact readable range.
 */
export function formatObservationWindow(
  window: { start_utc: string | null; end_utc: string | null } | null | undefined
): string {
  if (!window || (!window.start_utc && !window.end_utc)) {
    return "—";
  }
  const start = formatHcmDateTime(window.start_utc);
  const end = formatHcmDateTime(window.end_utc);
  return `${start} → ${end}`;
}
