"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { rungFor } from "@/lib/ladder";
import { useVisitorState } from "./VisitorStateProvider";
import { site, whatsappLink } from "@/lib/site";

/** These pages already have exactly one job, or their own way to add to the cart. */
const SUPPRESSED = ["/track", "/cart", "/shop", "/fit", "/custom"];

/** The homepage hero already shows this same action, so wait until it is passed. */
function onScroll(listener: () => void) {
  window.addEventListener("scroll", listener, { passive: true });
  return () => window.removeEventListener("scroll", listener);
}
const pastHero = () => window.scrollY > window.innerHeight * 0.7;

/**
 * One primary action, fixed to the bottom. The rung decides what it is.
 * WhatsApp stays reachable but visually subordinate — it is no longer the
 * dominant ask for someone who arrived thirty seconds ago.
 *
 * A floating glass pill on wide screens. On phones PhoneDock takes this spot.
 */
export function StickyBar() {
  const { state, ready } = useVisitorState();
  const pathname = usePathname();
  const rung = rungFor(state);
  const scrolledPast = useSyncExternalStore(onScroll, pastHero, () => false);
  const visible = ready && (pathname !== "/" || scrolledPast);

  if (SUPPRESSED.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return null;
  }

  return (
    <div className="glass action-pill" style={{ visibility: visible ? "visible" : "hidden" }}>
      <Link className="btn" href={rung.href}>
        {rung.label}
      </Link>
      <a
        href={whatsappLink(`Hi ${site.name}! I'd like to ask about an order.`)}
        target="_blank"
        rel="noopener noreferrer"
      >
        or WhatsApp us
      </a>
    </div>
  );
}
