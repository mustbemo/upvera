export const MIN_MONITOR_INTERVAL_MINUTES = 5;
export const MAX_MONITOR_INTERVAL_MINUTES = 24 * 60;

export function parseMonitorInterval(value: unknown) {
  const interval =
    typeof value === "number"
      ? value
      : typeof value === "string" && value.trim()
        ? Number(value)
        : Number.NaN;

  return Number.isInteger(interval) &&
    interval >= MIN_MONITOR_INTERVAL_MINUTES &&
    interval <= MAX_MONITOR_INTERVAL_MINUTES
    ? interval
    : null;
}
