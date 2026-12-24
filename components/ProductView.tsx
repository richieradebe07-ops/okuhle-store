"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { layBy, layByMonthly } from "@/lib/loyalty";
import type { Product } from "@/lib/products";
import { formatRand, site, whatsappLink } from "@/lib/site";
import { BuyNow } from "./BuyNow";
import { DeliveryEstimate } from "./DeliveryEstimate";
import { Icon } from "./Icons";
import { Price } from "./Price";
import { ProductOptions, useChoice } from "./ProductOptions";
import { ScarcityBadge } from "./ScarcityBadge";
import { ShareButton } from "./ShareButton";
import { WishButton } from "./WishButton";

/** Opens on the colour in the link, so a shared red hoodie opens red. */
export function ProductViewFromUrl(props: { product: Product; checkoutEnabled: boolean }) {
  return <ProductView {...props} initialColour={useSearchParams().get("colour")} />;
}

export function ProductView({
  product,
  checkoutEnabled,
  initialColour,
}: {
  product: Product;
  checkoutEnabled: boolean;
  initialColour?: string | null;
}) {
  const choice = useChoice(product, initialColour);
  const { colour, size } = choice;
  const photographed = product.colors.filter((c) => c.image);
  const index = photographed.findIndex((c) => c.name === colour.name);
  const step = (by: number) =>
    choice.setColour(photographed[(index + by + photographed.length) % photographed.length]);

  const optionsRef = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLButtonElement>(null);
  const [buyGone, setBuyGone] = useState(false);
  useEffect(() => {
    if (!buyRef.current) return;
    const io = new IntersectionObserver(([e]) =>
      // Only once it has scrolled off the top: below the fold it is still on its way.
      setBuyGone(!e.isIntersecting && e.boundingClientRect.top < 0)
    );
    io.observe(buyRef.current);
    return () => io.disconnect();
  }, []);

  function addFromBar() {
    if (!choice.addToCart()) optionsRef.current?.scrollIntoView({ block: "center" });
  }

  const colourPath = `/shop/${product.id}?colour=${encodeURIComponent(colour.name)}`;
  const orderMessage = `Hi ${site.name}! I'd like to order:

• ${product.name}
• Colour: ${colour.name}
• Size: ${size ?? "(please advise)"}
• Price: ${formatRand(product.price)}

Is this available?`;

  return (
    <>
      <div className="product">
        <div className="product__gallery">
          <div className="product__stage">
            {colour.image && (
              <Image
                key={colour.image}
                src={colour.image}
                alt={`${product.name} in ${colour.name}`}
                fill
                preload
                sizes="(max-width: 900px) 100vw, 620px"
              />
            )}
            <div className="tile__badges">
              <ScarcityBadge product={product} variant="overlay" />
            </div>
            {photographed.length > 1 && (
              <div className="product__arrows">
                <button className="round-btn" onClick={() => step(-1)} aria-label="Previous colour">
                  <Icon name="prev" size={18} />
                </button>
                <span aria-live="polite">{colour.name}</span>
                <button className="round-btn" onClick={() => step(1)} aria-label="Next colour">
                  <Icon name="next" size={18} />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="product__info">
          <h1>{product.name}</h1>
          {product.tagline && <p className="product__tagline">{product.tagline}</p>}
          <Price product={product} showSaving />
          <p className="muted-small">
            or <strong>{formatRand(layByMonthly(product.price))} a month</strong> over{" "}
            {layBy.months} months on <Link href="/shipping#lay-by">lay-by</Link>
          </p>

          <div ref={optionsRef}>
            <ProductOptions product={product} choice={choice} />
          </div>

          <div className="product__buy">
            <button ref={buyRef} type="button" className="btn" onClick={choice.addToCart}>
              Add to cart
            </button>
            <WishButton product={product} />
          </div>
          <BuyNow
            productId={product.id}
            colour={colour.name}
            size={size}
            price={product.price}
            enabled={checkoutEnabled}
          />
          <div className="product__links">
            <a
              className="text-link"
              href={whatsappLink(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="chat" size={18} />
              Order on WhatsApp
            </a>
            <ShareButton title={`${product.name} by ${site.name}`} path={colourPath} />
          </div>

          <DeliveryEstimate />

          <div className="product__details">
            <details open>
              <summary>About this piece</summary>
              <p>{product.description}</p>
              <p>{product.fit}</p>
            </details>
            <details>
              <summary>Material and care</summary>
              <p>{product.material}</p>
              <p>{product.care}</p>
            </details>
            {product.bulkOffer && (
              <details>
                <summary>Buying more than one</summary>
                <p>{product.bulkOffer}</p>
              </details>
            )}
            <details>
              <summary>Lay-by</summary>
              <p>{layBy.note}</p>
              <p>
                <Link href="/shipping#lay-by">How lay-by works</Link>
              </p>
            </details>
          </div>
        </div>
      </div>

      <div className="glass buy-bar" data-show={buyGone || undefined} inert={!buyGone}>
        <span className="buy-bar__thumb">
          {colour.image && <Image src={colour.image} alt="" fill sizes="48px" />}
        </span>
        <span className="buy-bar__text">
          <strong>{product.name}</strong>
          <span>
            {formatRand(product.price)} · {colour.name}
            {size ? ` · ${size}` : ""}
          </span>
        </span>
        <button type="button" className="btn" onClick={addFromBar}>
          {size ? "Add to cart" : "Pick a size"}
        </button>
      </div>
    </>
  );
}
