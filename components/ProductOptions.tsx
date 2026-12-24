"use client";

import { useState } from "react";
import type { Product, ProductColor } from "@/lib/products";
import { cart, setCartDrawer } from "@/lib/useCart";
import { SizeGuide } from "./SizeGuide";

export function useChoice(product: Product, colourName?: string | null) {
  const [colour, setColour] = useState<ProductColor>(
    product.colors.find((c) => c.name === colourName) ?? product.colors[0]
  );
  const [size, setSize] = useState<string | null>(
    product.sizes.length === 1 ? product.sizes[0] : null
  );
  const [error, setError] = useState("");

  return {
    colour,
    size,
    error,
    setColour: (c: ProductColor) => {
      setColour(c);
      setError("");
    },
    setSize: (s: string) => {
      setSize(s);
      setError("");
    },
    /** True when the piece went into the cart. The slide-out cart is the confirmation. */
    addToCart(): boolean {
      const problem = size
        ? cart.add({ productId: product.id, colour: colour.name, size, qty: 1 })
        : "Pick a size first.";
      setError(problem ?? "");
      if (problem) return false;
      setCartDrawer(true);
      return true;
    },
  };
}

export type Choice = ReturnType<typeof useChoice>;

export function Swatches({
  colours,
  active,
  onPick,
  small = false,
}: {
  colours: ProductColor[];
  active: string;
  onPick: (c: ProductColor) => void;
  small?: boolean;
}) {
  return (
    <div className={`swatches${small ? " swatches--small" : ""}`} role="group" aria-label="Colour">
      {colours.map((c) => (
        <button
          key={c.name}
          type="button"
          className="swatch"
          style={{ "--swatch": c.hex } as React.CSSProperties}
          onClick={() => onPick(c)}
          aria-label={c.name}
          aria-pressed={c.name === active}
          title={c.name}
        />
      ))}
    </div>
  );
}

export function Sizes({
  sizes,
  active,
  onPick,
}: {
  sizes: string[];
  active: string | null;
  onPick: (s: string) => void;
}) {
  return (
    <div className="sizes" role="group" aria-label="Size">
      {sizes.map((s) => (
        <button
          key={s}
          type="button"
          className="size"
          onClick={() => onPick(s)}
          aria-pressed={s === active}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

/** Colour and size, used on the product page and in quick add. */
export function ProductOptions({ product, choice }: { product: Product; choice: Choice }) {
  return (
    <div className="options">
      <div>
        <p className="field-label">
          Colour <strong>{choice.colour.name}</strong>
        </p>
        <Swatches
          colours={product.colors}
          active={choice.colour.name}
          onPick={choice.setColour}
        />
      </div>
      <div>
        <p className="field-label">
          Size <strong>{choice.size ?? "Pick one"}</strong>
        </p>
        <Sizes sizes={product.sizes} active={choice.size} onPick={choice.setSize} />
        {product.sizes.length > 1 && (
          <SizeGuide category={product.category} productName={product.name} fit={product.fit} />
        )}
      </div>
      <p role="status" className="cart-note" data-error="">
        {choice.error}
      </p>
    </div>
  );
}
