import { site } from "@/config/site";
import { add, weekday, type Day } from "./dates";

/** The next few days somebody can come in. Whether a chair is free, only a person knows. */
export function openDays(today: Day): Day[] {
  const { closed, holidays, notice, choices } = site.booking;
  const days: Day[] = [];
  for (let i = notice; days.length < choices && i < 60; i++) {
    const day = add(today, i);
    if (!closed.includes(weekday(day)) && !holidays.includes(day.slice(5))) days.push(day);
  }
  return days;
}
