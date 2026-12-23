/**
 * Every photo on the site. To swap one, put the new file in public/images and change
 * `src`, then update `alt` to describe what is in it. `focus` is the point that stays
 * in view when the photo is cropped (across, then down). Credits are in CREDITS.md.
 */
export type SitePhoto = { src: string; alt: string; focus: string };

export const images = {
  /** The first screen. Every colour in the "ruby" set starts here. */
  velvetSofa: {
    src: "/images/velvet-sofa.jpg",
    alt: "A woman in a red dress leaning back on a red velvet sofa, lit by one lamp",
    focus: "30% 30%",
  },
  silverHair: {
    src: "/images/silver-hair.jpg",
    alt: "A silver-haired woman smiling against a wine-colored wall",
    focus: "50% 34%",
  },
  redHat: {
    src: "/images/red-hat.jpg",
    alt: "A woman in a red dress, pearls and a wide straw hat, looking straight at you",
    focus: "50% 24%",
  },
  closeUp: {
    src: "/images/close-up.jpg",
    alt: "A woman with cropped blonde hair looking into the camera, very close",
    focus: "50% 22%",
  },
  threeFriends: {
    src: "/images/three-friends.jpg",
    alt: "Three friends out at night, one of them laughing",
    focus: "50% 62%",
  },
  mirror: {
    src: "/images/mirror.jpg",
    alt: "A woman fastening an earring in front of a mirror",
    focus: "80% 40%",
  },
  laughing: {
    src: "/images/laughing.jpg",
    alt: "A woman laughing hard between two friends at a bar",
    focus: "44% 40%",
  },
  consultation: {
    src: "/images/consultation.jpg",
    alt: "A clinician in black scrubs talking with a silver-haired woman before any treatment",
    focus: "50% 46%",
  },
  earring: {
    src: "/images/earring.jpg",
    alt: "A woman fastening a drop earring",
    focus: "43% 50%",
  },
  greenDoor: {
    src: "/images/green-door.jpg",
    alt: "A woman in a black strapless dress outside green doors at dusk",
    focus: "54% 50%",
  },
  gardenSteps: {
    src: "/images/garden-steps.jpg",
    alt: "A woman in a red dress sitting on stone garden steps, looking straight at you",
    focus: "52% 60%",
  },
} satisfies Record<string, SitePhoto>;

export type ImageKey = keyof typeof images;
