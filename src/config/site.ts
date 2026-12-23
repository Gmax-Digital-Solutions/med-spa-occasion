import type { PaletteId } from "./palettes";

/**
 * START HERE. Everything that changes from one med spa to the next.
 * The wording of each page lives in src/content, photos in src/config/images.ts,
 * and colours in src/config/palettes.ts.
 */
export const site = {
  /** The logo is the name in text. */
  name: "Occasion",
  description:
    "A med spa in Coral Gables, Florida, for people with somewhere to be. Tell us the date and we’ll count back from it.",
  palette: "ruby" as PaletteId,

  /** Gliding mouse-wheel scroll. Set to false for the browser's own. */
  smoothScroll: true,

  /* Sample contact details. The 555-01xx numbers are reserved for fiction. */
  contact: {
    phone: "(305) 555-0142",
    email: "hello@example.com",
    street: "[Street address]",
    city: "Coral Gables",
    state: "Florida",
    hours: "Tuesday to Saturday, 10 to 7",
  },

  /** The booking page. */
  booking: {
    label: "Book a first visit",
    /** Already use Boulevard, Zenoti, Vagaro or similar? Paste the link and every button goes there. */
    url: "",
    times: ["10:00 am", "11:30 am", "2:30 pm", "4:00 pm", "5:30 pm"],
    /** Days of the week with no visits. 0 is Sunday. */
    closed: [0, 1],
    /** Days closed every year, as month and day. */
    holidays: ["01-01", "07-04", "12-24", "12-25", "12-31"],
    /** How many days ahead people book, at the least, and how many days they can pick from. */
    notice: 2,
    choices: 6,
    timeZone: "America/New_York",
  },

  /** Shown across the top of the page. */
  nav: [
    { label: "Occasions", href: "/occasions" },
    { label: "The menu", href: "/menu" },
    { label: "Who you’ll meet", href: "/people" },
  ],

  /** Who built it. Used by the demo notes and the "Make it yours" panel. */
  agency: { name: "GMAX Digital Solutions", short: "GMAX", url: "https://gmaxdigitals.com" },
};

/** The booking page, with answers already filled in if you pass them: bookHref("wedding"). */
export function bookHref(occasion?: string, on?: string) {
  if (site.booking.url) return site.booking.url;
  const answers = new URLSearchParams();
  if (occasion) answers.set("for", occasion);
  if (on) answers.set("on", on);
  return answers.size ? `/book?${answers}` : "/book";
}
export const phoneHref = `tel:+1${site.contact.phone.replace(/\D/g, "")}`;
