"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { countPieces, lineKey, MAX_QTY, qualifiesForBulk, subtotal } from "@/lib/cart";
import { formatRand } from "@/lib/site";
import { cart, setCartDrawer, useCart, useCartDrawer } from "@/lib/useCart";
import { Sheet } from "./Sheet";

/** Slides in when a piece is added, so nobody loses their place in the shop. */
export function CartDrawer() {
  const open = useCartDrawer();
  const pathname = usePathname();
  const { lines } = useCart();

  useEffect(() => () => setCartDrawer(false), [pathname]);

  if (!open || pathname === "/cart") return null;
  const pieces = countPieces(lines);

  return (
    <Sheet label="Your cart" side="right" className="drawer" onClose={() => setCartDrawer(false)}>
      <h2 className="drawer__title">
        Your cart <span role="status">{pieces === 1 ? "1 piece" : `${pieces} pieces`}</span>
      </h2>

      {lines.length === 0 ? (
        <p className="muted-small">Your cart is empty.</p>
      ) : (
        <ul className="drawer__lines">
          {lines.map((l) => {
            const key = lineKey(l);
            const image = l.product.colors.find((c) => c.name === l.colour)?.image;
            const name = `${l.product.name}, ${l.colour}, ${l.size}`;
            return (
              <li key={key}>
                <span className="cart-line__thumb">
                  {image && (
                    <Image src={image} alt="" fill sizes="96px" style={{ objectFit: "contain" }} />
                  )}
                </span>
                <div>
                  <p className="drawer__name">
                    <span>{l.product.name}</span>
                    <strong>{formatRand(l.lineTotal)}</strong>
                  </p>
                  <p className="cart-line__meta" style={{ margin: 0 }}>
                    {l.colour} · {l.size}
                  </p>
                  <div className="cart-line__controls">
                    <div className="stepper" role="group" aria-label={`Quantity of ${name}`}>
                      <button
                        onClick={() => cart.setQty(key, l.qty - 1)}
                        disabled={l.qty <= 1}
                        aria-label={`One less ${name}`}
                      >
                        −
                      </button>
                      <span>{l.qty}</span>
                      <button
                        onClick={() => cart.setQty(key, l.qty + 1)}
                        disabled={l.qty >= MAX_QTY}
                        aria-label={`One more ${name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="text-btn"
                      onClick={() => cart.remove(key)}
                      aria-label={`Remove ${name}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="drawer__foot">
        {lines.length > 0 && (
          <>
            {qualifiesForBulk(lines) && (
              <p className="cart-hint">
                You have enough pieces for bulk pricing. Send the order on WhatsApp from the cart
                and we&apos;ll quote you the lower price.
              </p>
            )}
            <p className="drawer__total">
              <span>Total before delivery</span>
              <strong>{formatRand(subtotal(lines))}</strong>
            </p>
            <Link className="btn btn-wide" href="/cart">
              Go to cart
            </Link>
          </>
        )}
        <form method="dialog">
          <button className="btn btn-ghost btn-wide">Keep shopping</button>
        </form>
      </div>
    </Sheet>
  );
}
