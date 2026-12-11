import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Section";
import { ProductCard } from "@/components/ProductCard";
import { getProduct, products } from "@/lib/products";
import { formatRand, site, siteUrl, whatsappLink } from "@/lib/site";
import { layBy, layByMonthly } from "@/lib/loyalty";
import { payfastConfigured } from "@/lib/payfast";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Not found" };
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  const base = siteUrl();
  const productImages = product.colors
    .map((c) => c.image)
    .filter((src): src is string => Boolean(src))
    .map((src) => `${base}${src}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    ...(productImages.length > 0 ? { image: productImages } : {}),
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url: `${base}/shop/${product.id}`,
      priceCurrency: "ZAR",
      price: product.price,
      // Made to order, not stock-tracked — genuinely available to order
      // unless scarcity data says otherwise (see lib/products.scarcityLabel).
      availability:
        product.restockStatus === "planned"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    },
  };

  return (
    <Container style={{ padding: "clamp(2rem, 6vw, 4rem) clamp(1rem, 4vw, 3rem)" }}>
      {/* Static JSON built above from our own data, not user input. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link
        href="/shop"
        style={{
          color: "var(--fg-muted)",
          textDecoration: "none",
          fontSize: "0.78rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
        }}
      >
        ← Back to shop
      </Link>

      <div
        style={{
          display: "grid",
          gap: "clamp(2rem, 5vw, 3.5rem)",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          marginTop: "2rem",
        }}
      >
        <ProductCard product={product} checkoutEnabled={payfastConfigured()} />

        <div>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", margin: 0 }}>{product.name}</h1>
          {product.tagline && (
            <p style={{ color: "var(--accent)", margin: "0.5rem 0 0" }}>{product.tagline}</p>
          )}
          <p style={{ color: "var(--fg-muted)", marginTop: "1.25rem" }}>{product.description}</p>

          <dl style={{ marginTop: "2rem", display: "grid", gap: "1.25rem" }}>
            <Detail term="Fit" value={product.fit} />
            <Detail term="Material" value={product.material} />
            <Detail term="Care" value={product.care} />
            {product.bulkOffer && <Detail term="Bulk pricing" value={product.bulkOffer} />}
            <Detail
              term="Lay-by"
              value={`${formatRand(layByMonthly(product.price))} a month over ${layBy.months} months. ${layBy.note}`}
            />
          </dl>

          {/* Sizing help sits next to the decision, not buried in the FAQ. */}
          <div className="card" style={{ padding: "1.25rem", marginTop: "2rem" }}>
            <p style={{ margin: 0, fontWeight: 500 }}>Not sure of your size?</p>
            <p style={{ margin: "0.4rem 0 1rem", color: "var(--fg-muted)", fontSize: "0.9rem" }}>
              {product.fit} Message us before you order and we&apos;ll talk it through.
            </p>
            <a
              className="btn btn-ghost"
              href={whatsappLink(
                `Hi ${site.name}! I need help with sizing for the ${product.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask about sizing
            </a>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <Link className="btn btn-ghost" href="/shipping#lay-by">
              Shipping &amp; lay-by
            </Link>
          </div>
        </div>
      </div>

      <section style={{ marginTop: "clamp(3rem, 8vw, 5rem)" }}>
        <p className="eyebrow">You may also like</p>
        <div
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            marginTop: "1.75rem",
          }}
        >
          {related.map((p) => (
            <ProductCard key={p.id} product={p} checkoutEnabled={payfastConfigured()} />
          ))}
        </div>
      </section>
    </Container>
  );
}

function Detail({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt
        style={{
          fontSize: "0.68rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--accent)",
        }}
      >
        {term}
      </dt>
      <dd style={{ margin: "0.4rem 0 0", color: "var(--fg-muted)", fontSize: "0.92rem" }}>
        {value}
      </dd>
    </div>
  );
}
