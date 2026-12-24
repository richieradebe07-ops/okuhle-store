"use client";

import type { Product } from "@/lib/products";
import { Icon } from "./Icons";
import { useWishlist } from "./WishlistProvider";

export function WishButton({ product, className = "" }: { product: Product; className?: string }) {
  const { has, toggle } = useWishlist();
  const saved = has(product.id);
  return (
    <button
      type="button"
      className={`wish-btn ${className}`}
      onClick={() => toggle(product.id)}
      aria-pressed={saved}
      aria-label={`Save ${product.name} to your wishlist`}
    >
      <Icon name="heart" size={20} />
    </button>
  );
}
