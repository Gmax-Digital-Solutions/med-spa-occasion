"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { bookHref } from "@/config/site";
import { away, daysBetween, say, type Day } from "@/lib/dates";
import { planFor, TOO_CLOSE } from "@/lib/plan";

/** The invitation: the day in red, and the plan that leads up to it. */
export function Plan({ today, day, occasion }: { today: Day; day: Day; occasion: string }) {
  const list = useRef<HTMLOListElement>(null);
  const last = useRef(day);
  const left = daysBetween(today, day);

  // Counts back from the day itself, so the last line arrives first.
  useEffect(() => {
    if (last.current === day || !list.current) return;
    last.current = day;
    const lines = Array.from(list.current.children).reverse();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        lines,
        { opacity: 0, y: -14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.11,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
      );
    });
    return () => media.revert();
  }, [day]);

  return (
    <div className="paper">
      <div aria-live="polite">
        <p className="text-[23px]">{say(day, { weekday: "long" })}</p>
        <p className="invite text-[clamp(60px,7vw,104px)] leading-[0.92] text-lip">{say(day)}</p>
        <p className="mt-2 text-[23px]">{away(left)}</p>
        <ol ref={list} className="mx-auto mt-7.5 flex max-w-[25em] flex-col gap-4.5">
          {planFor(today, day).map((stop) => (
            <li key={stop.when}>
              <p className="invite text-[31px] leading-[1.05]">{stop.when}</p>
              <p className="mt-0.5">{stop.what}</p>
            </li>
          ))}
        </ol>
      </div>
      <Link href={bookHref(occasion, day)} className="mt-8 btn-lip">
        {left < TOO_CLOSE ? "Come in afterwards" : "Book the first visit"}
      </Link>
    </div>
  );
}
