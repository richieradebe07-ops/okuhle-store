"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { colourIn } from "@/lib/colours";
import type { Product } from "@/lib/products";
import { layBy, layByMonthly } from "@/lib/loyalty";
import { formatRand } from "@/lib/site";
import { Icon } from "./Icons";
import { Price } from "./Price";
import { ProductOptions, Swatches, useChoice } from "./ProductOptions";
import { ScarcityBadge } from "./ScarcityBadge";
import { Sheet } from "./Sheet";
import { WishButton } from "./WishButton";

/**
 * A piece in a grid: photo, name, price, colours. Choosing a size happens in
 * quick add or on the product page, so the grid stays about the clothes.
 */
export function ProductTile({
  product,
  colourFamily,
  priority = false,
}: {
  product: Product;
  /** Show the colourway that matches the shop's colour filter. */
  colourFamily?: string;
  priority?: boolean;
}) {
  const matched = (colourFamily && colourIn(product, colourFamily)) || product.colors[0];
  // A tap on a swatch wins until the shop's colour filter changes.
  const [picked, setPicked] = useState<{ under: string; colour: typeof matched } | null>(null);
  const colour = picked && picked.under === matched.name ? picked.colour : matched;
  const [adding, setAdding] = useState(false);
  const href =
    colour === product.colors[0]
      ? `/shop/${product.id}`
      : `/shop/${product.id}?colour=${encodeURIComponent(colour.name)}`;

  return (
    <article className="tile">
      <div className="tile__media">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="tile__photo">
          {colour.image && (
            <Image
              key={colour.image}
              src={colour.image}
              alt=""
              fill
              preload={priority}
              sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 300px"
            />
          )}
        </Link>
        <div className="tile__badges">
          <ScarcityBadge product={product} variant="overlay" />
        </div>
        <WishButton product={product} className="tile__wish" />
        <button
          type="button"
          className="tile__add"
          onClick={() => setAdding(true)}
          aria-label={`Quick add ${product.name}`}
        >
          <Icon name="plus" size={18} />
          <span>Quick add</span>
        </button>
      </div>

      <div className="tile__body">
        <h3 className="tile__name">
          <Link href={href}>{product.name}</Link>
        </h3>
        <Price product={product} />
        <Swatches
          small
          colours={product.colors}
          active={colour.name}
          onPick={(c) => setPicked({ under: matched.name, colour: c })}
        />
      </div>

      {adding && (
        <QuickAdd product={product} colourName={colour.name} onClose={() => setAdding(false)} />
      )}
    </article>
  );
}

function QuickAdd({
  product,
  colourName,
  onClose,
}: {
  product: Product;
  colourName: string;
  onClose: () => void;
}) {
  const choice = useChoice(product, colourName);
  return (
    <Sheet label={`Add ${product.name} to your cart`} onClose={onClose} className="quick-add">
      <div className="quick-add__photo">
        {choice.colour.image && (
          <Image
            key={choice.colour.image}
            src={choice.colour.image}
            alt={`${product.name} in ${choice.colour.name}`}
            fill
            sizes="(max-width: 700px) 100vw, 400px"
          />
        )}
      </div>
      <div className="quick-add__body">
        <h2>{product.name}</h2>
        <Price product={product} showSaving />
        <p className="muted-small">
          or {formatRand(layByMonthly(product.price))} a month over {layBy.months} months on lay-by
        </p>
        <ProductOptions product={product} choice={choice} />
        <button
          type="button"
          className="btn btn-wide"
          onClick={() => {
            // Unmount first, so the cart opens on a page with no other dialog on it.
            if (choice.addToCart()) onClose();
          }}
        >
          Add to cart
        </button>
        <Link className="text-link" href={`/shop/${product.id}?colour=${encodeURIComponent(choice.colour.name)}`}>
          See full details
        </Link>
      </div>
    </Sheet>
  );
}
