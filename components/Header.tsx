"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { useCart } from "@/lib/useCart";
import { GlassPill } from "./GlassPill";
import { Icon } from "./Icons";
import { Emblem, Wordmark } from "./Logo";
import { useWishlist } from "./WishlistProvider";

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "dark" : "light");
  }, []);

  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("okuhle_theme", next);
    } catch {
      // ignore
    }
  };

  return (
    <button
      onClick={flip}
      className="icon-btn"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? "☀" : "☾"}
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { items } = useWishlist();
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-header" data-floating={scrolled || undefined}>
        <div className="site-header__bar">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <Emblem size={38} />
            <Wordmark />
          </Link>

          <nav className="glass glass-tabs desktop-nav" aria-label="Main">
            <GlassPill activeKey={pathname} followHover />
            {site.nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`glass-tabs__tab${active ? " is-active" : ""}`}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <Link href="/wishlist" className="icon-btn" aria-label="Wishlist">
              ♥
              {items.length > 0 && <span className="count-badge">{items.length}</span>}
            </Link>
            <Link
              href="/cart"
              className="icon-btn"
              aria-label={count > 0 ? `Cart, ${count} in it` : "Cart"}
            >
              <Icon name="cart" size={18} />
              {count > 0 && <span className="count-badge">{count}</span>}
            </Link>
            <button
              className="icon-btn menu-btn"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" onClick={() => setOpen(false)}>
          <nav onClick={(e) => e.stopPropagation()}>
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

    </>
  );
}
