"use client";

import Image from "next/image";
import { useState } from "react";
import { images } from "@/config/images";
import { home } from "@/content/home";
import { occasions } from "@/content/occasions";
import type { Day } from "@/lib/dates";
import { exampleDay } from "@/lib/plan";
import { useToday } from "@/lib/use-today";
import { useSwap } from "@/components/motion/use-swap";
import { Calendar } from "./calendar";
import { Plan } from "./plan";

/** Pick the occasion, then the day. The photo, the question and the plan all follow. */
export function Evening({ isDemo }: { isDemo: boolean }) {
  const [slug, setSlug] = useState(occasions[0].slug);
  const [picked, setPicked] = useState<Day | null>(null);
  const occasion = occasions.find((o) => o.slug === slug)!;
  const words = useSwap<HTMLDivElement>(slug);

  // Until the browser knows the date, an example holds the space.
  const known = useToday();
  const today = known ?? "2027-01-04";
  const day = picked ?? exampleDay(today);

  return (
    <>
      <section
        id="occasions"
        className="relative flex min-h-[clamp(780px,min(73.5vw,115svh),1180px)] flex-col justify-end bg-night text-white"
      >
        <div className="absolute inset-0 overflow-hidden">
          {occasions.map((o) => (
            <Image
              key={o.slug}
              src={images[o.image].src}
              alt={o === occasion ? images[o.image].alt : ""}
              fill
              sizes="100vw"
              className={`object-cover transition-opacity duration-900 ${o === occasion ? "" : "opacity-0"}`}
              style={{ objectPosition: o.focus }}
            />
          ))}
          <div className="dusk-photo absolute inset-0" />
        </div>
        <div className="relative flex flex-col items-center px-gutter pt-80 pb-[clamp(48px,5vw,72px)] text-center">
          <div
            ref={words}
            aria-live="polite"
            className="flex flex-col items-center justify-end gap-4 max-phone:min-h-52"
          >
            <h2 className="invite text-occasion tracking-[-0.03em]">{occasion.name}.</h2>
            <p className="max-w-[27em] text-lead">{occasion.line}</p>
          </div>
          <div
            role="group"
            aria-label="What’s the occasion?"
            className="mt-8.5 flex flex-wrap justify-center gap-2.5"
          >
            {occasions.map((o) => (
              <button
                key={o.slug}
                type="button"
                aria-pressed={o === occasion}
                onClick={() => setSlug(o.slug)}
                className="pill-dark"
              >
                {o.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="date" className="bg-blush px-gutter py-gap">
        <div className="mb-[clamp(40px,5vw,72px)] flex flex-col items-center gap-4.5 text-center">
          <h2 className="invite text-ask">{occasion.ask}</h2>
          <p className="max-w-[24em] text-lead">{home.plan.lead}</p>
        </div>
        <div
          className={`grid items-center gap-x-[clamp(32px,5vw,76px)] gap-y-10 nav:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] ${known ? "" : "invisible"}`}
        >
          {/* A new key once the date is known, so the calendar opens on the right month. */}
          <Calendar key={known} today={today} day={day} onPick={setPicked} />
          <Plan key={`plan-${known}`} today={today} day={day} occasion={slug} />
        </div>
        <p className="mx-auto mt-10 max-w-[40em] text-center">
          {isDemo && `${home.plan.sample} `}
          {home.plan.note}
        </p>
      </section>
    </>
  );
}
