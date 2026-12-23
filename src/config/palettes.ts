/**
 * Colour sets. Pick one in site.ts, or copy a block here and change the values.
 * The dress and the sofa in the first photo are red, and every set has to live with that.
 * `npm test` checks that every pairing the site uses stays readable (WCAG AA).
 */
export type Palette = {
  label: string;
  /** Where the light stops: the footer, and the shadows on photos. */
  night: string;
  /** All text on pale pages. */
  wine: string;
  /** The day itself, and the button that books it. */
  lip: string;
  /** That button under the mouse. */
  lipDark: string;
  /** The planning pages. */
  blush: string;
  /** The quieter pale pages. */
  petal: string;
  /** "Press here", on dark pages only. */
  lamp: string;
  lampLight: string;
  /** Things on the menu that won't be ready in time. */
  faded: string;
  /** The folded top of a place card. */
  fold: string;
};

const sets = {
  ruby: {
    label: "Ruby",
    night: "#26040F",
    wine: "#4A0A1C",
    lip: "#C60C36",
    lipDark: "#A00829",
    blush: "#F9C8CD",
    petal: "#FFE8E9",
    lamp: "#F6E487",
    lampLight: "#FFF3B0",
    faded: "#84565F",
    fold: "#EFDADC",
  },
  amethyst: {
    label: "Amethyst",
    night: "#1C0626",
    wine: "#3A0E4D",
    lip: "#8A1FA3",
    lipDark: "#6C1481",
    blush: "#E8CBF0",
    petal: "#F8EBFB",
    lamp: "#F6E487",
    lampLight: "#FFF3B0",
    faded: "#74587C",
    fold: "#E6D9EA",
  },
  emerald: {
    label: "Emerald",
    night: "#04201A",
    wine: "#0A3A2E",
    lip: "#0C6E50",
    lipDark: "#08543C",
    blush: "#BFE3D3",
    petal: "#E6F5EE",
    lamp: "#F6E487",
    lampLight: "#FFF3B0",
    faded: "#4C6B60",
    fold: "#D3E3DB",
  },
  sapphire: {
    label: "Sapphire",
    night: "#070D2E",
    wine: "#111C57",
    lip: "#2741BE",
    lipDark: "#1B2F93",
    blush: "#CBD5F8",
    petal: "#ECF0FD",
    lamp: "#F6E487",
    lampLight: "#FFF3B0",
    faded: "#5A6388",
    fold: "#D9DEEE",
  },
} satisfies Record<string, Palette>;

export type PaletteId = keyof typeof sets;
export const palettes: Record<PaletteId, Palette> = sets;
export const paletteIds = Object.keys(sets) as PaletteId[];

const block = (selector: string, palette: Palette) =>
  `${selector}{${Object.entries(palette)
    .filter(([key]) => key !== "label")
    .map(([key, value]) => `--c-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${value}`)
    .join(";")}}`;

/** CSS for the page head: the chosen set, plus the others when the demo panel can switch. */
export function paletteCss(active: PaletteId, includeAll: boolean) {
  const css = [block(":root", palettes[active])];
  if (includeAll)
    css.push(...paletteIds.map((id) => block(`:root[data-palette="${id}"]`, palettes[id])));
  return css.join("");
}
