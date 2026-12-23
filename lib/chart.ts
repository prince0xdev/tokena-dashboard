import { DATES, type Lang } from "@/lib/i18n/lang";
import type { Point } from "@/lib/types";

const DAY = 86_400_000;

/** Places a list of points in a box of 100 by 100. */
export function scale(points: Point[]) {
  const prices = points.map(([, price]) => price);
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  const margin = (high - low) * 0.08 || high * 0.01 || 1;
  const [start, end] = [points[0][0], points[points.length - 1][0]];
  const x = (time: number) => ((time - start) / (end - start)) * 100;
  const y = (price: number) => 100 - ((price - low + margin) / (high - low + margin * 2)) * 100;
  const line = points
    .map(([time, price], i) => `${i ? "L" : "M"}${x(time).toFixed(2)} ${y(price).toFixed(2)}`)
    .join("");
  const [first, last] = [prices[0], prices[prices.length - 1]];
  return { low, high, start, end, x, y, line, first, last };
}
export type Scale = ReturnType<typeof scale>;

/** Writes the dates of a chart: hours for a day, the year for a year. */
export function dateWriter(start: number, end: number, lang: Lang) {
  const days = (end - start) / DAY;
  const time = { hour: "2-digit", minute: "2-digit" } as const;
  return (date: number, full = false) => {
    const options: Intl.DateTimeFormatOptions =
      days <= 1.5
        ? { ...time, ...(full && { weekday: "short" }) }
        : {
            day: "numeric",
            month: "short",
            ...(days > 200 && { year: "2-digit" }),
            ...(full && days < 40 && time),
          };
    return new Intl.DateTimeFormat(DATES[lang], options).format(date);
  };
}

/** The point closest to a moment. */
export const nearest = (points: Point[], time: number) =>
  points.reduce((best, [t], i) => (Math.abs(t - time) < Math.abs(points[best][0] - time) ? i : best), 0);
