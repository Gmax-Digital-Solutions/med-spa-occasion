/** {city} is filled in from src/config/site.ts, or from the demo panel. */
export const people = {
  title: "Someone who’ll tell you the truth.",
  lead: "The person you meet first is the person who stays with you.",

  visit: {
    title: ["Your first", "forty-five", "minutes"],
    steps: [
      {
        title: "You arrive",
        text: "No clipboard. We already have your name and the date you told us.",
      },
      {
        title: "We ask about the day",
        text: "The dress, the light, how long you’ll be on your feet, who’ll be there.",
      },
      {
        title: "We look",
        text: "In good light, with a hand mirror. You point at things. So do we, but only if you ask.",
      },
      {
        title: "We write it down",
        text: "What we’d do, when, what it costs, and what we’d leave alone.",
      },
      {
        title: "You go home",
        text: "With a plan on paper. Sleep on it. There’s no price that ends tonight.",
      },
    ],
  },

  team: {
    title: "We’ve kept you a seat",
    /** Florida clinics should show real names, titles and license numbers here. */
    cards: [
      {
        name: "Ines",
        role: "Nurse practitioner",
        license: "APRN [number]",
        text: "She sees you first and writes your plan.",
        ask: "Ask her what she’d skip.",
      },
      {
        name: "Dr. Marsh",
        role: "Medical director",
        license: "MD [number]",
        text: "She checks every plan and answers for all of it.",
        ask: "Ask her why not.",
      },
      {
        name: "Theo",
        role: "Registered nurse",
        license: "RN [number]",
        text: "Steady hands and terrible jokes. He does most of the needles.",
        ask: "Ask him to count to three.",
      },
      {
        name: "Pilar",
        role: "Front of house",
        license: "",
        text: "She knows your date by heart and saves the good parking.",
        ask: "Ask her for the side door.",
      },
    ],
    sample: "Sample names. A real clinic’s team, photos and license numbers go here.",
  },

  whispers: {
    title: "Things people whisper",
    items: [
      {
        ask: "Will people know?",
        answer:
          "They’ll know something. Most guess a vacation. If you want nobody to guess at all, tell us, and we’ll do less.",
      },
      {
        ask: "Does it hurt?",
        answer:
          "Some of it stings for a second. Numbing cream helps, and so does Theo. We’ll tell you honestly about each thing before we start.",
      },
      {
        ask: "What if I hate it?",
        answer:
          "Come back and say so. Wrinkle relaxers wear off over a few months, and many lip and cheek fillers can be dissolved. Ask us which ones before you choose.",
      },
      {
        ask: "Can I bring somebody?",
        answer: "Yes. Bring the friend who tells you when there’s spinach in your teeth.",
      },
      { ask: "Do you see men?", answer: "Yes. They have weddings too." },
    ],
  },

  door: {
    title: "There’s a side door.",
    text: "Not everyone wants to meet their neighbor in a waiting room. Tell us when you book and we’ll leave it open.",
  },
};
