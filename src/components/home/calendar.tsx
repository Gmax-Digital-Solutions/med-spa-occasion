"use client";

import { useState } from "react";
import { add, daysBetween, monthDays, monthFrom, say, sayFull, weekday, isDay } from "@/lib/dates";
import type { Day } from "@/lib/dates";
import { FURTHEST, QUIET, ringed } from "@/lib/plan";
import { home } from "@/content/home";

type Props = { today: Day; day: Day; onPick: (day: Day) => void };

/** Pick the day, and the calendar marks the quiet weeks before it and the dates in the plan. */
export function Calendar({ today, day, onPick }: Props) {
  const [shown, setShown] = useState(monthFrom(day, 0));
  // Half-typed dates stay in the box until they make sense.
  const [typed, setTyped] = useState<string | null>(null);
  const rings = ringed(today, day);
  const last = add(today, FURTHEST);
  const canPick = (d: Day) => daysBetween(today, d) >= 1 && d <= last;

  function pick(d: Day) {
    if (!canPick(d)) return;
    onPick(d);
    setShown(monthFrom(d, 0));
  }
  function turn(months: number) {
    const month = monthFrom(shown, months);
    if (month >= monthFrom(today, 0) && month <= last) setShown(month);
  }

  const arrow =
    "min-h-12 min-w-12 px-1.5 text-[20px] font-medium decoration-2 underline-offset-6 hover:underline";

  return (
    <div>
      <div className="flex items-center justify-between gap-2.5">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => turn(-1)}
          className={arrow}
        >
          Back
        </button>
        <p aria-live="polite" className="invite text-[clamp(32px,3vw,44px)] leading-none">
          {say(shown, { month: "long", year: "numeric" })}
        </p>
        <button type="button" aria-label="Next month" onClick={() => turn(1)} className={arrow}>
          Next
        </button>
      </div>
      <div aria-hidden="true" className="mt-3.5 grid grid-cols-7 text-center font-medium">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      {/* Always six rows tall, so the page doesn't jump from month to month. */}
      <div
        role="group"
        aria-label="Pick the date"
        className="mt-2 grid aspect-7/6 grid-cols-7 content-start gap-[clamp(3px,0.5vw,7px)]"
      >
        {monthDays(shown).map((d, i) => {
          const before = daysBetween(d, day);
          const quiet = canPick(d) && before > 0 && before <= QUIET;
          return (
            <button
              key={d}
              type="button"
              aria-label={sayFull(d)}
              aria-pressed={d === day}
              aria-disabled={!canPick(d)}
              data-mark={quiet ? "quiet" : rings.includes(d) ? "ring" : undefined}
              onClick={() => pick(d)}
              className="day"
              style={i ? undefined : { gridColumnStart: weekday(d) + 1 }}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className="mt-5.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5">
        <p className="flex items-center gap-2.5">
          <span aria-hidden="true" className="size-6.5 flex-none rounded-full bg-white" />
          {home.plan.quiet}
        </p>
        <label className="flex items-center gap-3">
          {home.plan.typed}
          <input
            type="date"
            min={add(today, 1)}
            max={last}
            value={typed ?? day}
            onChange={(e) => {
              setTyped(e.target.value);
              if (isDay(e.target.value)) pick(e.target.value);
            }}
            onBlur={() => setTyped(null)}
            className="min-h-12 rounded-full border-2 border-wine bg-white px-4.5 py-2 text-[20px] font-medium"
          />
        </label>
      </div>
    </div>
  );
}
