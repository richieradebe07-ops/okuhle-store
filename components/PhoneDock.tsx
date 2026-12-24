"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, whatsappLink } from "@/lib/site";
import { useCart } from "@/lib/useCart";
import { GlassPill } from "./GlassPill";
import { Icon, type IconName } from "./Icons";

const tabs: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Shop", href: "/shop", icon: "shop" },
  { label: "Saved", href: "/wishlist", icon: "heart" },
  { label: "Cart", href: "/cart", icon: "cart" },
];

/** Glass tab bar for phones and tablets. The full menu stays in the header. */
export function PhoneDock() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav className="glass glass-tabs phone-dock" aria-label="Quick links">
      <GlassPill activeKey={pathname} />
      {tabs.map((t) => {
        const active = t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            className={`glass-tabs__tab${active ? " is-active" : ""}`}
            aria-current={pathname === t.href ? "page" : undefined}
          >
            <Icon name={t.icon} />
            {t.label}
            {t.href === "/cart" && count > 0 && (
              <span className="count-badge">
                {count}
                <span className="sr-only"> in cart</span>
              </span>
            )}
          </Link>
        );
      })}
      <a
        className="glass-tabs__tab"
        href={whatsappLink(`Hi ${site.name}! I'd like to ask about an order.`)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name="chat" />
        WhatsApp
      </a>
    </nav>
  );
}
