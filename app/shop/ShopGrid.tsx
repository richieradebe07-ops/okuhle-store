"use client";

import { useState } from "react";
import { categories, products, CategoryId } from "@/lib/products";
import { GlassPill } from "@/components/GlassPill";
import { ProductCard } from "@/components/ProductCard";

export function ShopGrid({
  checkoutEnabled = false,
}: {
  checkoutEnabled?: boolean;
}) {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const visible = products.filter(
    (p) => p.active && (active === "all" || p.category === active)
  );

  return (
    <>
      <div className="glass glass-tabs shop-tabs" role="group" aria-label="Filter by category">
        <GlassPill activeKey={active} />
        {categories.map((c) => (
          <button
            key={c.id}
            className={`glass-tabs__tab${active === c.id ? " is-active" : ""}`}
            onClick={(e) => {
              setActive(c.id);
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
            }}
            aria-pressed={active === c.id}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        }}
      >
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} checkoutEnabled={checkoutEnabled} />
        ))}
      </div>

      {visible.length === 0 && (
        <p style={{ color: "var(--fg-muted)" }}>Nothing in this category yet — check back soon.</p>
      )}
    </>
  );
}
