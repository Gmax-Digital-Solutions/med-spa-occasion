import { add, daysBetween, say, weekday, type Day } from "./dates";

/**
 * Counting back from the day. SAMPLE TIMINGS: a clinician must check every number and
 * sentence here before a real clinic uses them.
 */
export const TALK = 56;
export const TRY = 28;
export const QUIET = 14;

/** From here on there is time for everything, with a week to spare before the first talk. */
const PLENTY = TALK + 7;
const SHORT = TRY + 7;
export const TOO_CLOSE = QUIET + 2;

/** How far ahead the calendar goes. */
export const FURTHEST = 730;

export type Stop = { when: string; what: string };

export function planFor(today: Day, day: Day): Stop[] {
  const left = daysBetween(today, day);
  const by = (days: number) => `By ${say(add(day, -days))}`;
  const quiet = {
    when: `From ${say(add(day, -QUIET))}`,
    what: "Nothing new. We won’t do it, even if you ask nicely.",
  };
  const end = { when: say(day), what: "Walk in." };

  if (left >= PLENTY)
    return [
      { when: by(TALK), what: "Come in and talk. Nobody touches your face that day." },
      { when: by(TRY), what: "Try the new thing, while there’s time to see how it settles." },
      quiet,
      end,
    ];
  if (left >= SHORT)
    return [
      { when: "This week", what: "Come in and talk. You still have time, just not much to spare." },
      { when: by(TRY), what: "Last call for anything you haven’t had before." },
      quiet,
      end,
    ];
  if (left >= TOO_CLOSE)
    return [
      {
        when: "In the next few days",
        what: "Come in. There’s only time for things your skin already knows.",
      },
      quiet,
      end,
    ];
  return [
    {
      when: "It’s too close",
      what: "We won’t try anything this near the day. Sleep, water, a dress you love. You were ready anyway.",
    },
    { when: `After ${say(day)}`, what: "Come and see us when there’s no clock on it." },
  ];
}

/** The days to ring on the calendar: the ones the plan names. */
export function ringed(today: Day, day: Day): Day[] {
  const left = daysBetween(today, day);
  const marks = left >= PLENTY ? [TALK, TRY] : left >= SHORT ? [TRY] : [];
  return marks.map((days) => add(day, -days));
}

/** A Saturday late in the month, about three months out, so a whole plan has room to show. */
export function exampleDay(today: Day): Day {
  const [year, month] = today.split("-").map(Number);
  const late = new Date(Date.UTC(year, month + 2, 21, 12)).toISOString().slice(0, 10);
  return add(late, 6 - weekday(late));
}

/** What the booking form says about the date, without giving medical advice. */
export function hintFor(today: Day, day: Day | null) {
  if (!day) return "Not sure yet? Leave it empty.";
  const left = daysBetween(today, day);
  if (left < 0) return "That one’s been. Was it good?";
  if (left < TOO_CLOSE) return "That’s close. We’ll talk, and that’s probably all.";
  const weeks = Math.floor(left / 7);
  return left < PLENTY
    ? `${weeks} weeks. Enough, if you come in soon.`
    : `${weeks} weeks. Plenty of time.`;
}
