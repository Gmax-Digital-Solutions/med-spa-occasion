"use client";

import { useState } from "react";
import { courses, menuPage } from "@/content/menu";
import { priceText } from "@/lib/prices";
import { Photo } from "@/components/ui/photo";

/** The whole menu, and the question that crosses out what won't be ready in time. */
export function HowLong({ isDemo }: { isDemo: boolean }) {
  const [days, setDays] = useState(courses[0].days);
  const [open, setOpen] = useState("");
  const all = courses.flatMap((c) => c.dishes).length;
  const left = courses.filter((c) => c.days <= days).flatMap((c) => c.dishes).length;

  return (
    <>
      <section className="grid bg-white nav:grid-cols-2">
        <Photo
          image="earring"
          first
          sizes="(width < 901px) 100vw, 60vw"
          className="h-[clamp(380px,100vw,620px)] nav:h-auto nav:min-h-[clamp(560px,54vw,860px)]"
        />
        <div className="flex flex-col items-center justify-center gap-6 px-gutter py-gap text-center">
          <h1 className="invite text-[clamp(80px,11vw,176px)] leading-[0.84] tracking-[-0.03em]">
            {menuPage.title}
          </h1>
          <p className="max-w-[20em] text-lead">{menuPage.lead}</p>
          <div>
            <p id="how-long" className="my-3.5 font-bold">
              {menuPage.ask}
            </p>
            <div
              role="group"
              aria-labelledby="how-long"
              className="flex flex-wrap justify-center gap-2.5"
            >
              {courses.map((c) => (
                <button
                  key={c.days}
                  type="button"
                  aria-pressed={c.days === days}
                  onClick={() => {
                    setDays(c.days);
                    setOpen("");
                  }}
                  className="pill-pale hover:bg-petal aria-pressed:hover:bg-wine"
                >
                  {c.choice}
                </button>
              ))}
            </div>
          </div>
          <p aria-live="polite">
            {left === all
              ? "You can have anything here."
              : `${left} of ${all} things are still in time.`}
          </p>
        </div>
      </section>

      <section className="bg-petal px-gutter py-gap text-center">
        <div className="mx-auto flex max-w-[940px] flex-col gap-[clamp(64px,7vw,104px)]">
          {courses.map((c) => {
            const late = c.days > days;
            return (
              <div key={c.days} className={late ? "text-faded" : ""}>
                <h2 className="invite text-[clamp(30px,2.8vw,40px)] leading-[1.05]">{c.title}</h2>
                <p className="mt-1 min-h-[1.42em]">{late && menuPage.late}</p>
                <ul className="mt-1 flex flex-col gap-6.5">
                  {c.dishes.map((d) => {
                    const on = open === d.name;
                    return (
                      <li key={d.name}>
                        <button
                          type="button"
                          aria-expanded={on}
                          onClick={() => setOpen(on ? "" : d.name)}
                          className="block w-full py-2.5"
                        >
                          <span
                            className={`block invite text-dish ${late ? "line-through decoration-3" : "text-lip"}`}
                          >
                            {d.name}
                          </span>
                          <span className="mt-3 block text-[22px] text-balance">{d.what}</span>
                          <span className="block font-bold">
                            {priceText(d)}
                            <span className="ml-3 underline underline-offset-6">
                              {on ? "Close" : "Tell me more"}
                            </span>
                          </span>
                        </button>
                        {on && (
                          <p className="unfold mx-auto mt-2 max-w-[32em] bg-white px-7 py-6 text-wine">
                            {d.more}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        <p className="mx-auto mt-[clamp(56px,6vw,88px)] max-w-[38em]">
          {isDemo && `${menuPage.sample} `}
          {menuPage.care}
        </p>
      </section>
    </>
  );
}
