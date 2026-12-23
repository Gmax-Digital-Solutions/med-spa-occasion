import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { images } from "@/config/images";
import { palettes, type Palette } from "@/config/palettes";
import { bookHref, site } from "@/config/site";
import { courses } from "@/content/menu";
import { occasions } from "@/content/occasions";
import { listOf } from "@/lib/checks";
import {
  add,
  away,
  daysBetween,
  isDay,
  monthDays,
  monthFrom,
  say,
  todayIn,
  weekday,
} from "@/lib/dates";
import { replySchema } from "@/lib/forms";
import { exampleDay, hintFor, planFor, ringed } from "@/lib/plan";
import { priceText } from "@/lib/prices";
import { openDays } from "@/lib/visits";

const light = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: string, b: string) => {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe("colours", () => {
  type Colour = Exclude<keyof Palette, "label"> | "white";
  // The last number is the least contrast allowed: 4.5 for reading text, 3 for large type.
  const pairs: [Colour, Colour, number][] = [
    ["wine", "white", 4.5],
    ["wine", "blush", 4.5],
    ["wine", "petal", 4.5],
    ["wine", "lamp", 4.5],
    ["wine", "lampLight", 4.5],
    ["white", "wine", 4.5],
    ["white", "night", 4.5],
    ["white", "lip", 4.5],
    ["white", "lipDark", 4.5],
    ["lip", "petal", 4.5],
    ["lip", "blush", 3],
    ["lamp", "wine", 4.5],
    ["lamp", "lip", 3],
    ["blush", "night", 4.5],
    ["faded", "petal", 4.5],
    ["faded", "white", 4.5],
  ];
  for (const p of Object.values(palettes))
    it.each(pairs)(`${p.label}: %s on %s is readable`, (a, b, least) => {
      const hex = (k: Colour) => (k === "white" ? "#FFFFFF" : p[k]);
      expect(contrast(hex(a), hex(b))).toBeGreaterThanOrEqual(least);
    });
});

describe("photos", () => {
  it.each(Object.values(images))("$src exists", ({ src }) =>
    expect(existsSync(`public${src}`)).toBe(true),
  );
});

describe("dates", () => {
  it("uses the clock in Florida, not the server’s", () => {
    expect(todayIn(new Date("2026-12-24T03:30:00Z"))).toBe("2026-12-23");
    expect(todayIn(new Date("2026-07-24T04:30:00Z"))).toBe("2026-07-24");
  });
  it.each(["", "2027-02-30", "2027-13-01", "0002-03-04", "27/03/2027", "2027-3-7", null, 7])(
    "knows %s isn’t a day",
    (v) => expect(isDay(v)).toBe(false),
  );
  it("counts across clock changes, leap days and years", () => {
    expect(daysBetween("2027-03-13", "2027-03-15")).toBe(2);
    expect(daysBetween("2027-11-06", "2027-11-08")).toBe(2);
    expect(add("2028-02-28", 1)).toBe("2028-02-29");
    expect(add("2026-12-31", 1)).toBe("2027-01-01");
  });
  it("finds months and their days", () => {
    expect(monthFrom("2026-12-23", 1)).toBe("2027-01-01");
    expect(monthFrom("2027-01-31", -1)).toBe("2026-12-01");
    expect(monthDays("2027-02-14")).toHaveLength(28);
    expect(monthDays("2027-02-14").at(-1)).toBe("2027-02-28");
  });
  it("says them the way people do", () => {
    expect(say("2027-03-27")).toBe("March 27");
    expect(away(1)).toBe("1 day from now");
    expect(away(14)).toBe("2 weeks from now");
    expect(away(94)).toBe("13 weeks and 3 days from now");
  });
});

describe("counting back", () => {
  const today = "2026-12-23";
  const whens = (days: number) => planFor(today, add(today, days)).map((s) => s.when);

  it("gives the whole plan when there’s time", () =>
    expect(planFor(today, "2027-03-27").map((s) => s.when)).toEqual([
      "By January 30",
      "By February 27",
      "From March 13",
      "March 27",
    ]));
  it("drops steps as the day gets closer", () => {
    expect(whens(63)).toHaveLength(4);
    expect(whens(62)[0]).toBe("This week");
    expect(whens(35)[0]).toBe("This week");
    expect(whens(34)[0]).toBe("In the next few days");
    expect(whens(16)).toHaveLength(3);
    expect(whens(15)[0]).toBe("It’s too close");
    expect(whens(1)[0]).toBe("It’s too close");
  });
  it("never tells anyone to do something in the past", () => {
    for (let days = 1; days <= 400; days++) {
      const day = add(today, days);
      for (const ring of ringed(today, day)) expect(daysBetween(today, ring)).toBeGreaterThan(0);
      const quiet = whens(days).find((w) => w.startsWith("From"));
      if (quiet) expect(daysBetween(today, add(day, -14))).toBeGreaterThan(0);
    }
  });
  it("opens on a Saturday with room for the whole plan, whatever today is", () => {
    for (let i = 0; i < 400; i++) {
      const now = add(today, i);
      expect(weekday(exampleDay(now))).toBe(6);
      expect(planFor(now, exampleDay(now))).toHaveLength(4);
    }
  });
  it("has something to say about any date", () => {
    expect(hintFor(today, null)).toMatch(/Leave it empty/);
    expect(hintFor(today, "2026-12-01")).toMatch(/been/);
    expect(hintFor(today, add(today, 5))).toMatch(/close/);
    expect(hintFor(today, add(today, 40))).toBe("5 weeks. Enough, if you come in soon.");
    expect(hintFor(today, add(today, 94))).toBe("13 weeks. Plenty of time.");
  });
});

describe("open days", () => {
  it("skips closed days and holidays", () => {
    const days = openDays("2026-12-22");
    expect(days).toEqual([
      "2026-12-26",
      "2026-12-29",
      "2026-12-30",
      "2027-01-02",
      "2027-01-05",
      "2027-01-06",
    ]);
  });
  it("always offers a full set", () => {
    for (let i = 0; i < 400; i++)
      expect(openDays(add("2026-12-23", i))).toHaveLength(site.booking.choices);
  });
});

describe("the menu", () => {
  it("runs from the longest wait to the shortest", () => {
    const waits = courses.map((c) => c.days);
    expect(waits).toEqual(waits.toSorted((a, b) => b - a));
  });
  it("writes prices the way people do", () => {
    expect(priceText({ price: 280, unit: "a visit" })).toBe("$280 a visit");
    expect(priceText({ price: 1200 })).toBe("$1,200");
    expect(priceText({ price: 0 })).toBe("Free");
  });
  it("names every dish once", () => {
    const names = courses.flatMap((c) => c.dishes.map((d) => d.name));
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("links to the booking page", () => {
  it("carry the answers", () => {
    expect(bookHref()).toBe("/book");
    expect(bookHref("wedding")).toBe("/book?for=wedding");
    expect(bookHref("wedding", "2027-03-27")).toBe("/book?for=wedding&on=2027-03-27");
  });
  it("only name occasions the form knows", () =>
    expect(new Set(occasions.map((o) => o.slug)).size).toBe(occasions.length));
});

describe("the reply", () => {
  const good = {
    occasion: "wedding",
    event: "2027-03-27",
    day: openDays(todayIn())[0],
    time: site.booking.times[0],
    name: "Ana",
    phone: "(305) 555-0142",
    side: false,
  };
  const ok = (change = {}) => replySchema.safeParse({ ...good, ...change }).success;

  it.each(["(305) 555-0142", "+1 305 555 0142", "3055550142"])("accepts %s", (phone) =>
    expect(ok({ phone })).toBe(true),
  );
  it("doesn’t mind a missing event date", () => expect(ok({ event: "" })).toBe(true));
  it.each([
    ["an occasion we don’t know", { occasion: "heist" }],
    ["a date that doesn’t exist", { event: "2027-02-30" }],
    ["no day", { day: "" }],
    ["a day we’re closed", { day: "2027-01-03" }],
    ["a time we don’t offer", { time: "3:00 am" }],
    ["no name", { name: " " }],
    ["a very long name", { name: "a".repeat(41) }],
    ["a short number", { phone: "555-0142" }],
  ])("refuses %s", (_, change) => expect(ok(change)).toBe(false));
  it("lists what’s missing in plain words", () => {
    expect(listOf(["a day"])).toBe("a day");
    expect(listOf(["a day", "a time", "your first name"])).toBe(
      "a day, a time and your first name",
    );
  });
});
