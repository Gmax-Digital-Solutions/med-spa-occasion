import type { ImageKey } from "@/config/images";

/** The five occasions. The home page, the Occasions page and the booking form all use them. */
export type Occasion = {
  slug: string;
  name: string;
  /** One line, on the photo. */
  line: string;
  /** The question above the calendar. */
  ask: string;
  image: ImageKey;
  /** The part of the photo to keep on the home page, where it fills the whole screen. */
  focus: string;
  /** The card on the Occasions page. */
  text: string;
  start: string;
  usually: string;
  button: string;
  /** How the booking form says it: "I'm getting ready for a wedding". */
  form: string;
  /** False when there is no day to plan around. */
  dated: boolean;
};

export const occasions: Occasion[] = [
  {
    slug: "wedding",
    name: "The wedding",
    line: "You’re not the bride. You’re still in every photo.",
    ask: "When’s the wedding?",
    image: "silverHair",
    focus: "50% 48%",
    text: "Most people come with the dress already hanging on the door. Bring a picture of it. The neckline tells us where to look.",
    start: "Start eight weeks out",
    usually: "Usually softer lines first, then a peel once those have settled.",
    button: "Plan the wedding",
    form: "a wedding",
    dated: true,
  },
  {
    slug: "reunion",
    name: "The reunion",
    line: "Thirty years. Give them something to talk about in the car.",
    ask: "When’s the reunion?",
    image: "redHat",
    focus: "50% 28%",
    text: "They remember you at eighteen. We’re not trying to get her back. We like this one.",
    start: "Start ten weeks out",
    usually: "Usually skin first, and sun marks on the neck and chest.",
    button: "Plan the reunion",
    form: "a reunion",
    dated: true,
  },
  {
    slug: "first-date",
    name: "The first date",
    line: "It’s been a while. You’d never know.",
    ask: "When’s the first date?",
    image: "closeUp",
    focus: "50% 30%",
    text: "Small things only. You want to look like your photos, and like yourself across a small table.",
    start: "Start four weeks out",
    usually: "Or don’t start anything. That’s allowed.",
    button: "Plan the first date",
    form: "a first date",
    dated: true,
  },
  {
    slug: "birthday",
    name: "The birthday",
    line: "Your friends will take four hundred photos. Keep all of them.",
    ask: "When’s the birthday?",
    image: "threeFriends",
    focus: "56% 60%",
    text: "Come together if you like. One of you talks, the others drink the tea and offer opinions.",
    start: "Start four weeks out",
    usually: "Everyone sees a clinician alone, so nobody gets talked into anything.",
    button: "Plan the birthday",
    form: "a birthday",
    dated: true,
  },
  {
    slug: "no-reason",
    name: "No reason at all",
    line: "Our favorite. You pick the day.",
    ask: "Pick any day you like.",
    image: "mirror",
    focus: "78% 40%",
    text: "No deadline means we can go slowly, which is how we’d always do it if you let us.",
    start: "Start whenever you like",
    usually: "Usually with a talk, a cup of tea and nothing else.",
    button: "Come in and talk",
    form: "nothing at all",
    dated: false,
  },
];

export const findOccasion = (slug: string | null | undefined) =>
  occasions.find((o) => o.slug === slug);

export const occasionsPage = {
  title: "What are you getting dressed for?",
  lead: "Everyone who comes here has something on the calendar. These are the five we hear most.",
  close: {
    title: "What’s yours?",
    text: "We’ve had divorces, passport photos and one very large dog show.",
  },
};
