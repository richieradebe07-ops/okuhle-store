import type { Product } from "./products";

/**
 * Cart rules shared by the browser and the checkout route.
 *
 * Pure on purpose: the product lookup is passed in, so the browser and the
 * server apply exactly the same checks and the tests can import this file
 * directly. A cart line never carries a price. Prices always come from the
 * catalogue, so an edited request or an old saved cart cannot change one.
 */

export type CartItem = { productId: string; colour: string; size: string; qty: number };
export type CartLine = CartItem & { product: Product; lineTotal: number };
export type DeliveryMethod = "collect" | "courier";
export type Lookup = (id: string) => Product | undefined;

export const MAX_QTY = 10;
export const MAX_LINES = 20;

export function lineKey(item: Pick<CartItem, "productId" | "colour" | "size">) {
  return `${item.productId}|${item.colour}|${item.size}`;
}

function toLine(raw: unknown, lookup: Lookup): CartLine | null {
  if (typeof raw !== "object" || raw === null) return null;
  const { productId, colour, size, qty } = raw as Record<string, unknown>;
  if (typeof productId !== "string" || typeof colour !== "string" || typeof size !== "string") {
    return null;
  }
  if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;
  const product = lookup(productId);
  if (!product || !product.active) return null;
  if (!product.colors.some((c) => c.name === colour) || !product.sizes.includes(size)) return null;
  return { productId, colour, size, qty, product, lineTotal: product.price * qty };
}

/** For a saved cart: keep what can still be bought, drop the rest. */
export function readLines(raw: unknown, lookup: Lookup): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const lines: CartLine[] = [];
  for (const item of raw) {
    const line = toLine(item, lookup);
    if (!line || seen.has(lineKey(line)) || lines.length >= MAX_LINES) continue;
    seen.add(lineKey(line));
    lines.push(line);
  }
  return lines;
}

/** For checkout: one bad line rejects the cart, so nobody pays for less than they saw. */
export function strictLines(raw: unknown, lookup: Lookup): CartLine[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_LINES) return null;
  const lines = readLines(raw, lookup);
  return lines.length === raw.length ? lines : null;
}

export function addItem(items: CartItem[], next: CartItem): CartItem[] {
  const key = lineKey(next);
  if (items.some((i) => lineKey(i) === key)) {
    return items.map((i) =>
      lineKey(i) === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + next.qty) } : i
    );
  }
  return items.length >= MAX_LINES ? items : [...items, next];
}

export function subtotal(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + l.lineTotal, 0);
}

export function countPieces(items: Pick<CartItem, "qty">[]) {
  return items.reduce((sum, i) => sum + i.qty, 0);
}

export function describeLine(line: CartLine) {
  return `${line.qty} × ${line.product.name} (${line.colour}, ${line.size})`;
}

const TEES = ["golf-tees", "t-shirts", "baggy-tees"];
const WARM = ["sweaters", "hoodies"];

/**
 * True once the cart reaches the bulk quantities the FAQ and order page
 * promise. The rate itself is quoted by a person, so the cart only points it out.
 */
export function qualifiesForBulk(lines: CartLine[]) {
  const pieces = (ids: string[]) =>
    countPieces(lines.filter((l) => ids.includes(l.product.category)));
  return pieces(TEES) >= 3 || pieces(WARM) >= 2;
}

/** How a cart is written into the order record, which has one product per row. */
export function orderFields(lines: CartLine[]) {
  if (lines.length === 1) {
    const [l] = lines;
    return {
      productId: l.productId,
      productName: l.qty > 1 ? `${l.qty} × ${l.product.name}` : l.product.name,
      colour: l.colour,
      size: l.size,
    };
  }
  return {
    productId: MIXED_CART,
    productName: lines.map(describeLine).join("; "),
    colour: "Various",
    size: "Various",
  };
}

export const MIXED_CART = "cart";

/** One readable line for an order, whether it holds one product or many. */
export function describeOrder(o: {
  productId: string;
  productName: string;
  colour: string;
  size: string;
}) {
  return o.productId === MIXED_CART
    ? o.productName
    : `${o.productName} — ${o.colour}, size ${o.size}`;
}
