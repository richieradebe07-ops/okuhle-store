import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/Section";
import { ProductTile } from "@/components/ProductTile";
import { ProductView, ProductViewFromUrl } from "@/components/ProductView";
import { CommunityRail } from "@/components/CommunityRail";
import { wornBy } from "@/lib/community";
import { getProduct, goesWith, products } from "@/lib/products";
import { site, siteUrl } from "@/lib/site";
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
  const image = product.colors.find((c) => c.image)?.image;
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} — ${site.name}`,
      description: product.tagline ?? product.description,
      url: `/shop/${product.id}`,
      siteName: site.name,
      ...(image ? { images: [{ url: image, alt: product.name }] } : {}),
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const worn = wornBy(product.id);
  const view = { product, checkoutEnabled: payfastConfigured() };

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
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <Suspense fallback={<ProductView {...view} />}>
        <ProductViewFromUrl {...view} />
      </Suspense>

      {worn.length > 0 && (
        <section className="product-row">
          <h2>Worn in the wild</h2>
          <p className="muted-small">
            Photos from the community. Their colour or print may not be in the current range.
          </p>
          <CommunityRail shots={worn} label={`${product.name} worn by the community`} />
        </section>
      )}

      <section className="product-row">
        <h2>Wear it with</h2>
        <div className="tile-grid">
          {goesWith(product).map((p) => (
            <ProductTile key={p.id} product={p} />
          ))}
        </div>
        <Link className="btn btn-ghost" href="/fit" style={{ marginTop: "2rem" }}>
          Build a full fit
        </Link>
      </section>
    </Container>
  );
}
