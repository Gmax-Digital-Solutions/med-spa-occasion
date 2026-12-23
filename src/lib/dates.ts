import { site } from "@/config/site";

/**
 * Days are kept as text, like "2027-03-27", and counted at midday UTC. That way a clock
 * change or a visitor in another time zone can never move a wedding by a day.
 */
export type Day = string;

const at = (day: Day) => new Date(`${day}T12:00:00Z`);
const text = (date: Date): Day => date.toISOString().slice(0, 10);

export const isDay = (v: unknown): v is Day =>
  typeof v === "string" &&
  /^2\d{3}-\d{2}-\d{2}$/.test(v) &&
  !Number.isNaN(+at(v)) &&
  text(at(v)) === v;

export const add = (day: Day, days: number): Day => text(new Date(+at(day) + days * 864e5));
/** Days from one day to another. Negative when the second comes first. */
export const daysBetween = (from: Day, to: Day) => Math.round((+at(to) - +at(from)) / 864e5);
/** 0 is Sunday. */
export const weekday = (day: Day) => at(day).getUTCDay();

export const say = (
  day: Day,
  options: Intl.DateTimeFormatOptions = { month: "long", day: "numeric" },
) => at(day).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
/** The space before the number never breaks, so "December 29" stays on one line. */
export const sayFull = (day: Day) =>
  say(day, { weekday: "long", month: "long", day: "numeric" }).replace(/ (\d+)$/, "\u00a0$1");

/** Today's date where the clinic is, not where the visitor or the server is. */
export const todayIn = (now = new Date()): Day =>
  new Intl.DateTimeFormat("en-CA", { timeZone: site.booking.timeZone }).format(now);

/** The first of the month that is `months` after the one this day is in. */
export function monthFrom(day: Day, months: number): Day {
  const date = at(day);
  return text(new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1, 12)));
}
/** Every day in the same month. */
export function monthDays(day: Day): Day[] {
  const first = monthFrom(day, 0);
  return Array.from({ length: daysBetween(first, monthFrom(day, 1)) }, (_, i) => add(first, i));
}

const count = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;
export function away(days: number) {
  const weeks = Math.floor(days / 7);
  const rest = days % 7;
  if (!weeks) return `${count(days, "day")} from now`;
  return `${count(weeks, "week")}${rest ? ` and ${count(rest, "day")}` : ""} from now`;
}
