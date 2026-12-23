/** The rules for the booking form. The page and the server both use them. */
export const isName = (v: string) => v.trim().length > 0;
export const isPhone = (v: string) =>
  /^[\d\s().+-]+$/.test(v.trim()) && /^1?\d{10}$/.test(v.replace(/\D/g, ""));

/** ["a", "b", "c"] becomes "a, b and c". */
export const listOf = (items: string[]) => items.join(", ").replace(/, ([^,]*)$/, " and $1");

export const needs = {
  day: "a day",
  time: "a time",
  name: "your first name",
  phone: "a ten-digit number",
};
export const stillNeed = (items: string[]) => `We still need ${listOf(items)}.`;
