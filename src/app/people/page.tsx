import type { Metadata } from "next";
import Link from "next/link";
import { isDemo } from "@/config/env";
import { bookHref, site } from "@/config/site";
import { people } from "@/content/people";
import { Address } from "@/components/demo/company";
import { Header } from "@/components/layout/header";
import { Whispers } from "@/components/people/whispers";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = {
  title: "Who you’ll meet",
  description: "Your first forty-five minutes, the people in the room, and a side door.",
};

export default function PeoplePage() {
  const { visit, team, whispers, door } = people;
  return (
    <main id="main">
      <section className="bg-petal">
        <Header />
        <div className="flex flex-col items-center gap-10 px-gutter pt-[clamp(48px,6vw,88px)] pb-[clamp(44px,5vw,72px)] text-center">
          <h1 className="max-w-[8em] invite text-title tracking-[-0.03em]">{people.title}</h1>
          <p className="max-w-[26em] text-lead">{people.lead}</p>
        </div>
        <Photo image="consultation" first className="h-[clamp(300px,56vw,900px)]" />
      </section>

      <section className="bg-wine px-gutter py-gap text-center text-white">
        <h2 className="mx-auto max-w-[8em] invite text-section">
          {visit.title[0]} <span className="whitespace-nowrap">{visit.title[1]}</span>{" "}
          {visit.title[2]}
        </h2>
        <ol className="mt-[clamp(48px,5vw,76px)] flex flex-col gap-[clamp(32px,3.4vw,48px)]">
          {visit.steps.map((s) => (
            <li key={s.title}>
              <h3 className="invite text-item text-lamp">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[30em] text-[22px]">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-blush px-gutter py-gap text-center">
        <h2 className="invite text-section">{team.title}</h2>
        <ul className="mt-[clamp(44px,5vw,72px)] grid gap-[clamp(16px,2vw,28px)] min-[461px]:grid-cols-2 nav:grid-cols-4">
          {team.cards.map((c) => (
            <li key={c.name} className="flex flex-col">
              {/* The fold along the top of a place card. */}
              <span
                aria-hidden="true"
                className="h-6.5 bg-fold [clip-path:polygon(14px_0,calc(100%-14px)_0,100%_100%,0_100%)]"
              />
              <div className="flex flex-1 flex-col items-center gap-2.5 bg-white px-5 pt-9.5 pb-10 shadow-card">
                <h3 className="invite text-[clamp(42px,3.8vw,58px)] leading-none text-lip">
                  {c.name}
                </h3>
                <p>
                  <strong>{c.role}</strong>
                  {c.license && (
                    <>
                      <br />
                      {c.license}
                    </>
                  )}
                </p>
                <p className="mt-2 max-w-[17em]">{c.text}</p>
                <p className="max-w-[17em]">{c.ask}</p>
              </div>
            </li>
          ))}
        </ul>
        {isDemo && <p className="mt-9">{team.sample}</p>}
      </section>

      <section className="bg-white px-gutter py-gap text-center">
        <h2 className="invite text-section">{whispers.title}</h2>
        <Whispers />
      </section>

      <section className="grid items-center bg-night text-white nav:grid-cols-2">
        <div className="flex flex-col items-center gap-6 px-gutter py-gap text-center">
          <h2 className="invite text-side">{door.title}</h2>
          <p className="max-w-[22em] text-lead">{door.text}</p>
          <p>
            <Address withState />
            <br />
            {site.contact.hours}
          </p>
          <Link href={bookHref()} className="btn-lamp">
            {site.booking.label}
          </Link>
        </div>
        <Photo
          image="greenDoor"
          focus="50% 50%"
          sizes="(width < 901px) 160vw, 90vw"
          className="h-[clamp(440px,60vw,900px)]"
        />
      </section>
    </main>
  );
}
