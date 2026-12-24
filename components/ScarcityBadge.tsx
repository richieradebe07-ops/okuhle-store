import { scarcityLabel, type Product } from "@/lib/products";

/**
 * The "NEW" / "LIMITED RUN" / "MADE TO ORDER" badge, as a chip overlaid on
 * the product image — the visual language the brief's references use.
 * Renders nothing when scarcityLabel() has no real run/stock data behind
 * it; this was always true before this component existed and stays true
 * here (see the long comment on scarcityLabel in lib/products.ts) — a
 * generic "limited stock" chip on every card would be exactly the fake
 * urgency that function already refuses to manufacture.
 */
export function ScarcityBadge({
  product,
  variant = "inline",
}: {
  product: Product;
  /** "overlay" renders the image-corner chip style. Positioning is the caller's job (see ProductTile). */
  variant?: "inline" | "overlay";
}) {
  const label = scarcityLabel(product);
  if (!label) return null;

  if (variant === "inline") {
    return (
      <p
        style={{
          margin: 0,
          fontSize: "0.72rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--accent-text)",
        }}
      >
        {label}
      </p>
    );
  }

  return (
    <span
      className="badge-chip"
      style={{
        background: "var(--fg)",
        color: "var(--bg)",
        fontSize: "0.62rem",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        padding: "0.35rem 0.65rem",
        border: "1px solid var(--accent)",
        borderRadius: "999px",
      }}
    >
      {label}
    </span>
  );
}
