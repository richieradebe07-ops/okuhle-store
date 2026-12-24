"use client";

import { useEffect } from "react";
import { cart } from "@/lib/useCart";

/** Empties the cart once its own order comes back from PayFast. */
export function ClearOrderedCart({ orderRef }: { orderRef: string }) {
  useEffect(() => cart.clearIfOrdered(orderRef), [orderRef]);
  return null;
}
