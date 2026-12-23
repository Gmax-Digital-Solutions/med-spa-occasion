"use client";

import { site } from "@/config/site";
import { useTrial } from "./store";

/** The med spa's name and city. In the demo, a visitor can swap in their own. */
export function useNames() {
  const trial = useTrial();
  const company = trial.company.trim() || site.name;
  const city = trial.city.trim() || site.contact.city;
  return { company, city, renamed: !!trial.company.trim() };
}

/** A sentence from src/content with {company}, {city} and {phone} filled in. */
export function Fill({ text }: { text: string }) {
  const { company, city } = useNames();
  return text
    .replaceAll("{company}", company)
    .replaceAll("{city}", city)
    .replaceAll("{phone}", site.contact.phone);
}

/** The logo: the name in the invitation lettering. */
export function Wordmark() {
  return useNames().company;
}

export function Address({ withState = false }: { withState?: boolean }) {
  const { city } = useNames();
  return `${site.contact.street}, ${city}${withState ? `, ${site.contact.state}` : ""}`;
}

export function DemoNote() {
  const { company, renamed } = useNames();
  const people =
    "The people in the photos are models. They aren’t patients and haven’t endorsed any treatment.";
  return renamed
    ? `Demo site by ${site.agency.name}, previewed as ${company}. The prices, timings and promises are samples. ${people}`
    : `Concept site by ${site.agency.name}. ${site.name} is a made-up med spa, and its prices and timings are samples. ${people}`;
}
