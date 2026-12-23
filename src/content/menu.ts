/**
 * The menu, sorted by how long each thing needs before the day. All prices and timings are
 * samples: a clinician must check every one before a real clinic uses them.
 */
export type Dish = {
  name: string;
  what: string;
  /** Dollars. 0 is free. */
  price: number;
  /** After the price, such as "a visit". */
  unit?: string;
  /** Behind "Tell me more". */
  more: string;
  /** Put this on the home page too, with the time to allow. */
  allow?: string;
};
export type Course = { days: number; title: string; choice: string; dishes: Dish[] };

export const courses: Course[] = [
  {
    days: 56,
    title: "With two months",
    choice: "Two months",
    dishes: [
      {
        name: "Bare shoulders",
        what: "Light treatments for sun marks on the neck and chest.",
        price: 280,
        unit: "a visit",
        more: "Two or three visits, about a month apart. The marks go darker before they flake away, and that’s why this one needs the time.",
        allow: "eight weeks",
      },
      {
        name: "Smoother all over",
        what: "Microneedling, for texture and old marks.",
        price: 320,
        unit: "a visit",
        more: "Tiny needles, with numbing cream first. You’ll be pink for a day or two. Three visits show a lot more than one.",
      },
    ],
  },
  {
    days: 28,
    title: "With a month",
    choice: "A month",
    dishes: [
      {
        name: "Lips, still yours",
        what: "Filler, in small amounts, with a mirror in your hand.",
        price: 650,
        more: "The first few days are swelling, not your lips. They settle over about two weeks, and the rest of the month is there in case you want a small change.",
        allow: "four weeks",
      },
      {
        name: "Cheeks, put back",
        what: "A little of the fullness that time took.",
        price: 750,
        more: "We use less than you expect and look again before adding more. Some bruising is normal and can take two weeks to clear.",
      },
      {
        name: "Skin that takes the light",
        what: "A gentle peel, or a few if you have the time.",
        price: 190,
        more: "Your skin may flake for several days, like a mild sunburn. You’ll need sunscreen after, and shade, which is a lot to ask in Florida.",
        allow: "a month",
      },
    ],
  },
  {
    days: 14,
    title: "With two weeks",
    choice: "Two weeks",
    dishes: [
      {
        name: "Softer lines",
        what: "Wrinkle relaxers, for a face that still moves.",
        price: 350,
        more: "It starts within days and settles by about two weeks. It wears off after a few months, so nothing here is forever.",
        allow: "two weeks",
      },
      {
        name: "Dry in silk",
        what: "The same medicine, under the arms.",
        price: 900,
        more: "For people who sweat through speeches. It takes up to two weeks to work, and it lasts for months.",
      },
    ],
  },
  {
    days: 3,
    title: "With a few days",
    choice: "A few days",
    dishes: [
      {
        name: "The quiet facial",
        what: "No surprises. The one you can have the week before.",
        price: 160,
        more: "No peels, no needles, nothing strong. If you’ve never had a facial, have your first one well before the day.",
        allow: "three days",
      },
      {
        name: "The first visit",
        what: "Forty-five minutes, a clinician and a cup of tea.",
        price: 0,
        more: "We talk, we look, we write a plan with prices on it. Nobody touches your face with anything but good light.",
      },
    ],
  },
];

export const menuPage = {
  title: "The menu",
  lead: "Written the way you’d read it at dinner: by how much time you have.",
  ask: "How long have you got?",
  late: "Not in time for the day. Good for after it.",
  care: "Some treatments aren’t for anyone who is pregnant or nursing, or taking certain medicines. A clinician goes through that with you before anything else.",
  sample: "These are sample prices and timings.",
  not: {
    title: "Not on the menu",
    items: [
      "Somebody else’s lips",
      "A forehead that can’t laugh",
      "Anything new the week before",
      "A discount if you decide today",
    ],
  },
  close: {
    title: "Can’t choose?",
    text: "Good. Most people shouldn’t choose until they’ve talked to someone.",
  },
};
