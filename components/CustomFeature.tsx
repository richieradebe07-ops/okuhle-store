import Image from "next/image";
import Link from "next/link";
import { customTee } from "@/lib/customTee";

type Side = { src: string; alt: string; width: number; height: number };

const richard: Side[] = [
  {
    src: "/gallery/custom/custom-tee-back.jpg",
    alt: "The back of a white tee with a small OHY and the name RICHARD printed across the shoulders",
    width: 1200,
    height: 1600,
  },
  {
    src: "/gallery/custom/custom-tee-front.jpg",
    alt: "The same white tee from the front, with the Okuhle emblem",
    width: 1200,
    height: 1600,
  },
];

export const mluja: Side[] = [
  {
    src: "/gallery/custom/mluja-tee-back.jpg",
    alt: "The back of a black tee with a small OHY and MLUJA printed in white across the shoulders",
    width: 960,
    height: 1280,
  },
  {
    src: "/gallery/custom/mluja-tee-front.jpg",
    alt: "The same black tee from the front, with a small white Okuhle emblem on the chest",
    width: 960,
    height: 1280,
  },
];

/** The two sides of one real custom tee, shown whole, never cropped. */
export function CustomPhotos({ sides = richard }: { sides?: Side[] }) {
  return (
    <div className="custom-photos">
      {sides.map((side) => (
        <figure key={side.src}>
          <Image {...side} alt={side.alt} sizes="(max-width: 900px) 50vw, 330px" />
        </figure>
      ))}
    </div>
  );
}

/** Gold, so it can't be mistaken for one more tile in the collection. */
export function CustomFeature() {
  return (
    <section className="custom-feature" aria-labelledby="custom-feature-title">
      <div className="custom-feature__inner">
        <div className="custom-feature__copy">
          <span className="soon-chip">Coming soon</span>
          <h2 id="custom-feature-title" className="display-huge">
            Your words on the back
          </h2>
          <p>
            Richard put his name on his. Soon you can put your own words on yours. Try it out and see
            how it looks.
          </p>
          <Link className="btn" href={customTee.href}>
            Try your design
          </Link>
        </div>
        <CustomPhotos />
      </div>
    </section>
  );
}

/** The same piece as a slim banner above the shop's filters. */
export function CustomBanner() {
  return (
    <Link className="custom-banner" href={customTee.href}>
      <span className="custom-banner__photo">
        <Image src="/gallery/custom/custom-tee-back.jpg" alt="" width={1200} height={1600} sizes="150px" />
      </span>
      <span className="custom-banner__copy">
        <span className="soon-chip">Coming soon</span>
        <strong>{customTee.name}</strong>
        <span>Your name or your words on the back, in the colour you choose.</span>
      </span>
      <span className="custom-banner__cta">Try your design</span>
    </Link>
  );
}
