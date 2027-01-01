/**
 * Real people wearing real OKUHLE, sent in rather than shot in studio.
 *
 * These shots are candid and not all of them show a piece that is currently in
 * the catalogue, so they never link to a product. `wornBy` below lists the few
 * that clearly show a type of piece the shop sells.
 */
export type CommunityShot = {
  src: string;
  alt: string;
};

export const communityShots: CommunityShot[] = [
  {
    src: "/gallery/community/toddler-yellow-longsleeve-outdoor.jpg",
    alt: "A young OKUHLE fan in the yellow long-sleeve, out on the hillside in Mvundlweni",
  },
  {
    src: "/gallery/community/toddler-yellow-longsleeve-indoor.jpg",
    alt: "The yellow OKUHLE long-sleeve, indoors",
  },
  {
    src: "/gallery/community/toddler-yellow-longsleeve-playing.jpg",
    alt: "The yellow OKUHLE long-sleeve, out and about",
  },
  {
    src: "/gallery/community/okuhle-tee-hillside.jpg",
    alt: "The OKUHLE tee, out on the hillside overlooking Pietermaritzburg",
  },
  {
    src: "/gallery/community/terminator-tee-back.jpg",
    alt: "The back print on the OKUHLE Terminator tee",
  },
  {
    src: "/gallery/community/terminator-tee-front.jpg",
    alt: "The OKUHLE Terminator tee, front on",
  },
  {
    src: "/gallery/community/gold-emblem-tee-hillside-front.jpg",
    alt: "The gold-emblem OKUHLE tee, out on the hillside overlooking Pietermaritzburg",
  },
  {
    src: "/gallery/community/ohy-back-print-hillside.jpg",
    alt: "The OHY back print, out on the hillside overlooking Pietermaritzburg",
  },
  {
    src: "/gallery/community/gold-emblem-tee-brick-wall-front.jpg",
    alt: "The gold-emblem OKUHLE tee, out and about",
  },
  {
    src: "/gallery/community/gold-emblem-tee-brick-wall-side.jpg",
    alt: "The gold-emblem OKUHLE tee, out and about",
  },
  {
    src: "/gallery/community/at-the-beach.jpg",
    alt: "OKUHLE, out at the beach",
  },
  {
    src: "/gallery/community/okuhle-polo-pavilion-westville.jpg",
    alt: "The OKUHLE polo, out at The Pavilion in Westville",
  },
  {
    src: "/gallery/community/okuhle-polo-pavilion-westville-2.jpg",
    alt: "The OKUHLE polo, out at The Pavilion in Westville",
  },
  {
    src: "/gallery/community/grey-emblem-tee-indoors.jpg",
    alt: "The grey-emblem OKUHLE tee, indoors",
  },
  {
    src: "/gallery/community/grey-emblem-tee-indoors-side.jpg",
    alt: "The grey-emblem OKUHLE tee, indoors",
  },
  {
    src: "/gallery/community/grey-emblem-tee-outdoor-jacket.jpg",
    alt: "The grey-emblem OKUHLE tee, out and about",
  },
  {
    src: "/gallery/community/grey-emblem-tee-outdoor-jacket-2.jpg",
    alt: "The grey-emblem OKUHLE tee, out and about",
  },
  {
    src: "/gallery/community/grey-emblem-tee-walking.jpg",
    alt: "The grey-emblem OKUHLE tee, out and about",
  },
  {
    src: "/gallery/community/pink-tee-storefront.jpg",
    alt: "The OKUHLE tee in pink, out and about",
  },
  {
    src: "/gallery/community/okuhle-shorts-hedge.jpg",
    alt: "OKUHLE, out and about",
  },
  {
    src: "/gallery/community/toddler-gold-emblem-tee.jpg",
    alt: "A young OKUHLE fan in the gold-emblem tee",
  },
  {
    src: "/gallery/community/man-black-polo-shorts-parking-lot.jpg",
    alt: "The OKUHLE polo and shorts, out and about",
  },
  {
    src: "/gallery/community/toddler-bucket-hat-yellow-longsleeve-indoors.jpg",
    alt: "A young OKUHLE fan in the bucket hat and yellow long-sleeve, indoors",
  },
  {
    src: "/gallery/community/toddler-bucket-hat-yellow-longsleeve-outdoor.jpg",
    alt: "A young OKUHLE fan in the bucket hat and yellow long-sleeve, out on the hillside in Mvundlweni",
  },
  {
    src: "/gallery/community/woman-black-shorts-seaside-street.jpg",
    alt: "The OKUHLE shorts, out and about by the sea",
  },
  {
    src: "/gallery/community/toddler-bucket-hat-yellow-longsleeve-overhead.jpg",
    alt: "A young OKUHLE fan in the bucket hat and yellow long-sleeve",
  },
  {
    src: "/gallery/community/woman-grey-shorts-emblem-hedge.jpg",
    alt: "The OKUHLE shorts in grey, out and about",
  },
  {
    src: "/gallery/community/woman-white-emblem-tee-outdoors.jpg",
    alt: "The OKUHLE tee in white, out and about",
  },
  {
    src: "/gallery/community/toddler-yellow-longsleeve-bucket-hat-hallway.jpg",
    alt: "A young OKUHLE fan in the yellow long-sleeve and bucket hat",
  },
  {
    src: "/gallery/custom/mluja-tee-front.jpg",
    alt: "The black OKUHLE tee with the white emblem, out on a green hillside above the sea",
  },
];

