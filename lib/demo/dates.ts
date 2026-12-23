const DAY = 86_400_000;
const now = Date.now();

/** The date a number of days ago. Negative numbers are in the future. */
export const daysAgo = (days: number) => new Date(now - days * DAY).toISOString();
export const isWithin = (date: string, days: number) => Date.parse(date) > Date.now() - days * DAY;

export const shortDate = (date: string | number) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" }).format(new Date(date));
export const longDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(new Date(date));
export const fullDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(date));

/** "5 minutes ago", "yesterday", "3 days ago". */
export function timeAgo(date: string) {
  const write = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const minutes = Math.round((Date.parse(date) - Date.now()) / 60_000);
  if (Math.abs(minutes) < 60) return minutes === 0 ? "just now" : write.format(minutes, "minute");
  if (Math.abs(minutes) < 1440) return write.format(Math.round(minutes / 60), "hour");
  return write.format(Math.round(minutes / 1440), "day");
}
