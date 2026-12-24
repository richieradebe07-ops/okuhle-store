"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  addItem, countPieces, lineKey, MAX_LINES, MAX_QTY, readLines, type CartItem,
} from "./cart";
import { getProduct } from "./products";

/**
 * The cart lives in this browser's localStorage and nowhere else until the
 * customer orders. An external store rather than a context, so the server
 * always renders an empty cart and there is no hydration mismatch.
 */
const KEY = "okuhle_cart";
const REF_KEY = "okuhle_cart_ref";
const EMPTY: CartItem[] = [];

let items: CartItem[] | null = null;
const listeners = new Set<() => void>();

function load(): CartItem[] {
  try {
    const saved = readLines(JSON.parse(localStorage.getItem(KEY) ?? "[]"), getProduct);
    return saved.map(({ productId, colour, size, qty }) => ({ productId, colour, size, qty }));
  } catch {
    return EMPTY; // storage blocked or damaged: start with an empty cart
  }
}

function snapshot() {
  return (items ??= load());
}

function save(next: CartItem[]) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage blocked: the cart still works until the page is closed
  }
  listeners.forEach((l) => l());
}

function onStorage(e: StorageEvent) {
  if (e.key !== KEY && e.key !== null) return;
  items = load();
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export const cart = {
  /**
   * Adds every piece or none of them. Returns what went wrong in the
   * customer's words, or null once they are all in.
   */
  add(...pieces: CartItem[]): string | null {
    let next = snapshot();
    for (const piece of pieces) {
      const existing = next.find((i) => lineKey(i) === lineKey(piece));
      if (existing && existing.qty + piece.qty > MAX_QTY) {
        return `That's the most we take per piece online (${MAX_QTY}).`;
      }
      if (!existing && next.length >= MAX_LINES) return "Your cart is full.";
      next = addItem(next, piece);
    }
    save(next);
    return null;
  },
  setQty: (key: string, qty: number) =>
    save(snapshot().map((i) => (lineKey(i) === key ? { ...i, qty } : i))),
  remove: (key: string) => save(snapshot().filter((i) => lineKey(i) !== key)),
  /** Remember which order this cart became, so only that order empties it. */
  rememberOrder(ref: string) {
    try {
      localStorage.setItem(REF_KEY, ref);
    } catch {
      // the cart simply stays full after payment
    }
  },
  clearIfOrdered(ref: string) {
    try {
      if (localStorage.getItem(REF_KEY) !== ref) return;
      localStorage.removeItem(REF_KEY);
    } catch {
      return;
    }
    save(EMPTY);
  },
};

const noop = () => () => {};

export function useCart() {
  const current = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const lines = useMemo(() => readLines(current, getProduct), [current]);
  return { items: current, lines, count: countPieces(current), ready };
}

/** The slide-out cart. Anything that adds a piece can open it. */
let drawerOpen = false;
const drawerListeners = new Set<() => void>();
export function setCartDrawer(open: boolean) {
  drawerOpen = open;
  drawerListeners.forEach((l) => l());
}
function subscribeDrawer(listener: () => void) {
  drawerListeners.add(listener);
  return () => {
    drawerListeners.delete(listener);
  };
}
export const useCartDrawer = () =>
  useSyncExternalStore(subscribeDrawer, () => drawerOpen, () => false);