const pick = (...files: string[]) =>
  files
    .map((file) => communityShots.find((s) => s.src.endsWith(`/${file}`)))
    .filter((shot): shot is CommunityShot => Boolean(shot));

/** The home page row. */
export const communityHighlights = pick(
  "woman-white-emblem-tee-outdoors.jpg",
  "mluja-tee-front.jpg",
  "man-black-polo-shorts-parking-lot.jpg",
  "terminator-tee-front.jpg",
  "gold-emblem-tee-brick-wall-front.jpg",
  "at-the-beach.jpg",
  "grey-emblem-tee-outdoor-jacket.jpg",
  "pink-tee-storefront.jpg",
  "okuhle-polo-pavilion-westville.jpg",
  "woman-black-shorts-seaside-street.jpg"
);

/**
 * Photos that clearly show a type of piece the shop sells. The exact colour or
 * print may not be in the current range, and the product page says so.
 */
const wornPhotos: Record<string, CommunityShot[]> = {
  "golf-tee": pick(
    "man-black-polo-shorts-parking-lot.jpg",
    "okuhle-polo-pavilion-westville.jpg",
    "okuhle-polo-pavilion-westville-2.jpg"
  ),
  "t-shirt": pick(
    "woman-white-emblem-tee-outdoors.jpg",
    "gold-emblem-tee-brick-wall-front.jpg",
    "terminator-tee-front.jpg",
    "gold-emblem-tee-hillside-front.jpg",
    "grey-emblem-tee-outdoor-jacket.jpg",
    "pink-tee-storefront.jpg"
  ),
  shorts: pick(
    "woman-grey-shorts-emblem-hedge.jpg",
    "okuhle-shorts-hedge.jpg",
    "at-the-beach.jpg",
    "woman-black-shorts-seaside-street.jpg"
  ),
};

export const wornBy = (productId: string) => wornPhotos[productId] ?? [];

export type AccordionPanel = CommunityShot & {
  letter: string;
  width: number;
  height: number;
  /** Where the face is in the photo, so a closed strip still shows it. */
  x: string;
  y: string;
  title: string;
  action: string;
  href: string;
};

const panel = (file: string, rest: Omit<AccordionPanel, "src" | "alt">): AccordionPanel => ({
  ...pick(file)[0],
  ...rest,
});

/**
 * The home page accordion: six people, one for each letter of OKUHLE. A panel
 * links to a piece only when `wornPhotos` lists its photo for that piece.
 */
export const communityAccordion: AccordionPanel[] = [
  panel("woman-white-emblem-tee-outdoors.jpg", {
    letter: "O", width: 1050, height: 1400, x: "48%", y: "26%",
    title: "Out in the sun", action: "Shop T-shirts", href: "/shop/t-shirt",
  }),
  panel("okuhle-polo-pavilion-westville.jpg", {
    letter: "K", width: 1050, height: 1400, x: "43%", y: "22%",
    title: "The Pavilion, Westville", action: "Shop golf tees", href: "/shop/golf-tee",
  }),
  panel("terminator-tee-front.jpg", {
    letter: "U", width: 960, height: 1280, x: "57%", y: "8%",
    title: "Bright in pink", action: "Shop T-shirts", href: "/shop/t-shirt",
  }),
  panel("gold-emblem-tee-hillside-front.jpg", {
    letter: "H", width: 788, height: 1400, x: "60%", y: "41%",
    title: "Above Pietermaritzburg", action: "Shop T-shirts", href: "/shop/t-shirt",
  }),
  panel("at-the-beach.jpg", {
    letter: "L", width: 1050, height: 1400, x: "51%", y: "17%",
    title: "Down at the beach", action: "Shop shorts", href: "/shop/shorts",
  }),
  panel("toddler-bucket-hat-yellow-longsleeve-outdoor.jpg", {
    letter: "E", width: 1200, height: 1600, x: "49%", y: "19%",
    title: "Mvundlweni, where it started", action: "Read our story", href: "/about",
  }),
];
