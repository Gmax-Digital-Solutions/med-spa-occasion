/** {company} and {city} are filled in from src/config/site.ts, or from the demo panel. */
export const home = {
  title: ["Walk in like", "it’s your party."],
  /** Where the headline breaks on a phone. */
  titlePhone: ["Walk in", "like it’s", "your party."],
  lead: "A med spa in {city}, for people with somewhere to be.",
  button: "What’s the date?",

  plan: {
    lead: "Skin needs a head start. Give us the day and we’ll count back from it.",
    quiet: "Your quiet two weeks",
    typed: "Or type it",
    note: "A clinician sets yours when you meet, because no two faces keep the same calendar.",
    sample: "These timings are samples.",
  },

  compliment: "Nobody will ask what you’ve had done. They’ll ask where you’ve been.",

  honest: {
    title: "We’ll also say no.",
    lead: "If it’s too close to the day, if it won’t look like you, or if you don’t need it, we’ll tell you. That visit is free.",
    promises: [
      {
        title: "A clinician first, every time",
        text: "Licensed in Florida, and their name is on the wall and on your plan.",
      },
      {
        title: "The price before the chair",
        text: "In writing. If it changes, we stop and ask.",
      },
      {
        title: "Someone up late",
        text: "There’s a number for the night after, and a person who answers it.",
      },
    ],
  },

  menu: { title: "The menu", link: "See the whole menu", sample: "Sample prices and timings." },
  close: ["What’s", "the date?"],
};
