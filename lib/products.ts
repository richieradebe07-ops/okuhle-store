export type ProductColor = {
  name: string;
  hex: string;
  /** Product shot for this colourway. Falls back to a swatch tile when absent. */
  image?: string;
  /**
   * Additional angles of the same shot (back, detail close-up, and so on).
   * Optional and currently unused by any product — most colourways only have
   * the one photo in `image`. Set this once more photography exists rather
   * than reusing the same shot to fake a gallery.
   */
  images?: string[];
};

/** Stated only once real numbers exist for a product — see restockStatus below. */
export type RestockStatus = "none" | "planned" | "back_in_stock" | "new";

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  /** Original price, when the item is sold below it. Savings are derived, never hardcoded. */
  compareAtPrice?: number;
  tagline?: string;
  description: string;
  fit: string;
  material: string;
  care: string;
  colors: ProductColor[];
  sizes: string[];
  bulkOffer?: string;
  images: string[];
  active: boolean;
  /** Units in the current production run, if this piece is a limited run. */
  runSize?: number;
  /** Units left from that run. Omit rather than guess — see scarcityLabel(). */
  unitsRemaining?: number;
  isLimited?: boolean;
  restockStatus?: RestockStatus;
};

export type CategoryId =
  | "golf-tees"
  | "t-shirts"
  | "baggy-tees"
  | "sweaters"
  | "hoodies"
  | "caps"
  | "bucket-hats"
  | "shorts";

export const categories: { id: CategoryId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "golf-tees", label: "Golf Tees" },
  { id: "t-shirts", label: "Tees" },
  { id: "baggy-tees", label: "Baggy Fits" },
  { id: "sweaters", label: "Sweaters" },
  { id: "hoodies", label: "Hoodies" },
  { id: "caps", label: "Caps" },
  { id: "bucket-hats", label: "Bucket Hats" },
  { id: "shorts", label: "Shorts" },
];

const SIZES = ["S", "M", "L", "XL", "XXL"];
const ONE_SIZE = ["One Size"];

