"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { formatRand, site, whatsappLink } from "@/lib/site";
import { layBy } from "@/lib/loyalty";
import { Icon, type IconName } from "./Icons";

const facts: { icon: IconName; text: string }[] = [
  { icon: "clock", text: "Made to order in 2–3 working days" },
  { icon: "calendar", text: `Lay-by over ${layBy.months} months, no interest` },
  { icon: "pin", text: `Free collection in ${site.contact.location}` },
];

/** Three equal glass panels along the bottom of the hero. */
export function HeroPanels({ featured }: { featured: Product[] }) {
  const [index, setIndex] = useState(0);
  const product = featured[index];
  const image = product.colors.find((c) => c.image)?.image;
  const step = (by: number) => setIndex((i) => (i + by + featured.length) % featured.length);

  return (
    <div className="hero-panels">
      <section className="glass hero-panel" aria-label="Featured pieces">
        <div className="hero-panel__feature" aria-live="polite">
          {image && (
            <span className="hero-panel__thumb">
              <Image src={image} alt="" fill sizes="88px" style={{ objectFit: "contain" }} />
            </span>
          )}
          <span>
            <Link href={`/shop/${product.id}`} className="hero-panel__title">
              {product.name}
            </Link>
            <span className="hero-panel__text">{formatRand(product.price)}</span>
          </span>
        </div>
        <div className="hero-panel__controls">
          <button className="round-btn" onClick={() => step(-1)} aria-label="Previous piece">
            <Icon name="prev" size={18} />
          </button>
          <span>
            {index + 1} / {featured.length}
          </span>
          <button className="round-btn" onClick={() => step(1)} aria-label="Next piece">
            <Icon name="next" size={18} />
          </button>
        </div>
      </section>

      <ul className="glass hero-panel hero-panel__facts">
        {facts.map((f) => (
          <li key={f.text}>
            <Icon name={f.icon} />
            {f.text}
          </li>
        ))}
      </ul>

      <section className="glass hero-panel" aria-label="Group orders">
        <div>
          <p className="hero-panel__title">Buying for a crew?</p>
          <p className="hero-panel__text">
            The unit price drops from 3 tees, or 2 sweaters or hoodies.
          </p>
        </div>
        <a
          className="btn btn-ghost"
          href={whatsappLink(`Hi ${site.name}! I'd like a quote for a group order.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get a group quote
        </a>
      </section>
    </div>
  );
}
