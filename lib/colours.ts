import type { Product, ProductColor } from "./products";

/**
 * Shoppers look for "something red", not for "Coral". Families group the shop's
 * own colour names so the filter can find every piece that comes close.
 * lib/colours.test.mjs fails if a new colour is added without a family.
 */
export const colourFamilies = [
  { id: "black", label: "Black", hex: "#111111", names: ["Black"] },
  { id: "white", label: "White", hex: "#ffffff", names: ["White"] },
  { id: "neutral", label: "Grey & sand", hex: "#b9b1a3", names: ["Grey", "Slate", "Sand", "Cream"] },
  { id: "blue", label: "Blue", hex: "#2a5ba6", names: ["Royal Blue", "Navy", "Sky"] },
  { id: "green", label: "Green", hex: "#23741d", names: ["Green", "Olive"] },
  { id: "yellow", label: "Yellow", hex: "#d9a520", names: ["Yellow", "Mustard"] },
  { id: "red", label: "Red & orange", hex: "#c42a24", names: ["Red", "Orange", "Coral"] },
  { id: "pink", label: "Pink & purple", hex: "#d2498f", names: ["Pink", "Purple"] },
] as const;

export type ColourFamilyId = (typeof colourFamilies)[number]["id"];

/** The first colourway of a product in that family, if it comes in one. */
export function colourIn(product: Product, family: string): ProductColor | undefined {
  const names: readonly string[] = colourFamilies.find((f) => f.id === family)?.names ?? [];
  return product.colors.find((c) => names.includes(c.name));
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Near-black or white, whichever reads better on the given colour. */
export function inkOn(hex: string) {
  const l = luminance(hex);
  return 1.05 / (l + 0.05) > (l + 0.05) / 0.0533 ? "#ffffff" : "#0b0b0c";
}