export const products: Product[] = [
  {
    id: "golf-tee",
    name: "Golf Tee",
    category: "golf-tees",
    price: 270,
    compareAtPrice: 300,
    tagline: "The one you style a hundred ways and still feel like yourself in.",
    description:
      "A collared golf tee with the Okuhle emblem stitched at the chest. Structured enough for a Sunday lunch, easy enough for a Tuesday.",
    fit: "Regular fit, true to size. Take one size up for a relaxed drape.",
    material: "Pique cotton blend, breathable and shape-holding.",
    care: "Cold machine wash with like colours. Hang dry in shade. Warm iron, never directly on the emblem.",
    colors: [
      { name: "White", hex: "#e7e7e7", image: "/products/golf-tee/white.jpg" },
      { name: "Grey", hex: "#9e9da5", image: "/products/golf-tee/grey.jpg" },
      { name: "Sand", hex: "#bdad8c", image: "/products/golf-tee/sand.jpg" },
      { name: "Pink", hex: "#e77e99", image: "/products/golf-tee/pink.jpg" },
      { name: "Royal Blue", hex: "#334cc5", image: "/products/golf-tee/blue.jpg" },
      { name: "Orange", hex: "#dc4323", image: "/products/golf-tee/orange.jpg" },
    ],
    sizes: SIZES,
    bulkOffer: "Buy 3 or more golf tees and the price drops again — ask on WhatsApp.",
    images: [],
    active: true,
  },
  {
    id: "t-shirt",
    name: "T-Shirt",
    category: "t-shirts",
    price: 210,
    compareAtPrice: 240,
    tagline: "The one you reach for without thinking.",
    description:
      "Our everyday tee, printed with the full-size Okuhle emblem front and centre. Mid-weight cotton that holds its shape wash after wash.",
    fit: "Regular fit, true to size.",
    material: "Mid-weight combed cotton.",
    care: "Cold machine wash inside out. Hang dry in shade. Do not iron over the print.",
    colors: [
      { name: "Black", hex: "#111111", image: "/products/t-shirt/black.jpg" },
      { name: "Navy", hex: "#262f3e", image: "/products/t-shirt/navy.jpg" },
      { name: "Olive", hex: "#2a2d20", image: "/products/t-shirt/olive.jpg" },
      { name: "Purple", hex: "#2e1247", image: "/products/t-shirt/purple.jpg" },
      { name: "Red", hex: "#a22927", image: "/products/t-shirt/red.jpg" },
      { name: "Cream", hex: "#cfc19f", image: "/products/t-shirt/cream.jpg" },
    ],
    sizes: SIZES,
    bulkOffer: "Buy 3 or more tees and the price drops again — ask on WhatsApp.",
    images: [],
    active: true,
  },
  {
    id: "baggy-tee",
    name: "Baggy Tee",
    category: "baggy-tees",
    price: 270,
    compareAtPrice: 280,
    tagline: "Room to breathe. Nothing to prove.",
    description:
      "A dropped-shoulder, wide-body tee for when the fit should do the talking. Emblem at the chest, “Wear & own your beauty” at the hem.",
    fit: "Oversized by design. Take your usual size for the intended drape.",
    material: "Heavy-weight cotton, garment washed.",
    care: "Cold machine wash inside out. Hang dry in shade. Warm iron on reverse.",
    colors: [
      { name: "White", hex: "#eff1f0", image: "/products/baggy-tee/white.jpg" },
      { name: "Grey", hex: "#c6c8c7", image: "/products/baggy-tee/grey.jpg" },
      { name: "Sand", hex: "#cfc19f", image: "/products/baggy-tee/sand.jpg" },
      { name: "Yellow", hex: "#ebf10f", image: "/products/baggy-tee/yellow.jpg" },
      { name: "Mustard", hex: "#c38e1d", image: "/products/baggy-tee/mustard.jpg" },
      { name: "Orange", hex: "#e3531c", image: "/products/baggy-tee/orange.jpg" },
      { name: "Red", hex: "#ed0014", image: "/products/baggy-tee/red.jpg" },
      { name: "Green", hex: "#58be5a", image: "/products/baggy-tee/green.jpg" },
      { name: "Sky", hex: "#017db8", image: "/products/baggy-tee/sky.jpg" },
      { name: "Royal Blue", hex: "#0400ed", image: "/products/baggy-tee/blue.jpg" },
    ],
    sizes: SIZES,
    bulkOffer: "Buy 3 or more baggy tees and the price drops again — ask on WhatsApp.",
    images: [],
    active: true,
  },
  {
    id: "sweater",
    name: "Sweater",
    category: "sweaters",
    price: 360,
    compareAtPrice: 390,
    tagline: "Layered, considered, deliberate.",
    description:
      "A crew-neck sweater with the emblem at the chest. Brushed inside, structured outside, built to survive a KZN winter and several summers.",
    fit: "Regular fit with room to layer.",
    material: "Brushed fleece-back cotton blend.",
    care: "Cold machine wash inside out. Dry flat in shade. Do not tumble dry.",
    colors: [
      { name: "White", hex: "#ebebeb", image: "/products/sweater/white.jpg" },
      { name: "Slate", hex: "#5e6e7e", image: "/products/sweater/slate.jpg" },
      { name: "Royal Blue", hex: "#2a5ba6", image: "/products/sweater/blue.jpg" },
      { name: "Green", hex: "#23741d", image: "/products/sweater/green.jpg" },
      { name: "Yellow", hex: "#e4d533", image: "/products/sweater/yellow.jpg" },
      { name: "Mustard", hex: "#c08a1c", image: "/products/sweater/mustard.jpg" },
      { name: "Coral", hex: "#d56467", image: "/products/sweater/coral.jpg" },
      { name: "Red", hex: "#b7112c", image: "/products/sweater/red.jpg" },
      { name: "Pink", hex: "#de4b9b", image: "/products/sweater/pink.jpg" },
    ],
    sizes: SIZES,
    bulkOffer: "Buy 2 or more sweaters and the price drops again — ask on WhatsApp.",
    images: [],
    active: true,
  },
  {
    id: "hoodie",
    name: "Hoodie",
    category: "hoodies",
    price: 400,
    compareAtPrice: 450,
    tagline: "For the cold mornings and the long walks home.",
    description:
      "Our warmest piece. Lined hood, deep pocket, emblem at the chest. The one you will end up wearing more than anything else you own.",
    fit: "Regular fit with room to layer.",
    material: "Heavy brushed fleece-back cotton blend.",
    care: "Cold machine wash inside out. Dry flat in shade. Do not tumble dry.",
    colors: [
      { name: "White", hex: "#e2e2e2", image: "/products/hoodie/white.jpg" },
      { name: "Grey", hex: "#898989", image: "/products/hoodie/grey.jpg" },
      { name: "Royal Blue", hex: "#1651b4", image: "/products/hoodie/blue.jpg" },
      { name: "Green", hex: "#216f1b", image: "/products/hoodie/green.jpg" },
      { name: "Mustard", hex: "#b9851a", image: "/products/hoodie/mustard.jpg" },
      { name: "Orange", hex: "#e26443", image: "/products/hoodie/orange.jpg" },
      { name: "Red", hex: "#ad0a25", image: "/products/hoodie/red.jpg" },
      { name: "Pink", hex: "#d20075", image: "/products/hoodie/pink.jpg" },
    ],
    sizes: SIZES,
    bulkOffer: "Buy 2 or more hoodies and the price drops again — ask on WhatsApp.",
    images: [],
    active: true,
  },
  // The white/red/blue cap and grey/red shorts photos are colour-remapped
  // from the one real product shot (black), not independent photography —
  // swap them for real photos of each colourway when available.
  {
    id: "cap",
    name: "Cap",
    category: "caps",
    price: 150,
    tagline: "The emblem, up top.",
    description:
      "A structured six-panel cap with the Okuhle emblem embroidered at the front and \"OHY\" stitched along the brim.",
    fit: "Adjustable strap at the back — one size fits most.",
    material: "Cotton twill, structured crown.",
    care: "Spot clean with a damp cloth. Do not machine wash or tumble dry.",
    colors: [
      { name: "White", hex: "#eff1f0", image: "/products/cap/white.jpg" },
      { name: "Black", hex: "#111111", image: "/products/cap/black.jpg" },
      { name: "Red", hex: "#a22927", image: "/products/cap/red.jpg" },
      { name: "Royal Blue", hex: "#334cc5", image: "/products/cap/blue.jpg" },
    ],
    sizes: ONE_SIZE,
    images: [],
    active: true,
    restockStatus: "new",
  },
  {
    id: "bucket-hat",
    name: "Bucket Hat",
    category: "bucket-hats",
    price: 150,
    tagline: "Shade, sorted.",
    description:
      "A washed-cotton bucket hat with the Okuhle emblem at the front and \"OHY\" repeated around the brim.",
    fit: "Adjustable chin strap — one size fits most.",
    material: "Washed cotton twill.",
    care: "Hand wash cold. Reshape and dry flat in shade.",
    colors: [{ name: "Black", hex: "#111111", image: "/products/bucket-hat/black.jpg" }],
    sizes: ONE_SIZE,
    images: [],
    active: true,
    restockStatus: "new",
  },
  {
    id: "shorts",
    name: "Shorts",
    category: "shorts",
    price: 400,
    tagline: "Made to move.",
    description:
      "Lightweight shorts with a drawstring waist, zippered side pockets, and the Okuhle emblem at the leg.",
    fit: "Regular fit, true to size.",
    material: "Lightweight woven shell, quick-drying.",
    care: "Cold machine wash. Hang dry in shade. Do not iron over the print.",
    colors: [
      { name: "Black", hex: "#111111", image: "/products/shorts/black.jpg" },
      { name: "Grey", hex: "#5e6e7e", image: "/products/shorts/grey.jpg" },
      { name: "Red", hex: "#a22927", image: "/products/shorts/red.jpg" },
    ],
    sizes: SIZES,
    images: [],
    active: true,
    restockStatus: "new",
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

const HEADWEAR: CategoryId[] = ["caps", "bucket-hats"];
const BOTTOMS: CategoryId[] = ["shorts"];

/** Where a piece is worn, so outfits can be put together. */
export function wornOn(product: Product): "head" | "top" | "bottom" {
  if (HEADWEAR.includes(product.category)) return "head";
  if (BOTTOMS.includes(product.category)) return "bottom";
  return "top";
}

/** Pieces that complete an outfit first, then more of the same kind. */
export function goesWith(product: Product, count = 4): Product[] {
  const others = products.filter((p) => p.active && p.id !== product.id);
  const slot = wornOn(product);
  return [
    ...others.filter((p) => wornOn(p) !== slot),
    ...others.filter((p) => wornOn(p) === slot),
  ].slice(0, count);
}

export function savings(product: Product) {
  if (!product.compareAtPrice) return 0;
  return product.compareAtPrice - product.price;
}

/**
 * What to say about stock, in real customer words — or nothing at all.
 *
 * Returns null unless the product actually carries real run/stock data. A
 * generic "limited stock" line on every product would be the fake urgency
 * this brand's actual made-to-order model doesn't need — silence is the
 * correct default, not a placeholder.
 */
export function scarcityLabel(product: Product): string | null {
  if (
    typeof product.runSize === "number" &&
    typeof product.unitsRemaining === "number"
  ) {
    return `${product.runSize} made — ${product.unitsRemaining} left`;
  }
  if (product.isLimited) {
    return "Made to order — this colourway won't be restocked";
  }
  if (product.restockStatus === "back_in_stock") return "Back in stock";
  if (product.restockStatus === "new") return "New this drop";
  return null;
}
