"use client";

import Link from "next/link";
import { useState } from "react";
import { lineKey, MAX_LINES, MAX_QTY } from "@/lib/cart";
import { cart, useCart } from "@/lib/useCart";

export function AddToCart({
  productId,
  colour,
  size,
}: {
  productId: string;
  colour: string;
  size: string | null;
}) {
  const { items } = useCart();
  const [note, setNote] = useState<{ key: string; text: string; added: boolean } | null>(null);
  // A message about one colour and size disappears when another is picked.
  const key = lineKey({ productId, colour, size: size ?? "" });
  const shown = note?.key === key ? note : null;

  function add() {
    if (!size) return setNote({ key, text: "Pick a size first.", added: false });
    const existing = items.find((i) => lineKey(i) === key);
    if (existing && existing.qty >= MAX_QTY) {
      return setNote({ key, text: `That's the most we take per piece online (${MAX_QTY}).`, added: true });
    }
    if (!existing && items.length >= MAX_LINES) {
      return setNote({ key, text: "Your cart is full.", added: true });
    }
    cart.add({ productId, colour, size, qty: 1 });
    setNote({ key, text: "Added to your cart.", added: true });
  }

  return (
    <div>
      <button className="btn" onClick={add} style={{ width: "100%" }}>
        Add to cart
      </button>
      <p role="status" className="cart-note" data-error={shown && !shown.added ? "" : undefined}>
        {shown && (
          <>
            {shown.text} {shown.added && <Link href="/cart">View cart</Link>}
          </>
        )}
      </p>
    </div>
  );
}
