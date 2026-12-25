import type { ProductColor } from "./products";

/**
 * The custom print tee: the customer's own words on the back, in the shirt
 * colour they choose. Kept out of the product list because it has no price
 * yet, and everything in that list can be added to the cart.
 */
export const customTee = {
  name: "Custom Print Tee",
  href: "/custom",
  /** In rand. While this is null the page says the price is confirmed on WhatsApp. */
  price: null as number | null,
  /** Longest wording the preview takes. */
  maxLetters: 24,
};

/** Tidy what was typed without changing how it is written. */
export function cleanWords(raw: string) {
  return raw.replace(/\s+/g, " ").trim();
}

/** Rough width of a letter in the print font, as a share of the font size. */
function letterWidth(ch: string) {
  if (/[MW@%&]/.test(ch)) return 1.1;
  if (/[iljtfI.,'’!:; -]/.test(ch)) return 0.45;
  return ch === ch.toLowerCase() && /\p{L}/u.test(ch) ? 0.68 : 0.86;
}
const lineWidth = (line: string) => [...line].reduce((sum, ch) => sum + letterWidth(ch), 0);

const LINE_HEIGHT = 1.1;

/** Splits the words over one to three lines, whichever prints biggest in the box. */
export function layoutPrint(words: string, box: { width: number; height: number; max: number }) {
  const parts = cleanWords(words).split(" ");
  let best = { lines: [""], size: 0 };
  const consider = (lines: string[]) => {
    const size = Math.min(
      box.max,
      box.width / Math.max(...lines.map(lineWidth), 0.1),
      box.height / (lines.length * LINE_HEIGHT)
    );
    if (size > best.size) best = { lines, size };
  };
  const join = (from: number, to?: number) => parts.slice(from, to).join(" ");
  consider([join(0)]);
  for (let i = 1; i < parts.length; i++) {
    consider([join(0, i), join(i)]);
    for (let j = i + 1; j < parts.length; j++) consider([join(0, i), join(i, j), join(j)]);
  }
  return { ...best, lineHeight: best.size * LINE_HEIGHT };
}

export function customTeeMessage(
  shop: string,
  choice: { words: string; colour: ProductColor; size: string }
) {
  return [
    `Hi ${shop}! I'd like a custom print tee:`,
    "",
    `• Words on the back: "${cleanWords(choice.words)}"`,
    `• Shirt colour: ${choice.colour.name}`,
    `• Size: ${choice.size}`,
    "",
    customTee.price === null
      ? "What will it cost, and is this colour available?"
      : `Price on the site: R${customTee.price}. Is this available?`,
  ].join("\n");
}
