import Image from "next/image";
import Link from "next/link";
import { customTee } from "@/lib/customTee";

/** The two sides of one real custom tee, cut out so the shirt carries the panel. */
export function CustomPhotos() {
  return (
    <div className="custom-photos">
      <figure className="custom-photos__back">
        <Image
          src="/gallery/custom/print-tee-back.webp"
          alt="The back of a white tee with a small OHY and the name RICHARD printed across the shoulders"
          width={612}
          height={1007}
          sizes="(max-width: 900px) 45vw, 330px"
        />
      </figure>
      <figure className="custom-photos__front">
        <Image
          src="/gallery/custom/print-tee-front.webp"
          alt="The same white tee from the front, with the Okuhle emblem"
          width={1224}
          height={1600}
          sizes="(max-width: 900px) 55vw, 420px"
        />
      </figure>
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
        <Image src="/gallery/custom/print-tee-back.webp" alt="" fill sizes="220px" />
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
