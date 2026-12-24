import { categories, type Product } from "./products.ts";
import { colourFamilies, colourIn } from "./colours.ts";

export const sorts = [
  { id: "featured", label: "Featured" },
  { id: "price-up", label: "Price: low to high" },
  { id: "price-down", label: "Price: high to low" },
  { id: "new", label: "New first" },
] as const;

/** What the shop page is showing. Also what its shareable link carries. */
export type Browse = { type: string; colour: string; sort: string };

export function readBrowse(params: { get(name: string): string | null }): Browse {
  const pick = (value: string | null, allowed: readonly { id: string }[], fallback: string) =>
    value && allowed.some((a) => a.id === value) ? value : fallback;
  return {
    type: pick(params.get("type"), categories, "all"),
    colour: pick(params.get("colour"), colourFamilies, "all"),
    sort: pick(params.get("sort"), sorts, "featured"),
  };
}

export function browseUrl(b: Browse) {
  const q = new URLSearchParams();
  if (b.type !== "all") q.set("type", b.type);
  if (b.colour !== "all") q.set("colour", b.colour);
  if (b.sort !== "featured") q.set("sort", b.sort);
  return q.size ? `/shop?${q}` : "/shop";
}

export function browse(products: Product[], b: Browse): Product[] {
  const type = categories.some((c) => c.id === b.type) ? b.type : "all";
  const colour = colourFamilies.some((f) => f.id === b.colour) ? b.colour : "all";
  const list = products.filter(
    (p) =>
      p.active &&
      (type === "all" || p.category === type) &&
      (colour === "all" || colourIn(p, colour))
  );
  if (b.sort === "price-up") list.sort((x, y) => x.price - y.price);
  if (b.sort === "price-down") list.sort((x, y) => y.price - x.price);
  if (b.sort === "new") {
    list.sort((x, y) => Number(y.restockStatus === "new") - Number(x.restockStatus === "new"));
  }
  return list;
}
