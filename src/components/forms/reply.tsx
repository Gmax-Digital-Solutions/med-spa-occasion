"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { sendReply } from "@/app/actions";
import { phoneHref, site } from "@/config/site";
import { book } from "@/content/book";
import { findOccasion, occasions } from "@/content/occasions";
import { isName, isPhone, needs, stillNeed } from "@/lib/checks";
import { isDay, say, sayFull, type Day } from "@/lib/dates";
import { hintFor } from "@/lib/plan";
import { useToday } from "@/lib/use-today";
import { openDays } from "@/lib/visits";
import { Address, Wordmark } from "@/components/demo/company";
import { Header } from "@/components/layout/header";
import { Photo } from "@/components/ui/photo";
import { Trap, trapped } from "./trap";

/** Links like /book?for=wedding&on=2027-03-27 arrive with those answers filled in. */
export function ReplyFromLink({ isDemo }: { isDemo: boolean }) {
  const link = useSearchParams();
  const on = link.get("on");
  return (
    <Reply
      isDemo={isDemo}
      asked={findOccasion(link.get("for"))?.slug}
      event={isDay(on) ? on : undefined}
    />
  );
}

type Props = { isDemo: boolean; asked?: string; event?: Day };

export function Reply({ isDemo, asked = occasions[0].slug, event: linked = "" }: Props) {
  const today = useToday();
  const days = today ? openDays(today) : [];
  const [occasion, setOccasion] = useState(asked);
  const [event, setEvent] = useState<string>(linked);
  const [chosenDay, setDay] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [side, setSide] = useState(false);
  const [tried, setTried] = useState(false);
  const [refusal, setRefusal] = useState("");
  const [done, setDone] = useState(false);
  const [sending, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  const picked = findOccasion(occasion) ?? occasions[0];
  const day = days.includes(chosenDay) ? chosenDay : "";
  const missing = (
    [
      ["day", !!day],
      ["time", !!time],
      ["name", isName(name)],
      ["phone", isPhone(phone)],
    ] as const
  )
    .filter(([, ok]) => !ok)
    .map(([key]) => key);
  const problem = tried && missing.length ? stillNeed(missing.map((key) => needs[key])) : refusal;

  const slot = !day
    ? time
      ? `Which day, at ${time}?`
      : "Pick a day and a time"
    : time
      ? `${sayFull(day)} at ${time}`
      : `${sayFull(day)}, pick a time`;

  useEffect(() => {
    if (!done) return;
    window.scrollTo(0, 0);
    result.current?.focus({ preventScroll: true });
  }, [done]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = trapped(e.currentTarget);
    setTried(true);
    setRefusal("");
    if (missing.length) {
      form.current?.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus();
      return;
    }
    start(async () => {
      try {
        const answer = await sendReply({
          occasion: picked.slug,
          event: picked.dated && isDay(event) ? event : "",
          day,
          time,
          name,
          phone,
          side,
          website,
        });
        if (answer.ok) {
          setTried(false);
          setDone(true);
        } else setRefusal(answer.message);
      } catch {
        setRefusal("We couldn’t send that. Check your connection and try again.");
      }
    });
  }

  if (done)
    return (
      <main id="main" className="bg-lip text-white">
        <Header />
        <div className="flex flex-col items-center gap-7 px-gutter pt-[clamp(56px,7vw,104px)] pb-gap text-center">
          <h1
            ref={result}
            tabIndex={-1}
            className="max-w-[7em] invite text-[clamp(68px,11vw,176px)] leading-[0.88] tracking-[-0.03em] outline-none"
          >
            {book.done.title.replace("{name}", name.trim())}
          </h1>
          <p className="invite text-[clamp(36px,4vw,60px)] leading-[1.05] text-lamp">{slot}</p>
          <p className="max-w-[27em] text-lead">
            {picked.dated ? book.done.dated : book.done.open}
            {side && ` ${book.sideNote}`}
          </p>
          <button type="button" onClick={() => setDone(false)} className="pill-dark font-bold">
            {book.done.change}
          </button>
          <p className="max-w-[32em]">{isDemo ? book.done.demo : book.done.live}</p>
        </div>
        <Photo image="gardenSteps" className="h-[clamp(420px,60vw,900px)]" />
      </main>
    );

  const choices = <T extends string>(
    key: string,
    items: { value: T; label: string }[],
    value: string,
    pick: (value: T) => void,
  ) => (
    <div className="flex flex-wrap justify-center gap-2.5">
      {items.map((x) => (
        <button
          key={x.value}
          name={key}
          type="button"
          aria-pressed={x.value === value}
          onClick={() => pick(x.value)}
          className="pill-pale"
        >
          {x.label}
        </button>
      ))}
    </div>
  );
  const q = book.questions;

  return (
    <main id="main" className="bg-blush">
      <Header />
      <div className="flex flex-col items-center gap-11 px-gutter pt-[clamp(44px,5vw,76px)] pb-[clamp(40px,4.4vw,64px)] text-center">
        <h1 className="invite text-cover tracking-[-0.03em]">{book.title}</h1>
        <p className="max-w-[24em] text-lead">{book.lead}</p>
      </div>
      <div className="grid items-start gap-x-[clamp(36px,5.4vw,84px)] gap-y-11 px-gutter pb-gap nav:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <form
          id="reply"
          ref={form}
          onSubmit={submit}
          noValidate
          className="flex min-w-0 flex-col gap-[clamp(44px,4.4vw,60px)] text-center"
        >
          <Question title={q.occasion}>
            {choices(
              "occasion",
              occasions.map((o) => ({ value: o.slug, label: o.form })),
              picked.slug,
              setOccasion,
            )}
          </Question>
          {picked.dated && (
            <div>
              <label className="flex flex-col items-center gap-4">
                <span className="invite text-item">{q.event}</span>
                <input
                  type="date"
                  name="event"
                  min={today ?? undefined}
                  value={event}
                  onChange={(e) => setEvent(e.target.value)}
                  aria-describedby="event-hint"
                  className="field w-auto"
                />
              </label>
              <p id="event-hint" aria-live="polite" className="mt-4 min-h-[1.42em]">
                {today && hintFor(today, isDay(event) ? event : null)}
              </p>
            </div>
          )}
          <Question title={q.day}>
            <div className="min-h-[50px]">
              {choices(
                "day",
                days.map((d) => ({
                  value: d,
                  label: say(d, { weekday: "short", month: "short", day: "numeric" }),
                })),
                day,
                setDay,
              )}
            </div>
          </Question>
          <Question title={q.time}>
            {choices(
              "time",
              site.booking.times.map((t) => ({ value: t, label: t })),
              time,
              setTime,
            )}
          </Question>
          <Question title={q.me}>
            <div className="grid gap-4.5 phone:grid-cols-2">
              <label className="block min-w-0">
                <span className="mb-2 block">{book.name}</span>
                <input
                  name="name"
                  type="text"
                  autoComplete="given-name"
                  maxLength={40}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={tried && missing.includes("name")}
                  aria-describedby="reply-problem"
                  className="field"
                />
              </label>
              <label className="block min-w-0">
                <span className="mb-2 block">{book.phone}</span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={tried && missing.includes("phone")}
                  aria-describedby="reply-problem"
                  className="field"
                />
              </label>
            </div>
            <label className="mx-auto mt-4.5 flex min-h-12 w-fit cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                name="side"
                checked={side}
                onChange={(e) => setSide(e.target.checked)}
                className="size-6.5 accent-lip"
              />
              {book.side}
            </label>
            <p className="mx-auto mt-4.5 max-w-[26em]">
              {book.private}{" "}
              <Link href="/privacy" className="link">
                How we handle it
              </Link>
            </p>
          </Question>
          <Trap />
        </form>

        <aside aria-label="Your invitation" className="min-w-0 nav:sticky nav:top-8">
          <div className="paper">
            <p className="text-[23px] wrap-anywhere">
              {name.trim() ? `${name.trim()},` : "Your name here,"}
            </p>
            <p className="mt-1.5 invite text-[clamp(50px,5.2vw,78px)] leading-[0.9]">{book.card}</p>
            <p
              aria-live="polite"
              className="mt-6.5 min-h-[2.1em] invite text-[clamp(34px,3vw,44px)] leading-[1.05] text-lip"
            >
              {slot}
            </p>
            <p className="mt-4">
              <Wordmark />
              <br />
              <Address />
            </p>
            <p className="mt-3.5 min-h-[1.42em]">{side && book.sideNote}</p>
            <p id="reply-problem" role="alert" className="mt-4.5 font-bold text-lip empty:hidden">
              {problem}
            </p>
            <button type="submit" form="reply" disabled={sending} className="mt-6 btn-lip">
              {sending ? "Sending" : book.button}
            </button>
            <p className="mt-4">
              Or call{" "}
              <a href={phoneHref} className="underline underline-offset-4">
                {site.contact.phone}
              </a>
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Question({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-4.5 w-full invite text-item">{title}</legend>
      {children}
    </fieldset>
  );
}
