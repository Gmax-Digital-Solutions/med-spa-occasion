import type { Dish } from "@/content/menu";

/** 280 with "a visit" becomes "$280 a visit", and 0 becomes "Free". */
export const priceText = ({ price, unit }: Pick<Dish, "price" | "unit">) =>
  price ? `$${price.toLocaleString("en-US")}${unit ? ` ${unit}` : ""}` : "Free";
